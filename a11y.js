/* Accessibility menu for BH Blue Sky Shipping (all pages, all languages).
   Settings are kept in localStorage when the browser allows it. */
(function(){
  var lang=(document.documentElement.lang||'he').slice(0,2);
  var T={
    he:{open:'תפריט נגישות',title:'נגישות',close:'סגירה',bigger:'הגדלת טקסט',smaller:'הקטנת טקסט',contrast:'ניגודיות גבוהה',gray:'גווני אפור',links:'הדגשת קישורים',font:'גופן קריא',spacing:'ריווח טקסט',motion:'עצירת אנימציות',cursor:'סמן גדול',reset:'איפוס הגדרות',statement:'הצהרת נגישות',skip:'דילוג לתוכן הראשי',size:'גודל טקסט',page:'legal.html#accessibility'},
    en:{open:'Accessibility menu',title:'Accessibility',close:'Close',bigger:'Larger text',smaller:'Smaller text',contrast:'High contrast',gray:'Grayscale',links:'Highlight links',font:'Readable font',spacing:'Text spacing',motion:'Stop animations',cursor:'Large cursor',reset:'Reset settings',statement:'Accessibility statement',skip:'Skip to main content',size:'Text size',page:'legal-en.html#accessibility'},
    zh:{open:'无障碍菜单',title:'无障碍',close:'关闭',bigger:'放大文字',smaller:'缩小文字',contrast:'高对比度',gray:'灰度显示',links:'突出显示链接',font:'易读字体',spacing:'文字间距',motion:'停止动画',cursor:'大号光标',reset:'重置设置',statement:'无障碍声明',skip:'跳至主要内容',size:'文字大小',page:'legal-zh.html#accessibility'},
    ar:{open:'قائمة إمكانية الوصول',title:'إمكانية الوصول',close:'إغلاق',bigger:'تكبير النص',smaller:'تصغير النص',contrast:'تباين عالٍ',gray:'تدرج رمادي',links:'إبراز الروابط',font:'خط سهل القراءة',spacing:'تباعد النص',motion:'إيقاف الحركة',cursor:'مؤشر كبير',reset:'إعادة الضبط',statement:'بيان إمكانية الوصول',skip:'الانتقال إلى المحتوى الرئيسي',size:'حجم النص',page:'legal-ar.html#accessibility'}
  };
  var t=T[lang]||T.en, root=document.documentElement, KEY='bh-a11y';
  var css=''+
  '.a11y-skip{position:fixed;top:-60px;inset-inline-start:12px;z-index:200;background:#f6dcae;color:#0b1b33;padding:10px 16px;border-radius:8px;font-weight:700;text-decoration:none}'+
  '.a11y-skip:focus{top:12px}'+
  ':focus-visible{outline:3px solid #f6dcae!important;outline-offset:3px}'+
  '.a11y-btn{position:fixed;inset-inline-end:18px;bottom:18px;z-index:120;width:56px;height:56px;border-radius:50%;border:2px solid #fff;background:#004aad;color:#fff;display:grid;place-items:center;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,.35)}'+
  '.a11y-btn svg{width:32px;height:32px}'+
  '.a11y-btn:hover{background:#0b3f86}'+
  '.a11y-panel{position:fixed;inset-inline-end:18px;bottom:86px;z-index:121;width:min(330px,calc(100vw - 36px));max-height:calc(100vh - 110px);overflow:auto;background:#0b1b33;color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:16px;padding:16px;box-shadow:0 18px 50px rgba(0,0,0,.5);font:16px/1.4 Arial,sans-serif}'+
  '.a11y-panel[hidden]{display:none}'+
  '.a11y-panel h2{font:700 19px/1.2 Arial,sans-serif;margin:0 0 12px;color:#fff;display:flex;justify-content:space-between;align-items:center}'+
  '.a11y-panel .x{background:none;border:0;color:#fff;font-size:26px;line-height:1;cursor:pointer;padding:2px 8px}'+
  '.a11y-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}'+
  '.a11y-panel button.o{min-height:64px;border-radius:10px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.08);color:#fff;font:600 15px/1.25 Arial,sans-serif;cursor:pointer;padding:8px}'+
  '.a11y-panel button.o[aria-pressed=true]{background:#f6dcae;color:#0b1b33;border-color:#f6dcae}'+
  '.a11y-size{grid-column:1/-1;display:flex;align-items:center;gap:8px;justify-content:space-between;padding:6px 4px}'+
  '.a11y-size button{width:48px;height:44px;border-radius:10px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.08);color:#fff;font:700 20px Arial,sans-serif;cursor:pointer}'+
  '.a11y-foot{display:flex;justify-content:space-between;gap:8px;margin-top:12px;flex-wrap:wrap}'+
  '.a11y-foot a,.a11y-foot button{color:#f6dcae;background:none;border:0;font:600 15px Arial,sans-serif;text-decoration:underline;cursor:pointer;padding:6px 0}'+
  /* effects */
  'html.a11y-z1 body{zoom:1.15}html.a11y-z2 body{zoom:1.3}html.a11y-z3 body{zoom:1.5}'+
  'html.a11y-z1 .a11y-btn,html.a11y-z1 .a11y-panel,html.a11y-z2 .a11y-btn,html.a11y-z2 .a11y-panel,html.a11y-z3 .a11y-btn,html.a11y-z3 .a11y-panel{zoom:calc(1/var(--a11y-z,1))}'+
  'html.a11y-z1{--a11y-z:1.15}html.a11y-z2{--a11y-z:1.3}html.a11y-z3{--a11y-z:1.5}'+
  'html.a11y-contrast body::before,html.a11y-contrast body::after{display:none!important}'+
  'html.a11y-contrast body,html.a11y-contrast body *:not(.a11y-btn):not(.a11y-btn *):not(.a11y-panel):not(.a11y-panel *){background-color:#000!important;background-image:none!important;color:#fff!important;text-shadow:none!important;border-color:#fff!important;box-shadow:none!important;backdrop-filter:none!important}'+
  'html.a11y-contrast a:not(.a11y-panel a){color:#ffeb3b!important}'+
  'html.a11y-contrast img{opacity:1!important}'+
  'html.a11y-contrast body form :is(input,textarea,select){background:#000!important;color:#fff!important;border:2px solid #fff!important}'+
  'html.a11y-gray body>*:not(.a11y-btn):not(.a11y-panel){filter:grayscale(1)}'+
  'html.a11y-gray body::before{filter:grayscale(1)}'+
  'html.a11y-links a:not(.a11y-panel a){text-decoration:underline!important;outline:2px solid #ffeb3b;outline-offset:2px}'+
  'html.a11y-font body,html.a11y-font body *:not(svg):not(svg *){font-family:Arial,Helvetica,sans-serif!important;letter-spacing:0!important}'+
  'html.a11y-spacing body *:not(.a11y-panel *){line-height:1.8!important;letter-spacing:.12em!important;word-spacing:.16em!important}'+
  'html.a11y-spacing p{margin-bottom:2em}'+
  'html.a11y-motion *,html.a11y-motion *::before,html.a11y-motion *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}'+
  'html.a11y-cursor,html.a11y-cursor *{cursor:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2748%27 height=%2748%27 viewBox=%270 0 24 24%27%3E%3Cpath d=%27M4 2l16 10-7 1.5L17 21l-3 1.5-4-7.5L4 20z%27 fill=%27%23000%27 stroke=%27%23fff%27 stroke-width=%271.2%27/%3E%3C/svg%3E") 4 2,auto!important}'+
  '@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  var opts=['contrast','gray','links','font','spacing','motion','cursor'];
  var s={z:0};
  try{s=JSON.parse(localStorage.getItem(KEY))||s}catch(e){}
  function apply(){
    root.classList.remove('a11y-z1','a11y-z2','a11y-z3');
    if(s.z>0) root.classList.add('a11y-z'+s.z);
    opts.forEach(function(k){root.classList.toggle('a11y-'+k,!!s[k])});
    try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}
    if(panel){panel.querySelectorAll('button.o').forEach(function(b){b.setAttribute('aria-pressed',s[b.dataset.k]?'true':'false')});
      panel.querySelector('.a11y-size output').textContent=[100,115,130,150][s.z]+'%';}
  }
  var panel;
  function build(){
    /* skip link to the first visible section after the nav */
    var sk=document.createElement('a');sk.className='a11y-skip';sk.href='#';sk.textContent=t.skip;
    sk.addEventListener('click',function(e){e.preventDefault();
      var c=[].slice.call(document.querySelectorAll('body > header, body > section, body > main, body > article, body > div.wrap, body > div.gbody')).filter(function(x){return x.offsetParent!==null||getComputedStyle(x).display!=='none'})[0];
      if(c){c.setAttribute('tabindex','-1');c.focus();c.scrollIntoView();}});
    document.body.insertBefore(sk,document.body.firstChild);

    var b=document.createElement('button');b.className='a11y-btn';b.type='button';
    b.setAttribute('aria-label',t.open);b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','a11y-panel');b.title=t.open;
    b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><circle cx="12" cy="4" r="2"/><path d="M19 13v-2c-1.54.02-3.09-.75-4.07-1.83l-1.29-1.43c-.17-.19-.38-.34-.61-.45-.01 0-.01-.01-.02-.01H13c-.35-.2-.75-.3-1.19-.26C10.76 7.11 10 8.04 10 9.09V15c0 1.1.9 2 2 2h5v5h2v-5.5c0-1.1-.9-2-2-2h-3v-3.45c1.29 1.07 3.25 1.94 5 1.95zm-6.17 5c-.41 1.16-1.52 2-2.83 2-1.66 0-3-1.34-3-3 0-1.31.84-2.41 2-2.83V12.1c-2.28.46-4 2.48-4 4.9 0 2.76 2.24 5 5 5 2.42 0 4.44-1.72 4.9-4h-2.07z"/></svg>';
    panel=document.createElement('div');panel.className='a11y-panel';panel.id='a11y-panel';panel.hidden=true;
    panel.setAttribute('role','dialog');panel.setAttribute('aria-label',t.title);
    var h='<h2>'+t.title+'<button type="button" class="x" aria-label="'+t.close+'">×</button></h2><div class="a11y-grid">'+
      '<div class="a11y-size"><span>'+t.size+'</span><span><button type="button" data-z="-1" aria-label="'+t.smaller+'">A-</button> <output aria-live="polite">100%</output> <button type="button" data-z="1" aria-label="'+t.bigger+'">A+</button></span></div>';
    opts.forEach(function(k){h+='<button type="button" class="o" data-k="'+k+'" aria-pressed="false">'+t[k]+'</button>'});
    h+='</div><div class="a11y-foot"><button type="button" class="r">'+t.reset+'</button><a href="'+t.page+'">'+t.statement+'</a></div>';
    panel.innerHTML=h;
    document.body.appendChild(panel);document.body.appendChild(b);
    function open(v){panel.hidden=!v;b.setAttribute('aria-expanded',v?'true':'false');if(v)panel.querySelector('button').focus();}
    b.addEventListener('click',function(){open(panel.hidden)});
    panel.querySelector('.x').addEventListener('click',function(){open(false);b.focus()});
    panel.addEventListener('keydown',function(e){if(e.key==='Escape'){open(false);b.focus()}});
    panel.querySelectorAll('[data-z]').forEach(function(x){x.addEventListener('click',function(){s.z=Math.max(0,Math.min(3,(s.z||0)+ +x.dataset.z));apply()})});
    panel.querySelectorAll('button.o').forEach(function(x){x.addEventListener('click',function(){s[x.dataset.k]=!s[x.dataset.k];apply()})});
    panel.querySelector('.r').addEventListener('click',function(){s={z:0};apply()});
    apply();
  }
  apply();
  if(document.body) build(); else document.addEventListener('DOMContentLoaded',build);
})();
