{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* header, progress, top button */
const top=$('#top'),prog=$('#prog'),tt=$('#totop');
const onS=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;top&&top.classList.toggle('sh',y>12);prog&&(prog.style.transform=`scaleX(${h>0?y/h:0})`);tt&&tt.classList.toggle('on',y>900)};
addEventListener('scroll',onS,{passive:true});onS();
tt&&tt.addEventListener('click',()=>scrollTo({top:0,behavior:RM?'auto':'smooth'}));
const bg=$('#burger'),nav=$('#nav');
bg&&bg.addEventListener('click',()=>{const o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';document.body.classList.toggle('mo',o)});

/* split headings into words */
$$('.split').forEach(h=>{if(h.dataset.done)return;h.dataset.done=1;const wrapW=w=>{const o=document.createElement('span'),i=document.createElement('span');i.textContent=w;o.appendChild(i);return o};[...h.childNodes].forEach(n=>{if(n.nodeType===3){const fr=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;fr.appendChild(/^\s+$/.test(w)?document.createTextNode(w):wrapW(w))});n.replaceWith(fr)}else if(n.nodeType===1&&n.tagName!=='BR'){const o=document.createElement('span');n.replaceWith(o);const i=document.createElement('span');i.appendChild(n);o.appendChild(i)}});let k=0;h.querySelectorAll(':scope>span>span').forEach(x=>x.style.transitionDelay=(k++*0.06)+'s')});

/* reveal + counters */
const count=b=>{const n=+b.dataset.n,s=b.dataset.s||'';if(RM||n<2){b.textContent=n+s;return}const t0=performance.now();const f=now=>{const p=Math.min(1,(now-t0)/1700);b.textContent=Math.round(n*(1-(1-p)**4))+s;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const io=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;x.target.classList.add('in');x.target.querySelectorAll('[data-n]').forEach(count);io.unobserve(x.target)}),{threshold:.14,rootMargin:'0px 0px -40px'});
$$('.rv,.st,.split,.frame,.stats,.steps,.hl').forEach(el=>io.observe(el));
setTimeout(()=>$$('.split').forEach(h=>{if(h.getBoundingClientRect().top<innerHeight)h.classList.add('in')}),300);

/* gentle parallax on tilted frames */
const px=$$('[data-px]');
if(px.length&&!RM&&innerWidth>860){const f=()=>{px.forEach(el=>{const r=el.getBoundingClientRect(),c=Math.max(-1,Math.min(1,(r.top+r.height/2-innerHeight/2)/innerHeight));el.style.translate=`0 ${(c*(+el.dataset.px)).toFixed(1)}px`});};addEventListener('scroll',()=>requestAnimationFrame(f),{passive:true});f()}

/* magnetic buttons */
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!RM)$$('.mag').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.2}px ${(e.clientY-r.top-r.height/2)*.3}px`});b.addEventListener('pointerleave',()=>b.style.translate='')});

/* testimonials slider */
const qs=$$('.qwrap .q');
if(qs.length){let qi=0,qt;const d=$('#qd');
const dots=()=>d.innerHTML=qs.map((_,i)=>`<i class="${i===qi?'on':''}"></i>`).join('');
const go=n=>{qs[qi].classList.remove('on');qs[qi].setAttribute('aria-hidden','true');qi=(n+qs.length)%qs.length;qs[qi].classList.add('on');qs[qi].setAttribute('aria-hidden','false');dots();clearTimeout(qt);if(!RM)qt=setTimeout(()=>go(qi+1),7000)};
dots();$('#qp').addEventListener('click',()=>go(qi-1));$('#qn').addEventListener('click',()=>go(qi+1));if(!RM)qt=setTimeout(()=>go(1),7000)}

/* project filter + dialog */
const fl=$('#filters');
if(fl){fl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('#filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));const c=b.dataset.c;let n=0,k=0;$$('#allP .pc').forEach(p=>{const s=c==='All'||p.dataset.c===c;p.classList.toggle('hide',!s);if(s){n++;if(!RM)p.animate([{opacity:0,transform:'translateY(24px) scale(.97)'},{opacity:1,transform:'none'}],{duration:600,delay:k++*80,easing:'cubic-bezier(.34,1.56,.64,1)',fill:'backwards'})}});$('#cnt').textContent=n+(n===1?' project':' projects')})}
const dlg=$('#dlg');
if(dlg){document.addEventListener('click',e=>{const p=e.target.closest('.pc');if(!p)return;$('#dlgB').innerHTML=`<div class="im">${p.querySelector('.im').innerHTML.replace(/<span class="go".*?<\/span>/,'')}</div><div class="tx"><small>${esc(p.dataset.c)}</small><h3 id="dlgT">${esc(p.dataset.t)}</h3><p>${esc(p.dataset.d)}</p><p style="color:var(--mute)">${esc(p.dataset.x||'')}</p><a class="btn" href="contact.html?s=${encodeURIComponent(p.dataset.s||'')}#enquiry">Start a project like this <span class="ar">→</span></a></div>`;try{dlg.showModal()}catch(_){dlg.setAttribute('open','')}});
$('#dlgX').addEventListener('click',()=>dlg.close());dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()})}

/* services jump nav highlighting */
const jl=$$('#jump a');
if(jl.length){const so=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)jl.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+x.target.id))}),{rootMargin:'-45% 0px -50% 0px'});$$('.svc').forEach(s=>so.observe(s))}

/* enquiry builder */
const f=$('#f');
if(f){const S=JSON.parse($('#svcdata').textContent);
const sv=$('#svc'),it=$('#item');sv.innerHTML=S.map((s,i)=>`<option value="${i}">${esc(s.n)}</option>`).join('');
const fill=()=>{it.innerHTML=S[+sv.value].it.map(x=>`<option>${esc(x)}</option>`).join('')+'<option>Something else</option>'};
const want=new URLSearchParams(location.search).get('s');if(want){const i=S.findIndex(s=>s.n===want);if(i>=0)sv.value=i}fill();sv.addEventListener('change',fill);
const FT={ft:1,in:1/12,m:3.28084},num=x=>{const v=parseFloat(x);return isFinite(v)&&v>0?v:0};
const upd=()=>{const w=num($('#w').value),h=num($('#h').value),u=$('#u').value,q=Math.max(1,Math.round(num($('#q').value)||1)),a=w*FT[u]*h*FT[u]*q;
$('#ar').textContent=a?a.toLocaleString('en-IN',{maximumFractionDigits:1}):'—';
const ds=($$('input[name=ds]').find(r=>r.checked)||{}).value;
const rows=[['Service',S[+sv.value].n],['Item',it.value],['Size',w&&h?`${w} × ${h} ${u}`:'—'],['Quantity',q],['Needed by',$('#d').value?new Date($('#d').value+'T00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}):'Flexible'],['Design',ds],['Name',$('#n').value||'—'],['Phone',$('#ph').value||'—']];
$('#sdl').innerHTML=rows.map(r=>`<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join('');
const txt='Hello GrowMoreMediaHouse,\n\nI would like to start a project.\n'+rows.map(r=>r[0]+': '+r[1]).join('\n')+(a?'\nTotal area: '+a.toFixed(1)+' sq ft':'')+($('#msg').value?'\n\nMessage: '+$('#msg').value:'')+'\n\nThank you.';
$('#em').href='mailto:info@growmoremediahouse.in?subject='+encodeURIComponent('New project: '+rows[0][1]+' – '+rows[1][1])+'&body='+encodeURIComponent(txt);return txt};
f.addEventListener('input',upd);f.addEventListener('change',upd);f.addEventListener('submit',e=>e.preventDefault());
const tm=new Date();tm.setDate(tm.getDate()+1);$('#d').min=`${tm.getFullYear()}-${String(tm.getMonth()+1).padStart(2,'0')}-${String(tm.getDate()).padStart(2,'0')}`;
$('#cp').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(upd());$('#ok').textContent='Copied — paste it into an email or a Facebook message to us.'}catch(_){$('#ok').textContent='Copying was blocked here. Please select the details and copy them by hand.'}});
upd()}

/* floating contact */
const fab=$('#fab'),fb=$('#fbtn');
fb&&fb.addEventListener('click',()=>{const o=fab.classList.toggle('open');fb.setAttribute('aria-expanded',o);fb.textContent=o?'Close':'Contact us'});
}
