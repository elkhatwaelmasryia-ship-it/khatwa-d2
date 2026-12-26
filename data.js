/* ============================================================
   البيانات + اللغة + الحالة
   ============================================================ */
const K = {};

/* ---------- اللغة ---------- */
const EN = {
  'الرئيسية':'Home','الكورسات':'Courses','المتجر':'Store','حسابي':'Account','الباقات':'Packages',
  'المحاضرين':'Instructors','الدعم':'Support','الإعدادات':'Settings','المحفظة':'Wallet',
  'الإشعارات':'Notifications','المحفوظات':'Saved','كورساتي':'My courses','تسجيل الخروج':'Log out',
  'دخول':'Log in','إنشاء حساب':'Sign up','طالب':'Student','ولي أمر':'Parent','محاضر':'Instructor',
  'أهلاً بيك في الخطوة أكاديمي':'Welcome to Al-Khotwa Academy','كمّل من حيث وقفت':'Continue where you left off',
  'كمّل الدرس':'Resume lesson','نقاطي':'My points','كورساتي':'My courses','الشهادات':'Certificates',
  'عرض الكل':'See all','باقة':'Package','اشترك':'Subscribe','أنت مشترك':'Subscribed','مقفول':'Locked',
  'معاينة مجانية':'Free preview','درس مجاني':'Free lesson','الدرس التالي':'Next lesson','المرفقات':'Attachments','الكويز':'Quiz',
  'التقييم':'Rating','ملاحظاتي':'My notes','الفصول':'Chapters','عن الكورس':'About','المحاضر':'Instructor',
  'اشترك الآن':'Subscribe now','ادفع الآن':'Pay now','السعر':'Price','الإجمالي':'Total','طريقة الدفع':'Payment method',
  'تم':'Done','إلغاء':'Cancel','رجوع':'Back','التالي':'Next','السابق':'Previous','إنهاء الكويز':'Finish quiz',
  'ابدأ الكويز':'Start quiz','مراجعة الإجابات':'Review answers','النتيجة':'Result','سؤال':'Question',
  'من':'of','صحيح':'Correct','خطأ':'Wrong','أداء ممتاز':'Excellent','حاول تاني':'Try again',
  'بحث':'Search','الكل':'All','صحة':'Health','ثانوي':'Secondary','برمجة':'Programming','إدارة':'Business',
  'مساحة':'Surveying','ضيافة':'Hospitality','لغات':'Languages','فلتر':'Filter',
  'الإعدادات':'Settings','لون الأكسنت':'Accent color','الوضع':'Appearance','غامق':'Dark','فاتح':'Light',
  'اللغة':'Language','عربي':'Arabic','إنجليزي':'English','تقليل الحركة':'Reduce motion','حسابي':'Account',
  'طالب — ثانوية عامة':'Student — Secondary','الإعدادات العامة':'General','عن المنصة':'About the platform',
  'كل خطوة بتبني مستقبلك':'Every step builds your future','منصة تعليمية':'Learning platform',
  'المتجر':'Store','اشتري':'Buy','قريبًا':'Soon','حفظ':'Save','محفوظ':'Saved','احفظ':'Save',
  'المحفوظات':'Saved','لا يوجد شيء هنا بعد':'Nothing here yet','رجوع للرئيسية':'Back home',
  'ملاحظاتك':'Your notes','اكتب ملاحظة على الدرس...':'Write a note on this lesson...',
  'إرسال':'Send','اكتب رسالتك...':'Type your message...','دعم فني':'Technical support',
  'واتساب':'WhatsApp','اتصال':'Call','بريد إلكتروني':'Email','مساعد خطوة':'Khotwa Assistant',
  'اسأل عن أي حاجة في المنصة':'Ask anything about the platform','لوحة التحكم':'Dashboard',
  'الطلاب':'Students','الكورسات المفعّلة':'Active courses','إيراد الشهر':'Revenue this month','اشتراكات جديدة':'New subscriptions',
  'أحدث الاشتراكات':'Latest subscriptions','أفضل الكورسات':'Top courses','ملخص الأداء':'Performance',
  'الاسم':'Name','الكورس':'Course','التاريخ':'Date','الحالة':'Status','مكتمل':'Completed','قيد التنفيذ':'In progress',
  'معاينة لوحة الأدمن':'Admin dashboard (preview)','الوضع التجريبي':'Demo mode',
  'بيانات وهمية — مفيش دفع حقيقي':'Demo data — no real payment','تم تسجيل الدخول':'Logged in',
  'تم تفعيل الاشتراك':'Subscription activated','اتحفظت الملاحظة':'Note saved','شكراً على تقييمك':'Thanks for rating',
  'الكورس في المحفوظات':'Saved to your list','اتشال من المحفوظات':'Removed from saved',
  'تم إرسال رسالتك':'Message sent','الدفع في المتجر قريبًا':'Store checkout coming soon',
  'منهج كامل':'Full curriculum','ساعة':'hours','درس':'lessons','طالب':'students',
  'الأسئلة':'Questions','الوقت':'Time','دقيقة':'min','اختبر نفسك':'Test yourself',
  'ابدأ من الدرس الأول':'Start from the first lesson','كل الفصول':'All chapters','الفصل':'Chapter',
  'مشترك':'Subscribed','مجاني':'Free','ج.م':'EGP'
};

K.lang = 'ar';
K.t = (s) => (K.lang === 'en' ? (EN[s] || s) : s);
K.L = (o) => (o && typeof o === 'object' ? (o[K.lang] || o.ar) : o);

/* ---------- البيانات ---------- */
const INSTRUCTORS = [
  {id:'mouna', name:{ar:'د. منى السيد',en:'Dr. Mona El-Sayed'}, title:{ar:'أستاذ التشريح والفسيولوجيا',en:'Anatomy & Physiology Professor'}, rating:4.9, students:1240, a1:'#3b7bff', a2:'#0b1f4d', bio:{ar:'دكتوراه في التشريح، 12 سنة تدريس لطلبة التمريض والثانوية. بتحب تبسّط المعلومة بالرسم والتشريح الواقعي.',en:'PhD in anatomy, 12 years teaching nursing and secondary students.'}},
  {id:'hala', name:{ar:'د. هالة فتحي',en:'Dr. Hala Fathy'}, title:{ar:'مدرّب تمريض عملي',en:'Clinical nursing trainer'}, rating:4.8, students:870, a1:'#2fd08a', a2:'#0a5940', bio:{ar:'مدرّبة مهارات تمريض في مستشفى الجامعة، بتركّز على الجزء العملي والسيناريوهات الحقيقية.',en:'Clinical skills trainer focused on hands-on scenarios.'}},
  {id:'karim', name:{ar:'أ. كريم عبد الله',en:'Mr. Karim Abdallah'}, title:{ar:'مدرّس الفيزياء — الثانوية العامة',en:'Physics teacher — Secondary'}, rating:4.9, students:2310, a1:'#8b5cf6', a2:'#3c1d84', bio:{ar:'15 سنة في تدريس الفيزياء، صاحب أعلى نسب درجات في السنوات الأخيرة.',en:'15 years teaching physics with top results.'}},
  {id:'sara', name:{ar:'أ. سارة منصور',en:'Ms. Sara Mansour'}, title:{ar:'مدرّسة الكيمياء العضوية',en:'Organic chemistry teacher'}, rating:4.7, students:1180, a1:'#f3b13e', a2:'#7a4708', bio:{ar:'بتحوّل الكيمياء لقصص وتفاعلات سهلة، مع ملخصات ورقية لكل باب.',en:'Turns chemistry into clear stories and summaries.'}},
  {id:'omar', name:{ar:'م. عمر خالد',en:'Eng. Omar Khaled'}, title:{ar:'مهندس برمجيات — Python & Data',en:'Software engineer — Python & Data'}, rating:4.9, students:960, a1:'#22c9d6', a2:'#08505c', bio:{ar:'مهندس بيانات، بيدرّس البرمجة من الصفر بأمثلة عملية ومشاريع حقيقية.',en:'Data engineer teaching programming from zero.'}},
  {id:'tarek', name:{ar:'م. طارق حسين',en:'Eng. Tarek Hussein'}, title:{ar:'مساح وخرائط',en:'Surveying & maps'}, rating:4.7, students:320, a1:'#5b8cff', a2:'#10265c', bio:{ar:'خبير مساحة ميدانية، شرح عملي بأجهزة حديثة.',en:'Field surveying expert.'}},
  {id:'noha', name:{ar:'أ. نهى سمير',en:'Ms. Noha Samir'}, title:{ar:'محاسبة وإدارة أعمال',en:'Accounting & business'}, rating:4.8, students:640, a1:'#ff5f8f', a2:'#7a1236', bio:{ar:'محاسبة معتمدة، بتشرح بالأرقام والملفات الجاهزة.',en:'Certified accountant.'}},
  {id:'ahmed', name:{ar:'كابتن أحمد فؤاد',en:'Capt. Ahmed Fouad'}, title:{ar:'ضيافة الطيران',en:'Air hospitality'}, rating:4.9, students:410, a1:'#7ea6ff', a2:'#0d2250', bio:{ar:'كابتن ومدرب ضيافة جوية، خبرة 18 سنة في الخطوط الدولية.',en:'Airline captain and hospitality trainer.'}}
];

const CATS = [
  {id:'all', ar:'الكل', en:'All'},
  {id:'health', ar:'صحة', en:'Health'},
  {id:'secondary', ar:'ثانوي', en:'Secondary'},
  {id:'code', ar:'برمجة', en:'Programming'},
  {id:'admin', ar:'إدارة', en:'Business'},
  {id:'survey', ar:'مساحة', en:'Surveying'},
  {id:'aviation', ar:'ضيافة', en:'Hospitality'},
  {id:'lang', ar:'لغات', en:'Languages'}
];

function mkChapters(prefix, titles, counts){
  const names = titles;
  return names.map((n,ci)=>({
    title:n,
    lessons: Array.from({length:counts[ci]},(_,i)=>({
      id:`${prefix}-c${ci+1}-l${i+1}`,
      title:`الدرس ${ci*4+i+1}`,
      dur:`${8+((i*7+ci*3)%14)}:${String((i*13)%60).padStart(2,'0')}`,
      free: ci===0 && i===0
    }))
  }));
}

const COURSES = [
  {id:'anatomy', title:{ar:'التشريح والفسيولوجيا',en:'Anatomy & Physiology'}, sub:{ar:'من الخلية للجهاز — شرح كامل بالرسم',en:'From cell to system'},
   ins:'mouna', cat:'health', price:480, rating:4.9, reviews:312, hours:24, icon:'steth', p1:'rgba(59,123,255,.95)', p2:'#0a1e4c',
   desc:{ar:'كورس متكامل بيغطي كل أجهزة الجسم بشرح مبسط ورسومات توضيحية، مع أسئلة بعد كل درس وملخصات قابلة للتحميل. مناسب لطلبة التمريض والثانوية.',en:'A complete course covering every body system with clear visuals and quizzes.'},
   chapters: mkChapters('an',['مقدمة في التشريح','الجهاز الحركي','الجهاز الدوري','الجهاز العصبي'],[5,6,6,5])},
  {id:'nursing', title:{ar:'أساسيات التمريض العملي',en:'Clinical Nursing Basics'}, sub:{ar:'مهارات المستشفى خطوة بخطوة',en:'Hospital skills step by step'},
   ins:'hala', cat:'health', price:350, rating:4.8, reviews:208, hours:18, icon:'steth', p1:'rgba(47,208,138,.9)', p2:'#08402f',
   desc:{ar:'مهارات التمريض الأساسية: العلامات الحيوية، الحقن، التعامل مع المريض، وسيناريوهات حقيقية من الأقسام.',en:'Core nursing skills with real ward scenarios.'},
   chapters: mkChapters('nu',['العلامات الحيوية','الأدوية والحقن','رعاية المريض','الطوارئ'],[4,5,5,4])},
  {id:'physics', title:{ar:'الفيزياء — الثانوية العامة',en:'Physics — Secondary'}, sub:{ar:'منهج كامل + حل امتحانات',en:'Full curriculum + past papers'},
   ins:'karim', cat:'secondary', price:620, rating:4.9, reviews:540, hours:32, icon:'atom', p1:'rgba(139,92,246,.9)', p2:'#2a115e',
   desc:{ar:'شرح منهج الفيزياء كامل مع حل مسائل وامتحانات السنوات السابقة، وأسئلة تفاعلية بعد كل باب.',en:'Full physics curriculum with problem solving and past exams.'},
   chapters: mkChapters('ph',['الحركة والقوى','الكهرباء','المغناطيسية','الفيزياء الحديثة'],[6,6,6,5])},
  {id:'chem', title:{ar:'الكيمياء العضوية',en:'Organic Chemistry'}, sub:{ar:'تفاعلات وملخصات لكل باب',en:'Reactions and summaries'},
   ins:'sara', cat:'secondary', price:590, rating:4.7, reviews:388, hours:28, icon:'flask', p1:'rgba(243,177,62,.9)', p2:'#5e3406',
   desc:{ar:'الكيمياء العضوية بأسلوب مبسط: الهيدروكربونات، الكحولات، الأحماض، وكل التفاعلات المهمة.',en:'Organic chemistry simplified.'},
   chapters: mkChapters('ch',['الهيدروكربونات','الكحولات والإيثرات','الأحماض والاسترات','مراجعة نهائية'],[5,5,5,4])},
  {id:'python', title:{ar:'مقدمة في البرمجة بـ Python',en:'Python Programming Intro'}, sub:{ar:'من الصفر لأول مشروع',en:'From zero to first project'},
   ins:'omar', cat:'code', price:720, rating:4.9, reviews:431, hours:30, icon:'code', p1:'rgba(34,201,214,.9)', p2:'#064c58',
   desc:{ar:'بتتعلم Python من الصفر: المتغيرات، الشروط، الدوال، والملفات، وتخلص 3 مشاريع صغيرة.',en:'Learn Python from scratch and finish 3 small projects.'},
   chapters: mkChapters('py',['الأساسيات','الدوال والهياكل','التعامل مع الملفات','مشروع نهائي'],[5,5,5,4])},
  {id:'excel', title:{ar:'تحليل البيانات بـ Excel',en:'Data Analysis with Excel'}, sub:{ar:'تقارير وداشبورد احترافي',en:'Reports and dashboards'},
   ins:'omar', cat:'code', price:400, rating:4.6, reviews:176, hours:16, icon:'code', p1:'rgba(91,140,255,.9)', p2:'#0d2450',
   desc:{ar:'من الجداول للداشبورد: دوال مهمة، Pivot Tables، ورسوم بيانية جاهزة للشغل.',en:'From tables to dashboards.'},
   chapters: mkChapters('ex',['أساسيات الجداول','الدوال','Pivot & Charts','مشروع تقرير'],[4,4,4,4])},
  {id:'survey', title:{ar:'المساحة والخرائط',en:'Surveying & Maps'}, sub:{ar:'تدريب ميداني ونظري',en:'Field and theory'},
   ins:'tarek', cat:'survey', price:450, rating:4.7, reviews:121, hours:20, icon:'map', p1:'rgba(59,123,255,.85)', p2:'#102a5e',
   desc:{ar:'أساسيات المساحة: القياس، أجهزة التوتال استيشن، ورسم الخرائط.',en:'Surveying fundamentals.'},
   chapters: mkChapters('sv',['مقدمة المساحة','القياس والأجهزة','رسم الخرائط','مشروع ميداني'],[4,5,5,4])},
  {id:'business', title:{ar:'إدارة الأعمال والمحاسبة',en:'Business & Accounting'}, sub:{ar:'أرقام وشغل حقيقي',en:'Numbers that work'},
   ins:'noha', cat:'admin', price:520, rating:4.8, reviews:264, hours:22, icon:'briefcase', p1:'rgba(255,95,143,.9)', p2:'#5e0d29',
   desc:{ar:'مبادئ المحاسبة، القوائم المالية، ودراسات حالة لشركات صغيرة.',en:'Accounting principles and case studies.'},
   chapters: mkChapters('bu',['مبادئ المحاسبة','القوائم المالية','التحليل المالي','دراسة حالة'],[4,5,5,4])},
  {id:'aviation', title:{ar:'ضيافة الطيران',en:'Air Hospitality'}, sub:{ar:'خدمة الضيوف على متن الطائرة',en:'In-flight guest service'},
   ins:'ahmed', cat:'aviation', price:500, rating:4.9, reviews:198, hours:19, icon:'plane', p1:'rgba(126,166,255,.9)', p2:'#0d2250',
   desc:{ar:'من الاستقبال للسلامة: مهارات الضيافة الجوية والانترفيو.',en:'Cabin crew skills and interview prep.'},
   chapters: mkChapters('av',['مقدمة الضيافة','خدمة الضيوف','السلامة الجوية','الانترفيو'],[4,5,5,4])},
  {id:'english', title:{ar:'الإنجليزية للتمريض',en:'English for Nursing'}, sub:{ar:'مصطلحات ومحادثات المستشفى',en:'Medical terms and conversations'},
   ins:'mouna', cat:'lang', price:300, rating:4.5, reviews:143, hours:14, icon:'book', p1:'rgba(246,200,92,.9)', p2:'#5c4408',
   desc:{ar:'مصطلحات طبية ومحادثات جاهزة مع المريض والطبيب، بنطق سليم.',en:'Medical terminology and conversations.'},
   chapters: mkChapters('en',['المصطلحات الطبية','محادثة مع المريض','التقارير','مراجعة'],[4,4,4,3])}
];

const PACKAGES = [
  {id:'p-health', title:{ar:'باقة الصحة الشاملة',en:'Complete Health Pack'}, courses:['anatomy','nursing','english'], price:1290, old:1130+350+300, p1:'rgba(47,208,138,.9)', p2:'#063a2a', icon:'steth', tag:{ar:'باقة',en:'Pack'}},
  {id:'p-secondary', title:{ar:'باقة الثانوية العامة',en:'Secondary Pack'}, courses:['physics','chem'], price:1450, old:620+590, p1:'rgba(139,92,246,.9)', p2:'#241058', icon:'atom', tag:{ar:'باقة',en:'Pack'}},
  {id:'p-code', title:{ar:'باقة البرمجة والبيانات',en:'Code & Data Pack'}, courses:['python','excel'], price:1100, old:720+400, p1:'rgba(34,201,214,.9)', p2:'#06434d', icon:'code', tag:{ar:'باقة',en:'Pack'}},
  {id:'p-nursing', title:{ar:'باقة السنة الأولى تمريض',en:'Nursing Year One'}, courses:['anatomy','nursing'], price:950, old:480+350, p1:'rgba(59,123,255,.9)', p2:'#0b1f4d', icon:'steth', tag:{ar:'باقة',en:'Pack'}}
];

const PRODUCTS = [
  {id:'hoodie', name:{ar:'هودي الخطوة',en:'Khotwa Hoodie'}, price:750, cat:'clothes', icon:'book', p1:'rgba(59,123,255,.9)', p2:'#0b1f4d'},
  {id:'tee', name:{ar:'تيشيرت الخطوة',en:'Khotwa Tee'}, price:350, cat:'clothes', icon:'book', p1:'rgba(139,92,246,.9)', p2:'#241058'},
  {id:'notes', name:{ar:'مذكرة التشريح',en:'Anatomy Notes'}, price:180, cat:'notes', icon:'note', p1:'rgba(47,208,138,.9)', p2:'#063a2a'},
  {id:'bag', name:{ar:'حقيبة ظهر',en:'Backpack'}, price:620, cat:'tools', icon:'bag', p1:'rgba(246,200,92,.9)', p2:'#5c4408'},
  {id:'mug', name:{ar:'كوب الخطوة',en:'Khotwa Mug'}, price:150, cat:'tools', icon:'spark', p1:'rgba(255,95,143,.9)', p2:'#5e0d29'},
  {id:'pad', name:{ar:'دفتر ملاحظات',en:'Notebook'}, price:90, cat:'notes', icon:'note', p1:'rgba(34,201,214,.9)', p2:'#06434d'}
];

const NOTIFS = [
  {id:'n1', title:{ar:'تم تفعيل اشتراكك في الفيزياء',en:'Physics subscription activated'}, body:{ar:'تقدر تبدأ من الدرس الأول دلوقتي.',en:'You can start from lesson one now.'}, time:{ar:'من 5 دقايق',en:'5m ago'}, icon:'check'},
  {id:'n2', title:{ar:'درس جديد في التشريح',en:'New anatomy lesson'}, body:{ar:'الجهاز العصبي — الدرس 21 اتضاف.',en:'Nervous system — lesson 21 added.'}, time:{ar:'من ساعة',en:'1h ago'}, icon:'play'},
  {id:'n3', title:{ar:'عرض على باقة الصحة',en:'Health pack offer'}, body:{ar:'خصم 30% لأول 50 طالب.',en:'30% off for the first 50 students.'}, time:{ar:'امبارح',en:'Yesterday'}, icon:'flame'},
  {id:'n4', title:{ar:'كويز التشريح متاح',en:'Anatomy quiz available'}, body:{ar:'5 أسئلة على الدرس الأخير.',en:'5 questions on the last lesson.'}, time:{ar:'من يومين',en:'2d ago'}, icon:'spark'}
];

const QUIZ = [
  {q:{ar:'إيه اسم الغشاء اللي بيحيط بالرئة؟',en:'What is the membrane surrounding the lung?'},
   o:[{ar:'التامور',en:'Pericardium'},{ar:'الجنبة',en:'Pleura'},{ar:'الصفاق',en:'Peritoneum'},{ar:'السحايا',en:'Meninges'}], a:1,
   why:{ar:'الجنبة (Pleura) هي الغشاء المزدوج اللي بيحيط بالرئة.',en:'The pleura is the double membrane around the lung.'}},
  {q:{ar:'عدد غرف القلب في الإنسان البالغ؟',en:'How many chambers does an adult heart have?'},
   o:[{ar:'2',en:'2'},{ar:'3',en:'3'},{ar:'4',en:'4'},{ar:'5',en:'5'}], a:2,
   why:{ar:'أذينان وبطينان = 4 غرف.',en:'Two atria and two ventricles = 4.'}},
  {q:{ar:'أطول عظمة في جسم الإنسان هي؟',en:'The longest bone in the human body is?'},
   o:[{ar:'عظمة الفخذ',en:'Femur'},{ar:'عظمة العضد',en:'Humerus'},{ar:'الترقوة',en:'Clavicle'},{ar:'الشظية',en:'Fibula'}], a:0,
   why:{ar:'عظمة الفخذ (Femur) أطول وأقوى عظمة.',en:'The femur is the longest and strongest bone.'}},
  {q:{ar:'الجهاز المسؤول عن إفراز الأنسولين؟',en:'Which organ secretes insulin?'},
   o:[{ar:'الكبد',en:'Liver'},{ar:'البنكرياس',en:'Pancreas'},{ar:'الكلى',en:'Kidney'},{ar:'الطحال',en:'Spleen'}], a:1,
   why:{ar:'خلايا بيتا في البنكرياس هي اللي بتفرز الأنسولين.',en:'Beta cells in the pancreas secrete insulin.'}},
  {q:{ar:'عدد فقرات العمود الفقري في الإنسان؟',en:'How many vertebrae in the human spine?'},
   o:[{ar:'24',en:'24'},{ar:'30',en:'30'},{ar:'33',en:'33'},{ar:'40',en:'40'}], a:2,
   why:{ar:'33 فقرة: 7 عنقية، 12 صدرية، 5 قطنية، 5 عجزية، 4 عصعصية.',en:'33 vertebrae in total.'}}
];

/* ---------- الحالة ---------- */
const KEY = 'khatwa.d2.v1';
const DEFAULT_STATE = {
  session:null, enrolled:[], saved:[], notes:{}, quiz:{}, progress:{},
  lang:'ar', theme:'dark', accent:'cobalt', reduce:false, notifRead:false, wallet:{points:365, balance:1240}
};

K.state = Object.assign({}, DEFAULT_STATE);
K.ui = {filter:'all', sort:'rating', tab:'files', quizOpen:false, qIdx:0, qAns:{}, qDone:false, qReview:false, insView:'list', search:'', openCh:{}};

K.load = function(){
  try{
    const raw = localStorage.getItem(KEY);
    if(raw){ const s = JSON.parse(raw); K.state = Object.assign({}, DEFAULT_STATE, s); }
  }catch(e){}
  K.lang = K.state.lang || 'ar';
};
K.save = function(){
  try{ localStorage.setItem(KEY, JSON.stringify(K.state)); }catch(e){}
};
K.course = id => COURSES.find(c=>c.id===id);
K.ins = id => INSTRUCTORS.find(i=>i.id===id);
K.money = n => `<span class="price">${n.toLocaleString('en-US')}<span class="cur">${K.t('ج.م')}</span></span>`;
K.isEnrolled = id => K.state.enrolled.includes(id);
K.lessonCount = c => c.chapters.reduce((a,ch)=>a+ch.lessons.length,0);
K.allLessons = c => c.chapters.flatMap((ch,ci)=>ch.lessons.map((l,li)=>({...l,ci,li})));
K.lessonById = (cid,lid) => K.allLessons(K.course(cid)).find(l=>l.id===lid);
K.courseOfLesson = lid => COURSES.find(c=>K.allLessons(c).some(l=>l.id===lid));
K.icon = (n,cls='i') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
K.esc = s => String(s).replace(/[&<>"]/g, m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
