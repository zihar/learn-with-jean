#!/usr/bin/env bash
# Daily backup of the Learn With Sora database (`learn`: parents, sessions, orders, children's progress).
#
# Installed on the server as /opt/learn/backup.sh (root:root 755) and run by learn-backup.timer.
# It is a COPY on purpose: the repo checkout is owned by www-data, so root must never run a script from it.
# After changing this file, copy it again:
#   scp server/backup.sh ubuntu@<box>:/tmp/ && ssh ubuntu@<box> 'sudo install -o root -g root -m 755 /tmp/backup.sh /opt/learn/backup.sh'
#
# Every run proves the dump restores: it is loaded into a scratch database and the row counts must match.
# A dump that was never restored is only a hope.
#
# Dumps hold children's progress and parents' emails: the folder is root-only (700) and old dumps are
# deleted after KEEP_DAYS, in line with privacy.html. This protects against mistakes (a bad migration,
# a bug, a wrong DELETE). It does not protect against losing the server itself: that needs EBS snapshots
# or a copy elsewhere.
#
# Restore (the server must be stopped first so nothing writes meanwhile):
#   sudo systemctl stop learn-api
#   sudo sh -c 'snap run postgresql.restore -h /tmp -U postgres --clean --if-exists -d learn < /var/backups/learn/learn-<time>.dump'
#   sudo systemctl start learn-api
set -euo pipefail

DB=learn
DIR=/var/backups/learn
KEEP_DAYS=14
PG="-h /tmp -U postgres"
CHECK=learn_restore_check
TABLES="parents sessions orders progress"

log() { logger -t learn-backup "$*"; echo "$*"; }
psql_() { snap run postgresql.psql $PG -v ON_ERROR_STOP=1 -Atq "$@"; }

umask 077
install -d -m 700 "$DIR"
OUT="$DIR/$DB-$(date -u +%Y%m%d-%H%M%S).dump"
TMP="$OUT.part"
trap 'rm -f "$TMP"; psql_ -d postgres -c "drop database if exists $CHECK" >/dev/null 2>&1 || true' EXIT

# custom format: compressed, and pg_restore can pick single tables out of it. The snap's pg_dump and
# pg_restore are confined and may not open files under /var/backups, so the shell does the file I/O.
snap run postgresql.dump $PG -Fc -d "$DB" > "$TMP"

# counts in the live database right after the dump (the app is tiny: a write in between is unlikely,
# and would show up as a mismatch, which fails loudly rather than quietly)
count() { local q; q=$(printf '(select count(*) from %s),' $TABLES); psql_ -d "$1" -c "select concat_ws(' ', ${q%,})"; }
LIVE=$(count "$DB")

psql_ -d postgres -c "drop database if exists $CHECK" -c "create database $CHECK"
snap run postgresql.restore $PG --no-owner -d "$CHECK" < "$TMP"
GOT=$(count "$CHECK")
[ "$LIVE" = "$GOT" ] || { log "FAILED: restored counts '$GOT' differ from live '$LIVE' ($TABLES)"; exit 1; }

mv "$TMP" "$OUT"
find "$DIR" -name "$DB-*.dump" -mtime +"$KEEP_DAYS" -delete
log "ok $(basename "$OUT") $(du -h "$OUT" | cut -f1), rows [$TABLES] = $GOT, restore verified, $(ls "$DIR"/$DB-*.dump | wc -l) kept"
