// Lighthouse Typing Trainer - game logic, rendering, sound, stats
// Author: lowkey-daxos
// License: MIT
(() => {
'use strict';
const ALL=[...new Set([...W1,...W2,...W3,...W4])];
const DIFF={easy:[4,6],medium:[6,8],hard:[8,10],expert:[10,30]};
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const $=id=>document.getElementById(id);
const cv=$('cv'),cx=cv.getContext('2d'),stage=$('stage'),inp=$('inp');
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const Z=()=>({ok:0,bad:0,time:0,rounds:0,words:0,sents:0,bestWpm:0,best:0,bestS:0});
let sv={snd:true,vol:.5,mode:'words',diff:'medium',tot:Z()};
// saved settings + all-time stats live only in this browser's localStorage
try{const o=JSON.parse(localStorage.getItem('lighthouse-typing')||'{}');Object.assign(sv,o);sv.tot=Object.assign(Z(),o.tot);if(!DIFF[sv.diff])sv.diff='medium';sv.vol=Math.min(1,Math.max(0,+sv.vol));if(isNaN(sv.vol))sv.vol=.5;if(sv.mode!=='sent')sv.mode='words'}catch(e){}
const store=()=>{try{localStorage.setItem('lighthouse-typing',JSON.stringify(sv))}catch(e){}};
let Wd=0,Hd=0,dpr=1,bg=null,t=0,last=0,running=false,paused=false;
let G={n:1,lit:[1,1,1,1,1],score:0,ok:0,bad:0,chars:0,time:0,cleared:0,total:1},carry=0;
let ac;
const FONT="system-ui,-apple-system,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif";
function tone(f1,f2,d,type='sine',v=.08){if(!sv.snd||sv.vol<=0)return;v*=sv.vol*2;try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f1,ac.currentTime);o.frequency.exponentialRampToValueAtTime(f2,ac.currentTime+d);g.gain.setValueAtTime(v,ac.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}

const LH=()=>({x:Wd*.11,top:Hd*.30,base:Hd*.66});
const houseX=i=>Wd*(.46+i*.115);
const groundY=()=>Hd*.80;
function resize(){
 dpr=Math.min(2,devicePixelRatio||1);Wd=stage.clientWidth;Hd=stage.clientHeight;
 cv.width=Wd*dpr;cv.height=Hd*dpr;bg=paintBg();
}
// the static background is painted once and cached, only resize repaints it
function paintBg(){
 const c=document.createElement('canvas');c.width=Wd*dpr;c.height=Hd*dpr;const x=c.getContext('2d');x.scale(dpr,dpr);
 let g=x.createLinearGradient(0,0,0,Hd);g.addColorStop(0,'#0b1a24');g.addColorStop(.55,'#1d3b4a');g.addColorStop(.75,'#2c5262');x.fillStyle=g;x.fillRect(0,0,Wd,Hd);
 g=x.createRadialGradient(Wd*.78,Hd*.18,4,Wd*.78,Hd*.18,Hd*.25);g.addColorStop(0,'#dfeef0');g.addColorStop(.12,'#b9d2d6');g.addColorStop(.13,'#7fa5ae55');g.addColorStop(1,'#7fa5ae00');x.fillStyle=g;x.fillRect(0,0,Wd,Hd);
 x.fillStyle='#cfe6ea';for(let i=0;i<90;i++){const sx=(i*137.5%1)*Wd,sy=((i*71.3)%97)/97*Hd*.5;x.globalAlpha=.25+((i*13)%7)/14;x.fillRect((i*97.13)%Wd,sy,1.4,1.4)}x.globalAlpha=1;
 for(let l=0;l<3;l++){x.fillStyle=['#0f2430','#15303d','#1b3a48'][l];for(let i=0;i<9;i++){const cxp=(i/8)*Wd*1.2-Wd*.1+(l*53%40),cy=Hd*(.06+l*.07);x.beginPath();x.ellipse(cxp,cy,Wd*.12,Hd*.05,0,0,7);x.fill()}}
 x.fillStyle='#1a3644';x.beginPath();x.moveTo(Wd*.3,groundY());for(let i=0;i<=20;i++){x.lineTo(Wd*(.3+i*.035),groundY()-Hd*(.06+.05*Math.sin(i*.9)))}x.lineTo(Wd,groundY());x.fill();
 x.fillStyle='#132a35';x.beginPath();x.moveTo(Wd*.36,Hd);x.lineTo(Wd*.38,groundY()+2);x.lineTo(Wd,groundY()-6);x.lineTo(Wd,Hd);x.fill();
 const L=LH();
 x.fillStyle='#0d1f28';x.beginPath();x.moveTo(0,Hd);x.lineTo(0,L.base-6);x.lineTo(L.x-Wd*.06,L.base-10);x.lineTo(L.x+Wd*.07,L.base);x.lineTo(L.x+Wd*.13,L.base+Hd*.08);x.lineTo(Wd*.27,Hd*.86);x.lineTo(Wd*.3,Hd);x.fill();
 x.strokeStyle='#2a4855';x.lineWidth=2;x.beginPath();x.moveTo(0,L.base-6);x.lineTo(L.x-Wd*.06,L.base-10);x.lineTo(L.x+Wd*.07,L.base);x.stroke();
 const tw=Math.max(26,Wd*.035),bw=tw*1.45,h=L.base-L.top;
 const tower=(col,y0,y1)=>{const k0=(y0-L.top)/h,k1=(y1-L.top)/h,w0=tw+(bw-tw)*k0,w1=tw+(bw-tw)*k1;x.fillStyle=col;x.beginPath();x.moveTo(L.x-w0/2,y0);x.lineTo(L.x+w0/2,y0);x.lineTo(L.x+w1/2,y1);x.lineTo(L.x-w1/2,y1);x.fill()};
 for(let i=0;i<5;i++){const y0=L.top+h*i/5,y1=L.top+h*(i+1)/5;tower(i%2?'#b8433a':'#e3e9e6',y0,y1)}
 g=x.createLinearGradient(L.x-bw/2,0,L.x+bw/2,0);g.addColorStop(0,'#00000000');g.addColorStop(.55,'#00000000');g.addColorStop(1,'#0000005a');x.fillStyle=g;x.fillRect(L.x-bw/2,L.top,bw,h);
 x.fillStyle='#24343b';x.fillRect(L.x-tw*.75,L.top-4,tw*1.5,6);
 x.fillStyle='#1c2a30';x.fillRect(L.x-tw*.55,L.top-tw*1.05,tw*1.1,tw);
 x.beginPath();x.moveTo(L.x-tw*.7,L.top-tw*1.05);x.lineTo(L.x,L.top-tw*1.6);x.lineTo(L.x+tw*.7,L.top-tw*1.05);x.fillStyle='#b8433a';x.fill();
 x.fillStyle='#0f1a1e';x.fillRect(L.x-4,L.top+h*.45,8,12);
 return c;
}
function drawHouse(i,lit){
 const hx=houseX(i),gy=groundY()-4-i*1.2,w=Math.max(30,Wd*.05),h=w*.7;
 cx.fillStyle=lit?'#c7d1d1':'#56656a';cx.fillRect(hx-w/2,gy-h,w,h);
 cx.fillStyle='#00000030';cx.fillRect(hx+w*.1,gy-h,w*.4,h);
 cx.fillStyle=lit?'#8a3a31':'#3d2c2b';cx.beginPath();cx.moveTo(hx-w*.62,gy-h);cx.lineTo(hx,gy-h-w*.5);cx.lineTo(hx+w*.62,gy-h);cx.fill();
 cx.fillStyle=lit?'#ffcf6e':'#1d2a2f';const ww=w*.2;cx.fillRect(hx-w*.32,gy-h*.68,ww,ww);cx.fillRect(hx+w*.12,gy-h*.68,ww,ww);
 if(lit){const g=cx.createRadialGradient(hx,gy-h*.5,2,hx,gy-h*.5,w*1.1);g.addColorStop(0,'#ffcf6e33');g.addColorStop(1,'#ffcf6e00');cx.fillStyle=g;cx.fillRect(hx-w*1.2,gy-h*1.6,w*2.4,w*2)}
}
function drawSea(){
 const top=Hd*.84;let g=cx.createLinearGradient(0,top,0,Hd);g.addColorStop(0,'#16394a');g.addColorStop(1,'#071820');cx.fillStyle=g;
 cx.beginPath();cx.moveTo(0,Hd);for(let x=0;x<=Wd;x+=12)cx.lineTo(x,top+Math.sin(x*.02+t*1.4)*4+Math.sin(x*.05-t*2)*2);cx.lineTo(Wd,Hd);cx.fill();
 cx.strokeStyle='#5c8f9e55';cx.lineWidth=1.5;for(let r=1;r<4;r++){cx.beginPath();for(let x=0;x<=Wd;x+=14){const y=top+r*Hd*.04+Math.sin(x*.03+t*(1+r*.3)+r)*3;x?cx.lineTo(x,y):cx.moveTo(x,y)}cx.stroke()}
 const L=LH();g=cx.createLinearGradient(0,top,0,Hd);g.addColorStop(0,'#f2fbff40');g.addColorStop(1,'#f2fbff00');cx.fillStyle=g;cx.fillRect(L.x-14+Math.sin(t*3)*3,top,28,Hd-top);
}
function beam(ang,len,alpha,wid){
 const L=LH(),ox=L.x,oy=L.top-Math.max(26,Wd*.035)*.55;
 cx.save();cx.translate(ox,oy);cx.rotate(ang);
 const g=cx.createLinearGradient(0,0,len,0);g.addColorStop(0,`rgba(242,251,255,${alpha})`);g.addColorStop(1,'rgba(242,251,255,0)');
 cx.fillStyle=g;cx.beginPath();cx.moveTo(0,-3);cx.lineTo(len,-wid);cx.lineTo(len,wid);cx.lineTo(0,3);cx.fill();cx.restore();
 const r=cx.createRadialGradient(ox,oy,1,ox,oy,26);r.addColorStop(0,'#ffffff');r.addColorStop(.3,'#f2fbffaa');r.addColorStop(1,'#f2fbff00');cx.fillStyle=r;cx.fillRect(ox-30,oy-30,60,60);
 return [ox,oy];
}
function drawWord(w){
 const s=Math.max(.75,Math.min(1.1,Wd/900));
 const g=cx.createLinearGradient(w.x,w.y,w.x-w.vx*.9,w.y-w.vy*.9);g.addColorStop(0,'#ff7657cc');g.addColorStop(1,'#ff765700');
 cx.strokeStyle=g;cx.lineWidth=6*s;cx.lineCap='round';cx.beginPath();cx.moveTo(w.x,w.y);cx.lineTo(w.x-w.vx*.9,w.y-w.vy*.9);cx.stroke();
 const r=cx.createRadialGradient(w.x,w.y,1,w.x,w.y,18*s);r.addColorStop(0,'#fff3ec');r.addColorStop(.35,'#ff9b7e');r.addColorStop(1,'#ff765700');cx.fillStyle=r;cx.beginPath();cx.arc(w.x,w.y,18*s,0,7);cx.fill();
 cx.font=`700 ${Math.round(18*s)}px ${FONT}`;
 const tw=cx.measureText(w.t).width,pw=tw+20,ph=28*s,px=Math.min(Math.max(w.x-pw/2,6),Wd-pw-6),py=w.y+16*s;
 cx.fillStyle=w===G.tgt?'#f2fbffee':'#08161ecc';cx.strokeStyle=w===G.tgt?'#ffffff':'#ff765788';cx.lineWidth=1.5;
 cx.beginPath();cx.roundRect(px,py,pw,ph,ph/2);cx.fill();cx.stroke();
 const done=w.t.slice(0,w.k);cx.textBaseline='middle';
 cx.fillStyle=w===G.tgt?'#b8433a':'#ff9b7e';cx.fillText(done,px+10,py+ph/2+1);
 cx.fillStyle=w===G.tgt?'#08161e':'#e9f1f2';cx.fillText(w.t.slice(w.k),px+10+cx.measureText(done).width,py+ph/2+1);
}
function frame(now){
 const dt=Math.min(.05,(now-last)/1000||0);last=now;
 if(running&&!paused){t+=dt;update(dt)}else if(!RM)t+=dt*.4;
 cx.setTransform(dpr,0,0,dpr,0,0);
 if(bg)cx.drawImage(bg,0,0,Wd,Hd);
 const L=LH();
 if(G.tgt){const a=Math.atan2(G.tgt.y-(L.top-20),G.tgt.x-L.x);beam(a,Math.hypot(Wd,Hd),.5,26)}
 else beam(Math.sin(t*.6)*.5-.15,Wd*.9,.28,46);
 for(let i=0;i<5;i++)drawHouse(i,G.lit?G.lit[i]:true);
 drawSea();
 cx.strokeStyle='#9cc3cc33';cx.lineWidth=1;cx.beginPath();for(let i=0;i<70;i++){const x=((i*97.3+t*60)%(Wd+40))-20,y=((i*53.7+t*520)%(Hd+40))-20;cx.moveTo(x,y);cx.lineTo(x-5,y+14)}cx.stroke();
 if(G.words)for(const w of G.words)drawWord(w);
 if(G.fx)for(const f of G.fx){cx.globalAlpha=Math.max(0,f.l);if(f.ray){cx.strokeStyle='#ffffff';cx.lineWidth=4*f.l;cx.beginPath();cx.moveTo(f.x0,f.y0);cx.lineTo(f.x,f.y);cx.stroke()}else{cx.fillStyle=f.c;cx.beginPath();cx.arc(f.x,f.y,f.r*f.l+.5,0,7);cx.fill()}}
 cx.globalAlpha=1;
 if(G.flash>0){cx.fillStyle=`rgba(255,118,87,${G.flash*.35})`;cx.fillRect(0,0,Wd,Hd)}
 requestAnimationFrame(frame);
}
// G holds the current round, ses is this session's stats, sv.tot is all-time
const ses=Z(),fmt=n=>n.toLocaleString('en-US');
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const POOL={};for(const k in DIFF)POOL[k]=ALL.filter(w=>w.length>=DIFF[k][0]&&w.length<=DIFF[k][1]);
const SPD={easy:.8,medium:1,hard:1.1,expert:1.2};
const DL={easy:'Easy',medium:'Medium',hard:'Hard',expert:'Expert'};
const WH={easy:'Short words, 4–6 letters. Slower stars.',medium:'Medium words, 6–8 letters.',hard:'Longer words, 8–10 letters. Faster stars.',expert:'Very long words, 10+ letters. Fastest stars.'};
const SH={easy:'Short lowercase sentences, no punctuation.',medium:'Capital letters, commas and full stops.',hard:'Long sentences with quotes and more punctuation.',expert:'Long sentences with digits and symbols.'};
let sel={mode:'words',diff:'medium'};
const hint=()=>(sel.mode==='sent'?SH:WH)[sel.diff];
const dur=s=>s<60?Math.round(s)+' s':s<3600?Math.floor(s/60)+' min '+Math.round(s%60)+' s':Math.floor(s/3600)+' h '+Math.floor(s%3600/60)+' min';
// one entry point for typed chars, picks the handler by mode
const kk=ch=>G.mode==='sent'?skey(ch):key(ch);

function start(n){
 const sent=sv.mode==='sent',b={n,lit:[1,1,1,1,1],words:[],fx:[],tgt:null,spawned:0,cleared:0,timer:.6,score:0,ok:0,bad:0,chars:0,time:0,flash:0,combo:0,mode:sv.mode,started:!sent};
 if(sent){const L=SENT[sv.diff].map(s=>[Math.random(),s]).sort((a,b)=>a[0]-b[0]).slice(0,5).map(x=>x[1]);G=Object.assign(b,{n:1,total:L.length,list:L,idx:0,pos:0,err:0})}
 else G=Object.assign(b,{total:Math.min(40,12+n*4),every:Math.max(.55,2.5-n*.25),speed:(24+n*7)*(Hd/560)*SPD[sv.diff],score:n>1?carry:0});
 running=true;paused=false;$('pause').textContent='Pause';hideOv();inp.value='';
 inp.placeholder=sent?'Type the sentence above…':'Start typing a word…';inp.focus({preventScroll:true});hud();rs();
}
function rs(){
 const el=$('sent');if(!G.list||!running){el.hidden=true;return}
 const s=G.list[G.idx],p=G.pos;el.hidden=false;
 el.innerHTML=`<div class="sn">Sentence ${G.idx+1} of ${G.total}</div><div class="sx"><span class="d">${esc(s.slice(0,p))}</span><span class="c${G.err?' x':''}">${esc(s[p])}</span>${esc(s.slice(p+1))}</div>`;
}
// words fly in a straight line towards one of the houses that still has its light on
function spawn(){
 const P=POOL[sv.diff],act=new Set(G.words.map(w=>w.n[0]));let t0,tries=0;
 do{t0=P[Math.random()*P.length|0];tries++}while((act.has(norm(t0)[0])||G.words.some(w=>w.t===t0))&&tries<30);
 const litIdx=G.lit.map((l,i)=>l?i:-1).filter(i=>i>=0),hi=litIdx[Math.random()*litIdx.length|0];
 const sx=Wd*(.25+Math.random()*.7),tx=houseX(hi),ty=groundY()-Wd*.05;
 const dist=Math.hypot(tx-sx,ty+20),sp=G.speed*(.85+Math.random()*.3)*(1+Math.min(.5,(G.n>6?G.n-6:0)*.05));
 G.words.push({t:t0,n:norm(t0),k:0,x:sx,y:-20,vx:(tx-sx)/dist*sp,vy:(ty+20)/dist*sp,h:hi});G.spawned++;
}
function update(dt){
 G.flash=Math.max(0,G.flash-dt*2);
 if(G.started){G.time+=dt;ses.time+=dt;sv.tot.time+=dt}
 for(const f of G.fx){f.l-=dt*(f.ray?3:1.4);if(!f.ray){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=120*dt}}
 G.fx=G.fx.filter(f=>f.l>0);
 if((G.time*4|0)!==G._h){G._h=G.time*4|0;hud()}
 if(G.mode==='sent')return;
 G.timer-=dt;if(G.spawned<G.total&&(G.timer<=0||G.words.length===0)){spawn();G.timer=G.every*(.8+Math.random()*.4)}
 for(const w of G.words){w.x+=w.vx*dt;w.y+=w.vy*dt}
 for(const w of [...G.words])if(w.y>=groundY()-Wd*.05){
  G.words.splice(G.words.indexOf(w),1);if(G.tgt===w)G.tgt=null,inp.value='';
  G.lit[w.h]=0;G.flash=1;G.combo=0;G.cleared++;tone(160,40,.5,'triangle',.18);burst(w.x,w.y,'#ff7657',30);hud();
  if(!G.lit.some(Boolean))return lose();
 }
 if(G.spawned>=G.total&&G.words.length===0)win();
}
function burst(x,y,c,n){for(let i=0;i<n;i++){const a=Math.random()*7,s=40+Math.random()*180;G.fx.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-60,r:2+Math.random()*3,l:1,c:Math.random()<.5?c:'#fff3ec'})}}
function hit(){G.ok++;G.chars++;ses.ok++;sv.tot.ok++}
// a wrong key only counts as a mistake, it never resets the word you're typing
function key(ch){
 if(!running||paused)return;
 const c=norm(ch);if(!/^[a-z]$/.test(c))return;
 if(!G.tgt){const cand=G.words.filter(w=>w.n[0]===c).sort((a,b)=>b.y-a.y)[0];if(!cand)return miss();G.tgt=cand}
 const w=G.tgt;
 if(w.n[w.k]===c){w.k++;hit();tone(900+w.k*40,1200,.04,'square',.025);
  if(w.k>=w.n.length){
   const L=LH();G.fx.push({ray:1,x0:L.x,y0:L.top-20,x:w.x,y:w.y,l:1});burst(w.x,w.y,'#ffd2c4',26);
   G.words.splice(G.words.indexOf(w),1);G.tgt=null;G.cleared++;G.combo++;ses.words++;sv.tot.words++;
   G.score+=w.n.length*10*(1+Math.min(4,G.combo/5|0));tone(1400,300,.25,'sawtooth',.05);hud();inp.value='';
  }
 }else miss();
}
// sentence mode: every character counts (case, spaces, punctuation), clock starts on the first key
function skey(ch){
 if(!running||paused)return;
 const s=G.list[G.idx];G.started=true;
 if(ch===s[G.pos]){
  G.pos++;G.combo++;hit();G.score+=10*(1+Math.min(4,G.combo/25|0));tone(900+(G.pos%12)*40,1200,.04,'square',.025);
  if(G.pos>=s.length){
   G.idx++;G.pos=0;G.cleared++;ses.sents++;sv.tot.sents++;tone(1400,300,.25,'sawtooth',.05);
   const L=LH();G.fx.push({ray:1,x0:L.x,y0:L.top-20,x:Wd*.6,y:Hd*.25,l:1});
   if(G.idx>=G.total){hud();return win()}
  }
  rs();hud();
 }else{miss();const g=G;g.err=1;rs();setTimeout(()=>{g.err=0;if(g===G)rs()},160)}
}
function miss(){G.bad++;ses.bad++;sv.tot.bad++;G.combo=0;tone(220,180,.08,'square',.04);inp.classList.remove('err');void inp.offsetWidth;inp.classList.add('err')}
function stats(){const m=G.time/60||1;return{wpm:Math.round(G.chars/5/m),acc:G.ok+G.bad?Math.round(G.ok/(G.ok+G.bad)*100):100}}
function hud(){
 if(!G.lit)return;const s=stats(),sent=G.mode==='sent',cur=G.list&&G.list[G.idx];
 $('hL').textContent=sent?'Sentence':'Level';
 $('hN').textContent=sent?Math.min(G.idx+1,G.total)+' / '+G.total:G.n;
 $('hS').textContent=fmt(G.score);$('hW').textContent=G.time>3?s.wpm:'–';$('hA').textContent=s.acc+' %';
 $('hP').style.width=Math.round((sent?(G.idx+(cur?G.pos/cur.length:0))/G.total:G.cleared/G.total)*100)+'%';
}
function page(html){$('pg').innerHTML=html;$('ov').classList.add('on');setTimeout(()=>{const p=$('pg');(p.querySelector('.btn')||p.querySelector('button'))?.focus()},30)}
function hideOv(){$('ov').classList.remove('on')}
// 'was' = whether the round was already paused before the menu opened, so X can put it back
function menu(was){
 if(!running){paused=false;G.tgt=null;G.list=null;G.words=[];G.lit=[1,1,1,1,1];$('sent').hidden=true;$('pause').textContent='Pause'}
 sel={mode:sv.mode,diff:sv.diff};
 const seg=(a,o,c)=>o.map(([v,l])=>`<button class="seg${v===c?' on':''}" data-${a}="${v}">${l}</button>`).join('');
 page(`<button class="x" id="mx" aria-label="Close">×</button><h2>Typing practice</h2><div class="gl">Mode</div><div class="segs">${seg('m',[['words','Falling words'],['sent','Long sentences']],sel.mode)}</div>
 <div class="gl">Difficulty</div><div class="segs">${seg('d',Object.entries(DL),sel.diff)}</div><p class="dh" id="dh">${hint()}</p>
 <div class="row"><button class="btn" id="go">${running?'Restart with this':'Start'}</button></div>`);
 $('go').onclick=()=>{sv.mode=sel.mode;sv.diff=sel.diff;store();carry=0;start(1)};
 $('mx').onclick=()=>running?pause(!!was):hideOv();
}
function openMenu(){const was=paused;if(running&&!paused){paused=true;$('pause').textContent='Resume'}menu(was)}
function result(won){
 running=false;const s=stats(),sent=G.mode==='sent';G.tgt=null;$('sent').hidden=true;
 ses.rounds++;sv.tot.rounds++;
 for(const o of[ses,sv.tot]){if(G.time>3)o.bestWpm=Math.max(o.bestWpm,s.wpm);const k=sent?'bestS':'best';o[k]=Math.max(o[k],G.score)}
 if(won&&!sent)carry=G.score;store();
 const saved=G.lit.filter(Boolean).length;
 page(`<div class="d">${sent?'Long sentences':'Level '+G.n} · ${DL[sv.diff]}</div><h2>${sent?'Round complete':won?'Level complete':'All lights out'}</h2>${sent?'':`<p class="t">Houses saved: ${saved} of 5.</p>`}
 <div class="res"><div><b>${fmt(G.score)}</b><span>points</span></div><div><b>${s.wpm}</b><span>words per minute</span></div><div><b>${s.acc} %</b><span>accuracy</span></div></div>
 <div class="row"><button class="btn" id="nx">${won?(sent?'New round':'Next level'):'Try again'}</button><button class="btn alt" id="mn">Menu</button></div>`);
 $('nx').onclick=()=>sent?start(1):start(won?G.n+1:G.n);
 $('mn').onclick=()=>menu();
}
const win=()=>{tone(500,1000,.5,'sine',.08);result(true)};
const lose=()=>result(false);
function pause(p){if(!running)return;paused=p;$('pause').textContent=p?'Resume':'Pause';store();
 if(p){page(`<h2>Paused</h2><div class="row"><button class="btn" id="rs">Resume</button></div>`);$('rs').onclick=()=>pause(false)}
 else{hideOv();inp.focus({preventScroll:true})}}
function openStats(){const was=paused;if(running&&!paused){paused=true;$('pause').textContent='Resume'}statsPage(was)}
function statsPage(was){
 const rows=['Correct keystrokes','Accuracy','Average speed (WPM)','Best round (WPM)','Time practised','Rounds played','Words destroyed','Sentences typed','Best score · words','Best score · sentences'];
 const col=o=>[fmt(o.ok),o.ok+o.bad?Math.round(o.ok/(o.ok+o.bad)*100)+' %':'–',o.time>3?Math.round(o.ok/5/(o.time/60)):'–',o.bestWpm||'–',dur(o.time),o.rounds,fmt(o.words),fmt(o.sents),fmt(o.best),fmt(o.bestS)];
 const a=col(ses),b=col(sv.tot);
 page(`<h2>Statistics</h2><table class="st"><tr><th></th><th>Session</th><th>All time</th></tr>${rows.map((r,i)=>`<tr><td>${r}</td><td>${a[i]}</td><td>${b[i]}</td></tr>`).join('')}</table>
 <div class="row"><button class="btn" id="cl">Close</button><button class="btn alt" id="rz">Reset all-time</button></div>`);
 $('cl').onclick=()=>running?pause(was):menu();
 $('rz').onclick=function(){if(!this.dataset.s){this.dataset.s=1;this.textContent='Click again to confirm';return}sv.tot=Z();store();statsPage(was)};
}

// the input is always cleared, in word mode it only mirrors the progress of the current word
inp.addEventListener('input',()=>{const v=inp.value;inp.value='';for(const ch of v)kk(ch);if(G.tgt)inp.value=G.tgt.t.slice(0,G.tgt.k)});
inp.addEventListener('keydown',e=>{
 if(G.mode==='sent'&&running){if(e.key===' '||e.key==='Backspace'||e.key==='Enter')e.preventDefault();if(e.key===' ')skey(' ');return}
 if(e.key==='Backspace'||e.key==='Enter'||e.key===' '){e.preventDefault();if(e.key!=='Enter'&&G.tgt){G.tgt.k=0;G.tgt=null;inp.value=''}}
});
stage.addEventListener('pointerdown',e=>{if(running&&!paused&&!e.target.closest('.page')){e.preventDefault();inp.focus({preventScroll:true})}});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(running){pause(!paused);e.preventDefault()}return}
 if(running&&!paused&&document.activeElement!==inp&&e.key.length===1&&!e.ctrlKey&&!e.metaKey){inp.focus({preventScroll:true})}
});
window.addEventListener('blur',()=>{if(running&&!paused)pause(true);store()});
window.addEventListener('beforeunload',store);
$('pg').addEventListener('click',e=>{const b=e.target.closest('.seg');if(!b)return;
 if(b.dataset.m)sel.mode=b.dataset.m;if(b.dataset.d)sel.diff=b.dataset.d;
 for(const x of b.parentNode.children)x.classList.toggle('on',x===b);$('dh').textContent=hint()});
$('pause').onclick=()=>pause(!paused);
$('menu').onclick=openMenu;$('stats').onclick=openStats;
// volume icon: x when muted, one or two waves depending on level
const ICON=(m,v)=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor"/>${m?'<path d="m16 9 5 6m0-6-5 6"/>':(v>.01?'<path d="M15.5 9a4 4 0 0 1 0 6"/>':'')}${!m&&v>.4?'<path d="M18.5 6.5a8 8 0 0 1 0 11"/>':''}</svg>`;
const sl=()=>{const m=!sv.snd||sv.vol<=0;$('snd').innerHTML=ICON(m,sv.vol);$('snd').title=m?'Sound off (click to turn on)':'Sound on (click to mute)';$('vs').value=Math.round(sv.vol*100)};
$('snd').onclick=()=>{if(sv.vol<=0)sv.vol=.5;sv.snd=!sv.snd;store();sl();tone(900,1200,.08,'sine',.08)};
$('vs').oninput=()=>{sv.vol=$('vs').value/100;if(sv.vol>0)sv.snd=true;sl()};
$('vs').onchange=()=>{store();tone(900,1200,.08,'sine',.08);if(running&&!paused)inp.focus({preventScroll:true})};
sl();
const ro=new ResizeObserver(resize);ro.observe(stage);resize();
hud();menu();requestAnimationFrame(frame);
})();
