const root=document.querySelector('#site'),modal=document.querySelector('dialog');
const icon=id=>'<svg class="icon" aria-hidden="true"><use href="#'+id+'"/></svg>';
const up=icon('up'),star=icon('star'),mail='paulasameh549@gmail.com',wa='https://wa.me/201064466757';
const socials={Instagram:'https://www.instagram.com/_paula_sameh_/',TikTok:'https://www.tiktok.com/@paula_sameh64',Facebook:'https://www.facebook.com/713782395156129',LinkedIn:'https://www.linkedin.com/in/paula-sameh',GitHub:'https://github.com/Paula387'};
const ext=(label,url,cls='')=>'<a class="'+cls+'" href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+up+'</a>';
let ar=location.search.includes('lang=ar'),expanded=false,allReels=false;
const t=(en,arabic)=>ar?arabic:en;
const linktree='https://linktr.ee/Paula_Sameh';
const resources=()=>ext(t('Video links · Linktree','روابط الفيديوهات · Linktree'),linktree,'resources');
const projects=[
['Fi Sketak','fi','Parcel delivery','توصيل الطرود','Next.js · TypeScript · Neon PostgreSQL · Flutter',
'Fi Sketak connects people sending parcels across Aswan with commuters already heading in the right direction. Senders enter the package details and choose a doorstep or a smart locker at each end of the trip. For example, a commuter can pick up a parcel from the sender’s home and leave it in a locker for the recipient to collect later.',
'في سكّتك بيربط أي حد عايز يبعت طرد في أسوان بشخص رايح في نفس الاتجاه. المرسل بيدخل بيانات الطرد وبيختار مكان الاستلام والتسليم، سواء عند باب البيت أو في خزانة ذكية. مثلًا، اللي هيوصّل الطرد ممكن ياخده من بيت المرسل ويسيبه في خزانة قريبة من المستلم، عشان يستلمه في الوقت اللي يناسبه.',
'I built the full web frontend and connected the admin dashboard to Neon PostgreSQL. I also set up the Flutter project for the companion app shown here.',
'طورت واجهة الموقع بالكامل وربطت لوحة الإدارة بقاعدة بيانات Neon PostgreSQL. وشاركت في إعداد مشروع Flutter للتطبيق الظاهر هنا.',
{'Website':'https://fi-sketak-frontend.vercel.app'}],
['Sushi & Grill','sushi','Ordering & loyalty','الطلبات ونقاط الولاء','React · TypeScript · Supabase · Playwright',
'Sushi & Grill brings online ordering, delivery and loyalty rewards together for a restaurant. Customers browse the menu, place an order and earn points they can redeem for discounts on future orders. Staff see incoming orders on a live dashboard where they can update items, assign a delivery driver and print the final receipt.',
'Sushi & Grill بيجمع طلبات المطعم والتوصيل وبرنامج الولاء في مكان واحد. العميل بيتصفّح المنيو وبيطلب أونلاين، وبيجمع نقاط يقدر يستبدلها بخصومات على طلباته الجاية. أول ما الطلب يوصل، بيظهر لفريق المطعم على لوحة التحكم، ومنها يقدروا يعدّلوا الأصناف ويحددوا مين هيوصّل الطلب ويطبعوا الفاتورة.',
'I built order management and connected rewards to checkout. I wrote 15 automated scenarios to check cases like tied ranks and a cancellation being processed twice.',
'طورت شاشة الطلبات وربطت نقاط الولاء بالدفع. كتبت ١٥ سيناريو اختبار آلي، منها تعادل العملاء في الترتيب وتكرار طلب الإلغاء.',
{'Website':'https://sushi-and-grill.pages.dev/'}],
['GluCare','glu','Mobile health app · Solo project','تطبيق صحي للموبايل · مشروع فردي','React Native · Expo · TypeScript · SQLite · Supabase',
'GluCare helps people with diabetes count the carbohydrates in a meal and keep track of blood glucose readings. Users scan a product barcode or enter foods manually, then specify how much of each item they plan to eat. The app calculates the total carbs for those portions. Users can also log glucose readings and review them for today, the past week or the past 30 days.',
'GluCare تطبيق موبايل بيساعد مرضى السكري يحسبوا كمية الكربوهيدرات في الوجبة ويتابعوا قراءات السكر. المستخدم بيمسح باركود المنتج بالكاميرا أو بيدخل الأصناف يدويًا، وبيحدد الكمية اللي هياكلها من كل صنف. التطبيق بيحسب إجمالي الكربوهيدرات في الوجبة حسب الكميات دي. كمان يقدر يسجّل قراءات السكر ويراجعها لليوم أو لآخر ٧ أيام أو ٣٠ يوم.',
'I built the camera scanner and connected it to Open Food Facts. The app saves product details in SQLite for repeat scans and reads glucose history from Supabase.',
'طوّرت ماسح الباركود بالكاميرا وربطته بـOpen Food Facts. استخدمت SQLite عشان بيانات المنتج تبقى متاحة لما يتعمله مسح تاني، وربطت سجل قراءات السكر بـSupabase.',
{}],
['Feek Nafas','feek','Competitive programming','البرمجة التنافسية','React · TypeScript · Supabase · Codeforces API',
'Feek Nafas turns a Codeforces problem into a live race between two programmers. Both players get the same problem and compete to submit a correct solution first. They can follow the timer and chat in the match room while the platform checks their submissions on Codeforces. Between matches, players can practice by topic and difficulty or check their rank on the leaderboard.',
'منصة «فيك نفس؟» بتحوّل حل مسائل البرمجة لسباق مباشر بين اتنين. كل لاعب بيحاول يحل نفس المسألة على Codeforces قبل منافسه، وأول واحد يبعت حل صحيح بيكسب. في شاشة المباراة بيشوفوا الوقت المتبقي ويقدروا يتكلموا في الشات، والمنصة بتراجع نتيجة الحل على Codeforces. بين المباريات، كل لاعب يقدر يختار مسائل للتدريب حسب الموضوع والصعوبة ويشوف ترتيبه بين المتسابقين.',
'I built account registration, the live match interface and chat, the practice filters and the leaderboard that shows each player’s rank.',
'طورت تسجيل الحسابات وشاشة المباراة والدردشة وفلاتر التدريب ولوحة ترتيب المتسابقين.',
{'Website':'https://feek-nafas.vercel.app','GitHub':'https://github.com/bishoyelmalah/Feek-Nafas'}],
['Plantify ERP','plant','Nursery management','إدارة المشاتل','Java · JavaFX · Node.js',
'Plantify ERP is a desktop application for teams that run plant nurseries and manage landscaping projects. Managers can check inventory, assign employees to a project and track who is responsible for each maintenance task. When a sensor reading triggers an alert, the team can check the project’s task list and follow up with the person in charge.',
'Plantify ERP برنامج للكمبيوتر بيساعد فرق المشاتل وتنسيق الحدائق تدير شغلها اليومي. المدير يقدر يراجع المخزون، ويوزّع الموظفين على المشاريع، ويحدد مين مسؤول عن كل مهمة صيانة. لما الفريق يستقبل تنبيه من أحد الحساسات، يقدر يرجع لقائمة مهام المشروع ويتابع مع الشخص المسؤول.',
'I implemented sign-in, profiles and staffing. I linked tasks to their owners and projects and added alerts based on sensor readings.',
'نفذت تسجيل الدخول والملفات الشخصية وتوزيع الفرق، وربطت كل مهمة بمشروعها والمسؤول عنها وأضفت تنبيهات لقراءات الحساسات.',
{'GitHub':'https://github.com/bishoyelmalah/Plantify'}],
['Crypto Tool','crypto','Cybersecurity education','تعليم الأمن السيبراني','Python · CustomTkinter',
'Crypto Tool is a desktop app that helps students explore encryption and hashing through hands-on examples. They can type a message or load a file, choose a cipher and use the corresponding key to decrypt the result. They can also change a single character and compare the two hashes to see how a small edit changes a message’s digital fingerprint.',
'Crypto Tool تطبيق تعليمي على الكمبيوتر بيخلّي الطلبة يجرّبوا التشفير ودوال التجزئة بنفسهم. الطالب يقدر يكتب رسالة أو يفتح ملف، ويختار طريقة تشفير، وبعدها يستخدم المفتاح المناسب عشان يرجّع النص الأصلي. ويقدر كمان يغيّر حرف واحد في الرسالة ويقارن البصمة الرقمية قبل التعديل وبعده عشان يشوف تأثير التغيير.',
'I worked on the encryption modules and key handling, and wrote tests to verify that six classical ciphers recover the original text.',
'طورت وحدات التشفير وإدارة المفاتيح وكتبت اختبارات للتأكد من استعادة النص الأصلي مع ست طرق تشفير كلاسيكية.',
{'GitHub':'https://github.com/Paula387/cyber-project'}]
];
const art=k=>'<div class="art '+k+'" dir="ltr" aria-hidden="true">'+({
fi:'<img src="assets/fi6.png" alt=""><img src="assets/fi11.png" alt=""><img src="assets/fi2.png" alt="">',
sushi:'<b>SUSHI<br>& GRILL</b><img src="assets/sushi.png" alt="">',
glu:`<div class="glu-name"><svg viewBox="0 0 48 48" fill="none"><path d="M24 3C21 10 8 20 8 30a16 16 0 0 0 32 0C40 20 27 10 24 3Z" fill="#82efca"/><path d="M12 30h7l4-7 4 12 3-5h6" stroke="#10335b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>GluCare</div>
<div class="glu-phone">
<svg viewBox="0 0 360 700" fill="#17263c" font-family="Manrope,sans-serif" font-weight="800">
 <text x="29" y="30" font-size="15">9:41</text>
 <rect x="133" y="10" width="94" height="25" rx="13" fill="#080d15"/>
 <path d="M289 29v-4h4v4zm6 0v-8h4v8zm6 0V17h4v12z"/><rect x="313" y="18" width="20" height="10" rx="3"/>
 <text x="22" y="74" font-size="28">Good morning</text>
 <g fill="white"><rect x="16" y="94" width="328" height="336" rx="26"/><rect x="16" y="444" width="328" height="88" rx="24"/></g>
 <text x="36" y="129" fill="#6b819c" font-size="14">DAILY CARB INTAKE</text>
 <text x="324" y="129" fill="#3899fc" text-anchor="end" font-size="14">56% of goal</text>
 <g fill="none" stroke-width="15" transform="rotate(-90 180 236)">
  <circle cx="180" cy="236" r="86" stroke="#eaf1f8"/>
  <circle class="intake" cx="180" cy="236" r="86" pathLength="100" stroke-dasharray="56 100" stroke-linecap="round" stroke="#48a6ff"/>
 </g>
 <g text-anchor="middle"><text x="180" y="241" font-size="52">84g</text><text x="180" y="268" font-size="17" fill="#8096af">of 150g</text></g>
 <rect x="32" y="346" width="94" height="68" rx="16" fill="#eff8ff"/>
 <rect x="133" y="346" width="94" height="68" rx="16" fill="#edfcf4"/>
 <rect x="234" y="346" width="94" height="68" rx="16" fill="#fff7e9"/>
 <g font-size="12" fill="#69839e"><text x="42" y="368">REMAINING</text><text x="146" y="368">MEALS</text><text x="247" y="368">INSULIN</text></g>
 <g font-size="26"><text x="42" y="399" fill="#409dff">66g</text><text x="146" y="399" fill="#42bf91">3</text><text x="247" y="399" fill="#f4a021">8u</text></g>
 <text x="37" y="474" font-size="14" fill="#69839e">LAST BLOOD GLUCOSE</text>
 <text x="37" y="512" font-size="32" fill="#43c493">118</text><text x="99" y="511" font-size="15" fill="#7891a6">mg/dL</text>
 <circle cx="296" cy="488" r="23" fill="#48a6ff"/><path d="M285 488h22m-11-11v22" stroke="white" stroke-linecap="round" stroke-width="4"/>
 <text x="22" y="572" font-size="20">Recent Activity</text>
</svg></div>`,
feek:'<img src="assets/feek.png" alt="">',
plant:'<svg viewBox="0 0 120 120"><g fill="#cbfaa1"><path d="M58 95Q5 99 6 39Q60 39 58 95M62 76Q51 16 117 9Q121 71 62 76"/><path d="M61 109Q59 79 96 79Q92 113 61 109"/></g></svg><b>Plantify</b>',
crypto:'<div class="cipher">0513 1702 1029 0817 1102 2310 0011 1001 1010 0101 1100 1000 0010 0101 1010 1001 0001 1001 1001 0110 1011 0100 1001 1100 1001 0000 1010 0101 0101 0010 1010 0011 1010 0111 0001 1000 1111 0100 0000 1010 0001 0001 1001 1010 0100 1001 1110 0001 0100 1100 0001</div><b>[ Crypto Tool ]</b>'})[k]+'</div>';
const reels=[
['web','15 checks before you ship an AI-built site','١٥ خطوة قبل ما تنشر موقع مبني بالـAI','2568087676937559','65,762','7686372972612848917','32,268'],
['ecpc','Getting ready for ECPC','استعداداتنا لمسابقة ECPC','1666306397764612','59,185','7675469621645954325','15,951'],
['os','Operating systems, visualized','ذاكر نظم التشغيل بالصورة','1972570940848010','53,544','7722549187153251604','38,653','DhTIN6Ng_ud','47,816'],
['vlog','A night with friends','من كواليس الحفلة','1354293896721685','41,260','7711805502090530069','4,144','DgImRhhgOrM','5,198'],
['ai','AI beyond the job market','الذكاء الاصطناعي وسوق العمل','1402731668451256','10,628','7684254037167934741','3,766'],
['uni','A day with Rally Society','يوم مع الجامعة وRally Society','988057963912951','6,989','7710290603950624020','572'],
['day','ECPC Day 7 vlog','يوم التصفيات في ECPC','1799873544533266','13,986','7676389944213900565','1,589'],
['tesla','Tesla and the OAuth flaw','ثغرة OAuth في تسلا',null,null,null,null,'DZP7xspM51Q','2,658'],
['sys','Our first working system','أول سيستم نعمله','1331772225579782','5,805','7697374890617294100','2,465','DekaohDgBil','3,484'],
['human','The human side of security','العنصر البشري في الأمن السيبراني','1664780438483889','2,930','7709177437678095637','588','Df2VnOHTG23','2,064'],
['csmistakes','Mistakes CS students make','غلطات طلبة حاسبات',null,null,null,null,'DcjOL_kQdFf','3,673'],
['phone','New number, old accounts','غيّرت رقمك؟ راجع حساباتك','2144089289646693','791','7706962941655944468','988','Dfm1Z7CgD8i','1,392']
];
const platforms=([,,,fb,fbViews,tt,ttViews,ig,igViews])=>[
 fb&&['Facebook','https://www.facebook.com/reel/'+fb+'/',fbViews],
 tt&&['TikTok',socials.TikTok+'/video/'+tt,ttViews],
 ig&&['Instagram','https://www.instagram.com/reel/'+ig+'/',igViews]
].filter(Boolean);
function reelCard(r,i){
 const [source,,views]=platforms(r)[0];
 const instagram=source==='Instagram';
 const mark=instagram?'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.7" r="1.15" fill="currentColor" stroke="none"/></svg>':'';
 // Instagram preview images already include a centered play icon.
 return `<button class="reel" ${i>5&&!allReels?'hidden':''} data-reel="${i}">
  <span class="cover"><img loading="lazy" src="assets/cover-${r[0]}.jpg" alt="">
   ${instagram?'':'<span class="play" aria-hidden="true">▶</span>'}
   <b dir="ltr"><span class="sr-title">${source} </span>${mark}${views}</b>
  </span><strong>${t(r[1],r[2])}</strong></button>`;
}
const services=[
['Software development','تطوير البرمجيات','I build custom software for individuals and businesses. Most of my work is on websites and web apps, but I also develop desktop programs, management systems and tools that automate repetitive tasks. For example, I can build an ordering system that lets customers order online and staff track each order through delivery.','بطوّر برامج للأفراد والشركات حسب احتياجاتهم. أغلب شغلي مواقع وتطبيقات ويب، وبطوّر كمان برامج للكمبيوتر وأنظمة للإدارة وأدوات بتنفّذ المهام المتكررة تلقائيًا. لو عندك مطعم مثلًا، أقدر أعملك نظام يخلي العميل يطلب أونلاين وفريقك يتابع الطلب لحد التسليم.'],
['Content creation','صناعة المحتوى','I make short Arabic videos about software, cybersecurity and digital tools. I research the topic, write the script and present it on camera. For a product demo, I show viewers how to use the product to solve a real problem.','بقدّم فيديوهات قصيرة بالعربي عن البرمجة والأمن السيبراني والأدوات الرقمية. ببدأ بالبحث عن الفكرة، وبكتب السكريبت وبقدّمه قدام الكاميرا. ولو عندك تطبيق أو منتج تقني، بوري الجمهور إزاي يستخدمه في موقف عملي.'],
['Event coverage','تغطية الفعاليات','I film your event on location. Before the event, we agree on the moments you want captured, from talks and activities to audience reactions and behind-the-scenes footage. I can hand the raw footage to your team or edit it myself, depending on what we agree.','بحضر الفعالية وبصوّرها بنفسي. قبلها بنتفق على أهم اللحظات اللي محتاج توثّقها، من المحاضرات والأنشطة لتفاعل الحضور والكواليس. وحسب اتفاقنا، بسلّم اللقطات الخام لفريق المونتاج عندكم أو بمنتجها بنفسي وبسلّمك الفيديو النهائي.']
];
const links=obj=>Object.entries(obj).map(([k,v])=>ext(k,v)).join('');
function openDetails(html){
 modal.innerHTML='<button class="close" aria-label="'+t('Close','إغلاق')+'">×</button>'+html;
 modal.setAttribute('aria-labelledby','detail-title');modal.showModal();modal.scrollTop=0;
}
function project(i){
 const [title,key,en,arab,tech,a,b,c,d,urls]=projects[i];
 const {Website,...more}=urls;
 const visit=Website?ext(t('Visit website','افتح الموقع'),Website,'resources visit'):'';
 const cover=key==='sushi'?'<div class="art rest"><img alt="Sushi & Grill" src="assets/restaurant.png"><img src="assets/sushi.png" alt=""></div>':art(key);
 openDetails(cover+'<div class="inside"><div class="project-head"><div><small>'+t(en,arab)+'</small><h2 id="detail-title">'+title+'</h2></div>'+visit+'</div><p>'+t(a,b)+'</p><h3>'+t('My contribution','دوري في المشروع')+'</h3><p>'+t(c,d)+'</p><strong dir="ltr">'+tech+'</strong><div class="links">'+links(more)+'<a href="#contact" data-inquire>'+t('Get in touch','تواصل معي')+up+'</a></div></div>');
}
function reel(i){
 const r=reels[i];
 const channels=platforms(r);
 openDetails('<div class="vid'+(channels.length===1?' single':'')+'"><img src="assets/cover-'+r[0]+'.jpg" alt=""><div class="inside"><small>'+t('Watch on','شاهد على')+'</small><h2 id="detail-title">'+t(r[1],r[2])+'</h2>'+channels.map(([n,url,count])=>ext(n+' <span>'+count+' '+t('views','مشاهدة')+'</span>',url,'platform')).join('')+'</div></div>')
}
const nav=()=>[['work','Projects','المشاريع'],['videos','Videos','الفيديوهات'],['services','Services','الخدمات'],['about','About','عني']].map(([id,a,b])=>'<a href="#'+id+'">'+t(a,b)+'</a>').join('');
const head=(a,b)=>'<h2>'+t(a,b)+'<em>.</em></h2>';
// Only animate things that come into view. Content stays visible without JS motion support.
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const finePointer=matchMedia('(hover: hover) and (pointer: fine)');
let reveals;
// Relative travel within the viewport. Only sample the visible artwork, and
// batch layout reads before updating styles so scrolling stays native.
let travelObserver, layoutObserver, paintFrame=0;
const inFrame=new Set();
const clamp01=n=>Math.max(0,Math.min(n,1));
function requestTravel(){
 if(!paintFrame && inFrame.size)paintFrame=requestAnimationFrame(paintTravel);
}
function paintTravel(){
 paintFrame=0;
 const vh=window.innerHeight;
 const positions=Array.from(inFrame,el=>[el,el.getBoundingClientRect()]);
 for(const [el,box] of positions){
  if(!box.height)continue;
  if(el.classList.contains('hero')){
   // Let the name linger behind the portrait as the page scrolls away.
   const left=clamp01(-box.top/box.height);
   el.style.setProperty('--travel',left.toFixed(4));
   el.style.setProperty('--ink',clamp01(1-left*2.65).toFixed(3));
  }else{
   const progress=clamp01((vh-box.top)/(vh+box.height));
   el.style.setProperty('--drift',(1-2*progress).toFixed(4));
   el.style.setProperty('--fold',Math.pow(1-clamp01((vh-box.top)/Math.min(vh*.33,box.height*.88)),2).toFixed(4));
  }
 }
}
function setupTravel(){
 travelObserver?.disconnect();
 layoutObserver?.disconnect();
 inFrame.clear();
 if(reducedMotion.matches || !('IntersectionObserver' in window))return;
 travelObserver=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(isIntersecting)inFrame.add(target);
   else inFrame.delete(target);
  }
  requestTravel();
 },{rootMargin:'96px 0px'});
 root.querySelectorAll('.hero,.card,.reel,footer').forEach(el=>travelObserver.observe(el));
 if('ResizeObserver' in window){
  layoutObserver=new ResizeObserver(requestTravel);
  layoutObserver.observe(root);
 }
}
window.addEventListener('scroll',requestTravel,{passive:true});
window.addEventListener('resize',requestTravel);
function watchEntrance(elements){
 if(!reveals)return;
 for(const el of elements)reveals.observe(el);
}
function setupMotion(){
 setupTravel();
 reveals?.disconnect();
 reveals=null;
 if(reducedMotion.matches || !('IntersectionObserver' in window))return;
 reveals=new IntersectionObserver((entries,observer)=>{
  const delays=new Map();
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   const el=entry.target;
   observer.unobserve(el);
   if(entry.boundingClientRect.top<0 || el.matches(':focus-within'))continue;
   const count=delays.get(el.parentElement)||0;
   delays.set(el.parentElement,count+1);
   el.style.setProperty('--wait',Math.min(count,4)*55+'ms');
   el.classList.add('arrive');
  }
 },{rootMargin:'0px 0px 32px'});
 watchEntrance(root.querySelectorAll('.block>.row,.split>div:first-child,#services details,#about .bio,#about article,footer>.row,footer>.links'));
}
root.addEventListener('animationend',e=>{
 if(e.target.classList.contains('arrive'))e.target.classList.remove('arrive');
 if(e.animationName==='portrait-in')e.target.closest('.hero').classList.remove('debut');
});
reducedMotion.addEventListener('change',()=>{
 root.querySelector('.hero')?.classList.remove('debut','lit');
 root.querySelectorAll('.arrive').forEach(el=>el.classList.remove('arrive'));
 setupMotion();
});
// The light follows a mouse, while the lettering and mobile portrait stay aligned.
function lightHero(hero){
 let frame=0, x, y;
 hero.addEventListener('pointermove',event=>{
  if(event.pointerType!=='mouse'||!finePointer.matches||reducedMotion.matches)return;
  x=event.clientX;
  y=event.clientY;
  if(frame)return;
  frame=requestAnimationFrame(()=>{
   frame=0;
   const bounds=hero.getBoundingClientRect();
   hero.style.setProperty('--x',(x-bounds.left-bounds.width/2)*.68+'px');
   hero.style.setProperty('--y',(y-bounds.top-bounds.height/2)*.8+'px');
   hero.classList.add('lit');
  });
 });
 hero.addEventListener('pointerleave',()=>{
  cancelAnimationFrame(frame);
  frame=0;
  hero.classList.remove('lit');
 });
}
function updateToggle(id,open,total,label){
 const btn=document.getElementById(id);
 const count=total.toLocaleString(ar?'ar-EG':'en');
 btn.querySelector('span').textContent=open?t('Show fewer','عرض أقل'):label+' ('+count+')';
 btn.setAttribute('aria-expanded',open);
}
function updateVideoToggle(){
 updateToggle('moreVids',allReels,reels.length,t('Show all videos','عرض كل الفيديوهات'));
}
function showProjects(){
 const grid=root.querySelector('.cards');
 if(!grid.children.length){
  grid.innerHTML=projects.map(([title,k,en,arab,...info],i)=>{
   const {Website,GitHub}=info.at(-1);
   const url=Website||GitHub;
   const label=Website?t('Visit website','افتح الموقع'):t('View on GitHub','افتح GitHub');
   const visit=url?ext(label+'<span class="sr-title"> '+title+'</span>',url,'resources card-visit'):'';
   return `<article class="card">${art(k)}<div class="caption">
    <button data-project="${i}" aria-haspopup="dialog"><i>0${i+1}</i><span><b>${title}</b><small>${t(en,arab)}</small></span>${url?'':up}</button>
    ${visit}</div></article>`;
  }).join('');
 }
 for(const el of grid.querySelectorAll('.card:nth-child(n+4)'))el.hidden=!expanded;
 updateToggle('more',expanded,projects.length,t('Show all projects','عرض كل المشاريع'));
}
function render(first=false){
 document.documentElement.lang=ar?'ar':'en';document.documentElement.dir=ar?'rtl':'ltr';
 root.innerHTML=`
<header class="row"><a class="logo" href="#top" aria-label="Paula Sameh" dir="ltr">PS${star}</a><nav id="nav">${nav()}</nav>
<div class="tools"><button class="lang" lang="${ar?'en':'ar'}">${ar?'EN':'عربي'}</button><a class="talk" href="#contact">${t('Let’s talk','نتكلم')}${up}</a><button class="menu" aria-controls="nav" aria-expanded="false" aria-label="${t('Menu','القائمة')}"><span></span><span></span></button></div></header>
<main><section class="hero${first?' debut':''}">
<h1 dir="ltr" aria-label="Paula Sameh">${document.querySelector('#lettering').innerHTML}</h1>
<div class="face">${document.querySelector('#portrait').innerHTML}</div>
<div class="intro"><div class="location"><span></span>${t('Based in Egypt','مصر')}</div>
<p>${t('Software developer<br>& content creator','مطوّر برمجيات<br>وصانع محتوى')}<em>.</em></p>
<div class="actions">${resources()}<a href="#work" class="see">${t('My work','شغلي')} ↓</a></div></div>
<div class="side"><a class="round" href="#videos" aria-label="${t('Watch my videos','شاهد فيديوهاتي')}"><svg viewBox="0 0 120 120" aria-hidden="true"><defs><path id="orb" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs><text direction="ltr"><textPath href="#orb" textLength="288">WATCH MY REELS • WATCH MY REELS • </textPath></text></svg><i></i></a>
<div class="time"><span>ECPC</span> ${t('National finalist','نهائي الجمهورية')}</div></div></section>
<section class="block" id="work"><div class="row">${head('Selected projects','مشاريع مختارة')}<button class="expand-list" id="more" aria-controls="cards"><span></span><i aria-hidden="true"></i></button></div><div id="cards" class="cards"></div></section>
<section class="block" id="videos"><div class="row"><div>${head('Featured videos','فيديوهات مختارة')}<div class="smallnote"><span>${t('Facebook views · 26 Dec 2026','مشاهدات فيسبوك · ٢٦ ديسمبر ٢٠٢٦')}</span><span>${t('Instagram views · 31 Dec 2026','مشاهدات إنستجرام · ٣١ ديسمبر ٢٠٢٦')}</span></div></div><button class="expand-list" id="moreVids" aria-controls="gallery"><span></span><i aria-hidden="true"></i></button></div>
<div class="reels" id="gallery">${reels.map(reelCard).join('')}</div>
<div class="links socials">${resources()}${links({Instagram:socials.Instagram,TikTok:socials.TikTok,Facebook:socials.Facebook})}</div></section>
<section class="block split" id="services"><div>${head('Services','خدماتي')}<p>${t('Have a project in mind?','عندك فكرة مشروع؟')}</p>${ext(t('Tell me about it','احكيلي عنها'),wa,'underline')}</div>
<div>${services.map(([en,arab,a,b],i)=>`<details ${i===0?'open':''}><summary><i>0${i+1}</i>${t(en,arab)}<span></span></summary><p>${t(a,b)}</p>${ext(t('Ask about this service','اسأل عن الخدمة'),wa+'?text='+encodeURIComponent(t('Hi Paula, I’d like to discuss ','أهلاً يا بولا، حابب أتكلم معاك عن ')+t(en,arab)),'service-link')}</details>`).join('')}</div></section>
<section class="block split" id="about"><div>${head('About me','عنّي')}<a class="talk" download href="Paula-Sameh-CV.pdf">${t('Download CV','تحميل السيرة الذاتية')} ↓</a></div>
<div><p class="bio">${t('I’m Paula, a computer science student at AASTMT in Aswan. I develop software, study cybersecurity and make Arabic videos about what I learn along the way.','أنا بولا سامح، طالب علوم حاسب في الأكاديمية العربية بأسوان. بشتغل في تطوير البرمجيات، وبدرس الأمن السيبراني وبشارك اللي بتعلمه في فيديوهات بالعربي.')}</p>
${[
['Software & Data','البرمجيات وتحليل البيانات',
'I build web applications with React, Next.js, and TypeScript, and mobile apps with React Native and Flutter. I also work with Python, Java, and SQL. Trained in data analysis through the Digital Egypt Pioneers Initiative (DEPI), I use Power BI and Excel to explore data and present insights.',
'بطوّر تطبيقات ويب باستخدام React وNext.js وTypeScript، وتطبيقات موبايل باستخدام React Native وFlutter. بشتغل كمان بـPython وJava وSQL. اتدربت على تحليل البيانات في مبادرة رواد مصر الرقمية (DEPI)، وبستخدم Power BI وExcel عشان أستكشف البيانات وأعرض النتائج.'],
['Cybersecurity & IT','الأمن السيبراني وتكنولوجيا المعلومات',
'I hold the Google Cybersecurity Professional Certificate (2026). As an IT intern at EVA Pharma, I trained in networking, cybersecurity, and Windows Server and Active Directory administration, and explored how AI can automate routine IT tasks. I also interned in Technology & Risk at CIB, studying risks in AI and digital banking, and I lead security workshops for 30–40 students at GDG on Campus.',
'حصلت على شهادة Google Cybersecurity Professional Certificate في ٢٠٢٦. في تدريب الـIT في إيفا فارما، اتدربت على الشبكات والأمن السيبراني وإدارة Windows Server وActive Directory، واتعرّفت على إزاي أستخدم الذكاء الاصطناعي لأتمتة المهام اليومية. وفي تدريب التكنولوجيا والمخاطر في CIB، درست مخاطر الذكاء الاصطناعي والخدمات البنكية الرقمية. وبقدّم ورش عن الأمن السيبراني لـ٣٠ إلى ٤٠ طالب في GDG on Campus.'],
['Mentoring & Competitive Programming','التدريب والبرمجة التنافسية',
"As a Technical Mentor at ICPC AAST Aswan, I mentor around 15 students in algorithms and data structures. I'm also an ECPC 2026 Finalist, with my team placing 73rd in the national finals.",
'بدرّب حوالي ١٥ طالب على الخوارزميات وهياكل البيانات في ICPC AAST Aswan. اتأهلت مع فريقي لنهائي مسابقة البرمجة المصرية ECPC ٢٠٢٦، وحققنا المركز الـ٧٣ على مستوى مصر.']
].map(([a,b,c,d])=>`<article><h3>${t(a,b)}</h3><p>${t(c,d)}</p></article>`).join('')}</div></section></main>
<footer id="contact"><div class="row"><h2>${t('Let’s talk','نتكلم')}${star}</h2><div class="contact"><a href="mailto:${mail}">${mail}${up}</a><a href="tel:+201064466757"><bdi dir="ltr">+20 106 446 6757</bdi>${up}</a>${ext('WhatsApp',wa)}</div></div>
<div class="links">${links({...socials,Linktree:linktree})}<button id="privacy" hidden>${t('Cookie settings','إعدادات الكوكيز')}</button><a class="back" href="#top">${t('Back to top','للأعلى')} ↑</a></div></footer>`;
 showProjects();
 updateVideoToggle();
 lightHero(root.querySelector('.hero'));
 setupMotion();
}
document.addEventListener('click',e=>{
 const button=e.target.closest('button,a');
 if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}
 if(!button)return;
 const menu=root.querySelector('.menu');
 if(button.matches('.menu')){menu.setAttribute('aria-expanded',root.querySelector('header').classList.toggle('opened'));return}
 menu.setAttribute('aria-expanded','false');root.querySelector('header').classList.remove('opened');
 if(button.matches('.lang')){
  ar=!ar;render();
  try{const u=new URL(location.href);u.hash='';if(ar)u.searchParams.set('lang','ar');else u.searchParams.delete('lang');history.replaceState(null,'',u)}catch{}
 }
 if(button.id==='moreVids'){
  allReels=!allReels;updateVideoToggle();
  root.querySelectorAll('.reel').forEach((r,i)=>r.hidden=i>5&&!allReels);
 }
 if(button.id==='more'){
  expanded=!expanded;showProjects();
 }
 if(button.dataset.project!=null)project(button.dataset.project);
 if(button.dataset.reel!=null)reel(button.dataset.reel);
 if(button.matches('.close,[data-inquire]'))modal.close()
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&root.querySelector('.opened'))root.querySelector('.menu').click()});
render(!location.hash);
if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();

