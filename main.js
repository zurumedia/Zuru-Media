(function(){
var R=document.body.dataset.root||'./',P=document.body.dataset.page||'';
var NAV=[['Home','','home'],['About','about.html','about'],['Services','services.html','services'],['Our Work','portfolio.html','portfolio'],['Products & Ventures','products.html','products'],['Contact','contact.html','contact']];
/* Edit products here. status: live | online | dev | soon */
window.ZURU_PRODUCTS=[
 {n:'SkillShow',d:'A creative and professional networking platform connecting talents, businesses and learners.',s:'online',u:'https://skillshowng.netlify.app/'},
 {n:'PathMap',d:'An educational course recommendation platform.',s:'online',u:'https://zurumedia.github.io/PathMap/'},
 {n:'SLOTZ NG',d:'An event ticketing and management platform.',s:'live',u:'https://zurumedia.github.io/Slotz.ng/'},
 {n:'SelfCraft Academy',d:'An online learning ecosystem combining learning management, community and social learning.',s:'soon'},
 {n:'CueVerse Studio',d:'A church media-team presentation and projection system with Android control and Windows projection.',s:'dev'},
 {n:'VTU Platform',d:'A digital airtime and data vending platform with planned Data Station integration.',s:'dev'}];
var LBL={live:'Live',online:'Online',dev:'In development',soon:'Coming soon'};
var Z='<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="4" fill="#8B5A2B"/><path d="M17 19h30L19 45h28" fill="none" stroke="#F7F1E8" stroke-width="5.5" stroke-linecap="square" stroke-linejoin="miter"/></svg>';
function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstChild}
var hd=el('<header class="hd" id="hd"><div class="wrap nav"><a class="brand" href="'+R+'">'+Z+'<span>ZURU MEDIA</span></a><nav aria-label="Main"><ul class="menu" id="menu">'+NAV.map(function(x){return '<li><a href="'+R+x[1]+'"'+(x[2]===P?' class="on" aria-current="page"':'')+'>'+x[0].replace('&','&amp;')+'</a></li>'}).join('')+'</ul></nav><a class="btn sm" href="'+R+'contact/">Start a Project</a><button class="burger" id="burger" aria-label="Menu" aria-expanded="false">&#9776;</button></div></header>');
document.body.insertBefore(hd,document.body.firstChild);
var ft=el('<footer class="ft"><div class="wrap"><div class="fg"><div><a class="brand" href="'+R+'">'+Z+'<span>ZURU MEDIA</span></a><p>A creative and digital solutions company turning ideas into identities, identities into experiences, and experiences into lasting impressions.</p></div><div><h4>Explore</h4>'+NAV.map(function(x){return '<a href="'+R+x[1]+'">'+x[0].replace('&','&amp;')+'</a>'}).join('')+'</div><div><h4>Ventures</h4>'+window.ZURU_PRODUCTS.filter(function(p){return p.u}).map(function(p){return '<a href="'+p.u+'" rel="noopener">'+p.n+'</a>'}).join('')+'</div><div><h4>Contact</h4><a href="https://wa.me/2348102407071" rel="noopener">WhatsApp: +234 810 240 7071</a><a href="mailto:chijindunicholasdestiny05@gmail.com">Email us</a></div></div><div class="fb"><span>&copy; 2026 Zuru Media. All rights reserved.</span><span>Beyond Creativity. Into Possibility.</span></div></div></footer>');
document.body.appendChild(ft);
/* nav */
var b=document.getElementById('burger'),m=document.getElementById('menu');
b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
addEventListener('scroll',function(){hd.classList.toggle('sm',scrollY>40)},{passive:true});
/* ventures list */
var vl=document.getElementById('vl');
if(vl)window.ZURU_PRODUCTS.forEach(function(p,i){
 var a=document.createElement(p.u?'a':'div');a.className='v rv';a.style.setProperty('--d',(i%3)*.08+'s');
 if(p.u){a.href=p.u;a.target='_blank';a.rel='noopener'}
 var n=document.createElement('span');n.className='n';n.textContent=('0'+(i+1)).slice(-2);
 var h=document.createElement('h3');h.textContent=p.n;
 var d=document.createElement('p');d.textContent=p.d;
 var s=document.createElement('span');s.className='st '+p.s;s.textContent=LBL[p.s];
 a.appendChild(n);a.appendChild(h);a.appendChild(d);a.appendChild(s);vl.appendChild(a)});
/* reveal */
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,rv=document.querySelectorAll('.rv');
if('IntersectionObserver' in window&&!reduce){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
 [].forEach.call(document.querySelectorAll('.rv'),function(x){io.observe(x)});
 new MutationObserver(function(){[].forEach.call(document.querySelectorAll('.rv:not(.in)'),function(x){io.observe(x)})}).observe(document.body,{childList:true,subtree:true});
}else{[].forEach.call(rv,function(x){x.classList.add('in')})}
/* page transitions */
requestAnimationFrame(function(){document.body.classList.add('ready')});
addEventListener('pageshow',function(){document.body.classList.remove('leaving');document.body.classList.add('ready')});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');
 if(!a||a.target||e.metaKey||e.ctrlKey||reduce)return;
 var u=new URL(a.href,location.href);if(u.origin!==location.origin||u.pathname===location.pathname||a.hasAttribute('download'))return;
 e.preventDefault();document.body.classList.add('leaving');setTimeout(function(){location.href=a.href},280)});
})();
