/* ============================================================
   الشاشات — الجزء الأول: المكونات، الدخول، الرئيسية، الكورسات، الكورس، الدرس، الكويز
   ============================================================ */
const t = (s)=>K.t(s);
const L = (o)=>K.L(o);
const I = (n,c)=>K.icon(n,c);

function durLabel(d){
  const p = String(d).split(':').map(Number), h = p[0], m = p[1]||0;
  if(!h) return K.lang==='ar' ? `${m} ${t('دقيقة')}` : `${m}m`;
  return K.lang==='ar' ? `${h}س ${m}د` : `${h}h ${m}m`;
}

/* ---------- مكونات مشتركة ---------- */
function poster(c, extra='', ratio=''){
  const st = ratio ? `;aspect-ratio:${ratio};height:auto` : '';
  return `<div class="poster" style="--p1:${c.p1};--p2:${c.p2}${st}">${extra}<div class="glyph">${I(c.icon)}</div></div>`;
}

function stars(v){
  return `<span class="stars">${I('star')}${v}</span>`;
}

function courseCard(c){
  const enrolled = K.isEnrolled(c.id);
  const cat = CATS.find(x=>x.id===c.cat);
  return `<article class="crs press" data-act="course" data-id="${c.id}">
    <div style="position:relative">
      ${poster(c)}
      <span class="chip accent" style="position:absolute;top:8px;inset-inline-start:8px;backdrop-filter:blur(8px);background:rgba(6,10,20,.55)">${L(cat)}</span>
      <button class="icon-btn" data-act="save" data-id="${c.id}" aria-label="${t('حفظ')}" style="position:absolute;top:6px;inset-inline-end:6px;width:32px;height:32px;background:rgba(6,10,20,.5);border-color:rgba(255,255,255,.14);color:${K.state.saved.includes(c.id)?'var(--gold)':'#fff'}">
        ${I('bookmark')}
      </button>
    </div>
    <div class="crs-body">
      <h3 class="crs-title">${L(c.title)}</h3>
      <div class="crs-meta">${I('user','i sm')}<span class="ellipsis">${L(K.ins(c.ins).name)}</span></div>
      <div class="crs-foot">
        ${enrolled ? `<span class="chip green">${t('مشترك')}</span>` : K.money(c.price)}
        ${stars(c.rating)}
      </div>
    </div>
  </article>`;
}

function courseRow(c){
  const enrolled = K.isEnrolled(c.id);
  return `<div class="card press course-row" data-act="course" data-id="${c.id}">
    <div class="cr-thumb">${poster(c)}</div>
    <div class="cr-body">
      <div class="cr-chips">
        <span class="chip plain cr-cat">${L(CATS.find(x=>x.id===c.cat))}</span>
        ${enrolled?`<span class="chip green cr-cat">${t('مشترك')}</span>`:''}
      </div>
      <h3 class="cr-title">${L(c.title)}</h3>
      <div class="cr-meta">
        <span class="xs dim">${L(K.ins(c.ins).name)}</span>
        ${enrolled?stars(c.rating):K.money(c.price)}
      </div>
    </div>
  </div>`;
}

function pkgCard(p, big=false){
  const items = p.courses.map(id=>K.course(id));
  return `<article class="card press" data-act="pkg" data-id="${p.id}" style="overflow:hidden">
    <div style="position:relative">
      ${poster({...items[0], p1:p.p1, p2:p.p2, icon:p.icon},'',big?'16/8':'16/9')}
      <span class="chip gold" style="position:absolute;top:9px;inset-inline-start:9px;background:rgba(6,10,20,.6);backdrop-filter:blur(8px)">${I('spark')}${L(p.tag)}</span>
      <div style="position:absolute;inset:auto 12px 10px 12px">
        <div class="p-title" style="font-size:15px">${L(p.title)}</div>
        <div class="p-sub">${items.length} ${t('كورسات')} · ${t('خصم')} ${Math.round((1-p.price/p.old)*100)}%</div>
      </div>
    </div>
    <div style="padding:12px 13px 14px">
      <div class="row between">
        <div class="row" style="gap:7px">
          ${K.money(p.price)}
          <span class="xs dim" style="text-decoration:line-through">${p.old.toLocaleString('en-US')}</span>
        </div>
        <button class="btn sm" data-act="pkg" data-id="${p.id}">${t('اشترك')}</button>
      </div>
      <div class="row" style="gap:5px;margin-top:10px;flex-wrap:wrap">
        ${items.slice(0,3).map(c=>`<span class="chip plain xs" style="padding:3px 8px;font-size:10px">${L(c.title)}</span>`).join('')}
      </div>
    </div>
  </article>`;
}

function insRow(i){
  return `<div class="card press" style="display:flex;gap:11px;padding:11px;align-items:center" data-act="instructor" data-id="${i.id}">
    <div class="avatar md" style="--a1:${i.a1};--a2:${i.a2}">${L(i.name).replace('د. ','').replace('أ. ','').replace('م. ','').charAt(0)}</div>
    <div class="grow" style="min-width:0">
      <div class="b ellipsis" style="font-size:13px">${L(i.name)}</div>
      <div class="xs dim ellipsis">${L(i.title)}</div>
    </div>
    <div class="col" style="align-items:flex-end;gap:2px">
      ${stars(i.rating)}
      <span class="xs dim">${i.students.toLocaleString('en-US')} ${t('طالب')}</span>
    </div>
  </div>`;
}

function secHead(title, sub, linkAct, linkTxt){
  return `<div class="sec-head">
    <div><h2>${title}</h2>${sub?`<div class="sec-sub">${sub}</div>`:''}</div>
    ${linkAct?`<button class="link" data-act="${linkAct}">${linkTxt||t('عرض الكل')}${I('chev')}</button>`:''}
  </div>`;
}

function footer(){
  return `<div class="footer">
    <div class="f-logo"><img src="logo.png" alt="الخطوة أكاديمي"></div>
    <div class="b" style="font-size:12px">${t('الخطوة أكاديمي')}</div>
    <p>${t('كل خطوة بتبني مستقبلك')} · ${t('منصة تعليمية')}</p>
    <p style="opacity:.7">${t('نسخة تجريبية — بيانات وهمية')}</p>
  </div>`;
}

/* ---------- تسجيل الدخول ---------- */
let authMode = 'login';
let authRole = 'student';

function screenAuth(){
  const roles = [
    {id:'student', label:t('طالب'), icon:'graduation'},
    {id:'parent', label:t('ولي أمر'), icon:'users'},
    {id:'teacher', label:t('محاضر'), icon:'briefcase'}
  ];
  const signup = authMode === 'signup';
  return {
    hdr:{title:t('الخطوة أكاديمي'), sub:t('منصة تعليمية'), logo:true},
    html:`<div class="auth stagger">
      <div class="row" style="gap:13px;margin:6px 0 22px">
        <div class="auth-logo"><img src="logo.png" alt="الخطوة أكاديمي"></div>
        <div class="grow">
          <h1 style="font-size:19px;font-weight:800;line-height:1.35">${t('أهلاً بيك في الخطوة أكاديمي')}</h1>
          <p class="sm dim" style="margin-top:3px">${t('سجّل دخولك وابدأ من حيث وقفت')}</p>
        </div>
      </div>

      <div class="b sm" style="margin-bottom:8px">${t('اختار دورك')}</div>
      <div class="roles">
        ${roles.map(r=>`<button class="role ${authRole===r.id?'on':''}" data-act="role" data-id="${r.id}">${I(r.icon)}<span>${r.label}</span></button>`).join('')}
      </div>

      <div class="col" style="gap:11px;margin-top:18px">
        ${signup?`<div class="field"><label>${t('الاسم')}</label><input class="input" id="f-name" placeholder="أحمد محمود" value="أحمد محمود"></div>`:''}
        <div class="field"><label>${t('البريد الإلكتروني')}</label><input class="input" id="f-email" inputmode="email" placeholder="ahmed@khotwa.app" value="ahmed@khotwa.app"></div>
        <div class="field"><label>${t('كلمة المرور')}</label><input class="input" id="f-pass" type="password" placeholder="••••••••" value="khotwa2026"></div>
      </div>

      <button class="btn block" style="margin-top:16px" data-act="login">${signup?t('إنشاء حساب'):t('دخول')}${I('chev')}</button>
      <button class="btn ghost block" style="margin-top:9px" data-act="auth-toggle">${signup?t('عندي حساب بالفعل'):t('إنشاء حساب جديد')}</button>

      <div class="dotline" style="margin:18px 0">${t('دخول تجريبي')}</div>
      <p class="xs dim" style="text-align:center;line-height:1.8">${t('مفيش تحقق حقيقي — أي بيانات هتشتغل، وده عرض تجريبي بس')}</p>
      <div style="flex:1"></div>
      <div class="footer" style="padding-top:22px"><div class="f-logo"><img src="logo.png" alt=""></div><p>${t('كل خطوة بتبني مستقبلك')}</p></div>
    </div>`
  };
}

/* ---------- الرئيسية ---------- */
function screenHome(){
  const s = K.state;
  const cont = s.enrolled[0] ? K.course(s.enrolled[0]) : COURSES[2];
  const prog = s.progress[cont.id] || {pct:38, lesson:'الدرس 2'};
  const top = COURSES.slice(0,6);
  const ins = INSTRUCTORS.slice(0,4);
  return {
    hdr:{title:`${t('أهلاً')} ${s.session?s.session.name.split(' ')[0]:'أحمد'}`, sub:`<span class="dot"></span> ${roleLabel(s.session?s.session.role:'student')} · ${s.wallet.points} ${t('نقطة')}`, logo:true, bell:true},
    html:`<div class="stagger">

      <div class="hero">
        <div class="hero-art">
          <div class="hero-glyph">${I(cont.icon)}</div>
          <span class="chip pct" style="background:rgba(6,10,20,.55);backdrop-filter:blur(8px)">${I('clock')}${prog.pct}%</span>
          <div class="hero-inner">
            <div class="eyebrow">${I('flame')} ${t('كمّل من حيث وقفت')}</div>
            <div class="hero-title">${L(cont.title)}</div>
            <div class="hero-sub">${prog.lesson || 'الدرس 2'} · ${L(K.ins(cont.ins).name)}</div>
            <div class="hero-foot">
              <div class="pbar"><i style="width:${prog.pct}%"></i></div>
              <button class="hero-play" data-act="resume" data-id="${cont.id}" aria-label="${t('كمّل الدرس')}">${I('play')}</button>
            </div>
          </div>
        </div>
      </div>

      <div class="tiles mt-14">
        <div class="tile"><div class="t-ico">${I('flame')}</div><div class="t-val num">${s.wallet.points}</div><div class="t-lbl">${t('نقاطي')}</div></div>
        <div class="tile"><div class="t-ico">${I('book')}</div><div class="t-val num">${s.enrolled.length}</div><div class="t-lbl">${t('كورساتي')}</div></div>
        <div class="tile"><div class="t-ico">${I('trophy')}</div><div class="t-val num">1</div><div class="t-lbl">${t('الشهادات')}</div></div>
      </div>

      ${secHead(t('الكورسات'), t('مختارة ليك من كل الأقسام'), 'go-courses')}
      <div class="hscroll">${top.map(courseCard).join('')}</div>

      ${secHead(t('الباقات'), t('اشترك في أكتر من كورس ووفّر'), 'go-packages')}
      <div class="hscroll" style="gap:12px">${PACKAGES.slice(0,3).map(p=>`<div style="width:270px;flex:none">${pkgCard(p)}</div>`).join('')}</div>

      ${secHead(t('المحاضرين'), t('نخبة من المدرسين'), 'go-instructors')}
      <div class="hscroll" style="gap:10px">
        ${ins.map(i=>`<div class="card press" style="width:132px;flex:none;padding:14px 10px;text-align:center" data-act="instructor" data-id="${i.id}">
          <div class="avatar lg" style="--a1:${i.a1};--a2:${i.a2};margin:0 auto 9px">${L(i.name).replace('د. ','').replace('أ. ','').replace('م. ','').charAt(0)}</div>
          <div class="b ellipsis" style="font-size:12px">${L(i.name)}</div>
          <div class="xs dim ellipsis" style="margin-top:2px">${L(i.title)}</div>
          <div style="margin-top:7px">${stars(i.rating)}</div>
        </div>`).join('')}
      </div>

      ${secHead(t('المتجر'), t('منتجات الخطوة'), 'go-store')}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        ${PRODUCTS.slice(0,4).map(p=>`<div class="card press" data-act="product" data-id="${p.id}" style="overflow:hidden">
          ${poster({...p},'','16/11')}
          <div style="padding:10px 11px 12px">
            <div class="b ellipsis" style="font-size:12.5px">${L(p.name)}</div>
            <div class="row between" style="margin-top:7px">${K.money(p.price)}<button class="btn grey sm" data-act="buy" data-id="${p.id}" style="padding:6px 10px;font-size:11px">${t('اشتري')}</button></div>
          </div>
        </div>`).join('')}
      </div>

      ${footer()}
    </div>`
  };
}

function roleLabel(r){ return r==='parent'?t('ولي أمر'):r==='teacher'?t('محاضر'):t('طالب'); }

/* ---------- قائمة الكورسات ---------- */
function screenCourses(){
  const q = (K.ui.search||'').trim();
  let list = COURSES.filter(c=>K.ui.filter==='all'||c.cat===K.ui.filter);
  if(q) list = list.filter(c=>L(c.title).includes(q)||L(K.ins(c.ins).name).includes(q));
  list = list.slice().sort((a,b)=> K.ui.sort==='price' ? a.price-b.price : b.rating-a.rating);
  return {
    hdr:{title:t('الكورسات'), sub:`${COURSES.length} ${t('كورس')} · ${t('كل الأقسام')}`, logo:true, bell:true},
    html:`<div class="stagger">
      <div class="searchbar">${I('search')}<input id="q" placeholder="${t('ابحث عن كورس أو محاضر')}" value="${K.esc(K.ui.search)}"></div>
      <div class="filters" style="margin-top:12px">
        ${CATS.map(c=>`<button class="chip ${K.ui.filter===c.id?'on':''}" data-act="filter" data-id="${c.id}">${L(c)}</button>`).join('')}
      </div>
      <div class="row between" style="margin:14px 2px 10px">
        <span class="sm dim">${list.length} ${t('نتيجة')}</span>
        <button class="chip plain" data-act="sort">${I('filter')} ${K.ui.sort==='price'?t('ترتيب: الأقل سعراً'):t('ترتيب: الأعلى تقييم')}</button>
      </div>
      <div class="col" style="gap:10px">
        ${list.length?list.map(courseRow).join(''):`<div class="empty"><div class="e-ico">${I('search')}</div><div class="b">${t('مفيش نتائج')}</div><div class="sm">${t('جرّب كلمة تانية أو قسم مختلف')}</div></div>`}
      </div>
      ${footer()}
    </div>`
  };
}

/* ---------- صفحة الكورس ---------- */
function screenCourse(id){
  const c = K.course(id) || COURSES[0];
  const enrolled = K.isEnrolled(c.id);
  const ins = K.ins(c.ins);
  const lessons = K.lessonCount(c);
  const saved = K.state.saved.includes(c.id);
  return {
    hdr:{title:L(c.title), sub:`${L(ins.name)} · ${lessons} ${t('درس')}`, back:true, logo:true},
    html:`<div class="stagger">
      <div class="hero" style="margin-bottom:14px">
        <div class="hero-art" style="aspect-ratio:16/9">
          <div style="position:absolute;inset:0;z-index:1">${poster(c)}</div>
          <div class="hero-inner" style="z-index:4">
            <div class="row" style="gap:6px;margin-bottom:7px">
              <span class="chip accent" style="background:rgba(6,10,20,.6);backdrop-filter:blur(8px)">${L(CATS.find(x=>x.id===c.cat))}</span>
              ${enrolled?`<span class="chip green">${t('أنت مشترك')}</span>`:''}
            </div>
            <div class="hero-title" style="font-size:20px">${L(c.title)}</div>
            <div class="hero-sub">${L(c.sub)}</div>
          </div>
        </div>
      </div>

      <div class="card" style="padding:14px">
        <div class="row between">
          <div class="row" style="gap:8px">
            ${stars(c.rating)}<span class="xs dim">(${c.reviews} ${t('تقييم')})</span>
          </div>
          <div class="row" style="gap:12px">
            <span class="row xs dim" style="gap:4px">${I('play','i sm')}${lessons} ${t('درس')}</span>
            <span class="row xs dim" style="gap:4px">${I('clock','i sm')}${c.hours} ${t('ساعة')}</span>
          </div>
        </div>
        <div class="divider" style="margin:12px 0"></div>
        <div class="row" style="gap:11px" data-act="instructor" data-id="${ins.id}">
          <div class="avatar md" style="--a1:${ins.a1};--a2:${ins.a2}">${L(ins.name).replace('د. ','').replace('أ. ','').replace('م. ','').charAt(0)}</div>
          <div class="grow">
            <div class="b" style="font-size:13px">${L(ins.name)}</div>
            <div class="xs dim">${L(ins.title)}</div>
          </div>
          <span class="chip">${I('chev')} ${t('صفحة المحاضر')}</span>
        </div>
      </div>

      <div class="card mt-14" style="padding:15px;display:flex;align-items:center;gap:12px;background:linear-gradient(135deg,rgba(var(--accent-rgb),.16),rgba(255,255,255,.02))">
        <div class="grow">
          <div class="xs dim">${t('سعر الكورس')}</div>
          <div style="margin-top:2px">${K.money(c.price)}</div>
        </div>
        ${enrolled
          ? `<button class="btn green" data-act="resume" data-id="${c.id}">${I('play')} ${t('كمّل الدرس')}</button>`
          : `<button class="btn" data-act="subscribe" data-id="${c.id}">${t('اشترك الآن')}${I('chev')}</button>`}
      </div>

      <div class="mt-18">
        <h2 style="font-size:15px;font-weight:800;margin-bottom:7px">${t('عن الكورس')}</h2>
        <p class="sm muted" style="line-height:1.9">${L(c.desc)}</p>
      </div>

      ${secHead(t('الفصول'), `${c.chapters.length} ${t('فصول')} · ${lessons} ${t('درس')}`)}
      <div>
        ${c.chapters.map((ch,ci)=>{
          const open = K.ui.openCh[`${c.id}-${ci}`] ?? ci===0;
          return `<div class="acc ${open?'open':''}">
            <button class="acc-head" data-act="acc" data-key="${c.id}-${ci}">
              <span class="acc-idx">${ci+1}</span>
              <span class="grow"><span class="acc-title" style="display:block">${L(ch.title)}</span><span class="acc-sub">${ch.lessons.length} ${t('درس')} · ${ch.lessons.some(x=>x.free)&&!enrolled?t('درس مجاني'):t('مقفول')}</span></span>
              <span class="acc-chev">${I('chev')}</span>
            </button>
            <div class="acc-body">
              ${ch.lessons.map((l)=>{
                const locked = !enrolled && !l.free;
                return `<div class="lesson ${locked?'locked':''}" data-act="lesson" data-id="${c.id}" data-lid="${l.id}">
                  <span class="l-ico">${I(locked?'lock':'play')}</span>
                  <span class="l-t"><span class="l-name">${t('الدرس')} ${l.title.replace('الدرس ','')}</span><span class="l-meta">${durLabel(l.dur)}</span></span>
                  ${l.free&&!enrolled?`<span class="l-tag">${t('معاينة مجانية')}</span>`:(locked?`<span class="l-tag lock">${t('مقفول')}</span>`:`<span class="l-tag" style="background:rgba(var(--accent-rgb),.16);color:#cfe0ff;border-color:rgba(var(--accent-rgb),.3)">${t('مشترك')}</span>`)}
                </div>`;
              }).join('')}
            </div>
          </div>`;
        }).join('')}
      </div>

      ${secHead(t('التقييمات'), `${c.reviews} ${t('تقييم')} · ${c.rating}/5`)}
      <div class="col" style="gap:10px">
        ${[['سارة م.','4.9','الشرح منظم جداً والملخصات بتوفر وقت كبير.'],['محمد ع.','4.8','أحسن كورس شرحته لحد دلوقتي، والأسئلة بعد كل درس جامدة.'],['نور هـ.','5.0','الرسومات خلت الحفظ سهل بجد.']].map(([n,r,txt])=>`
          <div class="card" style="padding:13px">
            <div class="row" style="gap:9px">
              <div class="avatar sm" style="--a1:${c.p1};--a2:${c.p2}">${n.charAt(0)}</div>
              <div class="grow"><div class="b" style="font-size:12.5px">${n}</div><div class="xs dim">${t('طالب')} · ${t('مشترك')}</div></div>
              ${stars(r)}
            </div>
            <p class="sm muted" style="margin-top:9px;line-height:1.8">${txt}</p>
          </div>`).join('')}
      </div>
      ${footer()}
    </div>`
  };
}

/* ---------- مشغل الدرس ---------- */
function screenLesson(cid, lid){
  const c = K.course(cid) || COURSES[0];
  const all = K.allLessons(c);
  const idx = all.findIndex(l=>l.id===lid);
  const lesson = all[idx] || all[0];
  const next = all[idx+1];
  const tab = K.ui.tab;
  const notes = K.state.notes[lesson.id] || [];
  const quizDone = K.state.quiz[c.id];
  const enrolled = K.isEnrolled(c.id);
  const locked = !enrolled && !lesson.free;

  if(locked){
    return screenCourse(cid);
  }

  const tabs = [['files',t('المرفقات')],['quiz',t('الكويز')],['rate',t('التقييم')],['notes',t('ملاحظاتي')],['support',t('الدعم')]];

  let tabHtml = '';
  if(tab==='files'){
    tabHtml = `<div class="col" style="gap:9px">
      ${[['ملخص الدرس.pdf','1.8 MB','pdf'],['شرائح العرض.pptx','4.2 MB','ppt'],['أسئلة الدرس.pdf','640 KB','pdf']].map(([n,s])=>`
        <div class="card" style="padding:12px;display:flex;align-items:center;gap:11px">
          <div class="li-ico" style="flex:none;width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:rgba(var(--accent-rgb),.14);border:1px solid rgba(var(--accent-rgb),.25);color:var(--accent)">${I('file')}</div>
          <div class="grow"><div class="b" style="font-size:12.5px">${n}</div><div class="xs dim">${s}</div></div>
          <button class="btn ghost sm" data-act="download" data-name="${n}">${I('download')} ${t('تحميل')}</button>
        </div>`).join('')}
    </div>`;
  } else if(tab==='quiz'){
    tabHtml = `<div class="card sheen" style="padding:16px;background:linear-gradient(135deg,rgba(var(--accent-rgb),.20),rgba(255,255,255,.02))">
      <div class="row between">
        <div>
          <div class="b" style="font-size:14px">${t('اختبر نفسك')}</div>
          <div class="xs dim" style="margin-top:3px">5 ${t('الأسئلة')} · 5 ${t('دقيقة')}</div>
        </div>
        <div class="avatar sq" style="width:44px;height:44px;background:rgba(var(--accent-rgb),.2);color:var(--accent);border:1px solid rgba(var(--accent-rgb),.3)">${I('spark')}</div>
      </div>
      ${quizDone?`<div class="chip green mt-10">${I('check')} ${t('أعلى نتيجة')}: ${quizDone.best}%</div>`:''}
      <button class="btn block" style="margin-top:14px" data-act="quiz" data-id="${c.id}">${quizDone?t('حاول تاني'):t('ابدأ الكويز')}${I('chev')}</button>
    </div>`;
  } else if(tab==='rate'){
    tabHtml = `<div class="card" style="padding:18px;text-align:center">
      <div class="b" style="font-size:14px">${t('قيّم الدرس')}</div>
      <p class="xs dim" style="margin-top:4px">${t('رأيك بيساعدنا نحسّن المحتوى')}</p>
      <div class="row" style="justify-content:center;gap:8px;margin:16px 0 6px" id="rate-stars">
        ${[1,2,3,4,5].map(n=>`<button class="star-btn" data-act="rate" data-n="${n}" style="background:none;border:0;padding:2px;cursor:pointer;color:${n<=(K.ui.rate||0)?'var(--gold)':'var(--txt-3)'}">${I('star','i lg')}</button>`).join('')}
      </div>
      <button class="btn ghost block" style="margin-top:8px" data-act="rate-send">${t('إرسال')}</button>
    </div>`;
  } else if(tab==='notes'){
    tabHtml = `<div class="col" style="gap:10px">
      <div class="card" style="padding:13px">
        <textarea class="input" id="note" placeholder="${t('اكتب ملاحظة على الدرس...')}"></textarea>
        <button class="btn block" style="margin-top:9px" data-act="note-save" data-lid="${lesson.id}">${t('حفظ')}</button>
      </div>
      ${notes.length?notes.map(n=>`<div class="card" style="padding:12px">
        <div class="row between"><span class="xs dim">${n.time}</span><span class="chip plain xs" style="font-size:9.5px">${t('ملاحظاتي')}</span></div>
        <p class="sm" style="margin-top:7px;line-height:1.8">${K.esc(n.text)}</p>
      </div>`).join(''):`<div class="empty" style="padding:24px"><div class="e-ico">${I('note')}</div><div class="sm">${t('ملاحظاتك')} هتظهر هنا</div></div>`}
    </div>`;
  } else {
    tabHtml = `<div class="card" style="padding:0;overflow:hidden">
      <div style="padding:14px 14px 0">
        <div class="row" style="gap:10px">
          <div class="avatar sm" style="--a1:var(--accent);--a2:var(--accent-2)">${I('support')}</div>
          <div class="grow"><div class="b" style="font-size:12.5px">${t('دعم فني')}</div><div class="xs" style="color:var(--green)">${t('متاح دلوقتي')}</div></div>
        </div>
        <div id="chat-box" style="margin:12px 0;display:flex;flex-direction:column;gap:8px">
          <div style="align-self:flex-start;max-width:82%;background:var(--surface-2);border:1px solid var(--line);padding:10px 12px;border-radius:14px 14px 14px 4px;font-size:12.5px">${t('أهلاً بيك 👋 اسألني في أي حاجة عن الدرس أو المنصة.')}</div>
        </div>
      </div>
      <div class="row" style="gap:8px;padding:12px 14px;border-top:1px solid var(--line)">
        <input class="input" id="chat-in" placeholder="${t('اكتب رسالتك...')}" style="padding:11px 12px;font-size:12.5px">
        <button class="btn sm" data-act="chat-send" style="padding:11px 14px">${I('chev')}</button>
      </div>
    </div>`;
  }

  return {
    hdr:{title:`${t('الدرس')} ${lesson.title.replace('الدرس ','')}`, sub:`${L(c.title)} · ${idx+1}/${all.length}`, back:true, logo:true, backTo:`#/course/${c.id}`},
    html:`<div class="stagger">
      <div class="player">
        <div class="vid" id="vid">
          <div class="vid-glyph">${I(c.icon)}</div>
          <div class="vid-cap">${L(c.title)}</div>
          <button class="big-play" data-act="play" aria-label="${t('تشغيل')}">${I('play')}</button>
          <div class="scan"></div>
          <span class="qbadge chip" style="background:rgba(6,10,20,.6);backdrop-filter:blur(8px)">HD · ${t('الدرس')} ${idx+1}</span>
          <div class="ctl">
            <div class="row">
              <button data-act="play" id="playbtn">${I('play')}</button>
              <div class="tl"><i id="tl"></i></div>
              <span class="time num" id="tt" dir="ltr">00:00 / ${lesson.dur}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="row between mt-14" style="align-items:flex-start">
        <div class="grow">
          <h1 style="font-size:16px;font-weight:800;line-height:1.4">${t('الدرس')} ${lesson.title.replace('الدرس ','')} — ${L(c.title)}</h1>
          <div class="row" style="gap:6px;margin-top:6px">
            <span class="chip">${I('clock')}${lesson.dur}</span>
            <span class="chip">${I('user')}${L(K.ins(c.ins).name)}</span>
          </div>
        </div>
        <button class="icon-btn" data-act="save" data-id="${c.id}" style="color:${K.state.saved.includes(c.id)?'var(--gold)':''}">${I('bookmark')}</button>
      </div>

      <div class="seg mt-14">
        ${tabs.map(([k,l])=>`<button class="${tab===k?'on':''}" data-act="tab" data-id="${k}">${l}</button>`).join('')}
      </div>
      <div class="mt-14">${tabHtml}</div>

      <div class="card mt-14" style="padding:14px;display:flex;align-items:center;gap:11px">
        <div class="grow">
          <div class="xs dim">${t('الدرس التالي')}</div>
          <div class="b" style="font-size:13px;margin-top:2px">${next?`${t('الدرس')} ${next.title.replace('الدرس ','')}`:t('دي آخر حاجة في الكورس')}</div>
        </div>
        ${next?`<button class="btn sm" data-act="lesson" data-id="${c.id}" data-lid="${next.id}">${t('التالي')}${I('chev')}</button>`:`<span class="chip green">${I('check')} ${t('خلصت')}</span>`}
      </div>
      ${footer()}
    </div>`
  };
}

/* ---------- الكويز ---------- */
function screenQuiz(cid){
  const c = K.course(cid) || COURSES[0];
  const u = K.ui;
  const total = QUIZ.length;

  if(!u.quizOpen){
    return {
      hdr:{title:t('الكويز'), sub:L(c.title), back:true, backTo:`#/lesson/${c.id}/${K.allLessons(c)[0].id}`},
      html:`<div class="stagger">
        <div class="card sheen" style="padding:22px;text-align:center;background:linear-gradient(160deg,rgba(var(--accent-rgb),.22),rgba(255,255,255,.02))">
          <div class="avatar sq" style="width:62px;height:62px;margin:0 auto 12px;background:rgba(var(--accent-rgb),.22);color:var(--accent);border:1px solid rgba(var(--accent-rgb),.3)">${I('spark','i lg')}</div>
          <h1 style="font-size:18px;font-weight:800">${t('كويز')} ${L(c.title)}</h1>
          <p class="sm dim" style="margin-top:5px">${t('5 أسئلة على الدرس الأخير')}</p>
          <div class="row" style="justify-content:center;gap:8px;margin-top:14px">
            <span class="chip">${I('clock')}5 ${t('دقيقة')}</span>
            <span class="chip">${I('spark')}${total} ${t('الأسئلة')}</span>
          </div>
          <button class="btn block" style="margin-top:18px" data-act="quiz-start">${t('ابدأ الكويز')}${I('chev')}</button>
        </div>
        <div class="card mt-14" style="padding:14px">
          <div class="b sm" style="margin-bottom:8px">${t('قبل ما تبدأ')}</div>
          <div class="col" style="gap:8px">
            ${[t('كل سؤال له إجابة واحدة صح'),t('تقدر ترجع للسؤال اللي قبله'),t('النتيجة بتظهر في الآخر مع المراجعة')].map(x=>`<div class="row" style="gap:8px"><span style="color:var(--green)">${I('check','i sm')}</span><span class="sm muted">${x}</span></div>`).join('')}
          </div>
        </div>
      </div>`
    };
  }

  if(u.qDone){
    const correct = QUIZ.reduce((a,q,i)=>a+(u.qAns[i]===q.a?1:0),0);
    const pct = Math.round(correct/total*100);
    const R = 58, C = 2*Math.PI*R;
    if(u.qReview){
      return {
        hdr:{title:t('مراجعة الإجابات'), sub:`${correct}/${total}`, back:true, logo:true, backTo:`#/quiz/${c.id}`},
        html:`<div class="stagger">
          <div class="row between" style="margin-bottom:12px">
            <span class="chip green">${I('check')}${correct} ${t('صحيح')}</span>
            <span class="chip" style="color:var(--red);border-color:rgba(255,111,111,.3)">${I('x')}${total-correct} ${t('خطأ')}</span>
          </div>
          ${QUIZ.map((q,i)=>{
            const ok = u.qAns[i]===q.a;
            return `<div class="card" style="padding:14px;margin-bottom:10px">
              <div class="row between"><span class="q-num">${t('سؤال')} ${i+1}</span><span class="chip ${ok?'green':''}" style="${ok?'':'color:var(--red);border-color:rgba(255,111,111,.3)'}">${ok?t('صحيح'):t('خطأ')}</span></div>
              <div class="q-text" style="font-size:14px">${L(q.q)}</div>
              <div class="col" style="gap:6px;margin-top:10px">
                <div class="opt ${q.a===i?'right':''}" style="margin:0">${L(q.o[q.a])}</div>
                ${u.qAns[i]!==q.a?`<div class="opt wrong" style="margin:0">${L(q.o[u.qAns[i]])}</div>`:''}
              </div>
              <p class="xs dim" style="margin-top:9px;line-height:1.8">${L(q.why)}</p>
            </div>`;
          }).join('')}
          <button class="btn ghost block" data-act="quiz-back">${t('رجوع للكورس')}</button>
        </div>`
      };
    }
    return {
      hdr:{title:t('النتيجة'), sub:L(c.title), back:true, logo:true, backTo:`#/course/${c.id}`},
      html:`<div class="stagger">
        <div class="card sheen" style="padding:24px;text-align:center">
          <div class="ring">
            <svg width="132" height="132"><circle cx="66" cy="66" r="${R}" stroke="rgba(255,255,255,.1)" stroke-width="10" fill="none"/>
              <circle cx="66" cy="66" r="${R}" stroke="url(#g1)" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-pct/100)}" style="transition:stroke-dashoffset 1s var(--ease)"/>
              <defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--accent)"/><stop offset="1" stop-color="#9fc0ff"/></linearGradient></defs>
            </svg>
            <div class="r-val num">${pct}%</div>
          </div>
          <h1 style="font-size:18px;font-weight:800;margin-top:14px">${pct>=80?t('أداء ممتاز'):pct>=50?t('كويس'):t('حاول تاني')}</h1>
          <p class="sm dim" style="margin-top:4px">${correct} ${t('صحيح')} من ${total}</p>
          <div class="row" style="justify-content:center;gap:8px;margin-top:14px">
            <span class="chip gold">${I('flame')}+${correct*8} ${t('نقطة')}</span>
            <span class="chip">${I('clock')}4:12</span>
          </div>
          <div class="row" style="gap:9px;margin-top:18px">
            <button class="btn ghost grow" data-act="quiz-review">${t('مراجعة الإجابات')}</button>
            <button class="btn grow" data-act="quiz-back">${t('تم')}</button>
          </div>
        </div>
        <div class="card mt-14" style="padding:14px">
          <div class="b sm" style="margin-bottom:8px">${t('توزيع الإجابات')}</div>
          ${QUIZ.map((q,i)=>`<div class="row between" style="padding:7px 0;border-bottom:1px solid var(--line)">
            <span class="sm">${t('سؤال')} ${i+1}</span>
            <span class="chip ${u.qAns[i]===q.a?'green':''}" style="${u.qAns[i]===q.a?'':'color:var(--red);border-color:rgba(255,111,111,.3)'}">${u.qAns[i]===q.a?t('صحيح'):t('خطأ')}</span>
          </div>`).join('')}
        </div>
      </div>`
    };
  }

  const q = QUIZ[u.qIdx];
  return {
    hdr:{title:`${t('سؤال')} ${u.qIdx+1} / ${total}`, sub:L(c.title), back:true, logo:true, backTo:`#/quiz/${c.id}`},
    html:`<div class="stagger">
      <div class="pbar" style="height:6px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden">
        <i style="display:block;height:100%;width:${((u.qIdx+1)/total)*100}%;background:linear-gradient(90deg,var(--accent),#9fc0ff);border-radius:99px;transition:width .4s var(--ease)"></i>
      </div>
      <div class="q-card mt-14">
        <div class="q-num">${t('سؤال')} ${u.qIdx+1} ${t('من')} ${total}</div>
        <div class="q-text">${L(q.q)}</div>
        <div class="col" style="margin-top:6px">
          ${q.o.map((o,oi)=>`<button class="opt ${u.qAns[u.qIdx]===oi?'on':''}" data-act="quiz-answer" data-i="${oi}">
            <span class="k">${'أبجد'.charAt(oi)}</span><span>${L(o)}</span>
          </button>`).join('')}
        </div>
      </div>
      <div class="row" style="gap:9px;margin-top:14px">
        <button class="btn ghost" style="flex:1" data-act="quiz-prev" ${u.qIdx===0?'disabled':''}>${t('السابق')}</button>
        ${u.qIdx<total-1
          ? `<button class="btn" style="flex:1.4" data-act="quiz-next">${t('التالي')}${I('chev')}</button>`
          : `<button class="btn green" style="flex:1.4" data-act="quiz-finish">${t('إنهاء الكويز')}${I('check')}</button>`}
      </div>
      <div class="row" style="justify-content:center;gap:6px;margin-top:16px">
        ${QUIZ.map((_,i)=>`<span style="width:7px;height:7px;border-radius:99px;background:${i===u.qIdx?'var(--accent)':(u.qAns[i]!==undefined?'rgba(255,255,255,.4)':'rgba(255,255,255,.14)')}"></span>`).join('')}
      </div>
    </div>`
  };
}
