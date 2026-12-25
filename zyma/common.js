/* Спільні функції уроків: повний екран, зорі, задачі з 3 спробами, питання. */
window.RZ=(function(){
  var R=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(id){return document.getElementById(id)}
  function init(){
    var fs=$('fsBtn');if(fs)fs.onclick=function(){var d=document;if(!d.fullscreenElement){(d.documentElement.requestFullscreen||d.documentElement.webkitRequestFullscreen||function(){}).call(d.documentElement)}else{(d.exitFullscreen||d.webkitExitFullscreen).call(d)}};
    var st=$('stars');if(st)for(var i=0;i<70;i++){var s=document.createElement('i');s.style.left=Math.random()*100+'%';s.style.top=Math.random()*100+'%';s.style.animationDelay=(Math.random()*3)+'s';st.appendChild(s)}
  }
  function count(id,to,dec){var el=$(id);if(!el)return;var f=function(v){return dec?v.toFixed(dec).replace('.',','):String(Math.round(v))};if(R){el.textContent=f(to);return}var t0=null;function step(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/1800);el.textContent=f(to*k);if(k<1)requestAnimationFrame(step)}setTimeout(function(){requestAnimationFrame(step)},400)}
  /* p — префікс id: pIn, pChk, pTries, pFb */
  function task(p,ans,h,reveal,tol){tol=tol==null?0.051:tol;var tr=0,dn=false;var dots=[].slice.call(document.querySelectorAll('#'+p+'Tries i'));
    function fb(c,t){var f=$(p+'Fb');f.className='fb show '+c;f.innerHTML=t}
    function fin(){dn=true;reveal();$(p+'Chk').disabled=true;$(p+'In').disabled=true}
    $(p+'Chk').onclick=function(){if(dn)return;var v=parseFloat(String($(p+'In').value).replace(',','.'));if(isNaN(v)){fb('bad','Введіть число.');return}
      if(Math.abs(v-ans)<=tol){fb('ok',h.ok);fin();return}
      tr++;dots.forEach(function(d,i){d.classList.toggle('used',i<tr)});
      if(tr===1)fb('bad',h.h1);else if(tr===2)fb('bad',h.h2);else{fb('rev','Подивіться розв\'язок праворуч.');fin()}};
    $(p+'In').addEventListener('keydown',function(e){if(e.key==='Enter')$(p+'Chk').click()})}
  function quiz(id,fid,okT,noT){var d=false;document.querySelectorAll('#'+id+' button').forEach(function(b){b.onclick=function(){if(d)return;var ok=b.dataset.ok==='1';b.classList.add(ok?'ok':'no');var f=$(fid);f.className='fb show '+(ok?'ok':'bad');f.innerHTML=ok?okT:noT;if(ok)d=true}})}
  function bars(list,delay){list.forEach(function(x,i){setTimeout(function(){var e=$(x[0]);e.style.width=x[1];if(x[2])e.textContent=x[2]},i*(delay||350))})}
  function onView(el,fn){if(!('IntersectionObserver' in window)){fn();return}var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){fn();io.disconnect()}},{threshold:.3});io.observe(el)}
  init();
  return {R:R,$:$,count:count,task:task,quiz:quiz,bars:bars,onView:onView};
})();
