(()=>{
'use strict';
const $=id=>document.getElementById(id);
const levels=[
{name:'THE CALIBRATION HOLD',eyebrow:'LEVEL 01 / TRAINING DECK',time:90,targets:[5,5,3],values:[[1,2,3],[1,2,3],[1,2,3]],hazard:false,guide:'Tap a bead to slide it onto or off the rail. Select a glowing bead and use the arrow controls (or ← / →) to move it one position. Match all gold ledger sums, then lock.'},
{name:'THE CANNON GAUNTLET',eyebrow:'LEVEL 02 / LOWER GUN DECK',time:105,targets:[7,5,7],values:[[1,2,3,4],[1,2,3],[2,3,4]],hazard:true,guide:'Tap beads on or off to balance each sum. Slide selected beads with ← / →. Toggle the mirror switch to rotate panels 45°. Lock all three columns before the cannon ballast breaks stability.'}
];
let levelIndex=0,beads=[],selected={col:0,index:0},remaining=0,stability=100,timerId=null,started=false,finished=false,lastWon=false,mirror=false,cannonTick=0,sound=true,audioCtx=null;
function setupLevel(index){
clearInterval(timerId);levelIndex=index;const cfg=levels[index];beads=cfg.values.map(row=>row.map(()=>false));
selected={col:0,index:0};remaining=cfg.time;stability=100;mirror=false;cannonTick=0;finished=false;started=true;
$('intro').classList.add('hidden');$('result').classList.add('hidden');$('game').classList.remove('hidden');
$('levelEyebrow').textContent=cfg.eyebrow;$('levelTitle').textContent=cfg.name;$('instruction').textContent=cfg.guide;$('stage').textContent=String(index+1).padStart(2,'0')+'—02';
$('hazardText').textContent=index?'CANNON BALLAST: rolling across the gun deck. Avoid unstable timing.':'The hold is calm. Use this time to learn the rigging.';$('mirrorBtn').classList.toggle('hidden',!cfg.hazard);$('cannonBallast').parentElement.classList.toggle('hidden',!cfg.hazard);$('cannonBallast').style.left='8%';
render();timerId=setInterval(tick,1000);
}
function value(col,i){return levels[levelIndex].values[col][i];}
function total(col){return beads[col].reduce((sum,on,i)=>sum+(on?value(col,i):0),0);}
function matches(){return levels[levelIndex].targets.map((t,c)=>total(c)===t);}
function render(){
const cfg=levels[levelIndex];$('abacus').innerHTML=cfg.values.map((row,c)=>'<div class="column '+(selected.col===c?'active-col':'')+(cfg.hazard&&mirror?' mirror':'')+'" data-col="'+c+'"><div class="column-title">COLUMN '+String.fromCharCode(65+c)+'</div><div class="column-sum">'+total(c)+'</div><div class="rail"><div class="beads">'+row.map((v,i)=>'<button class="bead '+(beads[c][i]?'':'off')+' '+(selected.col===c&&selected.index===i?'selected':'')+'" data-col="'+c+'" data-index="'+i+'" aria-label="Column '+(c+1)+' bead position '+(i+1)+' value '+v+'" aria-pressed="'+(beads[c][i]?'true':'false')+'">'+v+'</button>').join('')+'</div></div><div class="column-foot">RIGGING RAIL</div></div>').join('');
$('targets').innerHTML=cfg.targets.map((t,c)=>'<div class="target-row '+(total(c)===t?'done':'')+'"><span>LEDGER '+String.fromCharCode(65+c)+'</span><strong>'+total(c)+' / '+t+(total(c)===t?' ✓':'')+'</strong></div>').join('');
$('timer').textContent=String(Math.floor(remaining/60)).padStart(2,'0')+':'+String(remaining%60).padStart(2,'0');$('timer').classList.toggle('urgent',remaining<=20);$('stability').textContent=stability+'%';$('progress').textContent=matches().filter(Boolean).length+' / 3';
$('selectedReadout').textContent='COLUMN '+String.fromCharCode(65+selected.col)+' · BEAD '+(selected.index+1);$('beadValue').textContent='VALUE '+value(selected.col,selected.index);
$('hazardBar').style.width=stability+'%';$('hazardBar').style.background=stability<35?'var(--red)':stability<65?'var(--gold)':'var(--green)';
}
function move(delta){
if(!started||finished)return;const c=selected.col,i=selected.index,n=i+delta;
if(n<0||n>=beads[c].length)return;
if(beads[c][i]){
if(beads[c][n]){$('instruction').textContent='That rail position is occupied. Choose an empty slot or toggle this bead off.';return;}
beads[c][i]=false;beads[c][n]=true;
}
selected.index=n;playTone(270+value(c,n)*60);render();
}
function select(c,i){if(finished)return;selected={col:c,index:i};beads[c][i]=!beads[c][i];$('instruction').textContent=beads[c][i]?'Bead slid onto the rail. Its value is now counted in this column.':'Bead slid off the rail. The column sum has decreased.';render();playTone(180);}
function tick(){
if(finished||document.hidden)return;remaining--;if(levelIndex===1){cannonTick++;$('cannonBallast').style.left=(8+(cannonTick*13)%84)+'%';if(cannonTick%7===0){stability=Math.max(0,stability-7);$('hazardText').textContent='CANNON BALLAST SHIFT! Stability dropping — finish the ledger!';}if(cannonTick%11===0){mirror=!mirror;$('hazardText').textContent=mirror?'MIRROR PANELS ROTATED 45° — the rails are shifting!':'Mirrors return to alignment. Keep balancing!';$('abacus').classList.toggle('mirrors-turned',mirror);render();}}
else if(remaining%15===0){$('hazardText').textContent='The tide is rising. Keep your sums aligned.';}
if(remaining<=0||stability<=0){end(false);return;}render();
}
function lock(){
if(!started||finished)return;const result=matches();if(result.every(Boolean)){playTone(660);end(true);}else{stability=Math.max(0,stability-12);$('instruction').textContent='LEDGER REJECTED — '+result.map((ok,i)=>ok?'Column '+String.fromCharCode(65+i)+' ✓':'Column '+String.fromCharCode(65+i)+' needs '+levels[levelIndex].targets[i]).filter(x=>!x.startsWith('Column')||!x.endsWith('✓')).join(' · ')+'. Adjust the beads and try again.';playTone(105);render();if(stability<=0)end(false);}
}
function end(win){finished=true;lastWon=win;clearInterval(timerId);let record='';if(win){const elapsed=levels[levelIndex].time-remaining;try{const key='galleon-abacus-best-'+levelIndex;const old=Number(localStorage.getItem(key)||0);if(!old||elapsed<old){localStorage.setItem(key,String(elapsed));record=' New best time: '+elapsed+' seconds!';}else{record=' Best time: '+old+' seconds.';}}catch(e){record=' Run completed in '+elapsed+' seconds.';}}$('game').classList.add('hidden');$('result').classList.remove('hidden');$('resultEyebrow').textContent=win?'✦ LEDGER SEALED ✦':'✦ EXPEDITION LOST ✦';$('resultTitle').textContent=win?(levelIndex===0?'THE HOLD IS BALANCED':'THE GALLEON IS STABLE'):'THE DECK HAS FALLEN';$('resultText').textContent=(win?(levelIndex===0?'Excellent work, quartermaster. The training ledger is sealed. The lower gun deck awaits.':'You mastered the rigging, survived the rolling cannons, and balanced the final ledger. The galleon is yours.'):'The ledger timer expired or the deck lost stability. Return to the rigging and try again.')+record;$('nextBtn').textContent=win?(levelIndex===0?'DESCEND TO LOWER DECK →':'VOYAGE COMPLETE ✓'):'TRY AGAIN →';$('nextBtn').style.display=win&&levelIndex===1?'none':'';$('againBtn').textContent='↻ RESTART LEVEL';}
function playTone(freq){if(!sound)return;try{audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.frequency.value=freq;o.type='sine';g.gain.setValueAtTime(.045,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+.12);o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+.12);}catch(e){}}
$('startBtn').addEventListener('click',()=>setupLevel(0));$('restartBtn').addEventListener('click',()=>setupLevel(levelIndex));$('againBtn').addEventListener('click',()=>setupLevel(levelIndex));$('nextBtn').addEventListener('click',()=>{if(!lastWon){setupLevel(levelIndex);}else if(levelIndex===0){setupLevel(1);}});$('lockBtn').addEventListener('click',lock);$('leftBtn').addEventListener('click',()=>move(-1));$('rightBtn').addEventListener('click',()=>move(1));
$('abacus').addEventListener('click',e=>{const bead=e.target.closest('.bead');if(bead)select(Number(bead.dataset.col),Number(bead.dataset.index));else{const col=e.target.closest('.column');if(col){selected={col:Number(col.dataset.col),index:0};render();}}});
$('mirrorBtn').addEventListener('click',()=>{if(levelIndex!==1||finished)return;mirror=!mirror;$('hazardText').textContent=mirror?'MIRROR PANELS ROTATED 45° — the reflected rigging has shifted!':'Mirror panels returned to their original alignment.';$('abacus').classList.toggle('mirrors-turned',mirror);render();playTone(430);});
$('soundBtn').addEventListener('click',()=>{sound=!sound;$('soundLabel').textContent=sound?'SOUND ON':'SOUND OFF';$('soundBtn').textContent=sound?'♫':'♪';});
document.addEventListener('keydown',e=>{if(!started||finished)return;if(e.key==='ArrowLeft'){e.preventDefault();move(-1);}if(e.key==='ArrowRight'){e.preventDefault();move(1);}if(e.key==='Enter')lock();if(e.key.toLowerCase()==='r')setupLevel(levelIndex);if(e.key==='1'||e.key==='2'||e.key==='3'){selected.col=Number(e.key)-1;selected.index=0;render();}});

const oceanCanvas=$('oceanCanvas'),oceanCtx=oceanCanvas.getContext('2d');let oceanW=0,oceanH=0,oceanFrame=0;
const bubbles=Array.from({length:34},(_,i)=>({x:(i*97)%1200,y:(i*53)%900,r:1+(i%4),speed:.18+(i%5)*.07,phase:i}));
function resizeOcean(){const dpr=Math.min(window.devicePixelRatio||1,2);oceanW=window.innerWidth;oceanH=window.innerHeight;oceanCanvas.width=Math.floor(oceanW*dpr);oceanCanvas.height=Math.floor(oceanH*dpr);oceanCtx.setTransform(dpr,0,0,dpr,0,0);}
function paintOcean(){
 if(!oceanCtx)return;oceanFrame+=.006;oceanCtx.clearRect(0,0,oceanW,oceanH);
 for(let layer=0;layer<3;layer++){oceanCtx.beginPath();const base=oceanH*(.73+layer*.075);oceanCtx.moveTo(0,base);for(let x=0;x<=oceanW+12;x+=12){const y=base+Math.sin(x*.009+oceanFrame*(1+layer*.2)+layer)*7+Math.sin(x*.021-oceanFrame*.7)*3;oceanCtx.lineTo(x,y);}oceanCtx.lineTo(oceanW,oceanH);oceanCtx.lineTo(0,oceanH);oceanCtx.closePath();oceanCtx.fillStyle=['rgba(23,75,87,.22)','rgba(16,55,68,.24)','rgba(7,33,48,.35)'][layer];oceanCtx.fill();}
 const shipX=oceanW*.76,shipY=oceanH*.82;oceanCtx.save();oceanCtx.translate(shipX,shipY);oceanCtx.strokeStyle='rgba(202,164,100,.22)';oceanCtx.fillStyle='rgba(5,20,29,.35)';oceanCtx.lineWidth=2;oceanCtx.beginPath();oceanCtx.moveTo(-100,0);oceanCtx.lineTo(85,0);oceanCtx.lineTo(60,28);oceanCtx.lineTo(-65,28);oceanCtx.closePath();oceanCtx.fill();oceanCtx.stroke();oceanCtx.beginPath();oceanCtx.moveTo(-12,0);oceanCtx.lineTo(-12,-90);oceanCtx.moveTo(28,0);oceanCtx.lineTo(28,-65);oceanCtx.moveTo(-12,-84);oceanCtx.lineTo(48,-25);oceanCtx.moveTo(28,-60);oceanCtx.lineTo(-24,-18);oceanCtx.stroke();oceanCtx.restore();
 bubbles.forEach(b=>{b.y-=b.speed;if(b.y<-10)b.y=oceanH+10;oceanCtx.beginPath();oceanCtx.arc((b.x+Math.sin(oceanFrame+b.phase)*12)%(oceanW+1),b.y,b.r,0,Math.PI*2);oceanCtx.strokeStyle='rgba(158,205,196,.3)';oceanCtx.lineWidth=1;oceanCtx.stroke();});
 requestAnimationFrame(paintOcean);
}
window.addEventListener('resize',resizeOcean,{passive:true});resizeOcean();requestAnimationFrame(paintOcean);

})();