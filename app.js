(async()=>{
const C=location.protocol=='file:'?window.CONTENT:await (await fetch('content.json',{cache:'no-store'})).json(),S=C.site,P=C.projects,page=document.body.dataset.page;
C.aboutPage?.facts?.forEach(f=>{if(['Degree','GPA'].includes(f.label.en))f.label={en:'Major',ar:'التخصص'}});
let lang='en';try{lang=localStorage.lang||'en'}catch{}
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
const L=v=>esc(v&&typeof v=='object'?v[lang]||v.en:v),U=k=>L(C.ui[k]),arw='<b class="arw">→</b>';
for(const k in C.theme)document.documentElement.style.setProperty('--'+k,C.theme[k]);
const ic=v=>/\.(png|jpe?g|gif|webp|svg)$/i.test(v)?`<img src="${esc(v)}" alt="">`:esc(v);
const dl='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 17v3h16v-3"/></svg>';
const url=p=>'project.html?id='+encodeURIComponent(p.id);
const vis=(p,i)=>`<div class="vis" style="--h:${i*47%160-60}deg">${p.image?`<img src="${esc(p.image)}" alt="">`:`<span>${ic(p.icon)}</span>`}</div>`;
const face=`<div class="disc">${S.photo?`<img src="${esc(S.photo)}" alt="">`:'✦'}</div>`;
const pills=`<div class="pills">${S.pills.map(x=>`<span class="pill">${L(x)}</span>`).join('')}</div>`;
const about=(body,btn)=>`<section class="glass lift about">${face}<div><span class="eye">● ${L(S.badge)}</span><h2>${U('aboutMe')}</h2><p>${L(body)}</p>${pills}${btn?`<a class="btn" href="about.html">${U('story')} ${arw}</a>`:''}</div></section>`;
const card=(p,i)=>`<a class="card ${i?'':'big'}" href="${url(p)}"><span class="eye">${i?'':U('featured')+' · '}${String(i+1).padStart(2,'0')}</span>${vis(p,i)}<div><h3>${L(p.title)}</h3><p>${L(p.summary)}</p></div><div class="foot"><span class="pill">${L(p.tag)}</span><span class="go"><b class="arw">→</b></span></div></a>`;
const cards=(a,cls,n)=>`<div class="grid ${cls}">${a.map((x,i)=>`<div class="glass lift">${n?`<span class="eye">${i+1}</span>`:''}<h3>${L(x.title)}</h3><p>${L(x.text)}</p></div>`).join('')}</div>`;
const section=s=>{const h=`<span class="eye">— ${L(s.label)}</span><h2>${L(s.title)}</h2>`,t=`<p>${L(s.text)}</p>`;
 const imgs=s.images.length?`<div class="grid">${s.images.map(m=>`<figure class="glass"><img src="${esc(m.src)}" alt="${L(m.caption)}"><p>${L(m.caption)}</p></figure>`).join('')}</div>`:'';
 const body={overview:()=>h+`<div class="over"><div class="glass">${t}</div><div class="glass meta">${s.items.map(x=>`<div><span class="eye">${L(x.title)}</span><p>${L(x.text)}</p></div>`).join('')}</div></div>`,
  outcome:()=>h+`<div class="glass outcome">${t}</div>`}[s.type];
 return `<section class="block">${body?body():h+t+cards(s.items,s.type=='pair'?'two':'four',s.type=='steps')}${imgs}</section>`};
function story(){const A=C.aboutPage||window.ABOUT,H=A.headings,pill=x=>`<span class="pill">${L(x)}</span>`;
 const box=(c,h)=>`<div class="glass lift ${c}">${h}</div>`,sec=(k,a,c,f,top='',end='')=>a.length?`<section class="block"><h2 class="sh">${L(H[k])}</h2>${top}<div class="${c}">${a.map(f).join('')}</div>${end}</section>`:'';
 const strip=(a,f)=>a.length?`<div class="glass strip">${a.map(f).join('')}</div>`:'';
 const cv=`<a class="btn" href="${esc(S.resume)||'#'}" download>${dl}${U('resume')}</a>`;
 return `<main class="case story"><header class="hero"><h1>${L(S.name)}</h1><div class="pills">${A.tags.map(pill).join('')}</div><p>${L(S.role)}</p><div class="ctas">${cv}<a class="social" href="mailto:${esc(S.email)}">${U('touch')}</a></div></header>
 <section class="intro">${box('who',face+`<span class="pill">● ${L(S.badge)}</span>`)}${box('',`<h2>${L(A.lead)}</h2><p>${L(S.story)}</p><div class="facts">${A.facts.map(x=>`<div><span class="eye">${L(x.label)}</span><p>${L(x.text)}</p></div>`).join('')}</div>`)}</section>`
 +sec('how',A.steps,'grid flow',(x,i)=>box('step',`<b class="node">${i+1}</b><span class="ico">${ic(x.icon)}</span><h3>${L(x.title)}</h3><p>${L(x.text)}</p><p class="q">${L(x.quote)}</p>`),`<p>${L(A.process)}</p>`,strip(A.principles,x=>`<div><h2>${L(x.value)}</h2><h3>${L(x.title)}</h3><p>${L(x.text)}</p></div>`))
 +sec('skills',A.skills,'grid skills',x=>box('',`<span class="ico">${ic(x.icon)}</span><h3>${L(x.name)}</h3>`))
 +sec('exp',A.experience,'spine',x=>box('',`<span class="eye">${L(x.label)}</span><h3>${L(x.title)}</h3><small>${L(x.meta)}</small><p>${L(x.text)}</p>`))
 +sec('edu',A.education,'spine',x=>`<div><h3>${L(x.title)}</h3><small>${L(x.meta)}</small><p>${L(x.text)}</p></div>`)
 +sec('community',A.community,'grid two',x=>box('',`<span class="ico">${ic(x.icon)}</span><h3>${L(x.title)}</h3><p class="eye">${L(x.role)}</p><p>${L(x.text)}</p><div class="pills">${x.tags.map(pill).join('')}</div>`))
 +`<div class="glass langs"><div class="pills"><span class="eye">${L(H.languages||{en:'Languages',ar:'اللغات'})}</span>${A.languages.map(x=>`<span class="pill">${L(x.title)} · ${L(x.text)}</span>`).join('')}</div>${cv}</div></main>`}
function render(){
 document.documentElement.lang=lang;document.documentElement.dir=lang=='ar'?'rtl':'ltr';
 const i=P.findIndex(p=>p.id==new URLSearchParams(location.search).get('id')),p=P[i];
 let m;
 if(page=='home'){const hi=L(S.hello);m=`<main><header class="hero"><h1 id="top">${lang=='en'?hi.split(' ').map(w=>`<span style="display:inline">${[...w].map(c=>`<span>${c}</span>`).join('')}</span>`).join(' '):hi}</h1><p class="type">${L(S.role)}</p><a class="cue" href="#work">${U('explore')} ↓</a></header>${about(S.about,1)}<div class="head" id="work"><h2>${U('work')}</h2><p>${L(S.workIntro)}</p></div><div class="grid">${P.map(card).join('')}</div></main>`}
 else if(page=='about')m=story();
 else if(!p)m='<main><header class="hero"><h1>404</h1><a class="btn" href="index.html">←</a></header></main>';
 else{const a=P[(i-1+P.length)%P.length],b=P[(i+1)%P.length];
  m=`<main class="case"><header class="phero"><div><a class="crumb" href="index.html#work"><b class="arw">←</b> ${U('work')}</a><div class="pills"><span class="pill">${String(i+1).padStart(2,'0')}</span><span class="pill">${L(p.tag)}</span></div><h1>${L(p.title)}</h1><p>${L(p.summary)}</p></div>${vis(p,i)}</header>${p.sections.map(section).join('')}<div class="next">${[[a,'prev'],[b,'next']].map(([q,k])=>`<a class="card" href="${url(q)}"><span class="eye">${U(k)}</span><h3>${L(q.title)}</h3></a>`).join('')}</div></main>`}
 document.title=(p?L(p.title)+' — ':'')+L(S.name);
 document.body.innerHTML=`<nav><a class="logo" href="index.html">${S.logo?`<img src="${esc(S.logo)}" alt="">`:'✦'}</a><div class="acts">${page=='home'?'':`<a class="navl" href="index.html">${U('home')}</a>`}<a href="about.html">${U('about')}</a><button class="lang">${lang=='en'?'العربية':'English'}</button><a class="btn" href="${esc(S.resume)||'#'}" download>${dl}${U('resume')}</a></div></nav>${m}<footer><span class="eye">${U('touch')}</span><h2>${U('cta')}</h2><a class="btn" href="mailto:${esc(S.email)}">${U('hello')} ${arw}</a><div class="bar"><span>${L(S.name)}</span><div><a class="social" href="${esc(S.linkedin)}">LinkedIn</a><a class="social" href="${esc(S.github)}">GitHub</a><a class="social" href="mailto:${esc(S.email)}">${U('email')}</a></div><a href="#" onclick="scrollTo(0,0);return false">${U('top')}</a></div><p>© ${new Date().getFullYear()} ${L(S.name)}</p></footer>`;
 document.querySelector('.lang').onclick=()=>{lang=lang=='en'?'ar':'en';try{localStorage.lang=lang}catch{}render()};
}
render();if(location.hash=='#work')document.getElementById('work')?.scrollIntoView();
addEventListener('pointermove',e=>{const c=e.target.closest?.('.card,.lift');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}
 document.documentElement.style.setProperty('--px',e.clientX+'px');document.documentElement.style.setProperty('--py',e.clientY+'px')});
})();
