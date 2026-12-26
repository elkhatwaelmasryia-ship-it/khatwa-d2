/* ============================================================
   الشاشات — الجزء الثاني: المحاضرين، الباقات، المتجر، الحساب، الإعدادات، الدعم، لوحة الأدمن
   ============================================================ */

/* ---------- المحاضرين ---------- */
function screenInstructors(){
  const grid = K.ui.insView === 'grid';
  return {
    hdr:{title:t('المحاضرين'), sub:`${INSTRUCTORS.length} ${t('محاضر')}`, logo:true, bell:true},
    html:`<div class="stagger">
      <div class="row between">
        <div class="searchbar grow">${I('search')}<input id="q" placeholder="${t('ابحث عن محاضر')}" value="${K.esc(K.ui.search)}"></div>
        <div class="row" style="gap:6px">
          <button class="icon-btn" data-act="ins-view" data-id="list" style="${!grid?'color:var(--accent);border-color:rgba(var(--accent-rgb),.4)':''}">${I('list')}</button>
          <button class="icon-btn" data-act="ins-view" data-id="grid" style="${grid?'color:var(--accent);border-color:rgba(var(--accent-rgb),.4)':''}">${I('grid')}</button>
        </div>
      </div>

      ${grid?`<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px">
        ${INSTRUCTORS.map(i=>`<div class="card press" style="padding:16px 12px;text-align:center" data-act="instructor" data-id="${i.id}">
          <div class="avatar lg" style="--a1:${i.a1};--a2:${i.a2};margin:0 auto 10px">${L(i.name).replace('د. ','').replace('أ. ','').replace('م. ','').charAt(0)}</div>
          <div class="b ellipsis" style="font-size:12.5px">${L(i.name)}</div>
          <div class="xs dim ellipsis" style="margin-top:2px">${L(i.title)}</div>
          <div style="margin-top:8px">${stars(i.rating)}</div>
          <span class="chip xs mt-6" style="font-size:10px">${INSTRUCTORS.length} ${t('كورسات')}</span>
        </div>`).join('')}
      </div>`:`<div class="col" style="gap:9px;margin-top:14px">${INSTRUCTORS.map(insRow).join('')}</div>`}
      ${footer()}
    </div>`
  };
}

function screenInstructor(id){
  const i = K.ins(id) || INSTRUCTORS[0];
  const courses = COURSES.filter(c=>c.ins===i.id);
  return {
    hdr:{title:L(i.name), sub:L(i.title), back:true, logo:true},
    html:`<div class="stagger">
      <div class="card sheen" style="padding:18px;text-align:center;background:linear-gradient(160deg,rgba(var(--accent-rgb),.18),rgba(255,255,255,.02))">
        <div class="avatar lg" style="--a1:${i.a1};--a2:${i.a2};width:88px;height:88px;font-size:30px;margin:0 auto 12px">${L(i.name).replace('د. ','').replace('أ. ','').replace('م. ','').charAt(0)}</div>
        <h1 style="font-size:17px;font-weight:800">${L(i.name)}</h1>
        <p class="sm dim" style="margin-top:3px">${L(i.title)}</p>
        <div class="row" style="justify-content:center;gap:18px;margin-top:16px">
          <div><div class="b num" style="font-size:15px">${courses.length}</div><div class="xs dim">${t('كورسات')}</div></div>
          <div style="width:1px;background:var(--line)"></div>
          <div><div class="b num" style="font-size:15px">${i.students.toLocaleString('en-US')}</div><div class="xs dim">${t('طالب')}</div></div>
          <div style="width:1px;background:var(--line)"></div>
          <div><div class="b num" style="font-size:15px;color:var(--gold)">${i.rating}</div><div class="xs dim">${t('التقييم')}</div></div>
        </div>
        <div class="row" style="gap:8px;margin-top:16px">
          <button class="btn grow" data-act="toast" data-msg="${t('تم إرسال رسالتك')}">${I('chat')} ${t('تواصل')}</button>
          <button class="btn ghost" data-act="toast" data-msg="${t('الكورس في المحفوظات')}">${I('bookmark')}</button>
        </div>
      </div>

      <div class="card mt-14" style="padding:15px">
        <div class="b sm" style="margin-bottom:6px">${t('نبذة')}</div>
        <p class="sm muted" style="line-height:1.9">${L(i.bio)}</p>
      </div>

      ${secHead(t('كورسات المحاضر'), `${courses.length} ${t('كورسات')}`)}
      <div class="col" style="gap:10px">${courses.map(courseRow).join('')}</div>
      ${footer()}
    </div>`
  };
}

/* ---------- الباقات ---------- */
function screenPackages(){
  return {
    hdr:{title:t('الباقات'), sub:t('اشترك في أكتر من كورس ووفّر'), logo:true, bell:true},
    html:`<div class="stagger">
      <div class="card sheen" style="padding:18px;background:linear-gradient(140deg,rgba(var(--accent-rgb),.28),rgba(255,255,255,.02))">
        <div class="eyebrow xs b" style="color:#cfdcff">${I('flame')} ${t('عرض محدود')}</div>
        <h1 style="font-size:19px;font-weight:800;margin-top:6px;line-height:1.4">${t('وفّر لحد 30% لما تشترك في باقة')}</h1>
        <p class="sm" style="color:rgba(255,255,255,.7);margin-top:5px">${t('الباقة بتفتح كل كورساتها فوراً + شهادة واحدة.')}</p>
        <div class="row" style="gap:8px;margin-top:14px">
          <span class="chip" style="background:rgba(6,10,20,.45)">${I('clock')}${t('ينتهي بعد')} <b class="num" id="cd">12:45:09</b></span>
        </div>
      </div>
      <div class="col" style="gap:12px;margin-top:16px">
        ${PACKAGES.map(p=>pkgCard(p,true)).join('')}
      </div>
      ${footer()}
    </div>`
  };
}

/* ---------- المتجر ---------- */
function screenStore(){
  const cats = [{id:'all',ar:'الكل',en:'All'},{id:'clothes',ar:'ملابس',en:'Clothes'},{id:'notes',ar:'مذكرات',en:'Notes'},{id:'tools',ar:'أدوات',en:'Tools'}];
  const list = PRODUCTS.filter(p=>K.ui.filter==='all'||p.cat===K.ui.filter);
  return {
    hdr:{title:t('المتجر'), sub:t('منتجات الخطوة أكاديمي'), logo:true, bell:true},
    html:`<div class="stagger">
      <div class="filters">
        ${cats.map(c=>`<button class="chip ${K.ui.filter===c.id?'on':''}" data-act="filter" data-id="${c.id}">${L(c)}</button>`).join('')}
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px">
        ${list.map(p=>`<div class="card press" style="overflow:hidden" data-act="product" data-id="${p.id}">
          <div style="aspect-ratio:1/1">${poster(p)}</div>
          <div style="padding:11px 12px 13px">
            <div class="b ellipsis" style="font-size:12.5px">${L(p.name)}</div>
            <div class="xs dim" style="margin-top:2px">${L(cats.find(c=>c.id===p.cat)||cats[0])}</div>
            <div class="row between" style="margin-top:9px">
              ${K.money(p.price)}
              <button class="btn grey sm" data-act="buy" data-id="${p.id}" style="padding:7px 11px;font-size:11px">${t('اشتري')}</button>
            </div>
          </div>
        </div>`).join('')}
      </div>
      <div class="card mt-14" style="padding:14px;display:flex;gap:11px;align-items:center">
        <div class="li-ico" style="flex:none;width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:var(--surface-2);border:1px solid var(--line)">${I('bag')}</div>
        <div class="grow"><div class="b" style="font-size:12.5px">${t('استلام من الأكاديمية')}</div><div class="xs dim">${t('أو توصيل داخل الجيزة والقاهرة')}</div></div>
        <span class="chip green">${t('مجاني')}</span>
      </div>
      ${footer()}
    </div>`
  };
}

/* ---------- الحساب ---------- */
function screenAccount(){
  const s = K.state;
  const name = s.session ? s.session.name : 'أحمد محمود';
  const rows = [
    ['my-courses','book',t('كورساتي'),`${s.enrolled.length} ${t('كورسات')}`],
    ['saved','bookmark',t('المحفوظات'),`${s.saved.length}`],
    ['notifications','bell',t('الإشعارات'),s.notifRead?'':t('جديد')],
    ['wallet','wallet',t('المحفظة'),`${s.wallet.points} ${t('نقطة')}`],
    ['admin','gauge',t('لوحة التحكم'),t('معاينة لوحة الأدمن')],
    ['settings','settings',t('الإعدادات'),''],
    ['support','support',t('الدعم'),'']
  ];
  return {
    hdr:{title:t('حسابي'), sub:name, logo:true, bell:true},
    html:`<div class="stagger">
      <div class="card sheen" style="padding:18px;position:relative;overflow:hidden">
        <div style="position:absolute;inset:0;opacity:.5;background:
          radial-gradient(circle at 88% 12%,rgba(var(--accent-rgb),.45),transparent 55%),
          repeating-linear-gradient(135deg,rgba(255,255,255,.05) 0 2px,transparent 2px 14px)"></div>
        <div class="row" style="gap:13px;position:relative">
          <div class="avatar lg" style="--a1:var(--accent);--a2:var(--accent-2);width:62px;height:62px;font-size:22px">${name.charAt(0)}</div>
          <div class="grow">
            <div class="b" style="font-size:16px">${name}</div>
            <div class="xs dim" style="margin-top:2px">${roleLabel(s.session?s.session.role:'student')} · ${t('ثانوية عامة')}</div>
            <div class="row" style="gap:6px;margin-top:7px">
              <span class="chip gold xs" style="font-size:10px">${I('flame')}${s.wallet.points} ${t('نقطة')}</span>
              <span class="chip green xs" style="font-size:10px">${I('shield')}${t('موثّق')}</span>
            </div>
          </div>
        </div>
        <div class="row" style="gap:8px;margin-top:16px;position:relative">
          <button class="btn ghost grow sm" data-act="go" data-id="my-courses">${I('play')} ${t('كورساتي')}</button>
          <button class="btn grow sm" data-act="go" data-id="settings">${I('settings')} ${t('الإعدادات')}</button>
        </div>
      </div>

      <div class="list mt-14">
        ${rows.map(([r,ic,label,end])=>`<button class="li" data-act="go" data-id="${r}">
          <span class="li-ico">${I(ic)}</span>
          <span class="li-txt"><span class="li-title">${label}</span></span>
          <span class="li-end">${end?`<span class="${r==='notifications'?'chip accent':'dim'}" style="${r==='notifications'?'padding:2px 8px;font-size:10px':''}">${end}</span>`:''}${I('chev')}</span>
        </button>`).join('')}
      </div>

      <div class="list mt-14">
        <button class="li danger" data-act="logout"><span class="li-ico">${I('logout')}</span><span class="li-txt"><span class="li-title">${t('تسجيل الخروج')}</span></span><span class="li-end">${I('chev')}</span></button>
      </div>
      <p class="xs dim" style="text-align:center;margin-top:16px">${t('الخطوة أكاديمي')} · v2.0 · ${t('نسخة تجريبية')}</p>
      ${footer()}
    </div>`
  };
}

function screenMyCourses(){
  const list = K.state.enrolled.map(K.course).filter(Boolean);
  return {
    hdr:{title:t('كورساتي'), sub:`${list.length} ${t('كورسات')}`, back:true, logo:true},
    html:`<div class="stagger">
      ${list.length?list.map(c=>{
        const p = K.state.progress[c.id]||{pct:0};
        return `<div class="card press course-row" style="margin-bottom:10px" data-act="course" data-id="${c.id}">
          <div class="cr-thumb">${poster(c)}</div>
          <div class="cr-body">
            <h3 class="cr-title">${L(c.title)}</h3>
            <div class="xs dim">${L(K.ins(c.ins).name)}</div>
            <div class="row" style="gap:7px;margin-top:4px">
              <div style="flex:1;height:5px;border-radius:99px;background:rgba(255,255,255,.12);overflow:hidden"><i style="display:block;height:100%;width:${p.pct||0}%;background:linear-gradient(90deg,var(--accent),#9fc0ff);border-radius:99px"></i></div>
              <span class="xs num dim">${p.pct||0}%</span>
            </div>
          </div>
        </div>`;
      }).join(''):`<div class="empty"><div class="e-ico">${I('book')}</div><div class="b">${t('مفيش كورسات لسه')}</div><button class="btn sm" data-act="go-courses">${t('تصفح الكورسات')}</button></div>`}
      ${footer()}
    </div>`
  };
}

function screenSaved(){
  const list = K.state.saved.map(K.course).filter(Boolean);
  return {
    hdr:{title:t('المحفوظات'), sub:`${list.length}`, back:true, logo:true},
    html:`<div class="stagger">
      ${list.length?`<div class="col" style="gap:10px">${list.map(courseRow).join('')}</div>`
        :`<div class="empty"><div class="e-ico">${I('bookmark')}</div><div class="b">${t('لا يوجد شيء هنا بعد')}</div><div class="sm">${t('اضغط على العلامة في أي كورس لحفظه')}</div><button class="btn sm mt-10" data-act="go-courses">${t('تصفح الكورسات')}</button></div>`}
      ${footer()}
    </div>`
  };
}

function screenNotifications(){
  return {
    hdr:{title:t('الإشعارات'), sub:`${NOTIFS.length}`, back:true, logo:true},
    html:`<div class="stagger">
      <div class="col" style="gap:9px">
        ${NOTIFS.map((n,idx)=>`<div class="card" style="padding:13px;display:flex;gap:11px;${!K.state.notifRead&&idx<2?'border-color:rgba(var(--accent-rgb),.35)':''}">
          <div class="li-ico" style="flex:none;width:36px;height:36px;border-radius:12px;display:grid;place-items:center;background:rgba(var(--accent-rgb),.14);border:1px solid rgba(var(--accent-rgb),.24);color:var(--accent)">${I(n.icon)}</div>
          <div class="grow">
            <div class="row between"><span class="b" style="font-size:12.5px">${L(n.title)}</span>${!K.state.notifRead&&idx<2?'<span style="width:7px;height:7px;border-radius:50%;background:var(--accent)"></span>':''}</div>
            <div class="xs muted" style="margin-top:3px;line-height:1.7">${L(n.body)}</div>
            <div class="xs dim" style="margin-top:4px">${L(n.time)}</div>
          </div>
        </div>`).join('')}
      </div>
      <button class="btn ghost block mt-14" data-act="notif-read">${t('تحديد الكل كمقروء')}</button>
      ${footer()}
    </div>`
  };
}

function screenWallet(){
  const s = K.state.wallet;
  const tx = [
    ['+40',t('كويز التشريح'),t('امبارح')],
    ['+120',t('إكمال درس'),t('من 3 أيام')],
    ['-350',t('اشتراك كورس التمريض'),t('من أسبوع')],
    ['+65',t('مشاهدة يومية'),t('من 10 أيام')]
  ];
  return {
    hdr:{title:t('المحفظة'), sub:`${s.points} ${t('نقطة')}`, back:true, logo:true},
    html:`<div class="stagger">
      <div class="card sheen" style="padding:20px;background:linear-gradient(140deg,rgba(var(--accent-rgb),.35),rgba(10,18,40,.6))">
        <div class="xs" style="color:rgba(255,255,255,.7)">${t('رصيدك')}</div>
        <div class="row" style="align-items:baseline;gap:6px;margin-top:4px">
          <span class="num" style="font-size:32px;font-weight:800;color:#fff">${s.points}</span>
          <span class="sm" style="color:rgba(255,255,255,.75)">${t('نقطة')}</span>
        </div>
        <div class="row between" style="margin-top:14px">
          <span class="chip" style="background:rgba(6,10,20,.4)">${I('wallet')}${s.balance.toLocaleString('en-US')} ${t('ج.م')}</span>
          <button class="btn sm" data-act="toast" data-msg="${t('الاستبدال هيتفعّل قريبًا')}">${t('استبدل بكورس')}</button>
        </div>
      </div>
      <div class="card mt-14" style="padding:14px">
        <div class="row between" style="margin-bottom:8px"><span class="b sm">${t('الحركات')}</span><span class="xs dim">${t('آخر 30 يوم')}</span></div>
        ${tx.map(([v,n,d])=>`<div class="row between" style="padding:10px 0;border-bottom:1px solid var(--line)">
          <div><div class="sm">${n}</div><div class="xs dim">${d}</div></div>
          <span class="b num" style="color:${v.startsWith('+')?'var(--green)':'var(--txt-2)'};font-size:13px">${v}</span>
        </div>`).join('')}
      </div>
      ${footer()}
    </div>`
  };
}

/* ---------- الإعدادات ---------- */
function screenSettings(){
  const accents = [['cobalt','#3b7bff'],['violet','#8b5cf6'],['emerald','#2fd08a'],['amber','#f3b13e'],['rose','#ff5f8f'],['teal','#22c9d6']];
  const s = K.state;
  return {
    hdr:{title:t('الإعدادات'), sub:t('تخصيص التجربة'), back:true, logo:true},
    html:`<div class="stagger">
      <div class="card" style="padding:16px">
        <div class="b sm">${t('لون الأكسنت')}</div>
        <p class="xs dim" style="margin-top:3px">${t('بيغيّر ألوان المنصة كلها فوراً')}</p>
        <div class="swatches mt-10">
          ${accents.map(([k,c])=>`<button class="sw ${s.accent===k?'on':''}" data-act="accent" data-id="${k}" style="background:linear-gradient(135deg,${c},rgba(0,0,0,.5))">${I('check','i sm')}</button>`).join('')}
        </div>
      </div>

      <div class="card mt-14" style="padding:6px 16px">
        <div class="sw-row">
          <div class="li-ico" style="width:34px;height:34px;border-radius:11px;display:grid;place-items:center;background:var(--surface-2);border:1px solid var(--line)">${I('spark')}</div>
          <div class="grow"><div class="b sm">${t('الوضع الغامق')}</div><div class="xs dim">${t('الافتراضي — سينمائي غامق')}</div></div>
          <button class="toggle ${s.theme==='dark'?'on':''}" data-act="theme"><i></i></button>
        </div>
        <div class="sw-row">
          <div class="li-ico" style="width:34px;height:34px;border-radius:11px;display:grid;place-items:center;background:var(--surface-2);border:1px solid var(--line)">${I('book')}</div>
          <div class="grow"><div class="b sm">${t('اللغة')}</div><div class="xs dim">${s.lang==='en'?'English':'العربية'} · RTL</div></div>
          <div class="seg" style="padding:3px">
            <button class="${s.lang==='ar'?'on':''}" data-act="lang" data-id="ar" style="padding:6px 10px;font-size:11px">${t('عربي')}</button>
            <button class="${s.lang==='en'?'on':''}" data-act="lang" data-id="en" style="padding:6px 10px;font-size:11px">${t('إنجليزي')}</button>
          </div>
        </div>
        <div class="sw-row">
          <div class="li-ico" style="width:34px;height:34px;border-radius:11px;display:grid;place-items:center;background:var(--surface-2);border:1px solid var(--line)">${I('clock')}</div>
          <div class="grow"><div class="b sm">${t('تقليل الحركة')}</div><div class="xs dim">${t('لما تكون الترانزيشنز كتير على عينك')}</div></div>
          <button class="toggle ${s.reduce?'on':''}" data-act="reduce"><i></i></button>
        </div>
      </div>

      <div class="list mt-14">
        <button class="li" data-act="go" data-id="support"><span class="li-ico">${I('support')}</span><span class="li-txt"><span class="li-title">${t('الدعم')}</span><span class="li-sub">${t('دعم فني 24/7')}</span></span><span class="li-end">${I('chev')}</span></button>
        <button class="li" data-act="toast" data-msg="${t('قريبًا')}"><span class="li-ico">${I('shield')}</span><span class="li-txt"><span class="li-title">${t('الخصوصية')}</span></span><span class="li-end">${I('chev')}</span></button>
        <button class="li" data-act="toast" data-msg="${t('الخطوة أكاديمي v2.0')}"><span class="li-ico">${I('spark')}</span><span class="li-txt"><span class="li-title">${t('عن المنصة')}</span><span class="li-sub">v2.0</span></span><span class="li-end">${I('chev')}</span></button>
      </div>
      ${footer()}
    </div>`
  };
}

/* ---------- الدعم ---------- */
function screenSupport(){
  return {
    hdr:{title:t('الدعم'), sub:t('دعم فني 24/7'), back:true, logo:true},
    html:`<div class="stagger">
      <div class="card sheen" style="padding:18px;text-align:center;background:linear-gradient(150deg,rgba(var(--accent-rgb),.22),rgba(255,255,255,.02))">
        <div class="avatar sq" style="width:56px;height:56px;margin:0 auto 10px;background:rgba(var(--accent-rgb),.2);color:var(--accent);border:1px solid rgba(var(--accent-rgb),.3)">${I('support','i lg')}</div>
        <h1 style="font-size:16px;font-weight:800">${t('إحنا معاك')}</h1>
        <p class="sm dim" style="margin-top:4px">${t('ابعتلنا في أي وقت، بنرد في أقل من ساعة.')}</p>
      </div>

      <div class="col" style="gap:9px;margin-top:14px">
        ${[[t('واتساب'),'201061386911','chat','#2fd08a'],[t('اتصال'),'+201061386911','phone','#3b7bff'],[t('بريد إلكتروني'),'support@khotwa.app','mail','#8b5cf6']].map(([l,v,ic,c])=>`
          <a class="card press" style="padding:13px;display:flex;gap:11px;align-items:center;text-decoration:none;color:inherit" href="${ic==='chat'?'https://wa.me/'+v.replace('+',''):ic==='phone'?'tel:'+v:'mailto:'+v}">
            <div style="flex:none;width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:${c}22;border:1px solid ${c}44;color:${c}">${I(ic)}</div>
            <div class="grow"><div class="b" style="font-size:12.5px">${l}</div><div class="xs dim num">${v}</div></div>
            ${I('chev')}
          </a>`).join('')}
      </div>

      <div class="card mt-14" style="padding:0;overflow:hidden">
        <div style="padding:14px 14px 0">
          <div class="b sm">${t('محادثة فورية')}</div>
          <div id="chat-box" style="margin:12px 0;display:flex;flex-direction:column;gap:8px">
            <div style="align-self:flex-start;max-width:82%;background:var(--surface-2);border:1px solid var(--line);padding:10px 12px;border-radius:14px 14px 14px 4px;font-size:12.5px">${t('أهلاً 👋 قوللنا مشكلتك وهنساعدك فوراً.')}</div>
          </div>
        </div>
        <div class="row" style="gap:8px;padding:12px 14px;border-top:1px solid var(--line)">
          <input class="input" id="chat-in" placeholder="${t('اكتب رسالتك...')}" style="padding:11px 12px;font-size:12.5px">
          <button class="btn sm" data-act="chat-send" style="padding:11px 14px">${I('chev')}</button>
        </div>
      </div>
      ${footer()}
    </div>`
  };
}

/* ---------- لوحة الأدمن ---------- */
function screenAdmin(){
  const kpis = [
    ['users',t('الطلاب'),'2,480','+12%'],
    ['play',t('الكورسات المفعّلة'),'32','+3'],
    ['wallet',t('إيراد الشهر'),'84,300','+18%'],
    ['spark',t('اشتراكات جديدة'),'146','+9%']
  ];
  const bars = [42,58,50,72,66,84,78];
  const days = ['س','ح','ن','ث','ر','خ','ج'];
  const rows = [
    ['سارة محمود','التشريح والفسيولوجيا','480','اليوم'],
    ['محمد عبد الله','الفيزياء','620','اليوم'],
    ['نور هشام','باقة الصحة','1,290','امبارح'],
    ['يوسف سمير','Python','720','امبارح'],
    ['ملك أحمد','الكيمياء العضوية','590','امبارح']
  ];
  return {
    hdr:{title:t('لوحة التحكم'), sub:t('معاينة — بيانات وهمية'), back:true, logo:true},
    html:`<div class="stagger">
      <div class="row between" style="margin-bottom:12px">
        <span class="chip accent">${I('gauge')}${t('أدمن')}</span>
        <span class="chip">${t('آخر 7 أيام')}</span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        ${kpis.map(([ic,l,v,d])=>`<div class="card" style="padding:13px">
          <div class="row between"><div class="li-ico" style="width:30px;height:30px;border-radius:10px;display:grid;place-items:center;background:rgba(var(--accent-rgb),.14);border:1px solid rgba(var(--accent-rgb),.24);color:var(--accent)">${I(ic,'i sm')}</div><span class="xs" style="color:var(--green)">${d}</span></div>
          <div class="num b" style="font-size:19px;margin-top:9px">${v}</div>
          <div class="xs dim">${l}</div>
        </div>`).join('')}
      </div>

      <div class="card mt-14" style="padding:15px">
        <div class="row between"><span class="b sm">${t('ملخص الأداء')}</span><span class="xs dim">${t('إيراد أسبوعي')}</span></div>
        <div class="bars">
          ${bars.map((h,i)=>`<div class="bar" style="height:${h}%;animation-delay:${i*.06}s"><span>${days[i]}</span></div>`).join('')}
        </div>
      </div>

      <div class="card mt-14" style="padding:15px;overflow-x:auto">
        <div class="row between" style="margin-bottom:6px"><span class="b sm">${t('أحدث الاشتراكات')}</span><button class="chip plain xs" style="font-size:10px" data-act="toast" data-msg="${t('كل الاشتراكات')}">${t('عرض الكل')}</button></div>
        <table class="tbl">
          <thead><tr><th>${t('الاسم')}</th><th>${t('الكورس')}</th><th>${t('الإجمالي')}</th></tr></thead>
          <tbody>${rows.map(r=>`<tr><td>${r[0]}</td><td class="dim">${r[1]}</td><td class="b num">${r[2]}</td></tr>`).join('')}</tbody>
        </table>
      </div>

      <div class="card mt-14" style="padding:15px">
        <div class="b sm" style="margin-bottom:10px">${t('أفضل الكورسات')}</div>
        ${COURSES.slice(0,4).map((c,i)=>`<div class="row" style="gap:9px;padding:8px 0;border-bottom:1px solid var(--line)">
          <span class="acc-idx" style="width:24px;height:24px;font-size:10px">${i+1}</span>
          <span class="grow sm ellipsis">${L(c.title)}</span>
          <span class="xs dim num">${c.reviews}</span>
          ${stars(c.rating)}
        </div>`).join('')}
      </div>
      ${footer()}
    </div>`
  };
}
