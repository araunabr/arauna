(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,slides=$$('.slide'),N=slides.length;
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(reduced)root.classList.add('reduced');
const vt=!!document.startViewTransition&&!reduced;if(vt)root.classList.add('vt');
const M='assets/media/';
const WORKS=[['01-porsche-off-road','Porsche Off-Road'],['02-Final-Baianao-2026','Final do Baianão 2026'],['03-Video-porsche-natal','Porsche Natal'],['04-corre-cirstao','Corre Cristão'],['05-bispo-igreja','Bispo (igreja)'],['06-sunset-gospel','Sunset Gospel'],['07-Sollares-sun-Beach','Sollares Sun Beach'],['08-Exposaj','Exposaj']];
const ROWS=[['Arquitetura','Dois sites separados, cada um com seu projeto','Um site com duas entradas especializadas'],['Domínios','Um por site (ou subdomínios)','Um domínio principal'],['Hospedagem','Pode ser compartilhada ou separada, conforme a decisão técnica','Uma estrutura única'],['Manutenção','Atualizações feitas por site','Atualização centralizada; estrutura um pouco mais complexa'],['SEO','Cada site constrói a própria autoridade; indicado para públicos bem distintos','Autoridade concentrada em um domínio; exige organização clara do conteúdo'],['Identidade','Liberdade para linguagens distintas','Uma marca com dois universos coerentes'],['Portfólio','Separado por site','Filtrável por experiência'],['Investimento relativo','Diluído em etapas','Concentrado em uma fase; o total depende do escopo'],['Expansão','Novo site a cada nova frente','Novas áreas dentro da mesma estrutura']];
const VS={A:{t:'Caminho A · Independentes',p:['Começa agora, sem depender de definições do filmmaker','Cada marca com liberdade total de identidade','Investimento distribuído em etapas'],c:['Mais de um projeto para atualizar e manter','Autoridade de busca construída separadamente','O visitante precisa conhecer dois endereços']},B:{t:'Caminho B · Integrado',p:['Uma marca e um domínio principal','Autoridade e SEO concentrados','FPV e filmmaker descobertos no mesmo lugar'],c:['Exige definir a arquitetura completa antes','Investimento inicial maior, em uma única fase','O conteúdo filmmaker precisa estar pronto']}};
const fmt=n=>'R$ '+n.toLocaleString('pt-BR',{minimumFractionDigits:2});
/* ---------- build ---------- */
// kinetic chars
$$('.m-kin').forEach(e=>{let i=0;const lbl=e.textContent;const walk=n=>[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();[...c.textContent].forEach(ch=>{const s=document.createElement('span');s.className='ch';s.style.setProperty('--i',i++);s.textContent=ch===' '?'\u00a0':ch;s.setAttribute('aria-hidden','true');f.appendChild(s)});c.replaceWith(f)}else if(c.nodeName!=='BR')walk(c)});walk(e);e.setAttribute('aria-label',lbl.replace(/\s+/g,' '))});
// masked lines
$$('.m-lines').forEach(e=>{const lbl=e.textContent.replace(/\s+/g,' ');e.innerHTML=e.innerHTML.split(/<br\s*\/?>/).map((t,j)=>`<span class="ln"><span class="li" style="--j:${j}" aria-hidden="true">${t}</span></span>`).join('');e.setAttribute('aria-label',lbl)});
// mosaic
const reel=$('#reel');const tiles=WORKS.map(([f,t],i)=>{const b=document.createElement('button');b.className=`tile t${i+1} m-clip`;b.dataset.s='0';b.style.backgroundImage=`url(${M}${f}.jpg)`;b.innerHTML=`<video muted loop playsinline preload="none"></video><small>${String(i+1).padStart(2,'0')}</small><span>${t}</span>`;b.setAttribute('aria-label','Assistir '+t);b.onclick=()=>play(f);b.onmouseenter=b.onfocus=()=>spotlight(i,true);reel.appendChild(b);return b});
// comparison
const cb=$('#cmpBody');ROWS.forEach(r=>{const tr=document.createElement('tr');tr.dataset.s='0';tr.innerHTML=`<td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td>`;cb.appendChild(tr)});
// architecture windows
const win=(u,t,img,extra='',vtn='')=>`<div class="win ${extra}" ${vtn?`data-vt="${vtn}"`:''}><div class="bar"><i></i><i></i><i></i><span>${u}</span></div><div class="pic" style="background-image:url(${M}stills/${img}.jpg)"><b>${t}</b></div></div>`;
const winA=(n=true)=>win('jefpv.com','Experiência FPV','08-fogos','',n?'winA':'');
const winB=(lt,n=true)=>win(lt?'segundo domínio':'jefpv.com','Experiência Filmmaker','04-retrato',lt?'later':'',n?'winB':'');
$$('[data-arch]').forEach(e=>{const k=e.dataset.arch;
 if(k==='A8')e.innerHTML=winA()+winB(true).replace('class="win later"','class="win later" data-s="1"');
 if(k==='B9'){e.dataset.merge='1';e.innerHTML=winA()+winB(false)+'<span class="tagline">Escolha seu universo</span>'}});
// mini-site mockups (real posters)
$$('[data-mini]').forEach(e=>{const mob=e.dataset.mini==='mob',w=+e.dataset.w;const m=document.createElement('div');m.className='mini'+(mob?' mob':'');m.style.width=w+'px';
 m.innerHTML=`<header><span>JEF.FPV</span>${mob?'<span>☰</span>':'<nav><span>Portfólio</span><span>Serviços</span><span>Contato</span></nav>'}</header><div class="hero" style="background-image:linear-gradient(180deg,#0000,#000b),url(${M}stills/08-fogos.jpg)"><h4>Muito além<br>do voo.</h4></div><div class="grid">${WORKS.map(([f])=>`<i style="background-image:url(${M}${f}.jpg)"></i>`).join('')}</div>`;
 e.appendChild(m);e._m=m;e._w=w});
function fitMini(){$$('[data-mini]').forEach(e=>{const k=e.clientWidth/e._w;e._m.style.setProperty('--k',k);const dist=Math.max(0,e._m.offsetHeight*k-e.clientHeight);e._m.style.setProperty('--y1',-dist*.92+'px')})}
new ResizeObserver(fitMini).observe(document.body);
// decision
const vs=$('#vs');
const col=k=>{const v=VS[k];return `<div class="vcol"><h3>${v.t}</h3><div class="stage mini2 static ${k==='B'?'merged':''}">${win('jefpv.com','FPV','08-fogos')}${win(k==='B'?'jefpv.com':'segundo domínio','Filmmaker','04-retrato')}</div><div><h4>Vantagens</h4><ul>${v.p.map(x=>`<li>${x}</li>`).join('')}</ul></div><div><h4>Desvantagens</h4><ul>${v.c.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>`};
function pick(p){$$('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.p===p));vs.className='vs m-reveal vis'+(p==='AB'?'':' one');vs.innerHTML=p==='AB'?col('A')+col('B'):col(p)}
$$('.tabs button').forEach(b=>b.onclick=()=>pick(b.dataset.p));pick('A');vs.classList.remove('vis');
// memories mock (uma única produção, capítulos do mesmo filme)
const mv=$('#memVid'),mi=$('#memItems'),CAP=[['03-Video-porsche-natal','Filme principal',0],['stills/03-cap2','Capítulo 2',5],['stills/03-cap3','Capítulo 3',9]];
CAP.forEach(([f,t,s],i)=>{const li=document.createElement('li');li.innerHTML=`<button style="background-image:linear-gradient(180deg,#0000,#000b),url(${M}${f}.jpg)" ${i?'':'aria-current="true"'}>${t}</button>`;li.firstChild.onclick=()=>{$$('button',mi).forEach(b=>b.removeAttribute('aria-current'));li.firstChild.setAttribute('aria-current','true');const go=()=>{mv.currentTime=s;mv.play();mv.controls=true;$('.play').hidden=true};mv.readyState>0?go():(mv.addEventListener('loadedmetadata',go,{once:true}),mv.load())};mi.appendChild(li)});
const dl=document.createElement('li');dl.innerHTML='<div class="dl">Arquivos finais<br>autorizados ↓</div>';mi.appendChild(dl);
$('.play').onclick=()=>{mv.play();mv.controls=true;$('.play').hidden=true};
// modal player
const modal=document.createElement('div');modal.id='modal';modal.setAttribute('role','dialog');modal.setAttribute('aria-label','Player');document.body.appendChild(modal);
function play(f){spotStop();modal.innerHTML=`<video controls playsinline preload="metadata" poster="${M}${f}.jpg"><source src="${M}${f}.mp4" type="video/mp4"></video><p class="miss" hidden>Arquivo não encontrado em assets/media.</p><button>Fechar (Esc)</button>`;const v=$('video',modal);$('source',v).onerror=()=>{v.hidden=true;$('.miss',modal).hidden=false};modal.classList.add('open');$('button',modal).focus();$('button',modal).onclick=closeM;v.play().catch(()=>{})}
function closeM(){const v=$('video',modal);if(v)v.pause();modal.classList.remove('open');modal.innerHTML='';if(cur===2)spotStart()}
/* ---------- delays ---------- */
slides.forEach(s=>{const g={};$$('[data-s]',s).forEach(e=>{const k=e.dataset.s;g[k]=(g[k]||0)+1;e.style.setProperty('--d',Math.min(1.3,(+k?0:.15)+(g[k]-1)*.09)+'s')})});
/* ---------- videos ---------- */
let blocked=false;const hint=$('#btnPlay');
function playSlide(i){$$('video[data-auto]',slides[i]).forEach(v=>{if(!v.getAttribute('src')){v.preload='auto';v.src=v.dataset.src;if(v.dataset.t0)v.addEventListener('loadedmetadata',()=>{try{v.currentTime=+v.dataset.t0}catch(e){}},{once:true})}v.defaultPlaybackRate=v.playbackRate=+v.dataset.rate||1;const p=v.play();if(p)p.catch(()=>{blocked=true;hint.hidden=false})})}
function pauseAll(except){$$('video[data-auto]').forEach(v=>{if(!except||!except.contains(v))v.pause()})}
hint.onclick=()=>{hint.hidden=true;blocked=false;playSlide(cur)};
addEventListener('pointerdown',()=>{if(blocked){blocked=false;hint.hidden=true;playSlide(cur)}},{once:false});
/* spotlight (portfolio previews, 1 at a time) */
let spV=null,spI=-1,spT=null;
function spotlight(i,lock){if(reduced||modal.classList.contains('open'))return;if(lock)clearInterval(spT);if(spV){spV.pause();spV.classList.remove('on');spV.removeAttribute('src');spV.load()}spI=i;const v=$('video',tiles[i]);spV=v;v.src=`${M}${WORKS[i][0]}.mp4`;v.play().then(()=>v.classList.add('on')).catch(()=>{})}
function spotStart(){if(reduced)return;spotStop();let n=0;spT=setInterval(()=>spotlight(n++%8),3400);setTimeout(()=>spotlight(n++%8),1700)}
function spotStop(){clearInterval(spT);if(spV){spV.pause();spV.classList.remove('on');spV.removeAttribute('src');spV.load();spV=null}}
/* ---------- state ---------- */
let cur=0,step=0;const st=slides.map(s=>Math.max(0,...$$('[data-s]',s).map(e=>+e.dataset.s)));
function paint(){const s=slides[cur];$$('[data-s]',s).forEach(e=>e.classList.toggle('vis',+e.dataset.s<=step));$$('[data-merge]',s).forEach(e=>e.classList.toggle('merged',step>=+e.dataset.merge));
 $$('[data-count]',s).forEach(e=>{const p=e.closest('[data-s]');if(p&&p.classList.contains('vis')&&!e._done){e._done=1;count(e)}})}
function count(e){const to=+e.dataset.count;if(reduced){e.textContent=fmt(to);return}const t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/1300),v=to*(1-Math.pow(1-k,3));e.textContent=fmt(Math.round(v*100)/100);if(k<1)requestAnimationFrame(f)})(t0)}
function setVT(s,on){$$('[data-vt]',s).forEach(e=>e.style.viewTransitionName=on?e.dataset.vt:'')}
function enter(){const s=slides[cur];s.classList.add('nt');$$('.vis',s).forEach(e=>e.classList.remove('vis'));$$('[data-merge]',s).forEach(e=>e.classList.remove('merged'));$$('[data-count]',s).forEach(e=>{e._done=0;e.textContent=fmt(0)});void s.offsetWidth;s.classList.remove('nt');
 setTimeout(paint,vt?260:80);pauseAll(s);playSlide(cur);spotStop();if(cur===2)setTimeout(spotStart,1400);
 document.body.dataset.th=s.classList.contains('light')?'light':'dark';ui()}
function go(i,s=0){i=Math.max(0,Math.min(N-1,i));if(i===cur&&slides[cur].classList.contains('on'))return;const old=slides[cur],nw=slides[i];
 const apply=()=>{old.classList.remove('on');cur=i;step=s;nw.classList.add('on');enter()};
 if(vt&&old.classList.contains('on')){root.dataset.tr=nw.dataset.tr||'fade';root.dataset.dir=i<cur?'back':'fwd';setVT(old,true);const t=document.startViewTransition(()=>{setVT(old,false);apply();setVT(nw,true)});t.finished.finally(()=>setVT(nw,false))}else apply()}
function next(){if(step<st[cur]){step++;paint()}else if(cur<N-1)go(cur+1,0)}
function prev(){if(step>0){step--;paint()}else if(cur>0)go(cur-1,st[cur-1])}
function ui(){$('#counter').textContent=`${cur+1} / ${N}`;$('#progress i').style.width=((cur+1)/N*100)+'%';$$('#chapters button').forEach((b,i)=>b.classList.toggle('cur',i===cur));try{history.replaceState(null,'','#'+(cur+1))}catch(e){}}

/* manutenção */
const mt=$('#maint'),PL=[['Correções de falhas relacionadas ao escopo entregue','Atualizações de conteúdo contratadas separadamente'],['Até 30 minutos mensais de atendimento e execução','Inclusão de até dois vídeos prontos, dentro da franquia','Pequenas atualizações de conteúdo'],['Até 60 minutos mensais de atendimento e execução','Inclusão de até quatro vídeos prontos, dentro da franquia','Pequenas atualizações de conteúdo','Revisão técnica mensal dentro da franquia']];
function plan(i){$$('.plans button',mt).forEach(b=>b.setAttribute('aria-checked',+b.dataset.pl===i));$('#pdet').innerHTML=PL[i].map(x=>`<li>${x}</li>`).join('')}
$$('.plans button',mt).forEach(b=>b.onclick=()=>plan(+b.dataset.pl));plan(0);
let mtOpener=null;function maintOpen(e){mtOpener=e;mt.hidden=false;$('.mclose',mt).focus()}function maintClose(){mt.hidden=true;if(mtOpener)mtOpener.focus()}
$$('[data-maint]').forEach(b=>b.onclick=()=>maintOpen(b));$('.mclose',mt).onclick=maintClose;mt.addEventListener('click',e=>{if(e.target===mt)maintClose()});
/* ---------- controls ---------- */
const ch=$('#chapters');let last='';slides.forEach((s,i)=>{if(s.dataset.ch!==last){last=s.dataset.ch;const h=document.createElement('h5');h.textContent=last;ch.appendChild(h)}const b=document.createElement('button');b.textContent=`${i+1}. ${s.dataset.t}`;b.onclick=()=>{ch.hidden=true;go(i)};ch.appendChild(b)});
$('#btnMenu').onclick=()=>{ch.hidden=!ch.hidden};$('#btnNext').onclick=next;$('#btnPrev').onclick=prev;
function fs(){document.fullscreenElement?document.exitFullscreen():root.requestFullscreen&&root.requestFullscreen().catch(()=>{})}$('#btnFs').onclick=fs;
addEventListener('keydown',e=>{if(!mt.hidden){if(e.key==='Escape')maintClose();return}
 if(e.target.closest&&e.target.closest('.tabs,#modal,#memMock,.maint-btn')&&(e.key===' '||e.key==='Enter'))return;
 if(e.key==='Escape'){if(modal.classList.contains('open'))closeM();else ch.hidden=true;return}
 if(['ArrowRight','ArrowDown','PageDown',' '].includes(e.key)){e.preventDefault();next()}else if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key)){e.preventDefault();prev()}
 else if(e.key==='Home')go(0);else if(e.key==='End')go(N-1,st[N-1]);else if(e.key==='f'||e.key==='F')fs();else if(e.key==='c'||e.key==='C')ch.hidden=!ch.hidden});
let tx=null;addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});addEventListener('touchend',e=>{if(tx===null)return;const d=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(d)>50)d<0?next():prev()});
addEventListener('hashchange',()=>{const n=parseInt(location.hash.slice(1));if(n>=1&&n<=N&&n-1!==cur)go(n-1,0)});
if(!reduced)addEventListener('pointermove',e=>{$$('[data-px]',slides[cur]).forEach(b=>{const k=+b.dataset.px;b.style.setProperty('--px',(e.clientX/innerWidth-.5)*-k+'px');b.style.setProperty('--py',(e.clientY/innerHeight-.5)*-k+'px')})});
document.head.insertAdjacentHTML('beforeend','<style>[data-px]{transform:translate3d(var(--px,0px),var(--py,0px),0)}</style>');
const h=parseInt(location.hash.slice(1));cur=h>=1&&h<=N?h-1:0;slides[cur].classList.add('on');fitMini();enter();
window.__deck={go,next,prev,N,st,get cur(){return cur},showAll(){step=99;paint()}};
})();
