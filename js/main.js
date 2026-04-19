const secs=['hero','about','skills','projects','experience','contact'];
function go(id){document.getElementById(id).scrollIntoView({behavior:'smooth'});}

document.querySelectorAll('[data-section]').forEach(function(el){
  el.addEventListener('click',function(){
    go(el.dataset.section);
    var nl=document.querySelector('.nav-links');
    var hb=document.getElementById('hamburger');
    if(nl.classList.contains('open')){
      nl.classList.remove('open');
      hb.classList.remove('open');
      hb.setAttribute('aria-expanded','false');
    }
  });
});

var ham=document.getElementById('hamburger');
ham.addEventListener('click',function(){
  var open=document.querySelector('.nav-links').classList.toggle('open');
  ham.classList.toggle('open');
  ham.setAttribute('aria-expanded',String(open));
});

/* Theme toggle */
(function(){
  var saved=localStorage.getItem('theme')||'light';
  document.documentElement.setAttribute('data-theme',saved);
  var btn=document.getElementById('themeBtn');
  btn.addEventListener('click',function(){
    var isDark=document.documentElement.getAttribute('data-theme')==='dark';
    var next=isDark?'light':'dark';
    document.documentElement.classList.add('theme-trans');
    document.documentElement.setAttribute('data-theme',next);
    localStorage.setItem('theme',next);
    setTimeout(function(){document.documentElement.classList.remove('theme-trans');},400);
  });
})();

function tick(){
  const sy=window.scrollY+100;
  const dots=document.querySelectorAll('.sd');
  const nls=document.querySelectorAll('.nl');
  secs.forEach((s,i)=>{
    const el=document.getElementById(s);
    if(!el)return;
    if(sy>=el.offsetTop&&sy<el.offsetTop+el.offsetHeight){
      dots.forEach(d=>d.classList.remove('on'));nls.forEach(n=>n.classList.remove('on'));
      if(dots[i])dots[i].classList.add('on');if(nls[i])nls[i].classList.add('on');
    }
  });
  document.querySelectorAll('.reval').forEach(el=>{
    if(el.getBoundingClientRect().top<window.innerHeight*0.88)el.classList.add('vis');
  });
  const sk=document.getElementById('skillsEl');
  if(sk&&!sk.dataset.done&&sk.getBoundingClientRect().top<window.innerHeight*0.9){
    sk.dataset.done='1';
    sk.querySelectorAll('.skb-fill').forEach(f=>{f.style.width=f.getAttribute('data-w');});
  }
}
window.addEventListener('scroll',tick);
window.addEventListener('load',()=>setTimeout(tick,150));
