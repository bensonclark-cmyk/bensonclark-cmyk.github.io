/* Builds the page from maps.js. You normally never edit this file. */
(function(){
var S=window.SITE||{},M=window.MAPS||[],C=window.CHALLENGE||{days:[]};
var PALETTE=['var(--c1)','var(--c2)','var(--c3)','var(--c4)'];
function $(i){return document.getElementById(i)}
function e(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
function svg(t,a){var n=document.createElementNS('http://www.w3.org/2000/svg',t);for(var k in a)n.setAttribute(k,a[k]);return n}
function pic(src,alt,msg){msg=msg||'Image not added yet';if(!src)return e('div','noimg',msg);var i=e('img');i.alt=alt||'';i.loading='lazy';i.onerror=function(){i.replaceWith(e('div','noimg',msg))};i.src=src;return i}
function imgs(m){var a=m.images||(m.image?[m.image]:[]);return a.map(function(x){return typeof x==='string'?{src:x}:x})}
function swipe(el,fn){var x0=null,y0=0;el.addEventListener('touchstart',function(ev){if(ev.touches.length!==1){x0=null;return}x0=ev.touches[0].clientX;y0=ev.touches[0].clientY},{passive:true});el.addEventListener('touchend',function(ev){if(x0===null)return;var p=ev.changedTouches[0],dx=p.clientX-x0,dy=p.clientY-y0;x0=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.5){el._swiped=Date.now();fn(dx<0?1:-1)}})}
function each(a,f){Array.prototype.forEach.call(a||[],f)}

/* categories and their colors */
var cats=[];M.forEach(function(m){if(m.category&&cats.indexOf(m.category)<0)cats.push(m.category)});
function catColor(c){var i=cats.indexOf(c);return i<0?'var(--soft)':PALETTE[i%PALETTE.length]}

/* hero */
document.title=S.name+', maps and geospatial work';
$('name').textContent=S.name;$('role').textContent=S.role||'';
$('headline').textContent=S.headline||S.name;
(S.intro||[]).forEach(function(t){$('intro').appendChild(e('p',null,t))});
(S.facts||[]).forEach(function(t){$('facts').appendChild(e('li',null,t))});
if(!(S.facts||[]).length)$('facts').remove();

/* dialog */
var dlg=$('dlg'),cur=[],ix=0,gi=0;
function show(items,i,g){cur=items;ix=i;gi=g||0;var m=items[i],list=imgs(m),info=$('dinfo'),fig=$('dfig'),pick=list[gi]||{};
fig.textContent='';var main=e('div','dmain');
if(m.embed){var fr=e('iframe');fr.src=m.embed;fr.title=m.title;fr.loading='lazy';fr.setAttribute('allowfullscreen','');main.appendChild(fr)}
else main.appendChild(pic(pick.src,m.title,m.link?'Interactive map':null));
fig.appendChild(main);
if(list.length>1&&!m.embed){main.classList.add('multi');swipe(main,function(dir){show(cur,ix,(gi+dir+list.length)%list.length)})}
if(pick.caption)fig.appendChild(e('p','cap',pick.caption));
if(list.length>1){var th=e('div','thumbs');list.forEach(function(x,k){var b=e('button');b.type='button';b.setAttribute('aria-label','Image '+(k+1));b.setAttribute('aria-current',k===gi);b.appendChild(pic(x.src,''));b.onclick=function(){show(cur,ix,k)};th.appendChild(b)});fig.appendChild(th)}
info.textContent='';info.appendChild(e('p','kicker',m.when));info.appendChild(e('h3',null,m.title));
if(m.description)info.appendChild(e('p',null,m.description));
var dl=e('dl');[['Data',m.data],['CRS',m.crs],['Tools',m.tools]].forEach(function(r){if(r[1]){dl.appendChild(e('dt',null,r[0]));dl.appendChild(e('dd',null,r[1]))}});
if(dl.children.length)info.appendChild(dl);
if(m.link){var a=e('a',null,'Open interactive map');a.href=m.link;a.target='_blank';a.rel='noopener';info.appendChild(a)}
$('prev').disabled=i===0;$('next').disabled=i===items.length-1;
if(!dlg.open)dlg.showModal()}
$('prev').onclick=function(){if(ix>0)show(cur,ix-1)};
$('next').onclick=function(){if(ix<cur.length-1)show(cur,ix+1)};
$('close').onclick=function(){dlg.close()};
dlg.addEventListener('click',function(ev){if(ev.target===dlg)dlg.close()});
document.addEventListener('keydown',function(ev){if(!dlg.open)return;if(ev.key==='ArrowLeft')$('prev').onclick();if(ev.key==='ArrowRight')$('next').onclick()});

/* lists used by several sections */
var allMaps=M.slice().sort(function(a,b){return Number(b.year)-Number(a.year)}).map(function(m){return Object.assign({},m,{when:m.year+(m.category?', '+m.category:'')})});
var done=(C.days||[]).slice().sort(function(a,b){return a.day-b.day}).map(function(d){return Object.assign({},d,{when:'Day '+d.day+', #30DayMapChallenge'+(C.year?' '+C.year:'')})});


var cat='All';
function works(){var box=$('works');box.textContent='';
var shown=allMaps.filter(function(m){return cat==='All'||m.category===cat});
var years=[];shown.forEach(function(m){if(years.indexOf(m.year)<0)years.push(m.year)});
years.forEach(function(y){var g=e('div','yr');g.appendChild(e('h3',null,y));var grid=e('div','grid');
shown.forEach(function(m,i){if(m.year!==y)return;var c=e('div','card'),l=imgs(m),k=0,msg=(m.link||m.embed)?'Interactive map':null;
c.setAttribute('role','button');c.tabIndex=0;
var t=e('div','thumb'),cv=e('div','cv');function cover(n){cv.textContent='';cv.appendChild(pic(l[n]&&l[n].src,m.title,msg))}cover(0);t.appendChild(cv);
if(l.length>1){var d=e('div','dots');function go(n){k=(n+l.length)%l.length;cover(k);each(d.children,function(z,j){z.setAttribute('aria-current',j===k)})}
l.forEach(function(x,n){var b=e('button');b.type='button';b.setAttribute('aria-label','Show image '+(n+1)+' of '+l.length);b.setAttribute('aria-current',n===0);b.onclick=function(ev){ev.stopPropagation();go(n)};d.appendChild(b)});
t.appendChild(d);t.classList.add('multi');swipe(t,function(dir){go(k+dir)})}
c.appendChild(t);c.appendChild(e('strong',null,m.title));
if(m.category){var tg=e('span','tag');var ic=e('i');ic.style.background=catColor(m.category);tg.appendChild(ic);tg.appendChild(document.createTextNode(m.category+(l.length>1?', '+l.length+' sheets':'')+(m.link?', interactive':'')));c.appendChild(tg)}
c.onclick=function(){if(t._swiped&&Date.now()-t._swiped<500)return;show(shown,i,k)};
c.onkeydown=function(ev){if(ev.target===c&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();show(shown,i,k)}};
grid.appendChild(c)});
g.appendChild(grid);box.appendChild(g)})}
if(cats.length>1)['All'].concat(cats).forEach(function(c){var b=e('button');b.type='button';b.textContent=c;b.appendChild(e('span',null,c==='All'?M.length:M.filter(function(m){return m.category===c}).length));b.setAttribute('aria-pressed',c===cat);
b.onclick=function(){cat=c;each($('chips').children,function(x){x.setAttribute('aria-pressed',x===b)});works()};$('chips').appendChild(b)});
works();

/* challenge grid */
/* showcase beside the intro: SITE.showcase lists image paths; each opens its map */
(function(){var box=$('showcase'),list=S.showcase||[];
var pool=allMaps.map(function(m,i){return{m:m,items:allMaps,i:i}}).concat(done.map(function(d,i){return{m:d,items:done,i:i}}));
if(!list.length){box.remove();document.querySelector('.hero').classList.add('solo');return}
list.slice(0,4).forEach(function(src){var hit=null,gi=0;pool.forEach(function(p){imgs(p.m).forEach(function(x,k){if(!hit&&x.src===src){hit=p;gi=k}})});
var b=e(hit?'button':'div','tile');if(hit){b.type='button';b.setAttribute('aria-label','Open '+hit.m.title);b.onclick=function(){show(hit.items,hit.i,gi)}}
var im=e('img');im.src=src;im.alt='';im.loading='eager';im.onerror=function(){b.remove()};b.appendChild(im);box.appendChild(b)})})();

$('ctitle').textContent=C.title||'#30DayMapChallenge';
for(var n=1;n<=30;n++){(function(n){var idx=-1;done.forEach(function(d,j){if(d.day===n)idx=j});var c;
if(idx<0){c=e('div','day');c.appendChild(e('b',null,n))}
else{var f=imgs(done[idx])[0];c=e('button','day');c.type='button';c.title=done[idx].title;c.setAttribute('aria-label','Day '+n+': '+done[idx].title);c.appendChild(pic(f&&f.src,''));c.appendChild(e('b',null,n));c.onclick=function(){show(done,idx)}}
$('days').appendChild(c)})(n)}


$('aboutline').textContent=S.aboutLine||'';
(S.experience||[]).forEach(function(x){var li=e('li');li.appendChild(e('div','when',x.when));li.appendChild(e('div','rail'));
var b=e('div','body');b.appendChild(e('h3',null,x.role||x.what));if(x.org)b.appendChild(e('p','org',x.org+(x.place?', '+x.place:'')));
if(x.points&&x.points.length){var ul=e('ul');x.points.forEach(function(p){ul.appendChild(e('li',null,p))});b.appendChild(ul)}
li.appendChild(b);$('exp').appendChild(li)});
(S.highlights||[]).forEach(function(x){$('hl').appendChild(e('li',null,x))});
(S.credentials||[]).forEach(function(x){$('cred').appendChild(e('li',null,x))});
(S.toolGroups||[{name:'Tools',tools:S.tools||[]}]).forEach(function(gr,i){var d=e('div');var h=e('h4');var ic=e('i');ic.style.background=PALETTE[i%PALETTE.length];h.appendChild(ic);h.appendChild(document.createTextNode(gr.name));d.appendChild(h);var w=e('div');gr.tools.forEach(function(t){w.appendChild(e('span',null,t))});d.appendChild(w);$('toolgroups').appendChild(d)});

/* services and contact */
var ICONS=['<svg viewBox="0 0 24 24"><path d="M9 4L3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/></svg>',
'<svg viewBox="0 0 24 24"><path d="M5.5 14.5l4 4M3 17l4-4 4 4-4 4zM13 11l4-4 4 4-4 4zM10.5 13.5l3-3"/><path d="M16 3a5 5 0 0 1 5 5"/></svg>',
'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 4 5.7 4 9s-1.4 6.4-4 9c-2.6-2.6-4-5.7-4-9s1.4-6.4 4-9z"/></svg>'];
(S.services||[]).forEach(function(x,i){var d=e('div');var ic=e('div','ic');ic.innerHTML=ICONS[i%ICONS.length];d.appendChild(ic);d.appendChild(e('h3',null,x.title));d.appendChild(e('p',null,x.text));$('svc').appendChild(d)});
$('ctext').textContent=S.contactText||'';
(S.brief||[]).forEach(function(x){$('brief').appendChild(e('li',null,x))});if(!(S.brief||[]).length)$('briefbox').remove();
$('email').textContent=S.email||'';$('email').href='mailto:'+(S.email||'');
$('loc').textContent=S.location||'';
(S.links||[]).forEach(function(l){var a=e('a',null,l.label);a.href=l.url;a.target='_blank';a.rel='noopener';$('links').appendChild(a)});
$('foot').textContent='© '+new Date().getFullYear()+' '+S.name+'. Data sources and credits are listed on each map.';

/* frosted nav border once you scroll */
var nav=$('nav'),menu=$('menu');menu.onclick=function(){var o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};each(document.querySelectorAll('#links-nav a'),function(x){x.addEventListener('click',function(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');document.body.style.overflow=''})});function onScroll(){nav.classList.toggle('scrolled',window.scrollY>8)}window.addEventListener('scroll',onScroll,{passive:true});onScroll();

/* gentle fade-in as sections scroll into view */
if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  var els=document.querySelectorAll('main section .wrap>*, .showcase-wrap');
  var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.08,rootMargin:'0px 0px -40px 0px'});
  each(els,function(el){var r=el.getBoundingClientRect();if(r.top<window.innerHeight)return;el.classList.add('reveal');io.observe(el)});
}
})();
