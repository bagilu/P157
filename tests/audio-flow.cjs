const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const nodes=new Map();function node(id){if(!nodes.has(id))nodes.set(id,{hidden:false,disabled:false,value:'1.5',style:{},textContent:'',setAttribute(){},classList:{remove(){},add(){}},getBoundingClientRect(){return{top:600}}});return nodes.get(id)}
const noop=()=>{},gradient={addColorStop:noop};let paints=0,rafCount=0,smokePasses=0,flamePasses=0;const painter=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},{get:(t,k)=>k in t?t[k]:()=>{paints++},set:(t,k,v)=>{if(k==="filter"&&v==="blur(2.5px)")smokePasses++;if(k==="globalCompositeOperation"&&v==="screen")flamePasses++;t[k]=v;return true}});node('canvas').getContext=()=>painter;
let requested=0,stopped=0,reads=0,now=0,seq=0;const timers=new Map();const track={stop(){stopped++},addEventListener:noop};let pendingResolve;
class Audio{constructor(){this.state='running';this.currentTime=0;this.sampleRate=48000;this.destination={}}resume(){return Promise.resolve()}close(){this.state='closed';return Promise.resolve()}createGain(){return{connect:noop,gain:{value:0,setValueAtTime:noop,linearRampToValueAtTime:noop,exponentialRampToValueAtTime:noop}}}createOscillator(){return{frequency:{value:0},connect:noop,start:noop,stop:noop}}createAnalyser(){return{frequencyBinCount:1024,getFloatTimeDomainData(v){reads++;v.fill(0)},getByteFrequencyData(v){v.fill(0)}}}createMediaStreamSource(){return{connect:noop}}}
const ctx=vm.createContext({console,Math,Float32Array,Uint8Array,devicePixelRatio:1,innerWidth:390,innerHeight:844,document:{querySelector:s=>node((s==='canvas'||s==='#scene')?'canvas':s),querySelectorAll:()=>[],addEventListener:noop,body:node('body'),documentElement:{}},window:{AudioContext:Audio},navigator:{mediaDevices:{getUserMedia(){requested++;return new Promise(resolve=>pendingResolve=resolve)}}},addEventListener:noop,requestAnimationFrame:()=>{rafCount++},setInterval:noop,setTimeout:(f,ms)=>{timers.set(++seq,{f,ms});return seq},clearTimeout:id=>timers.delete(id)});
const src=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];vm.runInContext(fs.readFileSync('i18n.js','utf8'),ctx);vm.runInContext(src,ctx);const run=s=>vm.runInContext(s,ctx);const tick=async()=>{await new Promise(resolve=>setImmediate(resolve))};const fire=ms=>{const entry=[...timers].find(([id,t])=>t.ms===ms);assert(entry,`timer ${ms}`);timers.delete(entry[0]);entry[1].f()};
(async()=>{

assert.equal(requested,1,'microphone requested immediately on entry');assert.equal(run('phase'),'requesting');pendingResolve({getTracks:()=>[track],getAudioTracks:()=>[track]});await tick();assert.equal(run('phase'),'calibrating');run('analyser.getFloatTimeDomainData=v=>v.fill(.2)');for(let i=0;i<13;i++)run('sample(.05)');assert.equal(run('phase'),'listening');assert(run('noise')<=.004,'early blowing must not become the ambient baseline');run('cancel();phase="setup";updateUI()');requested=0;stopped=0;reads=0;
const dict=run('window.P157_I18N');const keys=Object.keys(dict['zh-Hant']);for(const lang of ['en','ja']){assert.deepEqual(Object.keys(dict[lang]),keys);for(const key of keys)assert(dict[lang][key]);}
for(const lang of ['zh-Hant','en','ja']){run(`applyLanguage('${lang}')`);assert.equal(run('document.documentElement.lang'),lang);assert.equal(node('#primary').textContent,dict[lang]['播放生日歌']);run(`phase='music';setStatus('生日快樂。好好享受這一刻。播放中，麥克風關閉。');applyLanguage('${lang}')`);assert.equal(node('#status').textContent,dict[lang]['生日快樂。好好享受這一刻。播放中，麥克風關閉。']);assert.equal(requested,0);run('phase="setup"')}
run('applyLanguage("invalid")');assert.equal(run('language'),'zh-Hant');

for(const s of ['spiral','heart','star']){run(`shape='${s}';frame(1000)`)}assert(paints>0);
await run('playSong()');assert.equal(run('phase'),'music');assert.equal(requested,0);assert.equal(run('sample(.05)'),0);assert.equal(reads,0);
// Natural song completion must close music before requesting a microphone.
const song=[...timers].find(([id,t])=>t.ms>10000);assert(song);song[1].f();assert.equal(run('phase'),'settling');assert.equal(run('musicContext'),null);assert.equal(requested,0);fire(800);assert.equal(requested,1);assert.equal(run('phase'),'requesting');pendingResolve({getTracks:()=>[track],getAudioTracks:()=>[track]});await tick();assert.equal(run('phase'),'calibrating');for(let i=0;i<31;i++)run('sample(.05)');assert.equal(run('phase'),'listening');
// Restarting a song releases an already active microphone.
await run('playSong()');assert(stopped>=1);assert.equal(run('analyser'),null);assert.equal(run('phase'),'music');const before=reads;run('sample(.1)');assert.equal(reads,before);
// Cancelling while a microphone permission request is pending releases late streams.
run('wish()');fire(800);assert.equal(requested,2);run('cancel();phase="setup"');const beforeStop=stopped;pendingResolve({getTracks:()=>[track],getAudioTracks:()=>[track]});await tick();assert.equal(stopped,beforeStop+1);assert.equal(run('phase'),'setup');assert.equal(run('analyser'),null);
// Exercise real analyser sampling and the complete animation transition, not only the threshold helper.
for(const lang of ['zh-Hant','en','ja']){
run(`applyLanguage('${lang}');resetFlame();phase='listening';context=new window.AudioContext();stream={getTracks:()=>[{stop(){}}]};analyser=context.createAnalyser();analyser.fftSize=2048;analyser.getFloatTimeDomainData=v=>v.fill(.055);analyser.getByteFrequencyData=v=>v.fill(180);wave=new Float32Array(2048);bins=new Uint8Array(1024);noise=.004;last=0;`);
let stamp=10000;for(let i=0;i<60&&run('lit');i++){run(`frame(${stamp})`);stamp+=50}
assert.equal(run('lit'),false,'flame must extinguish');assert.equal(run('phase'),'done');assert.equal(run('analyser'),null,'mic released');assert(run('confetti.length')>0,'confetti starts');
const smokeBefore=smokePasses,flameBefore=flamePasses,rafBefore=rafCount;
run(`frame(${stamp+300})`);assert(smokePasses>smokeBefore,'smoke rendered');assert.equal(flamePasses,flameBefore,'no flame rendered after extinction');assert(rafCount>rafBefore,'animation continues');
for(let i=0;i<200;i++)run(`frame(${stamp+500+i*50})`);assert.equal(run('confetti.length'),0,'confetti ends');run('resetFlame()');assert.equal(run('lit'),true);assert.equal(run('confetti.length'),0);
}
for(const age of ['8','25','60','100','999']){
node('#age').value=age;
run(`shape='number';birthdayAge='${age}';resetFlame();phase='listening';context=new window.AudioContext();stream={getTracks:()=>[{stop(){}}]};analyser=context.createAnalyser();analyser.fftSize=2048;analyser.getFloatTimeDomainData=v=>v.fill(.055);analyser.getByteFrequencyData=v=>v.fill(180);wave=new Float32Array(2048);bins=new Uint8Array(1024);noise=.004;last=0;`);
let staggered=false;for(let i=0;i<80&&run('lit');i++){run(`frame(${20000+i*50})`);if(run('digitOut.some(x=>x!==null)&&digitOut.some(x=>x===null)')){staggered=true;assert.equal(run('confetti.length'),0,'no celebration before all flames are out')}}
assert.equal(run('lit'),false);assert.equal(run('digitOut.length'),age.length);assert(run('digitOut.every(x=>x!==null)'));if(age.length>1)assert(staggered,'digits go out in sequence');assert(run('confetti.length')>0);run('resetFlame()');assert(run('digitOut.every(x=>x===null)'));
}
for(const bad of ['','0','-1','1.5','1000','1e2']){node('#age').value=bad;run('phase="setup";updateUI()');assert.equal(run('validAge()'),false);assert.equal(node('#primary').disabled,true)}
node('#age').value='25';run('birthdayAge="25";resetFlame();updateUI()');assert.equal(node('#primary').disabled,false);
// Exercise sound-triggered lottery, not voice-age inference.
let lottery=run('startGuess()');await tick();pendingResolve({getTracks:()=>[track],getAudioTracks:()=>[track]});await lottery;assert.equal(run('phase'),'guess-listening');run('analyser.getFloatTimeDomainData=v=>v.fill(0)');for(let i=0;i<20;i++)run('updateGuess(.05)');assert.equal(run('guessResult'),null);assert.equal(run('guessVoiced'),0);
run('analyser.getFloatTimeDomainData=v=>v.fill(.06)');for(let i=0;i<51;i++)run('updateGuess(.05)');assert.equal(run('phase'),'guess-reveal');assert(run('analyser'));assert(run('stream'));assert.equal(run('lit'),true,'speech never blows out candles');const requestsBeforeReveal=requested;fire(1400);assert.equal(run('phase'),'listening');assert.equal(requested,requestsBeforeReveal,'reuse microphone without a second permission request');run('analyser.getFloatTimeDomainData=v=>v.fill(0);analyser.getByteFrequencyData=v=>v.fill(0)');for(let i=0;i<21;i++)run('sample(.05)');assert.equal(run('phase'),'listening');assert.equal(node('#stage-hint').hidden,false);run('analyser.getFloatTimeDomainData=v=>v.fill(.055);analyser.getByteFrequencyData=v=>v.fill(180);last=0');for(let i=0;i<80&&run('lit');i++)run(`frame(${30000+i*50})`);assert.equal(run('lit'),false,'actual blow after lottery must extinguish number candles');assert.equal(run('phase'),'done');const ageResult=run('guessResult');assert(ageResult>=18&&ageResult<=79);assert.equal(run('birthdayAge'),String(ageResult));assert.equal(node('#age').value,String(ageResult));assert.equal(run('shape'),'number');assert.equal(run('digitOut.length'),String(ageResult).length);
lottery=run('startGuess()');await tick();pendingResolve({getTracks:()=>[track],getAudioTracks:()=>[track]});await lottery;run('analyser.getFloatTimeDomainData=v=>v.fill(0)');for(let i=0;i<410;i++)run('updateGuess(.05)');assert.equal(run('phase'),'setup','silence times out');assert.equal(run('guessResult'),null);assert.equal(run('stream'),null);
lottery=run('startGuess()');await tick();run('cancel();phase="setup"');const stops=stopped;pendingResolve({getTracks:()=>[track],getAudioTracks:()=>[track]});await lottery;assert(stopped>stops);assert.equal(run('phase'),'setup');assert.equal(run('analyser'),null);
const originalMedia=ctx.navigator.mediaDevices.getUserMedia;ctx.navigator.mediaDevices.getUserMedia=()=>Promise.reject({name:'NotAllowedError'});await run('startGuess()');assert.equal(run('phase'),'setup','permission denial is non-blocking');assert.equal(run('analyser'),null);ctx.navigator.mediaDevices.getUserMedia=originalMedia;
for(const [width,height] of [[1440,900],[1024,768],[761,600],[760,600],[390,844],[320,568]]){for(const count of [1,2,3]){const geo=run(`stageGeometry(${width},${height},true,${count})`);assert(geo.scale>0);assert(geo.x>geo.panel);assert(geo.x<width);const half=((count-1)*175/2+84)*geo.scale;assert(geo.x-half>=geo.panel);assert(geo.x+half<=width);assert(geo.y-70*geo.scale>=0);assert(geo.y+280*geo.scale<=height);assert.equal(geo.panel===0,width<=760)}}
run('innerWidth=390;setPanel(false)');assert.equal(node('#control-panel').inert,true);run('setPanel(true)');assert.equal(node('#control-panel').inert,false);run('innerWidth=1440;setPanel(false)');assert.equal(node('#control-panel').inert,false);run('innerWidth=390;syncPanel()');assert.equal(node('#control-panel').inert,true);
run('cancel();phase="setup"');const OriginalAudio=ctx.window.AudioContext;
class LockedAudio extends Audio{constructor(){super();this.state='suspended'}resume(){return new Promise(()=>{})}}
ctx.window.AudioContext=LockedAudio;const startup=run('startMic(operation)');pendingResolve({getTracks:()=>[track],getAudioTracks:()=>[track]});await startup;assert.equal(run('phase'),'audio-locked','locked audio must not hang on resume');assert.equal(node('#activate-mic').hidden,false);run('context.resume=()=>{context.state="running";return Promise.resolve()}');const beforeUnlock=requested;await run('activateMic()');assert.equal(run('phase'),'listening');assert.equal(requested,beforeUnlock);run('cancel();phase="setup"');ctx.window.AudioContext=OriginalAudio;
console.log('PASS: automatic entry, calibration does not absorb early blowing, actual post-lottery blow extinguishes flames, suspended mobile audio has a one-tap recovery without new microphone request.');
console.log('PASS: desktop/mobile candle bounds for 1–3 digits; sidebar focus isolation and reopen behavior.');
console.log('PASS: automatic guess-to-calibration-to-blow flow reuses microphone without extra clicks or permission requests.');
console.log('PASS: sound triggers random age only after enough input; silence times out; cancelled and denied requests release resources; voice cannot extinguish candles during the lottery.');
console.log('PASS: ages 8,25,60,100,999 render and extinguish in sequence; celebration waits for all digits; relighting resets every wick; invalid ages cannot start.');
console.log('PASS: full real-frame extinction, smoke, continued animation, confetti cleanup and relight in three languages.');
console.log('PASS: complete three-language dictionary, live state translation and invalid-language fallback; three shapes render; music never samples microphone; natural song end waits before microphone access; replay releases microphone; cancelled requests release late streams.');
})().catch(e=>{console.error(e);process.exitCode=1});







