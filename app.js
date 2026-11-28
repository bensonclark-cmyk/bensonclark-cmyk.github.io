/* Builds the page from maps.js. You normally never edit this file. */
(function(){
var S=window.SITE||{},M=window.MAPS||[],C=window.CHALLENGE||{days:[]},PH=window.PH;
var PALETTE=['var(--accent)','var(--sea)','var(--sand)','var(--soft)','var(--land-edge)'];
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
var done=(C.days||[]).slice().sort(function(a,b){return a.day-b.day}).map(function(d){return Object.assign({},d,{when:'Day '+d.day+' of the '+(C.year?C.year+' ':'')+'30 Day Map Challenge'})});

/* hero map: where I've mapped */
(function(){
var box=$('mapbox');
if(!PH){$('mapfig').remove();return}
var W=PH.W,H=PH.H,R=Math.PI/180,IN=PH.inset;
function proj(lat,lon){return[PH.k*lon*R+PH.tx,-PH.k*lat*R+PH.ty]}
function iproj(lat,lon){return[IN.k*lon*R+IN.tx,-IN.k*lat*R+IN.ty]}
function inInset(lat,lon){return IN&&lon>=IN.bb.w&&lon<=IN.bb.e&&lat>=IN.bb.s&&lat<=IN.bb.n}
var s=svg('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'Map of the Philippines showing where the maps in this portfolio are located, with a zoomed inset of Leyte'});
var g=svg('g',{});
[120,124].forEach(function(lon){var a=proj(21,lon),b=proj(4.5,lon);g.appendChild(svg('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],'class':'grat'}));var t=svg('text',{x:a[0]+3,y:H-6,'class':'glabel'});t.textContent=lon+'°E';g.appendChild(t)});
[8,12,16,20].forEach(function(lat){var a=proj(lat,116.8),b=proj(lat,126.8);g.appendChild(svg('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],'class':'grat'}));if(IN&&a[1]>IN.box.y&&a[1]<IN.box.y+IN.box.h+8)return;var t=svg('text',{x:4,y:a[1]-3,'class':'glabel'});t.textContent=lat+'°N';g.appendChild(t)});
s.appendChild(g);
s.appendChild(svg('path',{d:PH.d,'class':'land'}));
if(IN){
  var p1=proj(IN.bb.n,IN.bb.w),p2=proj(IN.bb.s,IN.bb.e),B=IN.box;
  s.appendChild(svg('line',{x1:p1[0],y1:p1[1],x2:B.x+B.w,y2:B.y+B.h,'class':'lead'}));
  s.appendChild(svg('rect',{x:p1[0],y:p1[1],width:p2[0]-p1[0],height:p2[1]-p1[1],'class':'ibox'}));
  s.appendChild(svg('rect',{x:B.x,y:B.y,width:B.w,height:B.h,'class':'iframe'}));
  s.appendChild(svg('path',{d:IN.d,'class':'land'}));
  var lt=svg('text',{x:B.x+4,y:B.y+B.h-5,'class':'ilabel'});lt.textContent=IN.name;s.appendChild(lt);
}
var pts=[];
allMaps.forEach(function(m,i){if(m.coords)pts.push({lat:m.coords[0],lon:m.coords[1],title:m.title,sub:m.when,ch:false,open:function(){show(allMaps,i)}})});
done.forEach(function(d,i){if(d.coords)pts.push({lat:d.coords[0],lon:d.coords[1],title:d.title,sub:'Challenge day '+d.day,ch:true,open:function(){show(done,i)}})});
function rad(n){return n>1?4.4+Math.sqrt(n)*1.5:3.4}
var groups=[];
pts.forEach(function(p){var ins=inInset(p.lat,p.lon),xy=ins?iproj(p.lat,p.lon):proj(p.lat,p.lon);groups.push({x:xy[0],y:xy[1],items:[p],ins:ins})});
var merged=true;
while(merged){merged=false;
  for(var i=0;i<groups.length&&!merged;i++)for(var j=i+1;j<groups.length&&!merged;j++){var A=groups[i],Bg=groups[j];
    if(A.ins===Bg.ins&&Math.hypot(A.x-Bg.x,A.y-Bg.y)<rad(A.items.length)+rad(Bg.items.length)+1.5){
      var na=A.items.length,nb=Bg.items.length;A.x=(A.x*na+Bg.x*nb)/(na+nb);A.y=(A.y*na+Bg.y*nb)/(na+nb);A.items=A.items.concat(Bg.items);groups.splice(j,1);merged=true}}}
var pop=null;
function closePop(){if(pop){pop.remove();pop=null}}
groups.forEach(function(gr){
var n=gr.items.length,onlyCh=gr.items.every(function(p){return p.ch}),r=rad(n);
var pt=svg('g',{'class':'pt'+(onlyCh?' only-ch':''),tabindex:0,role:'button','aria-label':n+' map'+(n>1?'s':'')+': '+gr.items.map(function(p){return p.title}).join('; ')});
pt.appendChild(svg('circle',{cx:gr.x,cy:gr.y,r:r+4,'class':'halo'}));
pt.appendChild(svg('circle',{cx:gr.x,cy:gr.y,r:r,'class':onlyCh?'ring':'dot'}));
if(n>1){var t=svg('text',{x:gr.x,y:gr.y+.3});t.textContent=n;pt.appendChild(t)}
function open(ev){ev.stopPropagation();
if(n===1&&!ev.key){gr.items[0].open();return}
closePop();pop=e('div','pop');pop.appendChild(e('h4',null,n+(n>1?' maps here':' map here')));
gr.items.forEach(function(p){var b=e('button');b.type='button';b.textContent=p.title;b.appendChild(e('small',null,p.sub));b.onclick=function(){closePop();p.open()};pop.appendChild(b)});
box.appendChild(pop);
var sv=s.getBoundingClientRect(),bx=box.getBoundingClientRect(),sc=sv.width/W,ox=sv.left-bx.left,oy=sv.top-bx.top,px=ox+gr.x*sc,py=oy+gr.y*sc,pw=pop.offsetWidth,bw=box.clientWidth;
pop.style.left=Math.max(4,Math.min(bw-pw-4,px-pw/2))+'px';
var top=py+r*sc+10;if(top+pop.offsetHeight>box.clientHeight)top=Math.max(4,py-r*sc-10-pop.offsetHeight);pop.style.top=top+'px';
var f=pop.querySelector('button');if(f&&ev.key)f.focus()}
pt.addEventListener('click',open);
pt.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();open(ev)}});
s.appendChild(pt)});
box.appendChild(s);
document.addEventListener('click',function(ev){if(pop&&!pop.contains(ev.target))closePop()});
document.addEventListener('keydown',function(ev){if(ev.key==='Escape')closePop()});
var inL=pts.filter(function(p){return inInset(p.lat,p.lon)}).length;
$('mapcap').textContent=pts.length?pts.length+' maps placed, '+inL+' of them in Leyte. Tap a point to open.':'Add coords to a map to place it here.';
})();

/* at a glance */
(function(){
var total=M.length,imgCount=0;M.forEach(function(m){imgCount+=imgs(m).length});
$('g-maps').innerHTML='';$('g-maps').appendChild(document.createTextNode(total+' '));$('g-maps').appendChild(e('small',null,'entries, '+imgCount+' map sheets'));
var st=$('g-stack'),lg=$('g-legend'),lab=[];
cats.forEach(function(c){var n=M.filter(function(m){return m.category===c}).length;var sp=e('span');sp.style.flex=n;sp.style.background=catColor(c);st.appendChild(sp);
var li=e('li');var i=e('i');i.style.background=catColor(c);li.appendChild(i);li.appendChild(document.createTextNode(c));li.appendChild(e('b',null,n));lg.appendChild(li);lab.push(c+' '+n)});
st.setAttribute('aria-label','Maps by category: '+lab.join(', '));
var d=done.length;$('g-days').appendChild(document.createTextNode(d+' '));$('g-days').appendChild(e('small',null,'of 30 days'));
var tk=$('g-ticks');for(var k=1;k<=30;k++){var on=done.some(function(x){return x.day===k});tk.appendChild(e('span',on?'on':null))}
tk.setAttribute('aria-label',d+' of 30 challenge days done');
var gifs=done.filter(function(x){return imgs(x).some(function(i){return /\.gif$/i.test(i.src)})}).length;
$('g-daynote').textContent=d?(30-d)+' days to go'+(gifs?'. '+gifs+' of them animated.':'.'):'Starting soon.';
var groups=S.toolGroups||[{name:'Tools',tools:S.tools||[]}],nt=0,ts=$('g-toolstack'),tl=$('g-toollegend'),tlab=[];
groups.forEach(function(gr,i){var n=gr.tools.length;nt+=n;var sp=e('span');sp.style.flex=n;sp.style.background=PALETTE[i%PALETTE.length];ts.appendChild(sp);
var li=e('li');var ic=e('i');ic.style.background=PALETTE[i%PALETTE.length];li.appendChild(ic);li.appendChild(document.createTextNode(gr.name));li.appendChild(e('b',null,n));tl.appendChild(li);tlab.push(gr.name+' '+n)});
ts.setAttribute('aria-label','Tools by group: '+tlab.join(', '));
$('g-tools').appendChild(document.createTextNode(nt+' '));$('g-tools').appendChild(e('small',null,'tools in '+groups.length+' groups'));
})();

/* work grid */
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
$('ctitle').textContent=(C.year?C.year+' ':'')+(C.title||'30 Day Map Challenge');
$('cintro').textContent=(C.intro||'')+(done.length?' '+done.length+' of 30 done so far.':'');
for(var n=1;n<=30;n++){(function(n){var idx=-1;done.forEach(function(d,j){if(d.day===n)idx=j});var c;
if(idx<0){c=e('div','day');c.appendChild(e('b',null,n))}
else{var f=imgs(done[idx])[0];c=e('button','day');c.type='button';c.title=done[idx].title;c.setAttribute('aria-label','Day '+n+': '+done[idx].title);c.appendChild(pic(f&&f.src,''));c.appendChild(e('b',null,n));c.onclick=function(){show(done,idx)}}
$('days').appendChild(c)})(n)}

/* process diagram */
(S.process||[]).forEach(function(p,i){var li=e('li'),node=e('div','node');node.appendChild(e('b',null,i+1));node.appendChild(e('i'));li.appendChild(node);
var body=e('div');body.appendChild(e('h3',null,p.title));body.appendChild(e('p',null,p.text));
if(p.tools){var tl=e('div','tl');p.tools.forEach(function(t){tl.appendChild(e('span',null,t))});body.appendChild(tl)}
li.appendChild(body);$('flow').appendChild(li)});
if(!(S.process||[]).length)$('process').remove();

/* experience */
$('aboutline').textContent=S.aboutLine||'';
(S.experience||[]).forEach(function(x){var li=e('li');li.appendChild(e('div','when',x.when));li.appendChild(e('div','rail'));
var b=e('div','body');b.appendChild(e('h3',null,x.role||x.what));if(x.org)b.appendChild(e('p','org',x.org+(x.place?', '+x.place:'')));
if(x.points&&x.points.length){var ul=e('ul');x.points.forEach(function(p){ul.appendChild(e('li',null,p))});b.appendChild(ul)}
li.appendChild(b);$('exp').appendChild(li)});
(S.highlights||[]).forEach(function(x){$('hl').appendChild(e('li',null,x))});
(S.credentials||[]).forEach(function(x){$('cred').appendChild(e('li',null,x))});
(S.toolGroups||[{name:'Tools',tools:S.tools||[]}]).forEach(function(gr,i){var d=e('div');var h=e('h4');var ic=e('i');ic.style.background=PALETTE[i%PALETTE.length];h.appendChild(ic);h.appendChild(document.createTextNode(gr.name));d.appendChild(h);var w=e('div');gr.tools.forEach(function(t){w.appendChild(e('span',null,t))});d.appendChild(w);$('toolgroups').appendChild(d)});

/* services and contact */
(S.services||[]).forEach(function(x){var d=e('div');d.appendChild(e('h3',null,x.title));d.appendChild(e('p',null,x.text));$('svc').appendChild(d)});
$('ctext').textContent=S.contactText||'';
(S.brief||[]).forEach(function(x){$('brief').appendChild(e('li',null,x))});if(!(S.brief||[]).length)$('briefbox').remove();
$('email').textContent=S.email||'';$('email').href='mailto:'+(S.email||'');
$('loc').textContent=S.location||'';
(S.links||[]).forEach(function(l){var a=e('a',null,l.label);a.href=l.url;a.target='_blank';a.rel='noopener';$('links').appendChild(a)});
$('foot').textContent='© '+new Date().getFullYear()+' '+S.name+'. Data sources and credits are listed on each map.';
})();
