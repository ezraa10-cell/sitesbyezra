/* Sites by Ezra — CTA attribution, analytics shim, menu, sticky bar. No dependencies. */
(function(){
  'use strict';
  var d=document, w=window;
  // window.sbeTrack(name, props): no-op unless an analytics provider is configured later.
  w.sbeEvents=w.sbeEvents||[];
  w.sbeTrack=function(name,props){
    var e={name:name,props:props||{},t:Date.now()}; w.sbeEvents.push(e);
    if(typeof w.sbeProvider==='function'){try{w.sbeProvider(name,props||{})}catch(_){}}
    if(/[?&]sbedebug=1/.test(location.search)&&w.console){console.info('[sbeTrack]',name,props||{})}
  };
  // Append attribution so Ezra can see in Stripe which CTA/campaign produced the sale.
  var params=new URLSearchParams(location.search);
  var src=(params.get('utm_source')||params.get('ref')||'site').replace(/[^A-Za-z0-9_-]/g,'').slice(0,40)||'site';
  d.querySelectorAll('a[data-cta]').forEach(function(a){
    try{var u=new URL(a.href);u.searchParams.set('client_reference_id',src+'-'+a.dataset.cta);a.href=u.toString()}catch(_){}
  });
  d.addEventListener('click',function(ev){
    var a=ev.target.closest&&ev.target.closest('a');if(!a)return;
    if(a.dataset.cta)w.sbeTrack('cta_click',{location:a.dataset.cta});
    else if(a.dataset.sample)w.sbeTrack('sample_open',{niche:a.dataset.sample});
    else if(a.dataset.portal!==undefined)w.sbeTrack('portal_click');
    else if(a.dataset.intake!==undefined)w.sbeTrack('intake_click');
    else if(a.protocol==='mailto:')w.sbeTrack('email_click',{location:a.dataset.loc||'other'});
  });
  d.querySelectorAll('.faq details').forEach(function(el){
    el.addEventListener('toggle',function(){if(el.open)w.sbeTrack('faq_open',{q:el.dataset.q})});
  });
  if(d.body.dataset.page==='thank-you')w.sbeTrack('purchase_confirmed');
  // footer year
  var y=d.getElementById('year');if(y)y.textContent=String(new Date().getFullYear());
  // mobile menu
  var btn=d.querySelector('.menu-btn'),panel=btn&&d.getElementById(btn.getAttribute('aria-controls'));
  var backdrop=d.querySelector('.menu-backdrop');
  var sticky=d.querySelector('.sticky');
  function setMenu(open){
    if(!btn)return;btn.setAttribute('aria-expanded',open?'true':'false');panel.hidden=!open;
    if(backdrop)backdrop.hidden=!open;
    btn.setAttribute('aria-label',open?'Close menu':'Menu');
    d.body.classList.toggle('menu-open',open);updateSticky();
  }
  if(btn){
    btn.addEventListener('click',function(){setMenu(btn.getAttribute('aria-expanded')!=='true')});
    panel.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false)});
    if(backdrop)backdrop.addEventListener('click',function(){setMenu(false)});
    d.addEventListener('keydown',function(e){if(e.key==='Escape'&&btn.getAttribute('aria-expanded')==='true'){setMenu(false);btn.focus()}});
  }
  // sticky CTA: visible once hero CTA leaves view; hidden while pricing button is visible or menu is open
  var heroOut=false,pricingIn=false;
  function updateSticky(){
    if(!sticky)return;
    var show=heroOut&&!pricingIn&&!d.body.classList.contains('menu-open');
    sticky.classList.toggle('is-visible',show);
  }
  if(sticky&&'IntersectionObserver' in w){
    d.body.classList.add('has-sticky');
    var hero=d.querySelector('[data-cta="hero"]'),pr=d.querySelector('[data-cta="pricing"]');
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.target===hero)heroOut=!e.isIntersecting&&e.boundingClientRect.top<0;
      if(e.target===pr)pricingIn=e.isIntersecting;
    });updateSticky()});
    if(hero)io.observe(hero);if(pr)io.observe(pr);
  }
})();
