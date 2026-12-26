/* ============================================================
   الراوتر + الهيدر + الناف بار + الأحداث
   ============================================================ */

const ROUTES = {
  'auth': () => screenAuth(),
  'home': () => screenHome(),
  'courses': () => screenCourses(),
  'course': (p) => screenCourse(p[0]),
  'lesson': (p) => screenLesson(p[0], p[1]),
  'quiz': (p) => screenQuiz(p[0]),
  'instructors': () => screenInstructors(),
  'instructor': (p) => screenInstructor(p[0]),
  'packages': () => screenPackages(),
  'store': () => screenStore(),
  'account': () => screenAccount(),
  'my-courses': () => screenMyCourses(),
  'saved': () => screenSaved(),
  'notifications': () => screenNotifications(),
  'wallet': () => screenWallet(),
  'settings': () => screenSettings(),
  'support': () => screenSupport(),
  'admin': () => screenAdmin()
};

const NAV = [
  {id:'home', label:'الرئيسية', icon:'home'},
  {id:'courses', label:'الكورسات', icon:'grid'},
  {ai:true},
  {id:'store', label:'المتجر', icon:'bag'},
  {id:'account', label:'حسابي', icon:'user'}
];

let CURRENT = {name:'home', params:[]};
let timers = [];

function parseHash(){
  const h = (location.hash || '#/home').replace(/^#\/?/, '');
  const [name, ...params] = h.split('/');
  return {name: ROUTES[name] ? name : 'home', params: params.map(decodeURIComponent)};
}

function applyTheme(){
  const s = K.state;
  document.documentElement.dataset.theme = s.theme;
  document.documentElement.dataset.accent = s.accent;
  document.documentElement.lang = s.lang;
  document.documentElement.dir = s.lang === 'en' ? 'ltr' : 'rtl';
  document.documentElement.classList.toggle('reduce', !!s.reduce);
  const meta = document.querySelector('meta[name=theme-color]');
  if(meta) meta.setAttribute('content', s.theme === 'light' ? '#f4f6fb' : '#05070e');
}

function renderHeader(cfg = {}){
  const hdr = document.getElementById('hdr');
  const sub = cfg.sub ? (typeof cfg.sub === 'string' && cfg.sub.includes('<') ? cfg.sub : `<span>${K.esc(cfg.sub)}</span>`) : '';
  hdr.innerHTML = `
    ${cfg.back ? `<button class="icon-btn" data-act="back" data-to="${cfg.backTo||''}" aria-label="${K.t('رجوع')}">${K.icon('back')}</button>` : ''}
    ${cfg.logo ? `<div class="brand-chip"><img src="logo.png" alt="الخطوة أكاديمي"></div>` : ''}
    <div class="hdr-brand">
      <div class="hdr-txt">
        <p class="hdr-title">${K.esc(cfg.title || 'الخطوة أكاديمي')}</p>
        ${sub ? `<p class="hdr-sub">${sub}</p>` : ''}
      </div>
    </div>
    ${cfg.bell ? `<button class="icon-btn" data-act="go" data-id="notifications" aria-label="${K.t('الإشعارات')}" style="position:relative">
        ${K.icon('bell')}${!K.state.notifRead ? '<span class="badge-dot"></span>' : ''}
      </button>` : ''}
  `;
}

function renderNav(name){
  const nav = document.getElementById('nav');
  nav.style.display = (name === 'auth') ? 'none' : '';
  nav.innerHTML = NAV.map(item => {
    if(item.ai){
      return `<button class="nav-ai" data-act="ai" aria-label="${K.t('مساعد خطوة')}">
        <span class="ai-ring"><span class="ai-chip"><img src="logo.png" alt=""></span></span>
        <span class="ai-label">${K.t('مساعد خطوة')}</span>
      </button>`;
    }
    const on = name === item.id || (item.id==='courses' && ['course','lesson','quiz','instructors','instructor','packages'].includes(name)) || (item.id==='account' && ['account','my-courses','saved','notifications','wallet','settings','support','admin'].includes(name));
    return `<a class="nav-item ${on?'on':''}" href="#/${item.id}">${K.icon(item.icon)}<span>${K.t(item.label)}</span></a>`;
  }).join('');
}

function render(scrollTop = false){
  const {name, params} = parseHash();
  if(!K.state.session && name !== 'auth'){ location.hash = '#/auth'; return; }
  if(K.state.session && name === 'auth'){ /* allow viewing */ }
  CURRENT = {name, params};

  timers.forEach(clearInterval); timers = [];

  const out = ROUTES[name](params) || {};
  document.getElementById('main').innerHTML = out.html || '';
  renderHeader(out.hdr || {});
  renderNav(name);

  // search binding
  const q = document.getElementById('q');
  if(q){
    q.addEventListener('input', (e)=>{
      K.ui.search = e.target.value;
      const pos = e.target.selectionStart;
      render(false);
      const q2 = document.getElementById('q');
      if(q2){ q2.focus(); try{ q2.setSelectionRange(pos,pos); }catch(_){} }
    });
  }

  if(name === 'packages') startCountdown();
  if(scrollTop) window.scrollTo({top:0, behavior:'instant'});
  document.getElementById('main').scrollTop = 0;
}

function startCountdown(){
  let total = 12*3600 + 45*60 + 9;
  const el = document.getElementById('cd');
  if(!el) return;
  const tick = ()=>{
    total = Math.max(0, total-1);
    const h = String(Math.floor(total/3600)).padStart(2,'0');
    const m = String(Math.floor(total%3600/60)).padStart(2,'0');
    const s = String(total%60).padStart(2,'0');
    el.textContent = `${h}:${m}:${s}`;
  };
  timers.push(setInterval(tick, 1000));
}

/* ---------- toast / sheet ---------- */
let toastT;
function toast(msg){
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(()=>el.classList.remove('show'), 2200);
}

function openSheet(html){
  const wrap = document.getElementById('sheet');
  document.getElementById('sheet-body').innerHTML = html;
  wrap.hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeSheet(){
  document.getElementById('sheet').hidden = true;
  document.body.style.overflow = '';
}

/* ---------- sheets ---------- */
function paymentSheet(courseId){
  const c = K.course(courseId);
  const total = c.price;
  openSheet(`
    <h3>${K.t('إتمام الاشتراك')}</h3>
    <p class="sheet-sub">${K.L(c.title)}</p>
    <div class="card" style="padding:14px;background:rgba(255,255,255,.04)">
      <div class="row between"><span class="sm muted">${K.t('سعر الكورس')}</span><span class="sm b">${total} ${K.t('ج.م')}</span></div>
      <div class="row between" style="margin-top:7px"><span class="sm muted">${K.t('رسوم إدارية')}</span><span class="sm b">0 ${K.t('ج.م')}</span></div>
      <div class="divider" style="margin:11px 0"></div>
      <div class="row between"><span class="b">${K.t('الإجمالي')}</span><span style="font-size:18px">${K.money(total)}</span></div>
    </div>
    <div class="b sm" style="margin:16px 0 4px">${K.t('طريقة الدفع')}</div>
    ${[['VISA','فيزا / ماستركارد',''],['MEEZA','ميزة',''],['wallet','فودافون كاش',''],['INSTAPAY','انستاباي','dark'],['APPLE PAY','Apple Pay','dark']].map((m,i)=>`
      <div class="pm ${i===0?'on':''}" data-act="pm" data-i="${i}">
        <span class="pm-logo ${m[2]}">${m[0]}</span>
        <span class="grow b" style="font-size:12.5px">${m[1]}</span>
        <span style="width:16px;height:16px;border-radius:50%;border:1.5px solid ${i===0?'var(--accent)':'var(--line-2)'};display:grid;place-items:center">${i===0?'<span style="width:8px;height:8px;border-radius:50%;background:var(--accent)"></span>':''}</span>
      </div>`).join('')}
    <button class="btn block" style="margin-top:16px" data-act="pay" data-id="${c.id}">${K.t('ادفع الآن')} · ${total} ${K.t('ج.م')}</button>
    <p class="xs dim" style="text-align:center;margin-top:10px">${K.t('بيانات وهمية — مفيش دفع حقيقي')}</p>
  `);
}

function packageSheet(id){
  const p = PACKAGES.find(x=>x.id===id);
  const items = p.courses.map(K.course);
  openSheet(`
    <h3>${K.L(p.title)}</h3>
    <p class="sheet-sub">${items.length} ${K.t('كورسات')} · ${K.t('وفّر')} ${Math.round((1-p.price/p.old)*100)}%</p>
    <div style="border-radius:18px;overflow:hidden;margin-bottom:14px">${poster({...items[0], p1:p.p1, p2:p.p2, icon:p.icon},'','16/10')}</div>
    <div class="col" style="gap:8px">
      ${items.map(c=>`<div class="card" style="padding:10px;display:flex;gap:10px;align-items:center">
        <div class="li-ico" style="width:32px;height:32px;border-radius:10px;display:grid;place-items:center;background:rgba(var(--accent-rgb),.14);border:1px solid rgba(var(--accent-rgb),.24);color:var(--accent)">${K.icon(c.icon,'i sm')}</div>
        <span class="grow sm b ellipsis">${K.L(c.title)}</span>
        <span class="xs dim">${c.price} ${K.t('ج.م')}</span>
      </div>`).join('')}
    </div>
    <div class="row between" style="margin-top:16px"><span class="b">${K.t('الإجمالي')}</span><span style="font-size:18px">${K.money(p.price)}</span></div>
    <button class="btn block" style="margin-top:14px" data-act="pay-pkg" data-id="${p.id}">${K.t('اشترك في الباقة')} · ${p.price} ${K.t('ج.م')}</button>
    <p class="xs dim" style="text-align:center;margin-top:10px">${K.t('بيانات وهمية — مفيش دفع حقيقي')}</p>
  `);
}

function productSheet(id){
  const p = PRODUCTS.find(x=>x.id===id);
  openSheet(`
    <h3>${K.L(p.name)}</h3>
    <p class="sheet-sub">${K.t('منتجات الخطوة')}</p>
    <div style="border-radius:18px;overflow:hidden">${poster(p,'','16/11')}</div>
    <div class="row between" style="margin-top:14px"><span class="b">${K.t('السعر')}</span><span style="font-size:18px">${K.money(p.price)}</span></div>
    <div class="row wrap" style="gap:7px;margin-top:12px">
      ${['S','M','L','XL'].map((s,i)=>`<span class="chip ${i===1?'on':''}">${s}</span>`).join('')}
    </div>
    <button class="btn block" style="margin-top:16px" data-act="buy" data-id="${p.id}">${K.t('اشتري')} · ${p.price} ${K.t('ج.م')}</button>
    <p class="xs dim" style="text-align:center;margin-top:10px">${K.t('الدفع في المتجر قريبًا')}</p>
  `);
}

function aiSheet(){
  openSheet(`
    <div class="row" style="gap:10px;margin-bottom:10px">
      <div class="brand-chip" style="width:38px;height:34px"><img src="logo.png" alt="" style="width:28px"></div>
      <div><h3 style="margin:0;font-size:15px">${K.t('مساعد خطوة')}</h3><div class="xs" style="color:var(--green)">${K.t('متاح دلوقتي')}</div></div>
    </div>
    <div id="chat-box" style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px">
      <div style="align-self:flex-start;max-width:85%;background:var(--surface-2);border:1px solid var(--line);padding:11px 13px;border-radius:15px 15px 15px 5px;font-size:13px;line-height:1.7">${K.t('أهلاً 👋 أنا مساعد خطوة. أقدر أساعدك تختار كورس، تعرف مواعيدك، أو تلاقي درس معيّن.')}</div>
      <div class="row wrap" style="gap:6px;margin-top:2px">
        ${[K.t('رشّحلي كورس'),K.t('إيه مواعيد الكويزات؟'),K.t('فين كورساتي؟')].map(x=>`<button class="chip" data-act="ai-q" data-q="${x}">${x}</button>`).join('')}
      </div>
    </div>
    <div class="row" style="gap:8px">
      <input class="input" id="ai-in" placeholder="${K.t('اكتب رسالتك...')}" style="padding:11px 12px;font-size:12.5px">
      <button class="btn sm" data-act="ai-send" style="padding:11px 14px">${K.icon('chev')}</button>
    </div>
  `);
}

/* ---------- actions ---------- */
const ACTIONS = {
  'go': (el)=> location.hash = '#/' + el.dataset.id,
  'go-courses': ()=> location.hash = '#/courses',
  'go-packages': ()=> location.hash = '#/packages',
  'go-instructors': ()=> location.hash = '#/instructors',
  'go-store': ()=> location.hash = '#/store',
  'course': (el)=> location.hash = '#/course/' + el.dataset.id,
  'instructor': (el)=> location.hash = '#/instructor/' + el.dataset.id,
  'back': (el)=>{ if(el.dataset.to) location.hash = el.dataset.to; else history.length>1 ? history.back() : (location.hash='#/home'); },
  'role': (el)=>{ authRole = el.dataset.id; render(false); },
  'auth-toggle': ()=>{ authMode = authMode==='login'?'signup':'login'; render(false); },
  'login': ()=>{
    const email = (document.getElementById('f-email')||{}).value || 'ahmed@khotwa.app';
    const nameEl = document.getElementById('f-name');
    K.state.session = {name: nameEl?nameEl.value:'أحمد محمود', email, role: authRole, at: Date.now()};
    if(!K.state.enrolled.length){ K.state.enrolled = ['physics']; K.state.progress = {physics:{pct:38, lesson:'الدرس 2'}}; }
    K.save(); closeSheet(); toast(t('تم تسجيل الدخول'));
    location.hash = '#/home';
    if(CURRENT.name==='auth') render(true);
  },
  'logout': ()=>{ K.state.session = null; K.save(); location.hash = '#/auth'; render(true); },
  'filter': (el)=>{ K.ui.filter = el.dataset.id; render(false); },
  'sort': ()=>{ K.ui.sort = K.ui.sort==='price'?'rating':'price'; render(false); },
  'ins-view': (el)=>{ K.ui.insView = el.dataset.id; render(false); },
  'save': (el)=>{
    const id = el.dataset.id;
    const i = K.state.saved.indexOf(id);
    if(i>=0){ K.state.saved.splice(i,1); toast(t('اتشال من المحفوظات')); }
    else { K.state.saved.push(id); toast(t('الكورس في المحفوظات')); }
    K.save(); render(false);
  },
  'subscribe': (el)=> paymentSheet(el.dataset.id),
  'pay': (el)=>{
    const id = el.dataset.id;
    if(!K.state.enrolled.includes(id)) K.state.enrolled.push(id);
    if(!K.state.progress[id]) K.state.progress[id] = {pct:4, lesson:'الدرس 1'};
    K.save(); closeSheet(); toast(t('تم تفعيل الاشتراك'));
    render(false);
  },
  'pay-pkg': (el)=>{
    const p = PACKAGES.find(x=>x.id===el.dataset.id);
    p.courses.forEach(id=>{ if(!K.state.enrolled.includes(id)) K.state.enrolled.push(id); });
    K.save(); closeSheet(); toast(t('تم تفعيل الاشتراك')); render(false);
  },
  'pkg': (el)=> packageSheet(el.dataset.id),
  'product': (el)=> productSheet(el.dataset.id),
  'buy': ()=> toast(t('الدفع في المتجر قريبًا')),
  'pm': (el)=>{
    document.querySelectorAll('.pm').forEach(x=>x.classList.remove('on'));
    el.classList.add('on');
  },
  'close-sheet': ()=> closeSheet(),
  'resume': (el)=>{
    const c = K.course(el.dataset.id);
    const ls = K.allLessons(c);
    const prog = K.state.progress[c.id];
    const target = prog && prog.lesson ? (ls.find(l=>l.title===prog.lesson) || ls[0]) : ls[0];
    location.hash = `#/lesson/${c.id}/${target.id}`;
  },
  'acc': (el)=>{
    const k = el.dataset.key;
    K.ui.openCh[k] = !(K.ui.openCh[k] ?? (k.endsWith('-0')));
    render(false);
  },
  'lesson': (el)=>{
    const cid = el.dataset.id, lid = el.dataset.lid;
    const c = K.course(cid);
    const l = K.lessonById(cid, lid);
    if(!K.isEnrolled(cid) && !l.free){ paymentSheet(cid); return; }
    K.ui.tab = 'files';
    location.hash = `#/lesson/${cid}/${lid}`;
  },
  'tab': (el)=>{ K.ui.tab = el.dataset.id; render(false); },
  'play': ()=>{
    const vid = document.getElementById('vid');
    const tl = document.getElementById('tl');
    const tt = document.getElementById('tt');
    if(!vid) return;
    const playing = vid.classList.toggle('playing');
    const btn = document.getElementById('playbtn');
    if(btn) btn.innerHTML = K.icon(playing ? 'pause' : 'play');
    if(playing){
      let p = 0;
      const dur = 62;
      timers.push(setInterval(()=>{
        p = Math.min(100, p + 100/dur);
        if(tl) tl.style.width = p + '%';
        if(tt){ const s = Math.floor(p*dur/100*13); tt.textContent = `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')} / ${tt.textContent.split('/ ')[1]}`; }
        if(p>=100){ vid.classList.remove('playing'); }
      }, 1000));
    }
  },
  'rate': (el)=>{ K.ui.rate = +el.dataset.n; render(false); },
  'rate-send': ()=>{ toast(t('شكراً على تقييمك')); },
  'note-save': (el)=>{
    const ta = document.getElementById('note');
    const txt = ta ? ta.value.trim() : '';
    if(!txt){ toast(t('اكتب ملاحظة الأول')); return; }
    const lid = el.dataset.lid;
    K.state.notes[lid] = K.state.notes[lid] || [];
    K.state.notes[lid].unshift({text: txt, time: 'دلوقتي'});
    K.save(); render(false); toast(t('اتحفظت الملاحظة'));
  },
  'download': (el)=> toast(`${el.dataset.name} — ${t('جاري التحميل')}`),
  'chat-send': ()=>{
    const inp = document.getElementById('chat-in');
    const box = document.getElementById('chat-box');
    if(!inp || !inp.value.trim()) return;
    const txt = inp.value.trim(); inp.value = '';
    box.insertAdjacentHTML('beforeend', `<div style="align-self:flex-end;max-width:82%;background:linear-gradient(135deg,var(--accent),var(--accent-2));color:#fff;padding:10px 12px;border-radius:14px 14px 4px 14px;font-size:12.5px">${K.esc(txt)}</div>`);
    setTimeout(()=>{
      box.insertAdjacentHTML('beforeend', `<div style="align-self:flex-start;max-width:82%;background:var(--surface-2);border:1px solid var(--line);padding:10px 12px;border-radius:14px 14px 14px 4px;font-size:12.5px">${t('وصلتنا رسالتك ✅ فريق الدعم هيرد عليك في أقل من ساعة.')}</div>`);
      box.scrollTop = box.scrollHeight;
    }, 700);
  },
  'quiz': (el)=>{ K.ui.quizOpen=false; K.ui.qIdx=0; K.ui.qAns={}; K.ui.qDone=false; K.ui.qReview=false; location.hash = '#/quiz/'+el.dataset.id; },
  'quiz-start': ()=>{ K.ui.quizOpen=true; K.ui.qIdx=0; K.ui.qAns={}; K.ui.qDone=false; K.ui.qReview=false; render(false); },
  'quiz-answer': (el)=>{ K.ui.qAns[K.ui.qIdx] = +el.dataset.i; render(false); },
  'quiz-next': ()=>{ if(K.ui.qAns[K.ui.qIdx]===undefined){ toast(t('اختار إجابة الأول')); return; } K.ui.qIdx++; render(false); },
  'quiz-prev': ()=>{ K.ui.qIdx = Math.max(0, K.ui.qIdx-1); render(false); },
  'quiz-finish': ()=>{
    if(K.ui.qAns[K.ui.qIdx]===undefined){ toast(t('اختار إجابة الأول')); return; }
    const cid = CURRENT.params[0];
    const correct = QUIZ.reduce((a,q,i)=>a+(K.ui.qAns[i]===q.a?1:0),0);
    const pct = Math.round(correct/QUIZ.length*100);
    const prev = K.state.quiz[cid] || {best:0};
    K.state.quiz[cid] = {best: Math.max(prev.best||0, pct)};
    K.state.wallet.points += correct*8;
    K.save();
    K.ui.qDone = true; render(false);
  },
  'quiz-review': ()=>{ K.ui.qReview = true; render(false); },
  'quiz-back': ()=>{ K.ui.quizOpen=false; K.ui.qDone=false; K.ui.qReview=false; const cid=CURRENT.params[0]; location.hash = '#/course/'+cid; },
  'accent': (el)=>{ K.state.accent = el.dataset.id; K.save(); applyTheme(); render(false); },
  'theme': ()=>{ K.state.theme = K.state.theme==='dark'?'light':'dark'; K.save(); applyTheme(); render(false); },
  'lang': (el)=>{ K.state.lang = el.dataset.id; K.lang = el.dataset.id; K.save(); applyTheme(); render(false); },
  'reduce': ()=>{ K.state.reduce = !K.state.reduce; K.save(); applyTheme(); render(false); },
  'notif-read': ()=>{ K.state.notifRead = true; K.save(); render(false); },
  'ai': ()=> aiSheet(),
  'ai-q': (el)=>{ document.getElementById('ai-in').value = el.dataset.q; },
  'ai-send': ()=>{
    const inp = document.getElementById('ai-in');
    const box = document.getElementById('chat-box');
    if(!inp || !inp.value.trim()) return;
    const txt = inp.value.trim(); inp.value = '';
    box.insertAdjacentHTML('beforeend', `<div style="align-self:flex-end;max-width:85%;background:linear-gradient(135deg,var(--accent),var(--accent-2));color:#fff;padding:11px 13px;border-radius:15px 15px 5px 15px;font-size:13px">${K.esc(txt)}</div>`);
    setTimeout(()=>{
      box.insertAdjacentHTML('beforeend', `<div style="align-self:flex-start;max-width:85%;background:var(--surface-2);border:1px solid var(--line);padding:11px 13px;border-radius:15px 15px 15px 5px;font-size:13px;line-height:1.7">${t('أنا نسخة تجريبية 🤖 — في النسخة النهائية هقدر أرشحلك كورسات وأجاوب من محتوى الدروس. جرب تسأل عن أي كورس دلوقتي.')}</div>`);
      box.scrollTop = box.scrollHeight;
    }, 700);
  },
  'toast': (el)=> toast(el.dataset.msg || t('تم'))
};

document.addEventListener('click', (e)=>{
  const el = e.target.closest('[data-act]');
  if(!el) return;
  const act = el.dataset.act;
  if(el.tagName === 'A' && el.getAttribute('href')) return;
  const fn = ACTIONS[act];
  if(fn){ e.preventDefault(); fn(el); }
});

/* ---------- scroll behaviour ---------- */
let lastY = 0;
window.addEventListener('scroll', ()=>{
  const y = window.scrollY;
  const nav = document.getElementById('nav');
  if(!nav) return;
  if(y > 90 && y > lastY + 4) nav.classList.add('hide');
  else if(y < lastY - 4 || y < 60) nav.classList.remove('hide');
  lastY = y;
}, {passive:true});

window.addEventListener('hashchange', ()=> render(true));

/* ---------- boot ---------- */
(function boot(){
  K.load();
  if(location.search.indexOf('still')>=0) document.documentElement.classList.add('still');
  if(location.search.indexOf('flat=1')>=0) document.body.classList.add('flat');
  if(location.search.indexOf('demo=1')>=0 && !K.state.session){
    K.state.session = {name:'أحمد محمود', email:'ahmed@khotwa.app', role:'student'};
    K.state.enrolled = ['physics']; K.state.saved = ['anatomy'];
    K.state.progress = {physics:{pct:38, lesson:'الدرس 2'}};
  }
  applyTheme();
  const splash = document.getElementById('splash');
  const app = document.getElementById('app');
  const start = ()=>{
    app.hidden = false;
    splash.classList.add('hide');
    setTimeout(()=>{ splash.style.display='none'; }, 700);
    if(!location.hash || location.hash === '#'){
      location.hash = K.state.session ? '#/home' : '#/auth';
    }
    render(true);
  };
  setTimeout(start, document.documentElement.classList.contains('still') ? 60 : 1750);
})();
