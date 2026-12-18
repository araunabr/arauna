(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const slides=$$('.slide'),N=slides.length;
const WORKS=[['01-porsche-off-road','Porsche Off-Road','Automotivo'],['02-Final-Baianao-2026','Final do Baianão 2026','Esporte'],['03-Video-porsche-natal','Porsche Natal','Automotivo'],['04-corre-cirstao','Corre Cristão','Evento'],['05-bispo-igreja','Bispo (igreja)','Institucional'],['06-sunset-gospel','Sunset Gospel','Evento'],['07-Sollares-sun-Beach','Sollares Sun Beach','Turismo'],['08-Exposaj','Exposaj','Evento']];
const ROWS=[['Arquitetura','Dois sites separados','Um site, duas experiências'],['Domínios','Um por site','Um único domínio'],['Hospedagem','Duas hospedagens','Uma hospedagem'],['Manutenção','Duas rotinas','Uma rotina'],['SEO','Autoridade dividida','Autoridade concentrada'],['Identidade','Duas identidades possíveis','Uma marca, dois universos'],['Portfólio','Separado por site','Filtrável por experiência'],['Investimento relativo','Etapas, pagamento diluído','Maior de uma vez, menor total esperado*'],['Expansão','Novo site a cada frente','Novas áreas dentro da estrutura']];
const VS={A:{t:'Caminho A · Independentes',p:['Começa já, sem esperar definições do filmmaker','Cada marca com liberdade total de identidade','Investimento diluído em etapas'],c:['Dois domínios, duas hospedagens, duas manutenções','Autoridade de busca dividida','Visitante precisa conhecer dois endereços']},B:{t:'Caminho B · Integrado',p:['Uma marca, um domínio, uma manutenção','SEO e autoridade concentrados','Visitante descobre FPV e filmmaker no mesmo lugar'],c:['Exige definir a arquitetura completa antes','Investimento inicial maior','Conteúdo filmmaker precisa estar pronto']}};
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(reduced)document.documentElement.classList.add('reduced');
let cur=0,step=0;const st=slides.map(s=>Math.max(0,...$$('[data-s]',s).map(e=>+e.dataset.s)));
// kinetic split
$$('.m-kin').forEach(e=>{let i=0;const walk=n=>[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();[...c.textContent].forEach(ch=>{const s=document.createElement('span');s.className='ch';s.style.setProperty('--i',i++);s.textContent=ch===' '?'\u00a0':ch;s.setAttribute('aria-hidden','true');f.appendChild(s)});c.replaceWith(f)}else if(c.nodeName!=='BR')walk(c)});const lbl=e.textContent;walk(e);e.setAttribute('aria-label',lbl)});
// media slots: use local asset when present, else typographic fallback
function media(el,name){const im=new Image();im.onload=()=>{el.style.backgroundImage=`url(assets/media/${name}.jpg)`};im.src=`assets/media/${name}.jpg`}
$$('[data-media]').forEach(e=>media(e,e.dataset.media));
// reel
const reel=$('#reel'),modal=document.createElement('div');modal.id='modal';modal.setAttribute('role','dialog');modal.setAttribute('aria-label','Player');document.body.appendChild(modal);
WORKS.forEach(([f,t,seg],i)=>{const b=document.createElement('button');b.className='tile m-mask';b.dataset.s=Math.min(1,i);b.style.transitionDelay=i*70+'ms';b.innerHTML=`<small>${String(i+1).padStart(2,'0')} · ${seg}</small><span>${t}</span>`;media(b,f);b.onclick=()=>play(f,t);reel.appendChild(b)});
function play(f,t){modal.innerHTML=`<video controls playsinline preload="none" poster="assets/media/${f}.jpg"><source src="assets/media/${f}.mp4" type="video/mp4"></video><p class="miss" hidden>Arquivo assets/media/${f}.mp4 não encontrado. Copie os vídeos da pasta do Drive para assets/media/.</p><button>Fechar (Esc)</button>`;const v=$('video',modal);$('source',v).onerror=()=>{v.hidden=true;$('.miss',modal).hidden=false};modal.classList.add('open');$('button',modal).focus();$('button',modal).onclick=closeM}
function closeM(){const v=$('video',modal);if(v)v.pause();modal.classList.remove('open');modal.innerHTML=''}
// comparison table
const cb=$('#cmpBody');ROWS.forEach((r,i)=>{const tr=document.createElement('tr');tr.dataset.s=1+i;tr.innerHTML=`<td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td>`;cb.appendChild(tr)});
const cm=$('#s10 .wrap');const fn=document.createElement('p');fn.className='note';fn.textContent='* Estimativa qualitativa; valores só na etapa final.';cm.appendChild(fn);
// decision
const vs=$('#vs');function col(k){const v=VS[k];return `<div class="vcol"><h3>${v.t}</h3><h4>Vantagens</h4><ul>${v.p.map(x=>`<li>${x}</li>`).join('')}</ul><h4>Desvantagens</h4><ul>${v.c.map(x=>`<li>${x}</li>`).join('')}</ul></div>`}
function pick(p){$$('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.p===p));vs.className='vs'+(p==='AB'?'':' one');vs.innerHTML=p==='AB'?col('A')+col('B'):col(p)}
$$('.tabs button').forEach(b=>b.onclick=()=>pick(b.dataset.p));pick('A');
st[9]=ROWS.length;
// step reveal
function paint(){const s=slides[cur];$$('[data-s],tr',s).forEach(e=>{const k=+e.dataset.s;e.classList.toggle('vis',k<=step)})}
function go(i,s=0){i=Math.max(0,Math.min(N-1,i));const apply=()=>{slides[cur].classList.remove('on');cur=i;step=s;slides[cur].classList.add('on');paint();ui()};if(document.startViewTransition&&!reduced&&i!==cur)document.startViewTransition(apply);else apply()}
function next(){if(step<st[cur]){step++;paint()}else if(cur<N-1)go(cur+1,0)}
function prev(){if(step>0){step--;paint()}else if(cur>0)go(cur-1,st[cur-1])}
function ui(){$('#counter').textContent=`${cur+1} / ${N}`;$('#progress i').style.width=((cur+1)/N*100)+'%';$$('#chapters button').forEach((b,i)=>b.classList.toggle('cur',i===cur));history.replaceState(null,'','#'+(cur+1))}
// chapters
const ch=$('#chapters');let last='';slides.forEach((s,i)=>{if(s.dataset.ch!==last){last=s.dataset.ch;const h=document.createElement('h5');h.textContent=last;ch.appendChild(h)}const b=document.createElement('button');b.textContent=`${i+1}. ${s.dataset.t}`;b.onclick=()=>{ch.hidden=true;go(i)};ch.appendChild(b)});
$('#btnMenu').onclick=()=>{ch.hidden=!ch.hidden};$('#btnNext').onclick=next;$('#btnPrev').onclick=prev;
$('#btnFs').onclick=fs;function fs(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()}
addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('.tabs'))if(e.key===' '||e.key==='Enter')return;
if(e.key==='Escape'){if(modal.classList.contains('open'))closeM();else ch.hidden=true;return}
if(['ArrowRight','ArrowDown','PageDown',' '].includes(e.key)){e.preventDefault();next()}
else if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key)){e.preventDefault();prev()}
else if(e.key==='Home')go(0);else if(e.key==='End')go(N-1,st[N-1]);else if(e.key==='f'||e.key==='F')fs();else if(e.key==='c'||e.key==='C')ch.hidden=!ch.hidden});
let tx=null;addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});addEventListener('touchend',e=>{if(tx===null)return;const d=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(d)>50)d<0?next():prev()});
// parallax
if(!reduced)addEventListener('pointermove',e=>{const s=slides[cur],b=$('[data-px]',s);if(!b)return;const k=+b.dataset.px;b.style.transform=`translate(${(e.clientX/innerWidth-.5)*-k}px,${(e.clientY/innerHeight-.5)*-k}px) scale(1.05)`});
const h=parseInt(location.hash.slice(1));go(h>=1&&h<=N?h-1:0,0);slides[cur].classList.add('on');
addEventListener('hashchange',()=>{const n=parseInt(location.hash.slice(1));if(n>=1&&n<=N&&n-1!==cur)go(n-1,0)});
window.__deck={go,next,prev,N,st,get cur(){return cur},showAll(){step=99;paint()}};
})();
