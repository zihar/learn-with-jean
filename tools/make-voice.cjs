#!/usr/bin/env node
/*
 * Records a voice pack in assets/audio/<lang>/<character>/ with Google Cloud Text-to-Speech (WaveNet),
 * then raises the pitch with ffmpeg so each character sounds young. Free up to 4 million characters a month.
 *
 *   NODE_PATH=/path/to/node_modules node tools/make-voice.cjs <id|en> [--force] [--only=mochi,sora] [--limit=20] [--dry]
 *
 * Needs ffmpeg, Playwright (BROWSER=webkit|chromium), and the key in ~/.config/google-tts.env (GOOGLE_TTS_KEY=...).
 * The key is only used here; the app ships the finished files. Lines come from window.LWJ_voices() in index.html,
 * opened with an empty profile, so no child's name is ever sent. Existing files are kept unless --force is given.
 */
const {execFile}=require('child_process');
const fs=require('fs'),path=require('path'),os=require('os'),http=require('http');
/* v: Google voice, up: pitch-up factor, tempo, mel: size of the melody in semitones, eq: presence boost in dB, whole: lift whole sentences */
const CHAR=({id:{
  mochi:{v:'A',up:1.46,tempo:1.12,mel:3,eq:3},
  sora:{v:'A',up:1.36,tempo:1.10,mel:2,eq:5},
  kiko:{v:'D',up:1.42,tempo:1.02,mel:2,eq:0,whole:1},
  taro:{v:'D',up:1.30,tempo:.98,mel:2,eq:0,whole:1},
  leo:{v:'D',up:1.22,tempo:.95,mel:2,eq:0,whole:1}
},en:{ /* chosen by ear on 29 Dec 2026; D and B are male voices */
  mochi:{v:'F',up:1.46,tempo:1.10},
  sora:{v:'C',up:1.34,tempo:1.06},
  kiko:{v:'G',up:1.40,tempo:1.0},
  taro:{v:'D',up:1.52,tempo:1.0},
  leo:{v:'B',up:1.32,tempo:.95}
}})[process.argv[2]];
if(!CHAR){console.error('usage: node tools/make-voice.cjs <id|en> [--force] [--only=mochi] [--limit=20] [--dry]');process.exit(1)}
const LANG=process.argv[2],LOC=LANG==='en'?'en-US':'id-ID';
const MAX_CHARS=800000; /* stop well before the free monthly quota */
const arg=k=>{const a=process.argv.find(x=>x.startsWith('--'+k+'='));return a&&a.slice(k.length+3)},flag=k=>process.argv.includes('--'+k);
const root=path.resolve(__dirname,'..'),out=path.join(root,'assets','audio',LANG);
const fnv=t=>{let h=0x811c9dc5;for(const b of Buffer.from(t,'utf8')){h^=b;h=Math.imul(h,0x01000193)>>>0}return h.toString(16).padStart(8,'0')};

const ONES=['nol','satu','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan','sepuluh','sebelas'];
function num(n){
  if(n<12)return ONES[n];if(n<20)return ONES[n-10]+' belas';
  const j=(q,w,r)=>(q===1?'se'+w:num(q)+' '+w)+(r?' '+num(r):'');
  if(n<100)return num(Math.floor(n/10))+' puluh'+(n%10?' '+num(n%10):'');
  if(n<1000)return j(Math.floor(n/100),'ratus',n%100);
  if(n<1e6)return j(Math.floor(n/1000),'ribu',n%1000);
  return String(n);
}
const LET={a:'a',b:'be',c:'ce',d:'de',e:'e',f:'ef',g:'ge',h:'ha',i:'i',j:'je',k:'ka',l:'el',m:'em',n:'en',o:'o',p:'pe',q:'ki',r:'er',s:'es',t:'te',u:'u',v:'fe',w:'we',x:'eks',y:'ye',z:'zet','é':'e'};
function spoken(t){
  if(t.length===1&&LET[t.toLowerCase()])return LET[t.toLowerCase()];
  return t.replace(/^([A-Z]) untuk /,(m,c)=>LET[c.toLowerCase()]+', untuk ')
    .replace(/(\d)\s*[–-]\s*(\d)/g,'$1 sampai $2').replace(/ \? /g,' tanda tanya ').replace(/×/g,' kali ').replace(/&/g,' dan ').replace(/~/g,'').replace(/ \+ /g,' tanda tambah ').replace(/ = /g,' berarti ').replace(/: /g,', ').replace(/["“”]/g,'')
    .replace(/\b(DUA|SAMPAI|TRING)\b/g,m=>m.toLowerCase())
    .replace(/\d{1,3}(?:\.\d{3})+(?!\d)/g,m=>m.replace(/\./g,'')).replace(/(?<![A-Za-z\d])\d+(?![\d])/g,m=>num(+m)).replace(/\s+/g,' ').trim();
}
const xml=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function ssml(text,c){
  const p=(t,x)=>Math.abs(x)<.05?xml(t):`<prosody pitch="${x>0?'+':''}${x.toFixed(1)}st">${xml(t)}</prosody>`;
  return '<speak>'+spoken(text).split(/(?<=[.!?…])\s+/).map(s=>{
    const w=s.split(' '),up=/!$/.test(s),ask=/\?$/.test(s);
    if(c.whole)return p(s,up?c.mel:ask?c.mel/2:0);
    if(w.length===1)return p(s,up?c.mel:ask?c.mel*.8:c.mel*.3);
    if(w.length===2)return p(w[0],up?c.mel*.3:c.mel*.2)+' '+p(w[1],up||ask?c.mel*.9:c.mel*.3);
    if(up||ask)return p(w.slice(0,-2).join(' '),c.mel*.2)+' '+p(w.slice(-2).join(' '),c.mel*.8);
    const h=Math.min(2,w.length-2);return p(w.slice(0,h).join(' '),c.mel*.5)+' '+p(w.slice(h).join(' '),c.mel*.1);
  }).join(' ')+'</speak>';
}
/* English letter sounds (Phonics) as IPA; a lone consonant gets a short vowel, because Google spells it out otherwise. Everything else is read as written */
const IPA={ah:'æ',buh:'bʌ',kuh:'kʌ',duh:'dʌ',eh:'ɛ',fff:'fʌ',guh:'ɡʌ',huh:'hʌ',ih:'ɪ',juh:'dʒʌ',lll:'lʌ',mmm:'mʌ',nnn:'nʌ','ŏ':'ɑ',puh:'pʌ',kwuh:'kwʌ',rrr:'ɹʌ',sss:'sʌ',tuh:'tʌ',uh:'ʌ',vvv:'vʌ',wuh:'wʌ',ks:'ʌks',yuh:'jʌ',zzz:'zʌ',shh:'ʃʌ',chuh:'tʃʌ',thh:'θʌ',ee:'iː',oo:'uː',ay:'eɪ',ng:'ŋ'};
function ssmlEN(text){
  const p=(t,x)=>`<prosody pitch="+${x}st">${xml(t)}</prosody>`,letter=c=>`<say-as interpret-as="characters">${c}</say-as>`;
  if(IPA[text])return `<speak><phoneme alphabet="ipa" ph="${IPA[text]}">${text}</phoneme></speak>`;
  if(/^[A-Za-z]$/.test(text))return `<speak>${letter(text.toUpperCase())}</speak>`;
  const m=text.match(/^([A-Z]) for (.+)$/);if(m)return `<speak>${letter(m[1])}, for ${xml(m[2])}.</speak>`;
  text=text.replace(/ & /g,' and ').replace(/~/g,'').replace(/ \+ /g,' plus ').replace(/ = /g,' means ').replace(/ − /g,' minus ').replace(/: /g,', ').replace(/ \? /g,' question mark ').replace(/["“”]/g,'').replace(/\bTWO\b/g,'two');
  return '<speak>'+text.split(/(?<=[.!?…])\s+/).map(s=>{
    const w=s.split(' ');
    if(/\?$/.test(s))return p(s,1);
    if(!/!$/.test(s))return xml(s);
    return w.length<3?p(s,w.length===1?3:2):xml(w.slice(0,-1).join(' '))+' '+p(w[w.length-1],2.5);
  }).join(' ')+'</speak>';
}
const run=(cmd,a)=>new Promise((res,rej)=>execFile(cmd,a,{timeout:60000},(e,so,se)=>e?rej(new Error(se||e.message)):res(so)));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

async function lines(){
  const {[process.env.BROWSER||'chromium']:br}=require('playwright');
  const TYPE={'.html':'text/html','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.svg':'image/svg+xml'};
  const srv=http.createServer((q,r)=>{const f=path.join(root,path.normalize(decodeURIComponent(q.url.split('?')[0])));
    fs.readFile(f,(e,b)=>{if(e||!f.startsWith(root)){r.writeHead(404);r.end();return}r.writeHead(200,{'Content-Type':TYPE[path.extname(f)]||'application/octet-stream'});r.end(b)})});
  await new Promise(r=>srv.listen(0,'127.0.0.1',r));
  const b=await br.launch(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{});
  try{const p=await b.newPage();await p.goto(`http://127.0.0.1:${srv.address().port}/index.html`);return await p.evaluate(l=>window.LWJ_voices(l),LANG)}
  finally{await b.close();srv.close()}
}
(async()=>{
  const only=arg('only')&&arg('only').split(','),limit=+arg('limit')||Infinity,want={},jobs=[];
  /* on-screen hints a character reads when tapped (collected by playing every activity) */
  const hints=Object.entries(JSON.parse(fs.readFileSync(path.join(__dirname,'voice-hints.json'),'utf8'))[LANG]).flatMap(([c,l])=>l.map(t=>[t,t.replace(/\s*\p{Extended_Pictographic}\uFE0F?/gu,''),[c]]));
  for(const [t,say,chars] of [...await lines(),...hints])for(const c of chars){
    const h=fnv(LANG+'|'+t);(want[c]=want[c]||new Map());
    if(want[c].has(h)&&want[c].get(h)!==t)throw new Error('hash clash: '+t);
    want[c].set(h,t);
    const f=path.join(out,c,h+'.m4a');
    if((!only||only.includes(c))&&(flag('force')||!fs.existsSync(f)))jobs.push({c,f,t,s:LANG==='en'?ssmlEN(/^Hi! I am \w+$/.test(say)?say+'!':say):ssml(say,CHAR[c])});
  }
  const step=Math.max(1,Math.floor(jobs.length/limit)),todo=limit<Infinity?jobs.filter((_,i)=>i%step===0).slice(0,limit):jobs;
  const chars=todo.reduce((n,j)=>n+j.s.length,0);
  console.log(`${todo.length} to record, ${chars} characters`);
  if(flag('dry')){todo.slice(0,40).forEach(j=>console.log(j.c,j.s));return}
  if(chars>MAX_CHARS)throw new Error('over the safety limit of '+MAX_CHARS);
  const key=(fs.readFileSync(path.join(os.homedir(),'.config','google-tts.env'),'utf8').match(/^GOOGLE_TTS_KEY=(.+)$/m)||[])[1];
  if(todo.length&&!key)throw new Error('GOOGLE_TTS_KEY is missing');
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'lwj-voice-'));let i=0,done=0;const bad=[];
  Object.keys(want).forEach(c=>fs.mkdirSync(path.join(out,c),{recursive:true}));
  const work=async()=>{while(i<todo.length){const n=i++,j=todo[n],c=CHAR[j.c],w=path.join(tmp,n+'.wav'),m=path.join(tmp,n+'.m4a');
    try{
      let a;for(let k=0;;k++){
        const r=await fetch('https://texttospeech.googleapis.com/v1/text:synthesize',{method:'POST',headers:{'Content-Type':'application/json','X-Goog-Api-Key':key},signal:AbortSignal.timeout(30000),
          body:JSON.stringify({input:{ssml:j.s},voice:{languageCode:LOC,name:LOC+'-Wavenet-'+c.v},audioConfig:{audioEncoding:'LINEAR16',sampleRateHertz:24000}})}).catch(e=>({ok:false,status:0,text:async()=>e.message}));
        if(r.ok){a=(await r.json()).audioContent;break}
        if(k>=4||![0,429,500,503].includes(r.status))throw new Error(r.status+' '+(await r.text()).slice(0,200).split(key).join('***'));
        await sleep(2000*2**k)}
      fs.writeFileSync(w,Buffer.from(a,'base64'));
      const trim='silenceremove=start_periods=1:start_silence=0.03:start_threshold=-48dB';
      await run('ffmpeg',['-v','error','-y','-i',w,'-af',`aresample=48000,asetrate=${Math.round(48000*c.up)},aresample=48000,atempo=${(c.tempo/c.up).toFixed(4)},${trim},areverse,${trim},areverse,highpass=f=${LANG==='en'?100:120},`
        +(LANG==='en'?'equalizer=f=3200:t=q:w=1:g=3,':c.eq?`equalizer=f=3200:t=q:w=1:g=${c.eq},acompressor=threshold=-22dB:ratio=3:attack=8:release=120:makeup=2,`:'')+'loudnorm=I=-16:TP=-1.5','-ar','32000','-ac','1','-c:a','aac','-b:a','40k','-movflags','+faststart',m]);
      fs.copyFileSync(m,j.f);fs.unlinkSync(w);fs.unlinkSync(m);
      if(++done%250===0)console.log(done+' recorded');
    }catch(e){bad.push(j.c+' '+j.t+': '+e.message)}
  }};
  await Promise.all(Array.from({length:12},work));
  fs.rmSync(tmp,{recursive:true,force:true});
  const files={};let total=0;
  for(const c of Object.keys(want).sort()){const d=path.join(out,c);
    for(const f of fs.readdirSync(d))if(f.endsWith('.m4a')&&!want[c].has(f.slice(0,-4)))fs.unlinkSync(path.join(d,f));
    files[c]=[...want[c].keys()].filter(h=>fs.existsSync(path.join(d,h+'.m4a'))).sort();total+=files[c].length}
  fs.writeFileSync(path.join(out,'manifest.json'),JSON.stringify({voice:`Google WaveNet ${LOC} ${[...new Set(Object.values(CHAR).map(c=>c.v))].join('/')}, pitch raised`,files}));
  console.log(`${done} recorded, ${total} in the pack, ${bad.length} failed`);bad.slice(0,10).forEach(x=>console.log(x));
  if(bad.length)process.exitCode=1;
})().catch(e=>{console.error(e.message);process.exit(1)});
