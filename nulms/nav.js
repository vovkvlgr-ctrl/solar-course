/* Бокова панель курсу «Перемикання 0 мс».
   Один файл для всіх уроків: список уроків змінюється тільки тут.
   Підключення в уроці: <body data-lesson="1"> і <script src="../nav.js"></script> перед </body>. */
(function(){
  var LESSONS=[
    {n:1,t:"Мілісекунди і запас приладу",ready:true},
    {n:2,t:"Як перемикаються різні схеми",ready:true},
    {n:3,t:"Хто помічає паузу",ready:true},
    {n:4,t:"Deye та інші: що заявлено",ready:true},
    {n:5,t:"Як перевірити: паспорт і осцилограф",ready:true},
    {n:"П",id:"P",dir:"practice",t:"Практична робота «Підбір під процес»",ready:true,cls:"pr"},
    {n:"Т",id:"T",dir:"test",t:"Фінальний тест",ready:true,cls:"ts"}
  ];
  var cur=String(document.body.getAttribute('data-lesson')||'');
  if(cur==='0')return;

  var css=`
  .cn-aside{position:fixed;left:0;top:0;bottom:0;width:290px;z-index:60;background:#132836;color:#DCEAF0;display:flex;flex-direction:column;transform:translateX(-100%);transition:transform .3s ease;box-shadow:4px 0 24px rgba(0,0,0,.25);font-family:"IBM Plex Sans",system-ui,sans-serif}
  .cn-aside.open{transform:none}
  .cn-head{padding:18px 18px 14px;border-bottom:1px solid #24435A;display:flex;flex-direction:column;gap:6px}
  .cn-head .k{font-family:"IBM Plex Mono",monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#F2B134}
  .cn-head b{font-family:Rubik,Arial,sans-serif;font-size:18px;line-height:1.2;color:#fff}
  .cn-bar{height:6px;border-radius:3px;background:#24435A;overflow:hidden;margin-top:6px}
  .cn-bar i{display:block;height:100%;background:#F2B134}
  .cn-head small{font-size:12.5px;color:#9FBFCC}
  .cn-list{flex:1;overflow-y:auto;padding:10px 10px 20px;margin:0;list-style:none}
  .cn-list li{margin:2px 0}
  .cn-item{display:flex;align-items:flex-start;gap:10px;padding:9px 10px;border-radius:10px;text-decoration:none;color:#DCEAF0;font-size:14.5px;line-height:1.3}
  a.cn-item:hover,button.cn-item:hover{background:#1D3A4D}
  .cn-about{display:inline-block;margin-top:8px;font-size:13px;color:#8CC3D3;text-decoration:none}.cn-about:hover{color:#fff;text-decoration:underline}
  button.cn-item{width:100%;border:0;background:none;font:inherit;text-align:left;cursor:pointer}
  .cn-item.ts.go{border:1.5px dashed #DA532C;margin-top:4px}
  .cn-item .nm{flex:0 0 28px;height:28px;border-radius:8px;display:grid;place-items:center;font-family:Rubik,Arial,sans-serif;font-weight:700;font-size:13px;background:#24435A;color:#BFD6E0}
  .cn-item.cur{background:#F2B134;color:#18303E;font-weight:600}
  .cn-item.cur .nm{background:#18303E;color:#F2B134}
  .cn-item.lock{opacity:.5;cursor:default}
  .cn-item .tag{display:block;font-size:11.5px;font-weight:600;color:#9FBFCC;margin-top:2px}
  .cn-item.cur .tag{color:#5B4206}
  .cn-item.pr .nm{background:#5136B0;color:#fff}.cn-item.ts .nm{background:#B23E1B;color:#fff}
  .cn-sub{list-style:none;margin:4px 0 8px 22px;padding:0 0 0 14px;border-left:2px solid #2C4D61}
  .cn-sub a{display:block;padding:5px 8px;border-radius:6px;font-size:13.5px;color:#A9C6D2;text-decoration:none}
  .cn-sub a:hover{color:#fff;background:#1D3A4D}
  .cn-sub a.act{color:#F2B134;font-weight:600}
  .cn-btn{all:unset;cursor:pointer;font-size:13px;font-weight:600;color:#fff;background:#2C4D61;padding:6px 12px;border-radius:6px;white-space:nowrap;font-family:"IBM Plex Sans",system-ui,sans-serif}
  .cn-btn:focus-visible{outline:3px solid #F2B134}
  .cn-close{all:unset;position:absolute;right:10px;top:12px;cursor:pointer;color:#9FBFCC;font-size:22px;line-height:1;padding:4px 8px}
  .cn-shade{position:fixed;inset:0;background:rgba(8,18,28,.45);z-index:55;opacity:0;pointer-events:none;transition:opacity .3s}
  .cn-shade.open{opacity:1;pointer-events:auto}
  @media (min-width:1180px){
    .cn-aside{transform:none;box-shadow:none}
    body.cn-has{padding-left:290px}
    .cn-btn,.cn-close,.cn-shade{display:none!important}
    body.cn-has .toc{display:none}
  }
  @media (prefers-reduced-motion:reduce){.cn-aside,.cn-shade{transition:none}}
  `;
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  var done=LESSONS.filter(function(l){return l.ready}).length;
  var aside=document.createElement('aside');aside.className='cn-aside';aside.setAttribute('aria-label','Уроки курсу');
  var html='<button class="cn-close" aria-label="Закрити">×</button><div class="cn-head"><span class="k">Курс</span><b>Перемикання 0 мс: міф чи реальність</b><div class="cn-bar"><i style="width:'+(done/LESSONS.length*100)+'%"></i></div><small>Готово: '+done+' з '+LESSONS.length+'</small><a class="cn-about" href="../start/">ℹ Про курс</a></div><ul class="cn-list">';
  LESSONS.forEach(function(l){
    var isCur=String(l.id||l.n)===cur;
    var cls='cn-item'+(l.cls?' '+l.cls:'')+(isCur?' cur':'')+(!l.ready&&!isCur?' lock':'');
    var label=(typeof l.n==='number'?'Урок '+l.n:'');
    var inner='<span class="nm">'+l.n+'</span><span>'+l.t+'<span class="tag">'+(isCur?'Ви тут':(l.ready?(label||'Відкрити'):'Скоро'))+'</span></span>';
    if(l.kw&&!window.RZ_INLINE){l=Object.assign({},l,{kw:false});}
    if(l.kw){inner='<span class="nm">'+l.n+'</span><span>'+l.t+'<span class="tag">Окремий квіз у Kwiga →</span></span>';html+='<li><button type="button" class="'+cls.replace(' cur','')+' go" data-rz-test>'+inner+'</button>'}
    else if(l.ready&&!isCur) html+='<li><a class="'+cls+'" href="../'+(l.dir||'lesson'+l.n)+'/">'+inner+'</a>';
    else html+='<li><div class="'+cls+'"'+(isCur?' aria-current="page"':'')+'>'+inner+'</div>';
    if(isCur){
      var links=document.querySelectorAll('.toc a');
      if(links.length){html+='<ul class="cn-sub">';links.forEach(function(a){html+='<li><a href="'+a.getAttribute('href')+'">'+a.textContent.replace(/^\d+\.\s*/,'')+'</a></li>'});html+='</ul>'}
    }
    html+='</li>';
  });
  html+='</ul>';aside.innerHTML=html;
  var shade=document.createElement('div');shade.className='cn-shade';
  document.body.appendChild(shade);document.body.appendChild(aside);document.body.classList.add('cn-has');

  var btn=document.createElement('button');btn.className='cn-btn';btn.textContent='☰ Усі уроки';
  var topIn=document.querySelector('.top .in');if(topIn)topIn.insertBefore(btn,topIn.firstChild);
  function open(o){aside.classList.toggle('open',o);shade.classList.toggle('open',o)}
  btn.onclick=function(){open(true)};shade.onclick=function(){open(false)};aside.querySelector('.cn-close').onclick=function(){open(false)};
  aside.querySelectorAll('.cn-sub a').forEach(function(a){a.addEventListener('click',function(){if(innerWidth<1180)open(false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')open(false)});

  /* підсвітка розділу при прокрутці */
  var subs=[].slice.call(aside.querySelectorAll('.cn-sub a'));
  if(subs.length&&'IntersectionObserver' in window){
    var map={};subs.forEach(function(a){var el=document.querySelector(a.getAttribute('href'));if(el)map[el.id]=a});
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){subs.forEach(function(x){x.classList.remove('act')});var a=map[e.target.id];if(a)a.classList.add('act')}})},{rootMargin:'-40% 0px -55% 0px'});
    Object.keys(map).forEach(function(id){io.observe(document.getElementById(id))});
  }
})();

/* Оболонка для Kwiga: повний екран тримає зовнішня сторінка, щоб не злітав при переході між уроками */
(function(){
  if(window.parent===window)return;
  window.addEventListener('message',function(e){if(e.data&&e.data.rzShell){window.RZ_SHELL=true;var b=document.getElementById('fsBtn');if(b)b.style.visibility='hidden'}});
  try{window.parent.postMessage('rz-hello','*')}catch(e){}
  document.addEventListener('click',function(e){
    if(!window.RZ_SHELL)return;
    var b=e.target.closest&&e.target.closest('#fsBtn');if(!b)return;
    e.stopPropagation();e.preventDefault();
    try{window.parent.postMessage('rz-fs','*')}catch(err){}
  },true);
})();

/* Фінальний тест — окремий квіз у Kwiga */
(function(){
  var st=document.createElement('style');st.textContent='.rz-modal{position:fixed;inset:0;z-index:10000;background:rgba(10,22,30,.72);display:grid;place-items:center;padding:20px}\n.rz-modal[hidden]{display:none}\n.rz-modal .box{max-width:520px;background:#fff;color:#1F3B4D;border-radius:18px;padding:26px 26px 22px;box-shadow:0 20px 60px rgba(0,0,0,.35);font-family:\'IBM Plex Sans\',Arial,sans-serif}\n.rz-modal h3{margin:0 0 10px;font-family:Rubik,Arial,sans-serif;font-size:24px}\n.rz-modal p{margin:0 0 10px;font-size:16px;line-height:1.5}\n.rz-modal ol{margin:0 0 16px;padding-left:22px;font-size:16px;line-height:1.55}\n.rz-modal .ok{border:0;border-radius:10px;background:#DA532C;color:#fff;font:700 16px Rubik,Arial,sans-serif;padding:12px 20px;cursor:pointer}\n.rz-btn-test{display:inline-flex;align-items:center;gap:8px;border:0;border-radius:12px;background:#DA532C;color:#fff;font:700 17px Rubik,Arial,sans-serif;padding:14px 22px;cursor:pointer;box-shadow:0 6px 18px rgba(218,83,44,.35)}\n.rz-btn-test:hover{background:#c2461f}';document.head.appendChild(st);
  var m=document.createElement('div');m.className='rz-modal';m.hidden=true;
  m.innerHTML='<div class="box" role="dialog" aria-modal="true" aria-labelledby="rzmT"><h3 id="rzmT">Фінальний тест</h3><p>Тест проходить окремим уроком у Kwiga: 15 питань — 5 легких, 5 середніх і 5 складних.</p><ol><li>Закрийте це вікно.</li><li>У меню курсу Kwiga відкрийте урок <b>«Фінальний тест»</b>.</li><li>Після тесту ви побачите свій результат.</li></ol><button type="button" class="ok">Зрозуміло</button></div>';
  document.body.appendChild(m);
  function open(){
    try{if(window.parent!==window)window.parent.postMessage('rz-exitfs','*')}catch(e){}
    var d=document;if(d.fullscreenElement||d.webkitFullscreenElement){try{(d.exitFullscreen||d.webkitExitFullscreen).call(d)}catch(e){}}
    m.hidden=false;m.querySelector('.ok').focus();
  }
  function close(){m.hidden=true}
  m.addEventListener('click',function(e){if(e.target===m||e.target.classList.contains('ok'))close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!m.hidden)close()});
  document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-rz-test]');if(t){e.preventDefault();if(window.RZ_INLINE){try{parent.postMessage({rzGo:'test'},'*')}catch(err){}return}location.href='../test/'}});
  window.RZ_OPEN_TEST=open;
})();
