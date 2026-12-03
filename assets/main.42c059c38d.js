(function(){
var d=document,h=d.querySelector('.site-header'),btn=d.querySelector('.menu-btn'),panel=d.getElementById('menu-panel');
function onScroll(){h.classList.toggle('scrolled',window.scrollY>8)}
onScroll();window.addEventListener('scroll',onScroll,{passive:true});
/* menu */
function setMenu(o){btn.setAttribute('aria-expanded',o);panel.hidden=!o;d.body.classList.toggle('menu-open',o);if(o){var f=panel.querySelector('a');f&&f.focus();}else{btn.focus();}applySticky()}
if(btn&&panel){
btn.addEventListener('click',function(){setMenu(btn.getAttribute('aria-expanded')!=='true')});
panel.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false)});
d.addEventListener('keydown',function(e){
 if(btn.getAttribute('aria-expanded')!=='true')return;
 if(e.key==='Escape'){setMenu(false);return}
 if(e.key==='Tab'){var els=[btn].concat([].slice.call(panel.querySelectorAll('a')));var i=els.indexOf(d.activeElement);
  if(e.shiftKey&&i<=0){e.preventDefault();els[els.length-1].focus()}else if(!e.shiftKey&&i===els.length-1){e.preventDefault();els[0].focus()}}});
window.matchMedia('(min-width:900px)').addEventListener('change',function(m){if(m.matches&&btn.getAttribute('aria-expanded')==='true')setMenu(false)});
}
/* sticky CTA (mobile): after hero CTA leaves view; hidden on pricing panel, final CTA, menu open */
var bar=d.querySelector('.sticky-cta'),heroCta=d.querySelector('[data-cta=hero]'),vis={};
var barLink=bar&&bar.querySelector('a');
function applySticky(){
 if(!bar)return;
 var on=vis.hero===false&&!vis.panel&&!vis.final&&btn.getAttribute('aria-expanded')!=='true';
 if(on){bar.hidden=false;void bar.offsetWidth;bar.classList.add('show');barLink.tabIndex=0;d.body.setAttribute('data-sticky','')}
 else{bar.classList.remove('show');barLink.tabIndex=-1;if(vis.hero!==false)d.body.removeAttribute('data-sticky')}
}
if(bar&&'IntersectionObserver' in window){
 var io=function(key,el,ratio){if(!el)return;new IntersectionObserver(function(es){var e=es[es.length-1];vis[key]=e.isIntersecting;if(key==='hero')vis.hero=e.isIntersecting||e.boundingClientRect.top>0;applySticky()},{threshold:ratio||0}).observe(el)};
 io('hero',heroCta,0.01);io('panel',d.getElementById('pricing-panel'),0.01);io('final',d.getElementById('final'),0.15);
}
/* checkout kill switch: add ?checkout=off to preview the unavailable notice */
if(/[?&]checkout=off/.test(location.search)){[].forEach.call(d.querySelectorAll('[data-checkout-note]'),function(n){n.hidden=false})}
/* reveal: below-the-fold only, once */
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 var groups=[['.work-list','.work-row'],['.steps','li'],['.faq-list','details'],['.panel','.panel-grid']];
 var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}})},{threshold:.15});
 groups.forEach(function(g){var c=d.querySelector(g[0]);if(!c)return;[].slice.call(c.querySelectorAll(g[1])).forEach(function(el,i){
  if(el.getBoundingClientRect().top<innerHeight)return;el.style.setProperty('--i',Math.min(i,3));el.classList.add('rv');ro.observe(el)})});
}
/* single-open FAQ fallback for browsers without name= grouping */
})();
