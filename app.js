(async()=>{
const C=location.protocol=='file:'?window.CONTENT:await (await fetch('content.json',{cache:'no-store'})).json(),S=C.site,P=C.projects,page=document.body.dataset.page;
C.aboutPage?.facts?.forEach(f=>{if(['Degree','GPA'].includes(f.label.en))f.label={en:'Major',ar:'التخصص'}});
upgrade(C);
let lang='en';try{lang=localStorage.lang||'en'}catch{}
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
const L=v=>esc(v&&typeof v=='object'?v[lang]||v.en:v),U=k=>L(C.ui[k]),arw='<b class="arw">→</b>';
const pv=window.PALETTES?.[new URLSearchParams(location.search).get('pal')-1];
for(const [k,v] of Object.entries({...C.theme,...pv?.c}))document.documentElement.style.setProperty('--'+k,v);
const ic=v=>/\.(png|jpe?g|gif|webp|svg)$/i.test(v)?`<img src="${esc(v)}" alt="">`:esc(v);
const dl='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 17v3h16v-3"/></svg>';
const url=p=>'project.html?id='+encodeURIComponent(p.id);
const vis=(p,i)=>p.image?`<div class="vis has"><img data-trim src="${esc(p.image)}" alt=""></div>`:`<div class="vis" style="--h:${i*47%160-60}deg"><span>${ic(p.icon)}</span></div>`;
const face=`<div class="disc">${S.photo?`<img src="${esc(S.photo)}" alt="">`:'✦'}</div>`;
const pills=`<div class="pills">${S.pills.map(x=>`<span class="pill">${L(x)}</span>`).join('')}</div>`;
const about=(body,btn)=>`<section class="glass lift about">${face}<div><span class="eye">● ${L(S.badge)}</span><h2>${U('aboutMe')}</h2><p>${L(body)}</p>${pills}${btn?`<a class="btn" href="about.html">${U('story')} ${arw}</a>`:''}</div></section>`;
const hasSec=s=>filled(s.text)||s.images.some(m=>m.src)||s.items.some(x=>filled(x.text));
const num=i=>String(i+1).padStart(2,'0'),link=v=>esc(/^https?:/.test(v)?v:'https://'+v);
const proto=p=>{const t=lang=='ar'?'البروتوتايب':'See prototype';return p.prototype?`<a class="btn ghost" href="${link(p.prototype)}" target="_blank" rel="noopener">${t}</a>`:`<span class="btn ghost off" aria-disabled="true">${t}</span>`};
const card=(p,i)=>`<article class="card row"><div><span class="eye">${num(i)} · ${L(p.tag)}</span><h3>${L(p.title)}</h3><p>${L(p.summary)}</p><div class="btns"><a class="btn" href="${url(p)}">${lang=='ar'?'دراسة الحالة':'Case study'}</a>${proto(p)}</div></div><a href="${url(p)}" tabindex="-1">${vis(p,i)}</a></article>`;
const cards=(a,cls,n)=>`<div class="grid ${cls}">${a.map((x,i)=>`<div class="glass lift">${n?`<span class="eye">${i+1}</span>`:''}<h3>${L(x.title)}</h3><p>${L(x.text)}</p></div>`).join('')}</div>`;
const shots=a=>a.length?`<div class="shots">${a.map(m=>`<figure><img data-trim src="${esc(m.src)}" alt="${L(m.caption)}">${filled(m.caption)?`<p>${L(m.caption)}</p>`:''}</figure>`).join('')}</div>`:'';
const section=(s,p)=>{const h=`<span class="eye">— ${L(s.label)}</span><h2>${L(s.title)}</h2>`,t=`<p>${L(s.text)}</p>`,imgs=shots(s.images.filter(m=>m.src));
 if(s.type!='snapshot'&&!hasSec(s))return '';
 if(s.type=='snapshot'){const a=s.items.filter(x=>filled(x.text));return a.length?`<section class="block snap">${a.map(x=>`<div class="glass"><span class="eye">${L(x.title)}</span><p>${L(x.text)}</p></div>`).join('')}</section>`:''}
 const b={overview:()=>h+`<div class="over"><div class="glass">${t}</div><div class="glass meta">${s.items.map(x=>`<div><span class="eye">${L(x.title)}</span><p>${L(x.text)}</p></div>`).join('')}</div></div>`,outcome:()=>h+`<div class="glass outcome">${t}</div>`}[s.type];
 return `<section class="block">${b?b():h+t+cards(s.items,s.type=='pair'?'two':'four',s.type=='steps')}${imgs}</section>`};
const isB=s=>/before/i.test(s.title.en+s.label.en)||/قبل|السابق/.test(s.title.ar+s.label.ar),isA=s=>/after/i.test(s.title.en+s.label.en)||/بعد/.test(s.title.ar+s.label.ar);
const compare=(b,a)=>{const T=lang=='ar'?['قبل','بعد','قبل وبعد']:['Before','After','Before & after'],col=[b,a].map(s=>s.images.filter(m=>m.src));
 const cell=(m,k)=>m?`<figure><span class="pill">${T[k]}</span><img data-trim src="${esc(m.src)}" alt="${T[k]}"></figure>`:'<span></span>';
 return `<section class="block"><span class="eye">— ${L(a.label)}</span><h2>${T[2]}</h2><div class="compare">${[b,a].map(s=>`<div>${filled(s.title)?`<h3>${L(s.title)}</h3>`:''}${filled(s.text)?`<p>${L(s.text)}</p>`:''}${cards(s.items.filter(x=>filled(x.text)),'')}</div>`).join('')}${Array.from({length:Math.max(col[0].length,col[1].length)},(_,i)=>cell(col[0][i],0)+cell(col[1][i],1)).join('')}</div></section>`};
const body=p=>{const has=s=>s.images.some(m=>m.src),b=p.sections.find(s=>has(s)&&isB(s)),a=p.sections.find(s=>s!==b&&has(s)&&isA(s));let done;
 return p.sections.map(x=>{if(a&&b&&(x===a||x===b)){if(done)return '';done=1;return compare(b,a)}return section(x,p)}).join('')};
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
const cache={};
async function trim(img){const u=img.getAttribute('src');try{cache[u]??=(async()=>{const im=new Image;im.src=u;await im.decode();
 const k=Math.min(1,400/im.width),w=Math.round(im.width*k),h=Math.round(im.height*k),c=document.createElement('canvas'),x=c.getContext('2d');c.width=w;c.height=h;x.drawImage(im,0,0,w,h);
 const d=x.getImageData(0,0,w,h).data;let l=w,t=h,r=0,b=0;for(let i=3;i<d.length;i+=4)if(d[i]>20){const X=(i>>2)%w,Y=(i>>2)/w|0;l=Math.min(l,X);r=Math.max(r,X);t=Math.min(t,Y);b=Math.max(b,Y)}
 if(r<=l)return u;const W=(r-l+1)/k,H=(b-t+1)/k;c.width=W;c.height=H;x.drawImage(im,l/k,t/k,W,H,0,0,W,H);return c.toDataURL()})();img.onload=()=>img.closest('figure')?.classList.toggle('wide',img.naturalWidth>img.naturalHeight);img.src=await cache[u]}catch{}}
const wa=()=>{let n=String(S.whatsapp||'').replace(/\D/g,'').replace(/^00/,'');if(/^05\d{8}$/.test(n))n='966'+n.slice(1);const t=lang=='ar'?'واتساب':'WhatsApp';
 return n?`<a class="social" href="https://wa.me/${n}" target="_blank" rel="noopener">${t} <bdi dir="ltr">${esc(S.whatsapp)}</bdi></a>`:`<span class="social" style="opacity:.45">${t}</span>`};
const deco=()=>{const b=document.body.dataset.bg,wrap=h=>`<div class="deco" aria-hidden="true">${h}</div>`,svg=h=>wrap(`<svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-width="1.5">${h}</svg>`);
 if(b=='cursors')return wrap([['UX',6,24],['UI',86,18],['Research',80,66],['Prototype',9,74],['User',48,88]].map(([n,x,y],i)=>`<i class="cur c${i%3}" style="left:${x}%;top:${y}%;animation-duration:${9+i*2}s">➤<b>${n}</b></i>`).join(''));
 if(b=='bezier'){const pt=(x,y)=>`<rect x="${x-5}" y="${y-5}" width="10" height="10" fill="currentColor"/>`,h=(x,y,dx,dy)=>`<path d="M${x-dx} ${y-dy}L${x+dx} ${y+dy}" stroke-dasharray="4 4"/><circle cx="${x-dx}" cy="${y-dy}" r="5"/><circle cx="${x+dx}" cy="${y+dy}" r="5"/>`+pt(x,y);
  return svg(`<path d="M-20 200C180 60 260 340 460 210S820 40 1220 180M-20 660C220 520 420 780 700 620S1040 520 1220 640"/>`+h(460,210,110,-70)+h(160,161,90,20)+h(700,620,120,-72)+h(1000,110,90,-20))}
 if(b=='wireframe')return svg(`<rect x="40" y="120" width="150" height="300" rx="24"/><path d="M60 160h80M60 190h110M60 330h110M60 360h70"/><rect x="60" y="215" width="110" height="90" rx="8"/><rect x="980" y="90" width="190" height="130" rx="10"/><path d="M980 120h190M1000 150h120M1000 175h90"/><rect x="960" y="480" width="200" height="220" rx="14"/><circle cx="1000" cy="520" r="20"/><path d="M1035 512h90M1035 532h60M980 580h160M980 610h130"/><rect x="80" y="560" width="220" height="140" rx="10"/><path d="M80 560l220 140M300 560L80 700"/>`);
 if(b=='aurora')return wrap('<i class="au"></i><i class="au"></i><i class="au"></i>');return ''};
function render(){
 document.body.dataset.bg=new URLSearchParams(location.search).get('bg')||C.theme.pattern||'dots';
 document.documentElement.lang=lang;document.documentElement.dir=lang=='ar'?'rtl':'ltr';
 const i=P.findIndex(p=>p.id==new URLSearchParams(location.search).get('id')),p=P[i];
 let m;
 if(page=='home'){const hi=L(S.hello);m=`<main><header class="hero"><h1 id="top">${lang=='en'?hi.split(' ').map(w=>`<span style="display:inline">${[...w].map(c=>`<span>${c}</span>`).join('')}</span>`).join(' '):hi}</h1><p class="type">${L(S.role)}</p><a class="cue" href="#work">${U('explore')} ↓</a></header>${about(S.about,1)}<div class="head" id="work"><h2>${U('work')}</h2><p>${L(S.workIntro)}</p></div><div class="rows">${P.map(card).join('')}</div></main>`}
 else if(page=='about')m=story();
 else if(!p)m='<main><header class="hero"><h1>404</h1><a class="btn" href="index.html">←</a></header></main>';
 else{const a=P[(i-1+P.length)%P.length],b=P[(i+1)%P.length];
  m=`<main class="case"><header class="phero ${p.image?'has':''}"><div><a class="crumb" href="index.html#work"><b class="arw">←</b> ${U('work')}</a><div class="pills"><span class="pill">${num(i)}</span><span class="pill">${L(p.tag)}</span></div><h1>${L(p.title)}</h1><p>${L(p.summary)}</p>${p.prototype?`<div class="btns">${proto(p)}</div>`:''}</div>${p.image?`<img class="hero-shot" data-trim src="${esc(p.image)}" alt="">`:''}</header>${body(p)}<div class="pager">${[[a,'prev'],[b,'next']].map(([q,k])=>`<a class="btn ghost" href="${url(q)}" title="${L(q.title)}">${k=='prev'?'<b class="arw">←</b> ':''}${U(k)}${k=='next'?' <b class="arw">→</b>':''}</a>`).join('')}</div></main>`}
 document.title=(p?L(p.title)+' — ':'')+L(S.name);
 document.body.innerHTML=deco()+`<nav><a class="logo" href="index.html">${S.logo?`<img src="${esc(S.logo)}" alt="">`:'✦'}</a><div class="acts">${page=='home'?'':`<a class="navl" href="index.html">${U('home')}</a>`}<a href="about.html">${U('about')}</a><button class="lang">${lang=='en'?'العربية':'English'}</button><a class="btn" href="${esc(S.resume)||'#'}" download>${dl}${U('resume')}</a></div></nav>${m}<footer><span class="eye">${U('touch')}</span><h2>${U('cta')}</h2><a class="btn" href="mailto:${esc(S.email)}">${U('hello')} ${arw}</a><div class="bar"><span>${L(S.name)}</span><div><a class="social" href="${esc(S.linkedin)}">LinkedIn</a>${wa()}<a class="social" href="mailto:${esc(S.email)}">${U('email')}</a></div><a href="#" onclick="scrollTo(0,0);return false">${U('top')}</a></div><p>© ${new Date().getFullYear()} ${L(S.name)}</p></footer>`;
 document.querySelectorAll('img[data-trim]').forEach(trim);
 document.querySelector('.lang').onclick=()=>{lang=lang=='en'?'ar':'en';try{localStorage.lang=lang}catch{}render()};
}
render();if(location.hash=='#work')document.getElementById('work')?.scrollIntoView();
addEventListener('pointermove',e=>{const c=e.target.closest?.('.card,.lift');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}
 document.documentElement.style.setProperty('--px',e.clientX+'px');document.documentElement.style.setProperty('--py',e.clientY+'px')});
})();
