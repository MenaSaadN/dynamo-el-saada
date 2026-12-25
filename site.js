{
const D=JSON.parse(document.getElementById('data').textContent),S=Scene,app=document.getElementById('app');
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>'&#'+m.charCodeAt()+';');
const img=id=>/^[\w-]+\.(jpg|png|webp)$/.test(id||'')?id:/^[\w-]+$/.test(id||'')?'/_blob/'+id:'';
const web=u=>/^https:\/\//.test(u||'')?u:'';
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const INK='#101426',okc=(c,f)=>/^#[0-9a-f]{6}$/i.test(c||'')?c:f,C1=okc(D.c1,'#ffd21f'),C2=okc(D.c2,'#1b3be0');
const root=document.documentElement.style,on=c=>S.lum(c)>.52?INK:'#ffffff';
for(const[k,v]of Object.entries({sun:C1,blue:C2,deep:S.mix(C2,INK,.5),onsun:on(C1),onblue:on(C2),name2:Math.abs(S.lum(C1)-S.lum(C2))>.25?C2:'#ffffff',sunlit:S.lum(C1)>.45?C1:S.mix(C1,'#ffffff',.6)}))root.setProperty('--'+k,v);
const name=(D.name1+' '+D.name2).trim();
const when=m=>new Date(`${m.date}T${m.time||'00:00'}`),fmt=(m,o)=>when(m).toLocaleDateString('ar-EG-u-nu-latn',o);
const clock=m=>m.time?'الساعة '+when(m).toLocaleTimeString('ar-EG-u-nu-latn',{hour:'numeric',minute:'2-digit'}):'';
const up=D.events.filter(m=>m.date&&+when(m)>Date.now()-(m.time?72e5:864e5)).sort((a,b)=>when(a)-when(b)),next=up[0];
const art=`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="300" fill="#ffd9d2"/><circle cx="200" cy="140" r="120" fill="#ffc4ba"/><path d="M0 262q200-44 400 0v38H0z" fill="#1b3be0"/><path d="M200 214c-50-38-104-72-98-122 5-46 70-58 98-14 28-44 93-32 98 14 6 50-48 84-98 122z" fill="#f0322b"/><path d="M200 214c50-38 104-72 98-122-3-26-25-41-48-39 30 60 0 118-50 161z" fill="#b71f22"/><path d="M200 74c16 27 32 43 32 65a32 32 0 0 1-64 0c0-22 16-38 32-65z" fill="#fff"/><path d="M193 121h14v14h14v14h-14v14h-14v-14h-14v-14h14z" fill="#f0322b"/><path d="M40 300v-34q0-34 36-40l70-14q18-2 18 12 0 10-14 14l-34 9h62q14 0 12 15-2 12-16 13l-54 25z" fill="#c98a5b"/><path d="M360 300v-34q0-34-36-40l-70-14q-18-2-18 12 0 10 14 14l34 9h-62q-14 0-12 15 2 12 16 13l54 25z" fill="#8f5a3a"/><path d="M28 300v-40l34-22 22 62zM372 300v-40l-34-22-22 62z" fill="#ffd21f"/></svg>`;
const links=(l)=>`${web(D.fb)?`<a class="btn" href="${esc(web(D.fb))}">${l}</a>`:''}`;
app.innerHTML=`<div class="ebar" id="ebar" hidden><span>الشريط ده للمحررين بس</span><button type="button" id="edit">عدّل الموقع</button></div><header class="hero"><canvas id="sky" aria-hidden="true"></canvas><div class="in">
<nav>${img(D.logo)?`<img src="${img(D.logo)}" alt="لوجو ${esc(name)}">`:''}<a href="#video">الفيديو</a><a href="#service">خدمتنا</a><a href="#photos">الصور</a><a href="#contact">انضم لينا</a></nav>
<h1><span>${esc(D.name1)}</span><span>${esc(D.name2)}</span></h1><p class="tag">${esc([D.tag,D.place].filter(Boolean).join('، '))}</p>
<div class="cta">${links('تابعنا على فيسبوك')}<a class="btn alt" href="#dynamo">شغّل الدينامو</a></div></div><img class="grp" src="group.webp" alt="صورة جماعية لخدام التيم بيضحكوا للكاميرا"></header>
<section class="vs"><div class="w"><blockquote>فرح الرب هو قوتكم</blockquote><cite>نحميا 8: 10</cite></div></section>
<section class="vd" id="video"><div class="w"><div><h2>دقيقة تعرّفك علينا</h2><p>كلها وشوش حقيقية من أيامنا. شغّل الصوت الأول.</p></div><video src="intro.mp4" poster="poster.jpg" controls playsinline preload="none"></video></div></section>
${D.memo&&D.memo.title?`<section class="mm"><div class="w">${img(D.memo.photo)?`<img src="${img(D.memo.photo)}" alt="${esc(D.memo.title)}" loading="lazy">`:''}<div><h2>${esc(D.memo.title)}</h2><blockquote>${esc(D.memo.quote)}</blockquote><p>${esc(D.memo.text)}</p></div></div></section>`:''}
${D.stories.length?`<section class="st" id="service"><div class="w"><h2>من خدمتنا</h2>${D.stories.map(s=>`<article><div class="pic">${img(s.photo)?`<img src="${img(s.photo)}" alt="${esc(s.title)}" loading="lazy">`:art}</div><div class="tx"><small>${esc(s.when)}</small><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>${web(s.src)?`<a href="${esc(web(s.src))}">اقرا الخبر</a>`:''}</div></article>`).join('')}</div></section>`:'<div id="service"></div>'}
${D.photos.length?`<section id="photos"><div class="w"><h2>صور من أيامنا</h2><div class="ga">${D.photos.map((p,i)=>`<img src="${img(p)}" alt="صورة ${i+1} من صور التيم" loading="lazy">`).join('')}</div></div></section>`:''}
<section class="ev" id="next"><div class="w"><h2>اللقاء الجاي</h2><div class="tk">${next?`<div class="dt">${fmt(next,{weekday:'long'})}<b>${fmt(next,{day:'numeric'})}</b>${fmt(next,{month:'long'})}</div><div><h3>${esc(next.title)}</h3><p>${esc([clock(next),next.at].filter(Boolean).join('، '))}</p>${next.time?'<div class="cd" id="cd"></div>':''}</div>`:`<div class="dt">قريب<b>؟</b>استنونا</div><div><h3>الميعاد لسه بيتحدد</h3><p>أول ما نحدد اللقاء أو الخدمة الجاية، هتلاقي هنا الميعاد والمكان والعد التنازلي.</p></div>`}</div>
${up.length>1?`<ul class="more">${up.slice(1).map(m=>`<li><b>${esc(m.title)}</b><span>${esc([fmt(m,{day:'numeric',month:'long'}),m.at].filter(Boolean).join('، '))}</span></li>`).join('')}</ul>`:''}</div></section>
<section class="gm" id="dynamo"><div class="w"><h2>شغّل الدينامو</h2><p>دوس بسرعة على القلب لحد ما الكنيسة كلها تنوّر.</p><canvas id="pen" role="img" aria-label="كنيسة بالليل وعقد لمبات بينوّر مع كل دوسة"></canvas><button id="shoot" type="button">دوس هنا</button><output id="say"></output></div></section>
${D.people.length?`<section><div class="w"><h2>خدام التيم</h2><div class="cards">${D.people.map(p=>`<div class="card"><div class="ph">${img(p.photo)?`<img src="${img(p.photo)}" alt="${esc(p.name)}" loading="lazy">`:esc([...p.name.trim()][0])}</div><div><b>${esc(p.name)}</b><small>${esc(p.role)}</small></div></div>`).join('')}</div></div></section>`:''}
<section class="ab"><div class="w"><h2>إحنا مين</h2><p>${esc(D.about)}</p>${D.since||D.church||D.place?`<dl>${[['الكنيسة',D.church],['المكان',D.place],['من سنة',D.since]].filter(x=>x[1]).map(([a,b])=>`<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`:''}</div></section>
<footer id="contact"><div class="w"><h2>باب الانضمام مفتوح لخدام جدد</h2><p>كن جزء من التغيير: خدمة بنّاءة ومحبة غير مشروطة.</p><div class="cta">${links('صفحتنا على فيسبوك')}${D.tel?`<a class="btn alt" href="tel:+2${esc(D.tel.replace(/\D/g,''))}">كلمنا <bdi dir="ltr">${esc(D.tel)}</bdi></a>`:''}${D.wa?`<a class="btn alt" href="https://wa.me/${esc(D.wa.replace(/\D/g,''))}">واتساب <bdi>${esc(D.wa)}</bdi></a>`:''}</div></div><canvas id="fans" aria-hidden="true"></canvas></footer><dialog id="dlg"></dialog>`;
const $=i=>document.getElementById(i);
if(next&&next.time){const tick=()=>{const s=Math.max(0,(when(next)-Date.now())/1e3);$('cd').innerHTML=s?[[s/86400,'يوم'],[s/3600%24,'ساعة'],[s/60%60,'دقيقة'],[s%60,'ثانية']].map(([v,l])=>`<div><b>${Math.floor(v)}</b>${l}</div>`).join(''):'<p>بدأنا، مستنيينك</p>'};tick();setInterval(tick,1e3)}
// الرسم
const fit=c=>{const q=Math.min(devicePixelRatio||1,2),w=c.clientWidth,h=c.clientHeight;if(c.width!==Math.round(w*q)||c.height!==Math.round(h*q)){c.width=Math.round(w*q);c.height=Math.round(h*q)}const x=c.getContext('2d');x.setTransform(q,0,0,q,0,0);return[x,w,h]};
const sun2=S.mix(C1,S.lum(C1)>.5?'#ff9d00':'#ffffff',S.lum(C1)>.5?.24:.12);
const RED='#f0322b',_=0;
const hero=t=>{const[c,w,h]=fit($('sky')),wide=w>=760;S.rays(c,w,h,wide?w*.3:w/2,h*.66,t*.1,C1,sun2);
 (wide?[[.05,.2,.03,RED],[.5,.16,.026,'#ffffff'],[.56,.5,.03,C2]]:[[.08,.47,.05,C2],[.93,.42,.058,RED],[.07,.15,.036,'#ffffff']]).forEach(([a,b,r,k])=>S.balloon(c,a*w,b*h,r*w,t,k))};
const fans=t=>{const[c,w,h]=fit($('fans'));c.clearRect(0,0,w,h);S.crowd(c,w,h,t*.7,C1,C2,h*.72,.7)};
// شغّل الدينامو: كل دوسة بتشحن، ولما يتملي الكنيسة تنوّر وتظهر آية
const AY=[['افرحوا في الرب كل حين، وأقول أيضا: افرحوا','فيلبي 4: 4'],['هذا هو اليوم الذي صنعه الرب، نبتهج ونفرح فيه','مزمور 118: 24'],['القلب الفرحان يطيب الجسم','أمثال 17: 22'],['مغبوط هو العطاء أكثر من الأخذ','أعمال 20: 35'],['ولا ينزع أحد فرحكم منكم','يوحنا 16: 22'],['فرح الرب هو قوتكم','نحميا 8: 10']];
let ch=0,lit=0,pop=0,gt=0,ay=0;const pen=$('pen');pen.style.height='clamp(400px,62vw,560px)';
const game=dt=>{gt+=dt;pop=Math.max(0,pop-dt*5);if(!lit)ch=Math.max(0,ch-dt*.13);else lit+=dt;const[c,w,h]=fit(pen),on=lit?1:0,s=Math.min(w*.9,h*.48),R=Math.min(w*.13,h*.105)*(1+.22*pop),y=h*.3,q=calm?1:gt;
 if(on)S.rays(c,w,h,w/2,y,q*.15,C2,S.mix(C2,'#ffffff',.1));else{c.fillStyle='#101b63';c.fillRect(0,0,w,h)}
 S.church(c,w/2,h*.93,s,on||ch*.3,'#fff4d6',C2);S.crowd(c,w,h,on?q*1.1:q*.3,C1,C2,h*.2,on?1.5:.2);S.lamps(c,w,h*.012,h*.07,14,on||ch,Math.max(10,h*.024),q);
 if(on&&!calm)S.confetti(c,w,h,lit*1.2+.4,90,[C1,'#ffffff',RED,'#7d92ff']);
 if(ch>.05)S.coil(c,w/2,y+R*.3,R*1.05,q*(1+ch*2),'#ff8a00',false);S.heart(c,w/2,y,R,Math.sin(q*2)*.5,RED,on||.15+ch*.85);if(ch>.05)S.coil(c,w/2,y+R*.3,R*1.05,q*(1+ch*2),C1,true);
 if(lit>6){lit=0;ch=0;$('shoot').textContent='دوس هنا'}};
const kick=()=>{if(lit)return;pop=1;ch+=.075;if(ch>=1){ch=1;lit=.01;const[a,r]=AY[ay++%AY.length];$('say').innerHTML=`${a}<small>${r}</small>`;$('shoot').textContent='نوّرت'}if(calm)game(0)};
$('shoot').addEventListener('click',kick);pen.addEventListener('click',kick);
const vis={},io=new IntersectionObserver(es=>es.forEach(e=>vis[e.target.id]=e.isIntersecting));['sky','fans','pen'].forEach(i=>io.observe($(i)));
let last=0;const loop=ms=>{const t=ms/1e3,dt=Math.min(.05,t-last);last=t;if(!document.hidden){if(vis.sky&&!calm)hero(t);if(vis.fans&&!calm)fans(t);if(vis.pen)game(dt)}requestAnimationFrame(loop)};
const still=()=>{hero(1);fans(1);game(0)};still();document.fonts.ready.then(still);addEventListener('resize',still);requestAnimationFrame(loop);
// وضع التعديل: بيظهر لصاحب الصفحة والمحررين بس
let A=null,Up=null,F=null;const dlg=$('dlg');
const f=(k,l,v,x='')=>`<label>${l}<input id="${k}" data-k="${k}" value="${esc(v)}" ${x}></label>`;
const pic=(k,v)=>Up?`<label>الصورة${v?' (موجودة)':''}<input type="file" id="up-${k}" accept="image/*" data-up="${k}"></label>`:'';
const NEW={events:()=>({title:'',date:'',time:'',at:''}),stories:()=>({title:'',when:'',text:'',src:'',photo:''}),people:()=>({name:'',role:'',photo:''})};
const form=()=>{const n='inputmode="numeric"';dlg.innerHTML=`<div class="acts"><button type="button" data-a="save">احفظ وانشر</button><button type="button" data-a="close">إلغاء</button><span id="msg" role="status"></span></div><form>
<h3>بيانات التيم</h3><div class="g2">${f('name1','الاسم، السطر الأول',F.name1)}${f('name2','السطر التاني',F.name2)}${f('tag','وصف قصير',F.tag)}${f('church','اسم الكنيسة',F.church)}${f('place','المنطقة أو المدينة',F.place)}${f('since','سنة التأسيس',F.since,n)}${f('tel','التليفون',F.tel,'inputmode="tel" dir="ltr"')}${f('wa','واتساب بكود الدولة',F.wa,'inputmode="tel" dir="ltr"')}${f('c1','اللون الأساسي',F.c1,'type="color"')}${f('c2','اللون التاني',F.c2,'type="color"')}</div>${f('fb','لينك فيسبوك',F.fb,'dir="ltr"')}<label>عن التيم<textarea id="about" data-k="about">${esc(F.about)}</textarea></label>
${Up?`<label>اللوجو<input type="file" id="logo-file" accept="image/*" data-up="logo"></label>${F.logo?`<div class="thumbs"><div><img src="${img(F.logo)}" alt="اللوجو"><button type="button" class="add" data-a="nologo">شيل</button></div></div>`:''}`:''}
${F.memo?`<h3>أبونا</h3>${f('memo.title','العنوان',F.memo.title)}${f('memo.quote','الجملة',F.memo.quote)}<label>الكلام<textarea id="memo.text" data-k="memo.text">${esc(F.memo.text)}</textarea></label>${pic('memo.photo',F.memo.photo)}`:''}<h3>المواعيد</h3>${F.events.map((m,i)=>`<div class="row">${f(`events.${i}.title`,'اسم اللقاء أو الخدمة',m.title)}<div class="g2">${f(`events.${i}.date`,'التاريخ',m.date,'type="date"')}${f(`events.${i}.time`,'الساعة',m.time,'type="time"')}</div>${f(`events.${i}.at`,'المكان',m.at)}<button type="button" data-a="del" data-l="events" data-i="${i}">امسح الميعاد</button></div>`).join('')}<button type="button" class="add" data-a="new" data-l="events">ضيف ميعاد</button>
<h3>من خدمتنا</h3>${F.stories.map((m,i)=>`<div class="row">${f(`stories.${i}.title`,'العنوان',m.title)}${f(`stories.${i}.when`,'إمتى',m.when)}<label>الحكاية<textarea id="stories.${i}.text" data-k="stories.${i}.text">${esc(m.text)}</textarea></label>${f(`stories.${i}.src`,'لينك (اختياري)',m.src,'dir="ltr"')}${pic(`stories.${i}.photo`,m.photo)}<button type="button" data-a="del" data-l="stories" data-i="${i}">امسح الحكاية</button></div>`).join('')}<button type="button" class="add" data-a="new" data-l="stories">ضيف حكاية</button>
<h3>الخدام</h3>${F.people.map((p,i)=>`<div class="row"><div class="g2">${f(`people.${i}.name`,'الاسم',p.name)}${f(`people.${i}.role`,'الدور',p.role)}</div>${pic(`people.${i}.photo`,p.photo)}<button type="button" data-a="del" data-l="people" data-i="${i}">امسح</button></div>`).join('')}<button type="button" class="add" data-a="new" data-l="people">ضيف خادم</button>
${Up?`<h3>صور التيم</h3><div class="thumbs">${F.photos.map((p,i)=>`<div><img src="${img(p)}" alt=""><button type="button" class="add" data-a="del" data-l="photos" data-i="${i}">امسح</button></div>`).join('')}</div><label>ضيف صور<input type="file" id="ph-add" accept="image/*" multiple data-up="photos"></label>`:''}</form>`};
const put=(k,v)=>{const p=k.split('.');let o=F;while(p.length>1)o=o[p.shift()];o[p[0]]=v};
const redraw=()=>{const y=dlg.scrollTop;form();dlg.scrollTop=y},open=()=>{F??=JSON.parse(JSON.stringify(D));form();dlg.showModal()},msg=s=>{$('msg').textContent=s};
const small=async b=>{const i=await createImageBitmap(b),k=Math.min(1,1400/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);const png=b.type==='image/png';return new Promise(r=>c.toBlob(r,png?'image/png':'image/jpeg',.85))};
const snap=()=>window.claude?.hot?.snapshot?.(()=>({F:dlg.open?F:null}));
dlg.addEventListener('input',e=>{const k=e.target.dataset.k;if(k){put(k,e.target.value);snap()}});
dlg.addEventListener('submit',e=>e.preventDefault());dlg.addEventListener('cancel',e=>e.preventDefault());
dlg.addEventListener('change',async e=>{const k=e.target.dataset.up;if(!k)return;msg('بيرفع...');try{for(const b of e.target.files){const{id}=await Up.upload(await small(b));k==='photos'?F.photos.push(id):put(k,id)}redraw();msg('اترفعت. دوس احفظ.');snap()}catch(x){msg('الصورة ما اترفعتش: '+(x?.message||'جرّب صورة تانية'))}});
dlg.addEventListener('click',async e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
 if(a==='close'){dlg.close();F=null;snap()}
 if(a==='nologo'){F.logo='';redraw()}
 if(a==='del'){F[b.dataset.l].splice(+b.dataset.i,1);redraw()}
 if(a==='new'){const l=b.dataset.l;F[l].push(NEW[l]());redraw();$(`${l}.${F[l].length-1}.${l==='people'?'name':'title'}`).focus()}
 if(a==='save'){F.events=F.events.filter(m=>m.title.trim());F.stories=F.stories.filter(m=>m.title.trim());F.people=F.people.filter(p=>p.name.trim());b.disabled=true;msg('بيحفظ...');
  try{await A.publish(shell(F));dlg.close();F=null}catch(x){b.disabled=false;msg(x.code==='conflict'?'حد تاني حفظ قبلك، الصفحة هتتحدث.':/not_/.test(x.code)?'الحساب ده مالوش صلاحية تعديل.':'ما اتحفظش، جرّب تاني.')}}});
$('edit').addEventListener('click',open);
(async()=>{const use=n=>window.claude?.use?.(n).catch(()=>null)??null;const[a,s,u]=await Promise.all(['artifact','assets','user'].map(use));A=a;Up=s;
 if(a&&(u?await u.canEdit():s)){$('ebar').hidden=false;if(F&&dlg.open)redraw()}})();
window.claude?.hot?.ready?.(d=>{if(d?.F){F=d.F;open()}});
}
