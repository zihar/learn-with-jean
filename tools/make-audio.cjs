#!/usr/bin/env node
/*
 * Builds the recorded voice pack in assets/audio/<lang>/ using a macOS voice.
 *
 *   node tools/make-audio.cjs en "Noelle (Enhanced)"
 *   node tools/make-audio.cjs id "Damayanti"
 *
 * Needs macOS (`say`, `afconvert`) and Playwright with a Chromium build:
 *   NODE_PATH=/path/to/node_modules CHROMIUM=/path/to/chrome node tools/make-audio.cjs en "Noelle (Enhanced)"
 *
 * It opens index.html, asks the app for its fixed phrases (window.LWJ_phrases), records each one,
 * and writes <hash>.m4a files plus manifest.json. The hash matches fnv() in index.html.
 * Files whose phrase is gone are deleted, existing ones are kept (pass --force to re-record all).
 */
const {execFileSync}=require('child_process');
const fs=require('fs'),path=require('path'),os=require('os');
const {chromium}=require('playwright');

const [lang,voice]=process.argv.slice(2).filter(a=>!a.startsWith('--'));
const force=process.argv.includes('--force');
const RATE=process.env.RATE||'160';
if(!lang||!voice){console.error('usage: node tools/make-audio.cjs <en|id> "<macOS voice name>" [--force]');process.exit(1)}

const root=path.resolve(__dirname,'..');
const out=path.join(root,'assets','audio',lang);
const normText=t=>String(t).trim().replace(/\s+/g,' ');
const fnv=t=>{let h=0x811c9dc5;for(const b of Buffer.from(t,'utf8')){h^=b;h=Math.imul(h,0x01000193)>>>0}return h.toString(16).padStart(8,'0')};

(async()=>{
  const browser=await chromium.launch(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{});
  const page=await browser.newPage();
  await page.goto('file://'+path.join(root,'index.html'));
  const phrases=(await page.evaluate(l=>window.LWJ_phrases(l),lang)).map(normText);
  await browser.close();

  fs.mkdirSync(out,{recursive:true});
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'lwj-audio-'));
  const files=[],seen=new Set();
  let made=0;
  for(const text of phrases){
    const h=fnv(lang+'|'+text);if(seen.has(h))continue;seen.add(h);
    const dst=path.join(out,h+'.m4a');files.push(h);
    if(!force&&fs.existsSync(dst))continue;
    const aiff=path.join(tmp,h+'.aiff');
    /* `say` occasionally hangs on a phrase: give each try 30 s, retry, then skip (the app falls back to device TTS) */
    let okRec=false;
    for(let attempt=0;attempt<3&&!okRec;attempt++){
      try{execFileSync('say',['-v',voice,'-r',RATE,'-o',aiff,text],{timeout:30000});okRec=true}
      catch(e){console.warn(`retry ${attempt+1}: ${text}`)}
    }
    if(!okRec){console.warn(`skipped: ${text}`);files.pop();seen.delete(h);continue}
    execFileSync('afconvert',['-f','m4af','-d','aac','-b','32000',aiff,dst],{timeout:30000});
    fs.unlinkSync(aiff);made++;
    if(made%50===0)console.log(`${made} recorded…`);
  }
  for(const f of fs.readdirSync(out))if(f.endsWith('.m4a')&&!seen.has(f.slice(0,-4)))fs.unlinkSync(path.join(out,f));
  fs.writeFileSync(path.join(out,'manifest.json'),JSON.stringify({voice,rate:+RATE,files:files.sort()}));
  fs.rmSync(tmp,{recursive:true,force:true});
  console.log(`${lang}: ${files.length} phrases (${made} newly recorded) with "${voice}"`);
})();
