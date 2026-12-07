// AVA151: procedural pilot portraits. Same name -> same face, everywhere. Layered SVG: background, clothes, head, eyes,
// hair, beard, extras. A few dozen parts mixed by a hash of the name give millions of faces.
(function(){
var uid=0;
function hash(s){var h=2166136261>>>0;s=String(s||'');for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h}
function mk(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function P(r,a){return a[Math.floor(r()*a.length)]}
function R(r,lo,hi){return lo+(hi-lo)*r()}
function sh(c,k){ // shade a #rrggbb colour by k (-1..1)
 var n=parseInt(c.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,f=k<0?0:255,t=Math.abs(k);
 r=Math.round(r+(f-r)*t);g=Math.round(g+(f-g)*t);b=Math.round(b+(f-b)*t);
 return'#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
var SKIN=['#f4d3b8','#ecc19c','#dca87e','#c68d62','#a97048','#8a5636','#6b3f28','#4d2d1e'];
var HAIR=['#17120f','#2a1c14','#46301f','#6e4326','#8f3d1d','#b9893f','#d3c49a','#8d8d8d','#c9c9c9','#7d1f1a','#1f3f7a','#2d6a4a'];
var CLOTH=['#2b3340','#3a2f33','#2f4338','#4d3e28','#5a2c2c','#262a4d','#1c1c1f','#585d66','#3d2f4a','#2a4a52'];
var EYE=['#3b6ea5','#4a8a5a','#6b4a2b','#2d2d2d','#7a8a95','#8a5a2a','#5a3aa0','#2aa5a0'];
var BG=[[205,45],[28,35],[160,30],[255,30],[340,28],[45,30],[190,15],[0,0]];
function pathHead(cx,w,jaw,top,bot){
 return 'M'+(cx-w)+' 38 C'+(cx-w)+' 26 '+(cx-w*.55)+' '+top+' '+cx+' '+top+' C'+(cx+w*.55)+' '+top+' '+(cx+w)+' 26 '+(cx+w)+' 38 C'+(cx+w)+' 52 '+(cx+jaw+3)+' 61 '+(cx+jaw*.6)+' '+(bot-3)+' Q'+cx+' '+(bot+2)+' '+(cx-jaw*.6)+' '+(bot-3)+' C'+(cx-jaw-3)+' 61 '+(cx-w)+' 52 '+(cx-w)+' 38 Z'}
window.pilotFace=function(name,px){
 var r=mk(hash(name||'?')),id='pf'+(++uid),cx=50;
 var fem=r()<.46,skin=P(r,SKIN),hairC=P(r,HAIR),cloth=P(r,CLOTH),eyeC=P(r,EYE),bg=P(r,BG);
 var w=fem?R(r,15.5,18):R(r,17,20.5),jaw=fem?R(r,8,11):R(r,10,14.5),top=R(r,20,22),bot=fem?R(r,66,68):R(r,67,70);
 var hd=pathHead(cx,w,jaw,top,bot),s='';
 var bgA='hsl('+bg[0]+','+bg[1]+'%,'+(bg[1]?22:20)+'%)',bgB='hsl('+bg[0]+','+bg[1]+'%,'+(bg[1]?7:5)+'%)';
 s+='<defs><radialGradient id="'+id+'b" cx=".3" cy=".25" r="1.1"><stop offset="0" stop-color="'+bgA+'"/><stop offset="1" stop-color="'+bgB+'"/></radialGradient>'
  +'<linearGradient id="'+id+'f" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></linearGradient>'
  +'<radialGradient id="'+id+'v" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>'
  +'<linearGradient id="'+id+'c" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient></defs>';
 s+='<rect width="100" height="100" fill="url(#'+id+'b)"/>';
 // faint scan lines / backdrop shapes
 if(r()<.5)s+='<path d="M0 70 L30 55 L60 68 L100 50 L100 100 L0 100Z" fill="#fff" fill-opacity=".04"/>';
 // hair behind the head
 var hs=P(r,['bald','buzz','short','side','long','mohawk','afro','bun','pony','slick','beanie','hood','long','short','side']);
 if(fem&&(hs==='bald'||hs==='mohawk'))hs='long';
 var hcol=hairC,hdk=sh(hairC,-.35);
 var lenHair=(hs==='long');
 if(hs==='afro')s+='<circle cx="50" cy="34" r="'+(w+10)+'" fill="'+hcol+'"/><circle cx="50" cy="34" r="'+(w+10)+'" fill="url(#'+id+'c)"/>';
 if(lenHair)s+='<path d="M'+(cx-w-3)+' 36 C'+(cx-w-8)+' 70 '+(cx-w-3)+' 88 '+(cx-w+6)+' 94 L'+(cx+w-6)+' 94 C'+(cx+w+3)+' 88 '+(cx+w+8)+' 70 '+(cx+w+3)+' 36 Z" fill="'+hdk+'"/>';
 if(hs==='pony')s+='<path d="M'+(cx+w-2)+' 30 C'+(cx+w+14)+' 36 '+(cx+w+12)+' 70 '+(cx+w+2)+' 74 C'+(cx+w+6)+' 60 '+(cx+w+4)+' 44 '+(cx+w-4)+' 38Z" fill="'+hdk+'"/>';
 if(hs==='hood')s+='<ellipse cx="50" cy="42" rx="'+(w+9)+'" ry="31" fill="'+sh(cloth,-.1)+'"/><ellipse cx="50" cy="42" rx="'+(w+9)+'" ry="31" fill="url(#'+id+'c)"/>';
 // clothes
 var cs=P(r,['jacket','suit','uniform','armor','turtle','jacket','hoodie','flight']);
 if(hs==='hood')cs='hoodie';
 var acc=P(r,['#c9a44a','#c0c4c8','#b5463a','#4aa3c9','#6bbf6b']);
 s+='<path d="M8 100 C8 82 24 74 '+(cx-9)+' 70 L'+(cx+9)+' 70 C76 74 92 82 92 100Z" fill="'+cloth+'"/><path d="M8 100 C8 82 24 74 '+(cx-9)+' 70 L'+(cx+9)+' 70 C76 74 92 82 92 100Z" fill="url(#'+id+'c)"/>';
 // neck
 s+='<path d="M'+(cx-8.5)+' 56 L'+(cx-9)+' 74 Q'+cx+' 80 '+(cx+9)+' 74 L'+(cx+8.5)+' 56Z" fill="'+sh(skin,-.18)+'"/><path d="M'+(cx-8.5)+' 56 L'+(cx-9)+' 74 Q'+cx+' 80 '+(cx+9)+' 74 L'+(cx+8.5)+' 56Z" fill="url(#'+id+'c)"/>';
 if(cs==='suit')s+='<path d="M'+(cx-9)+' 70 L'+cx+' 90 L'+(cx+9)+' 70 L'+(cx+5)+' 70 L'+cx+' 78 L'+(cx-5)+' 70Z" fill="#e8e8ea"/><path d="M'+(cx-9)+' 70 L'+(cx-18)+' 100 L'+(cx-3)+' 100 L'+cx+' 90Z" fill="'+sh(cloth,.12)+'"/><path d="M'+(cx+9)+' 70 L'+(cx+18)+' 100 L'+(cx+3)+' 100 L'+cx+' 90Z" fill="'+sh(cloth,-.12)+'"/><path d="M'+(cx-2)+' 78 L'+(cx+2)+' 78 L'+(cx+3)+' 96 L'+cx+' 99 L'+(cx-3)+' 96Z" fill="#8a2a2a"/>';
 if(cs==='jacket')s+='<path d="M'+(cx-9)+' 70 L'+(cx-16)+' 100 L'+(cx-4)+' 100 L'+(cx-3)+' 80Z" fill="'+sh(cloth,.18)+'"/><path d="M'+(cx+9)+' 70 L'+(cx+16)+' 100 L'+(cx+4)+' 100 L'+(cx+3)+' 80Z" fill="'+sh(cloth,-.1)+'"/><path d="M'+(cx-9)+' 70 L'+cx+' 84 L'+(cx+9)+' 70Z" fill="'+sh(skin,-.3)+'"/>';
 if(cs==='uniform')s+='<rect x="'+(cx-11)+'" y="64" width="22" height="14" rx="3" fill="'+sh(cloth,.08)+'"/><rect x="14" y="80" width="14" height="5" fill="'+acc+'"/><rect x="72" y="80" width="14" height="5" fill="'+acc+'"/><circle cx="'+cx+'" cy="88" r="2.4" fill="'+acc+'"/>';
 if(cs==='armor')s+='<ellipse cx="22" cy="84" rx="15" ry="9" fill="'+sh(cloth,.12)+'" stroke="'+acc+'" stroke-width="1.2"/><ellipse cx="78" cy="84" rx="15" ry="9" fill="'+sh(cloth,-.1)+'" stroke="'+acc+'" stroke-width="1.2"/><rect x="'+(cx-11)+'" y="66" width="22" height="9" rx="3" fill="'+sh(cloth,.05)+'" stroke="'+acc+'" stroke-width=".8"/>';
 if(cs==='turtle')s+='<rect x="'+(cx-10.5)+'" y="58" width="21" height="17" rx="5" fill="'+cloth+'"/><rect x="'+(cx-10.5)+'" y="58" width="21" height="17" rx="5" fill="url(#'+id+'c)"/>';
 if(cs==='hoodie')s+='<path d="M'+(cx-13)+' 70 Q'+cx+' 86 '+(cx+13)+' 70 L'+(cx+10)+' 66 Q'+cx+' 76 '+(cx-10)+' 66Z" fill="'+sh(cloth,.15)+'"/><line x1="'+(cx-3)+'" y1="78" x2="'+(cx-4)+'" y2="94" stroke="#ddd" stroke-width=".9"/><line x1="'+(cx+3)+'" y1="78" x2="'+(cx+4)+'" y2="94" stroke="#ddd" stroke-width=".9"/>';
 if(cs==='flight')s+='<rect x="'+(cx-12)+'" y="62" width="24" height="12" rx="4" fill="'+sh(cloth,.1)+'"/><rect x="'+(cx-16)+'" y="86" width="9" height="14" fill="'+acc+'" fill-opacity=".8"/><rect x="'+(cx+7)+'" y="86" width="9" height="14" fill="'+acc+'" fill-opacity=".8"/>';
 // ears
 s+='<ellipse cx="'+(cx-w-1)+'" cy="46" rx="3.2" ry="5" fill="'+sh(skin,-.1)+'"/><ellipse cx="'+(cx+w+1)+'" cy="46" rx="3.2" ry="5" fill="'+sh(skin,-.28)+'"/>';
 // head
 s+='<path d="'+hd+'" fill="'+skin+'"/><path d="'+hd+'" fill="url(#'+id+'f)"/>';
 // shadow under brow and cheek hollows
 s+='<ellipse cx="'+(cx-w*.55)+'" cy="52" rx="'+(w*.3)+'" ry="6" fill="#000" fill-opacity=".035"/><ellipse cx="'+(cx+w*.55)+'" cy="52" rx="'+(w*.3)+'" ry="6" fill="#000" fill-opacity=".07"/>';
 // eyes
 var ey=R(r,41,43),es=R(r,6.4,8),er=R(r,1.5,2.1),brow=hcol;
 var bt=P(r,[0,1,2]);
 function eye(x,flip){return '<ellipse cx="'+x+'" cy="'+ey+'" rx="3.5" ry="'+(fem?2.1:1.8)+'" fill="#f2f2ee"/><circle cx="'+(x+(flip?.4:-.4))+'" cy="'+ey+'" r="'+er+'" fill="'+eyeC+'"/><circle cx="'+(x+(flip?.4:-.4))+'" cy="'+ey+'" r=".8" fill="#000"/><circle cx="'+(x+.7)+'" cy="'+(ey-.7)+'" r=".45" fill="#fff"/><path d="M'+(x-3.7)+' '+(ey-.4)+' Q'+x+' '+(ey-3.4)+' '+(x+3.7)+' '+(ey-.4)+'" fill="none" stroke="'+sh(skin,-.55)+'" stroke-width="'+(fem?1.1:.8)+'"/>'}
 s+=eye(cx-es,false)+eye(cx+es,true);
 var by=ey-(fem?4.6:4),thick=fem?.9:R(r,1.1,1.9),ang=R(r,-1.2,1.2);
 s+='<path d="M'+(cx-es-4)+' '+(by+ang)+' Q'+(cx-es)+' '+(by-1.4)+' '+(cx-es+4)+' '+(by-ang*.4)+'" fill="none" stroke="'+(hs==='bald'&&!fem?sh(hairC,-.1):brow)+'" stroke-width="'+thick+'" stroke-linecap="round"/><path d="M'+(cx+es-4)+' '+(by-ang*.4)+' Q'+(cx+es)+' '+(by-1.4)+' '+(cx+es+4)+' '+(by+ang)+'" fill="none" stroke="'+(hs==='bald'&&!fem?sh(hairC,-.1):brow)+'" stroke-width="'+thick+'" stroke-linecap="round"/>';
 // nose
 var nw=R(r,2,3.4);
 s+='<path d="M'+(cx+.8)+' 44 Q'+(cx-1)+' 51 '+(cx-nw)+' 53 Q'+cx+' '+(55.2)+' '+(cx+nw)+' 53 Q'+(cx+1.5)+' 51 '+(cx+.8)+' 44" fill="none" stroke="'+sh(skin,-.5)+'" stroke-opacity=".55" stroke-width=".9" stroke-linejoin="round"/><ellipse cx="'+(cx-nw*.6)+'" cy="53.4" rx=".9" ry=".6" fill="#000" fill-opacity=".35"/><ellipse cx="'+(cx+nw*.6)+'" cy="53.4" rx=".9" ry=".6" fill="#000" fill-opacity=".35"/>';
 // mouth
 var mw=R(r,4,6),my=bot-9.5,sm=R(r,-.8,1.4);
 var lip=fem?'#b84a5a':sh(skin,-.38);
 s+='<path d="M'+(cx-mw)+' '+my+' Q'+cx+' '+(my+sm+1)+' '+(cx+mw)+' '+my+'" fill="none" stroke="'+sh(skin,-.62)+'" stroke-width=".9" stroke-linecap="round"/><path d="M'+(cx-mw+.6)+' '+my+' Q'+cx+' '+(my+sm+3.2)+' '+(cx+mw-.6)+' '+my+'" fill="'+lip+'" fill-opacity="'+(fem?.8:.45)+'"/>';
 // facial hair
 var fh=fem?'none':P(r,['none','stubble','stubble','mustache','beard','goatee','none','beard','soul']);
 if(fh!=='none'){var fc=hairC;
  if(fh==='stubble')s+='<path d="M'+(cx-w+1)+' 46 C'+(cx-w+1)+' 55 '+(cx-jaw-2)+' 62 '+(cx-jaw*.6)+' '+(bot-3)+' Q'+cx+' '+(bot+1)+' '+(cx+jaw*.6)+' '+(bot-3)+' C'+(cx+jaw+2)+' 62 '+(cx+w-1)+' 55 '+(cx+w-1)+' 46 Q'+cx+' 56 '+(cx-w+1)+' 46Z" fill="'+fc+'" fill-opacity=".32"/>';
  if(fh==='beard')s+='<path d="M'+(cx-w+.5)+' 44 C'+(cx-w+.5)+' 56 '+(cx-jaw-2)+' 63 '+(cx-jaw*.6)+' '+(bot-1)+' Q'+cx+' '+(bot+5)+' '+(cx+jaw*.6)+' '+(bot-1)+' C'+(cx+jaw+2)+' 63 '+(cx+w-.5)+' 56 '+(cx+w-.5)+' 44 Q'+(cx+w-4)+' 56 '+(cx+mw+2)+' '+(my-1)+' Q'+cx+' '+(my-4)+' '+(cx-mw-2)+' '+(my-1)+' Q'+(cx-w+4)+' 56 '+(cx-w+.5)+' 44Z" fill="'+fc+'" fill-opacity=".95"/><path d="M'+(cx-mw)+' '+my+' Q'+cx+' '+(my+sm+1.6)+' '+(cx+mw)+' '+my+'" fill="none" stroke="#000" stroke-opacity=".55" stroke-width=".9"/>';
  if(fh==='mustache'||fh==='beard'||fh==='soul')s+='<path d="M'+(cx-mw-1.5)+' '+(my-1)+' Q'+(cx-2)+' '+(my-4.4)+' '+cx+' '+(my-2.6)+' Q'+(cx+2)+' '+(my-4.4)+' '+(cx+mw+1.5)+' '+(my-1)+' Q'+cx+' '+(my-1.2)+' '+(cx-mw-1.5)+' '+(my-1)+'Z" fill="'+fc+'"/>';
  if(fh==='goatee'||fh==='soul')s+='<path d="M'+(cx-4)+' '+(my+2)+' Q'+cx+' '+(my+1)+' '+(cx+4)+' '+(my+2)+' Q'+(cx+3)+' '+(bot+1)+' '+cx+' '+(bot+2)+' Q'+(cx-3)+' '+(bot+1)+' '+(cx-4)+' '+(my+2)+'Z" fill="'+fc+'"/>';
 }
 // hair on top
 var hp='';
 var hb=cx-w,he=cx+w;
 if(hs==='buzz')hp='<path d="M'+(hb-.5)+' 38 C'+(hb-1)+' 22 '+(cx-6)+' '+(top-2.5)+' '+cx+' '+(top-2.5)+' C'+(cx+6)+' '+(top-2.5)+' '+(he+1)+' 22 '+(he+.5)+' 38 C'+(he-1)+' 28 '+(he-5)+' 27 '+cx+' 27 C'+(hb+5)+' 27 '+(hb+1)+' 28 '+(hb-.5)+' 38Z" fill="'+hcol+'" fill-opacity=".85"/>';
 if(hs==='short'||hs==='pony'||hs==='bun')hp='<path d="M'+(hb-1.5)+' 42 C'+(hb-3)+' 14 '+(he+3)+' 14 '+(he+1.5)+' 42 L'+(he-1.5)+' 33 C'+(he-6)+' 24 '+(hb+8)+' 24 '+(hb+1.5)+' 33Z" fill="'+hcol+'"/>'+(hs==='bun'?'<circle cx="'+cx+'" cy="13" r="6.5" fill="'+hcol+'"/>':'');
 if(hs==='side')hp='<path d="M'+(hb-2)+' 44 C'+(hb-4)+' 12 '+(he+4)+' 12 '+(he+2)+' 44 L'+(he-1)+' 34 C'+(he-4)+' 28 '+(cx+2)+' 26 '+(hb+6)+' 33 C'+(hb+3)+' 36 '+(hb+1)+' 38 '+(hb+1.5)+' 42Z" fill="'+hcol+'"/><path d="M'+(hb+1)+' 34 C'+(cx-6)+' 24 '+(cx+6)+' 24 '+(he-2)+' 31" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="1"/>';
 if(hs==='long')hp='<path d="M'+(hb-3)+' 50 C'+(hb-6)+' 12 '+(he+6)+' 12 '+(he+3)+' 50 L'+(he-1)+' 36 C'+(he-6)+' 24 '+(cx+4)+' 24 '+(cx-1)+' 28 C'+(hb+4)+' 28 '+(hb+1)+' 36 '+(hb+1)+' 42Z" fill="'+hcol+'"/>';
 if(hs==='mohawk')hp='<path d="M'+(cx-4)+' 30 C'+(cx-5)+' 10 '+(cx+5)+' 10 '+(cx+4)+' 30Z" fill="'+hcol+'"/><path d="M'+(hb)+' 36 C'+hb+' 24 '+(cx-6)+' 21 '+cx+' 21 C'+(cx+6)+' 21 '+he+' 24 '+he+' 36 C'+(he-1)+' 28 '+(hb+1)+' 28 '+hb+' 36Z" fill="'+hcol+'" fill-opacity=".3"/>';
 if(hs==='afro')hp='<path d="M'+(hb-1)+' 38 C'+(hb)+' 24 '+(he)+' 24 '+(he+1)+' 38 C'+(he-2)+' 30 '+(hb+2)+' 30 '+(hb-1)+' 38Z" fill="'+hcol+'"/>';
 if(hs==='slick')hp='<path d="M'+(hb-1.5)+' 42 C'+(hb-3)+' 15 '+(he+3)+' 15 '+(he+1.5)+' 42 C'+(he-3)+' 31 '+(he-8)+' 27 '+cx+' 28 C'+(hb+8)+' 27 '+(hb+3)+' 31 '+(hb-1.5)+' 42Z" fill="'+hcol+'"/><path d="M'+(hb+4)+' 27 Q'+cx+' 20 '+(he-4)+' 27" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1"/>';
 if(hs==='beanie'){var bc=P(r,['#2a2a2e','#5a2a2a','#2a3a5a','#3a4a2a','#6a6a6a']);hp='<path d="M'+(hb-3)+' 36 C'+(hb-4)+' 10 '+(he+4)+' 10 '+(he+3)+' 36Z" fill="'+bc+'"/><rect x="'+(hb-3.5)+'" y="31" width="'+(2*w+7)+'" height="6.5" rx="2.5" fill="'+sh(bc,.14)+'"/>'}
 if(hs==='hood')hp='<path d="M'+(hb-2)+' 40 C'+(hb-3)+' 17 '+(he+3)+' 17 '+(he+2)+' 40 C'+(he-3)+' 28 '+(hb+3)+' 28 '+(hb-2)+' 40Z" fill="'+sh(cloth,-.25)+'"/>';
 s+=hp;
 if(hp)s+=hp.replace(/fill="(#[0-9a-f]{6})"/g,function(m,c){return'fill="url(#'+id+'c)"'}).replace(/ fill-opacity="[^"]*"/g,'');
 // extras
 var ex=P(r,['none','none','none','glasses','sun','visor','patch','cyber','scar','marks','glasses','none','none']);
 if(ex==='glasses')s+='<rect x="'+(cx-es-4.6)+'" y="'+(ey-3)+'" width="9.2" height="6" rx="2.2" fill="#9ec8e8" fill-opacity=".12" stroke="#111" stroke-width="1"/><rect x="'+(cx+es-4.6)+'" y="'+(ey-3)+'" width="9.2" height="6" rx="2.2" fill="#9ec8e8" fill-opacity=".12" stroke="#111" stroke-width="1"/><line x1="'+(cx-es+4.6)+'" y1="'+ey+'" x2="'+(cx+es-4.6)+'" y2="'+ey+'" stroke="#111" stroke-width="1"/>';
 if(ex==='sun')s+='<path d="M'+(cx-es-5.4)+' '+(ey-3.4)+' L'+(cx-es+5.2)+' '+(ey-3.4)+' L'+(cx-es+3.6)+' '+(ey+3.6)+' L'+(cx-es-3.6)+' '+(ey+3.6)+'Z" fill="#0b0b0e"/><path d="M'+(cx+es-5.2)+' '+(ey-3.4)+' L'+(cx+es+5.4)+' '+(ey-3.4)+' L'+(cx+es+3.6)+' '+(ey+3.6)+' L'+(cx+es-3.6)+' '+(ey+3.6)+'Z" fill="#0b0b0e"/><line x1="'+(cx-es+5)+'" y1="'+(ey-2.4)+'" x2="'+(cx+es-5)+'" y2="'+(ey-2.4)+'" stroke="#0b0b0e" stroke-width="1.2"/><line x1="'+(cx-es-4)+'" y1="'+(ey-2)+'" x2="'+(cx-es-1)+'" y2="'+(ey-.6)+'" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/>';
 if(ex==='visor'){var vc=P(r,['#ff5a3a','#3acfff','#6bff7a','#ffd23a']);s+='<rect x="'+(cx-w-1)+'" y="'+(ey-3)+'" width="'+(2*w+2)+'" height="6" rx="3" fill="#101216"/><rect x="'+(cx-w+3)+'" y="'+(ey-1.3)+'" width="'+(2*w-6)+'" height="2.6" rx="1.3" fill="'+vc+'" fill-opacity=".9"/>'}
 if(ex==='patch')s+='<path d="M'+(cx-w-1)+' 33 L'+(cx+es+3)+' '+(ey+4)+'" stroke="#111" stroke-width="1"/><ellipse cx="'+(cx+es)+'" cy="'+ey+'" rx="4.6" ry="4" fill="#0d0d10"/>';
 if(ex==='cyber'){var cc=P(r,['#ff7a2a','#2ad4ff','#ff2a5a']);s+='<circle cx="'+(cx+es)+'" cy="'+ey+'" r="3.6" fill="#101216" stroke="'+cc+'" stroke-width=".9"/><circle cx="'+(cx+es)+'" cy="'+ey+'" r="1.6" fill="'+cc+'"/><path d="M'+(cx+es+4)+' '+(ey-3)+' L'+(cx+w-1)+' '+(ey+8)+'" stroke="'+cc+'" stroke-opacity=".5" stroke-width=".7" fill="none"/>'}
 if(ex==='scar')s+='<path d="M'+(cx-es-3)+' '+(ey-6)+' L'+(cx-es+3)+' '+(ey+12)+'" stroke="#8a3a3a" stroke-opacity=".8" stroke-width="1" fill="none"/>';
 if(ex==='marks')s+='<path d="M'+(cx+w-4)+' '+(ey+3)+' l-5 2 M'+(cx+w-3.6)+' '+(ey+5.4)+' l-5 2 M'+(cx+w-3.2)+' '+(ey+7.8)+' l-5 2" stroke="'+P(r,['#2aa0c9','#c9a02a','#c92a2a'])+'" stroke-width=".9" stroke-opacity=".85" fill="none"/>';
 // vignette
 s+='<rect width="100" height="100" fill="url(#'+id+'v)"/>';
 px=px||64;
 return '<svg width="'+px+'" height="'+px+'" viewBox="0 0 100 100" style="flex:none;display:block;border:1px solid #2b323b;border-radius:3px;background:#07090b" role="img" aria-label="'+String(name||'').replace(/[<>"&]/g,'')+'">'+s+'</svg>'};
window.pilotPic=window.pilotFace;
})();

// ---- corp emblems: a symbol chosen from the corp name's word, on a frame, coloured by the name ----
(function(){
function hash(s){var h=2166136261>>>0;s=String(s||'');for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h}
function star(n,ro,ri,rot){var p=[];for(var i=0;i<n*2;i++){var a=Math.PI*i/n+(rot||-Math.PI/2),r=i%2?ri:ro;p.push((32+r*Math.cos(a)).toFixed(1)+','+(32+r*Math.sin(a)).toFixed(1))}return p.join(' ')}
function spiral(){var p=[];for(var t=0;t<=17;t+=.5){var r=2+t*1.55,a=t*.9;p.push((32+r*Math.cos(a)).toFixed(1)+','+(32+r*Math.sin(a)).toFixed(1))}return p.join(' ')}
var S={ // each: function(c,bg) -> svg inner on a 64 tile
 wolf:function(c,b){return '<path d="M18 12 L28 26 L36 26 L46 12 L48 34 L32 54 L16 34Z" fill="'+c+'"/><path d="M23 33 L29 36 L26 40Z M41 33 L35 36 L38 40Z" fill="'+b+'"/><path d="M29 46 L35 46 L32 52Z" fill="'+b+'"/>'},
 claw:function(c){return '<path d="M16 8 Q42 22 30 56 Q26 32 12 14Z M32 6 Q56 20 44 54 Q40 30 28 12Z" fill="'+c+'"/>'},
 sun:function(c){var r='';for(var i=0;i<8;i++){var a=i*Math.PI/4;r+='<line x1="'+(32+15*Math.cos(a)).toFixed(1)+'" y1="'+(32+15*Math.sin(a)).toFixed(1)+'" x2="'+(32+25*Math.cos(a)).toFixed(1)+'" y2="'+(32+25*Math.sin(a)).toFixed(1)+'" stroke="'+c+'" stroke-width="4" stroke-linecap="round"/>'}return r+'<circle cx="32" cy="32" r="10" fill="'+c+'"/>'},
 comet:function(c){return '<path d="M44 14 L6 50 L24 46 L50 24Z" fill="'+c+'" fill-opacity=".7"/><circle cx="43" cy="21" r="9" fill="'+c+'"/>'},
 waves:function(c){var r='';for(var i=0;i<3;i++){var y=22+i*13;r+='<path d="M8 '+y+' Q16 '+(y-9)+' 24 '+y+' T40 '+y+' T56 '+y+'" fill="none" stroke="'+c+'" stroke-width="4" stroke-linecap="round"/>'}return r},
 bolt:function(c){return '<polygon points="38,5 15,35 29,35 23,59 49,26 35,26" fill="'+c+'"/>'},
 hammer:function(c){return '<rect x="14" y="10" width="36" height="14" rx="2" fill="'+c+'"/><rect x="28" y="22" width="8" height="36" rx="2" fill="'+c+'"/>'},
 anvil:function(c){return '<path d="M8 20 L56 20 L52 30 L40 30 Q38 40 44 46 L50 54 L14 54 L20 46 Q26 40 24 30 L12 30Z" fill="'+c+'"/>'},
 anchor:function(c){return '<g fill="none" stroke="'+c+'" stroke-width="5" stroke-linecap="round"><circle cx="32" cy="13" r="5"/><line x1="32" y1="18" x2="32" y2="52"/><line x1="21" y1="27" x2="43" y2="27"/><path d="M12 38 Q32 66 52 38"/></g>'},
 crown:function(c){return '<path d="M10 44 L8 18 L22 30 L32 12 L42 30 L56 18 L54 44Z" fill="'+c+'"/><rect x="10" y="47" width="44" height="7" rx="2" fill="'+c+'"/>'},
 spire:function(c){return '<polygon points="32,5 41,55 23,55" fill="'+c+'"/><rect x="16" y="55" width="32" height="4" fill="'+c+'"/>'},
 arrow:function(c){return '<polygon points="32,6 50,30 38,30 38,58 26,58 26,30 14,30" fill="'+c+'"/>'},
 signal:function(c){return '<g fill="none" stroke="'+c+'" stroke-width="4.5" stroke-linecap="round"><path d="M20 38 Q32 26 44 38"/><path d="M11 29 Q32 8 53 29"/></g><circle cx="32" cy="46" r="5.5" fill="'+c+'"/>'},
 flame:function(c,b){return '<path d="M32 5 Q52 26 46 43 Q43 58 32 59 Q19 57 17 43 Q15 30 27 23 Q27 34 34 37 Q39 24 32 5Z" fill="'+c+'"/><path d="M32 40 Q38 46 35 53 Q32 56 29 53 Q26 46 32 40Z" fill="'+b+'"/>'},
 arc:function(c){return '<path d="M10 46 A22 22 0 0 1 54 46" fill="none" stroke="'+c+'" stroke-width="7" stroke-linecap="round"/><circle cx="32" cy="46" r="5" fill="'+c+'"/>'},
 eye:function(c,b){return '<path d="M5 32 Q32 6 59 32 Q32 58 5 32Z" fill="'+c+'"/><circle cx="32" cy="32" r="10" fill="'+b+'"/><circle cx="32" cy="32" r="4.5" fill="'+c+'"/>'},
 ring:function(c){return '<circle cx="32" cy="32" r="17" fill="none" stroke="'+c+'" stroke-width="7"/><circle cx="32" cy="32" r="4" fill="'+c+'"/>'},
 bird:function(c){return '<path d="M32 26 L4 12 Q12 40 32 44 Q52 40 60 12Z" fill="'+c+'"/><path d="M32 44 L26 58 L32 54 L38 58Z" fill="'+c+'"/>'},
 snake:function(c,b){return '<path d="M46 12 Q16 12 26 28 Q40 42 16 52" fill="none" stroke="'+c+'" stroke-width="8" stroke-linecap="round"/><circle cx="46" cy="12" r="4" fill="'+c+'"/>'},
 phoenix:function(c,b){return '<path d="M32 30 L4 14 Q12 38 32 42 Q52 38 60 14Z" fill="'+c+'"/><path d="M32 22 Q42 34 38 46 Q36 58 32 58 Q26 56 26 46 Q24 36 32 22Z" fill="'+c+'" stroke="'+b+'" stroke-width="2"/>'},
 mountain:function(c,b){return '<path d="M5 52 L23 18 L33 35 L41 24 L59 52Z" fill="'+c+'"/><path d="M23 18 L28 28 L23 26 L18 28Z" fill="'+b+'" fill-opacity=".55"/>'},
 arch:function(c){return '<path d="M10 56 L10 30 Q32 2 54 30 L54 56 L43 56 L43 33 Q32 21 21 33 L21 56Z" fill="'+c+'"/>'},
 shield:function(c){return '<path d="M32 5 L54 13 L52 38 Q47 52 32 59 Q17 52 12 38 L10 13Z" fill="'+c+'"/>'},
 sword:function(c){return '<polygon points="32,3 38,13 36,41 28,41 26,13" fill="'+c+'"/><rect x="19" y="41" width="26" height="5" rx="2" fill="'+c+'"/><rect x="29" y="46" width="6" height="12" fill="'+c+'"/>'},
 star:function(c){return '<polygon points="'+star(5,24,10)+'" fill="'+c+'"/>'},
 moon:function(c){return '<path d="M40 7 A25 25 0 1 0 56 42 A19 19 0 1 1 40 7Z" fill="'+c+'"/>'},
 burst:function(c){return '<polygon points="'+star(8,27,11,0)+'" fill="'+c+'"/><circle cx="32" cy="32" r="6" fill="'+c+'"/>'},
 tower:function(c){return '<path d="M14 57 L14 22 L21 22 L21 15 L28 15 L28 22 L36 22 L36 15 L43 15 L43 22 L50 22 L50 57Z" fill="'+c+'"/>'},
 compass:function(c,b){return '<circle cx="32" cy="32" r="22" fill="none" stroke="'+c+'" stroke-width="4"/><polygon points="32,12 38,32 32,52 26,32" fill="'+c+'"/><circle cx="32" cy="32" r="3" fill="'+b+'"/>'},
 spiral:function(c){return '<polyline points="'+spiral()+'" fill="none" stroke="'+c+'" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>'},
 beacon:function(c){return '<polygon points="32,16 44,56 20,56" fill="'+c+'"/><g stroke="'+c+'" stroke-width="3.5" stroke-linecap="round"><line x1="32" y1="5" x2="32" y2="10"/><line x1="14" y1="12" x2="19" y2="17"/><line x1="50" y1="12" x2="45" y2="17"/></g>'},
 orbit:function(c){return '<ellipse cx="32" cy="32" rx="26" ry="11" fill="none" stroke="'+c+'" stroke-width="3.5" transform="rotate(-28 32 32)"/><circle cx="32" cy="32" r="8" fill="'+c+'"/><circle cx="50" cy="22" r="3.5" fill="'+c+'"/>'},
 horizon:function(c){return '<path d="M10 40 A22 22 0 0 1 54 40Z" fill="'+c+'"/><rect x="5" y="45" width="54" height="4" rx="2" fill="'+c+'"/><rect x="16" y="53" width="32" height="3" rx="1.5" fill="'+c+'"/>'},
 lantern:function(c,b){return '<path d="M24 14 Q32 4 40 14" fill="none" stroke="'+c+'" stroke-width="3.5"/><rect x="18" y="16" width="28" height="6" rx="2" fill="'+c+'"/><path d="M20 22 L44 22 L42 50 L22 50Z" fill="'+c+'"/><rect x="18" y="50" width="28" height="6" rx="2" fill="'+c+'"/><path d="M32 28 Q38 36 32 44 Q26 36 32 28Z" fill="'+b+'"/>'}
};
var KEYS=Object.keys(S);
var WORD={horizon:'horizon',anvil:'anvil',talon:'claw',lantern:'lantern',wolf:'wolf',comet:'comet',sun:'sun',tide:'waves',rift:'bolt',forge:'hammer',harbor:'anchor',crown:'crown',spire:'spire',hammer:'hammer',vector:'arrow',signal:'signal',ember:'flame',arc:'arc',veil:'eye',oath:'ring',falcon:'bird',raven:'bird',serpent:'snake',phoenix:'phoenix',ridge:'mountain',gate:'arch',shield:'shield',blade:'sword',star:'star',moon:'moon',storm:'bolt',nova:'burst',reef:'waves',citadel:'tower',pioneer:'compass',drifter:'spiral',beacon:'beacon',lance:'sword',bastion:'tower',orbit:'orbit'};
var TONE={black:['#14161b','#e6e8ec'],red:['#7a1c1c','#ffd9d2'],crimson:['#6a1226','#ffd0da'],golden:['#6b4e12','#ffe28c'],cobalt:['#12356a','#cfe3ff'],blue:['#133c70','#d2e8ff'],azure:['#0f4f78','#cdeeff'],green:['#14502f','#d6f6e2'],silver:['#586270','#ffffff'],grey:['#4a505a','#f0f0f0'],white:['#8b93a0','#10141a'],arctic:['#2b5a78','#eaf8ff'],dark:['#16141f','#c0b0ff'],shadow:['#191523','#b8a4f0'],obsidian:['#101018','#9fb0ff'],dead:['#1b1f1b','#a8d0a8'],hollow:['#181c22','#a0b4c8'],void:['#120f1c','#a58bff'],burning:['#7a2c0e','#ffd3a0'],solar:['#7a5a10','#fff0a8'],atomic:['#0f5a52','#c8fff4'],iron:['#3f444c','#e8ecf2'],stellar:['#1b2a5c','#dfe8ff'],crystal:['#1d4f66','#e0fbff'],frontier:['#4e3d1c','#f0e0b0'],vagrant:['#3b2f45','#f0e0ff'],deep:['#0e2a4a','#bfe0ff'],outer:['#1b3b3b','#c8f0e8'],silent:['#232a33','#c8d4e0'],northern:['#16405a','#dff6ff']};
var OUT=/(Raiders|Cartel|Brotherhood|Reavers|Marauders|Ganksquad|Bloodline|Corsairs|Warband)$/;
function frame(kind,bg,ac,out){var f,s='stroke="'+ac+'" stroke-width="3"';
 if(out)return '<polygon points="32,2 44,6 58,12 62,26 58,40 62,54 32,62 2,54 6,40 2,26 6,12 20,6" fill="'+bg+'" '+s+' stroke-linejoin="miter"/>';
 return ['<circle cx="32" cy="32" r="29" fill="'+bg+'" '+s+'/>','<rect x="3" y="3" width="58" height="58" rx="10" fill="'+bg+'" '+s+'/>','<polygon points="32,2 58,17 58,47 32,62 6,47 6,17" fill="'+bg+'" '+s+' stroke-linejoin="round"/>','<path d="M32 2 L60 10 L58 40 Q52 56 32 62 Q12 56 6 40 L4 10Z" fill="'+bg+'" '+s+' stroke-linejoin="round"/>','<polygon points="32,2 62,32 32,62 2,32" fill="'+bg+'" '+s+' stroke-linejoin="round"/>'][kind]}
window.corpPic=function(name,px){px=px||40;var n=String(name||'?'),h=hash(n),w=n.split(/\s+/),sym=null,tone=null,i;
 for(i=0;i<w.length;i++){var k=w[i].toLowerCase();if(!sym&&WORD[k])sym=WORD[k];if(!tone&&TONE[k])tone=TONE[k]}
 if(!sym)sym=KEYS[(h>>>3)%KEYS.length];
 var out=OUT.test(n),hue=h%360,bg,ac;
 if(out){bg=tone?tone[0]:'#2a0c10';ac=tone?tone[1]:'#ff6a5a'}
 else if(tone){bg=tone[0];ac=tone[1]}
 else{bg='hsl('+hue+',45%,22%)';ac='hsl('+((hue+25)%360)+',70%,82%)'}
 var fk=(h>>>9)%5;
 return '<svg width="'+px+'" height="'+px+'" viewBox="0 0 64 64" style="flex:none;display:block" role="img" aria-label="'+n.replace(/[<>"&]/g,'')+'">'+frame(fk,bg,ac,out)+'<g transform="translate(32 33) scale(.62) translate(-32 -32)">'+S[sym](ac,bg)+'</g></svg>'};
})();
