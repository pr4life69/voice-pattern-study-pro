/* Display-only gauges: scales are visual references, not diagnostic thresholds. */
(()=>{
const defs=[
['rms','Audio RMS level','dBFS',-80,0,'Average digital signal level over a short window. 0 dBFS is digital full scale; quieter sounds have negative values. Not room loudness in dB SPL.'],
['peak','Audio peak','dBFS',-80,0,'Highest absolute sample in the current window, expressed in dBFS. Near 0 can indicate a signal close to digital clipping.'],
['pitch','Estimated pitch','Hz',65,350,'Approximate fundamental frequency of voiced sound. The estimator searches 65–350 Hz and can be wrong or unavailable.'],
['variation','Pitch variation','Hz',0,100,'Standard deviation of recent estimated pitches. Larger values mean more spread, not a particular emotion.'],
['brightness','Spectral brightness','Hz',0,6000,'Frequency-weighted center of the browser spectrum. Microphone and background noise affect it.'],
['rate','Speaking rate','wpm',0,250,'Recognized words divided by elapsed recognition time. Requires speech recognition; includes pauses.'],
['eye','Eye opening','ratio',0,0.5,'Average vertical eye opening divided by eye width. Head angle and landmark errors affect it.'],
['mouth','Mouth opening','ratio',0,1,'Vertical lip separation divided by mouth width. Speech naturally changes this ratio.'],
['head','Face position change','% frame',0,5,'Nose displacement between successive samples as a percentage of normalized frame dimensions. Camera movement also changes it.'],
['brow','Brow-to-eye distance','ratio',0,0.5,'Average distance from brow landmarks to upper eyelids divided by eye width. Approximate; pose and camera angle matter.'],
['blink','Eye closure transitions','count',0,30,'Counts transitions below a fixed eye-opening threshold. Not a validated blink count; can miss or overcount.']
];
const nodes={};const $=id=>document.getElementById(id);const host=$('gaugeGrid');
for(const [id,name,unit,min,max,help] of defs){const card=document.createElement('div');card.className='gauge-card';card.innerHTML=`<div class="gauge-name">${name}</div><div class="gauge-dial" id="dial-${id}" style="--dial-color:${['eye','mouth','head','brow','blink'].includes(id)?'#9b83ff':'#43d9e8'}"><div class="gauge-needle" id="needle-${id}"></div><div class="gauge-hub"></div><div class="gauge-dial-center"><div class="gauge-value" id="g-${id}">—</div><div class="gauge-unit">${unit}</div></div></div><div class="gauge-state" id="state-${id}">WAITING FOR DATA</div><div class="gauge-scale"><span>${min}</span><span>${max}</span></div><details><summary>How it works</summary><p>${help}</p></details>`;host.append(card);nodes[id]={value:$('g-'+id),dial:$('dial-'+id),needle:$('needle-'+id),state:$('state-'+id),card,unit,min,max};}
function set(id,v){const n=nodes[id];if(!n)return;if(v===null||!Number.isFinite(v)){n.value.textContent='—';n.dial.style.setProperty('--dial-pct','0%');n.needle.style.transform='rotate(-135deg)';n.state.textContent='WAITING FOR DATA';n.card.classList.remove('is-live');return;}const pct=Math.max(0,Math.min(1,(v-n.min)/(n.max-n.min)));const shown=(id==='eye'||id==='mouth'||id==='brow'||id==='head'?v.toFixed(2):Math.round(v));n.value.textContent=shown;n.dial.style.setProperty('--dial-pct',(pct*75)+'%');n.needle.style.transform=`rotate(${-135+pct*270}deg)`;n.state.textContent='LIVE MEASUREMENT';n.card.classList.add('is-live');}
let lastAudio=0,lastFace=0;
window.vpsGauges={audio(floats,pitch,variation,centroid,rate){const now=performance.now();if(now-lastAudio<100)return;lastAudio=now;let sum=0,peak=0;for(const x of floats){sum+=x*x;peak=Math.max(peak,Math.abs(x));}const db=x=>x>0?Math.max(-80,20*Math.log10(x)):-80;set('rms',db(Math.sqrt(sum/floats.length)));set('peak',db(peak));set('pitch',pitch);set('variation',variation);set('brightness',centroid||null);set('rate',rate);},face(eye,mouth,movement,brow,blink){lastFace=performance.now();set('eye',eye);set('mouth',mouth);set('head',movement*100);set('brow',brow);set('blink',blink);},clearFace(){for(const id of ['eye','mouth','head','brow','blink'])set(id,null);},reset(){for(const id of Object.keys(nodes))set(id,null);}};
})();
