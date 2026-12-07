// AVA151: hull icons per ship class, drawn inline as SVG silhouettes on a dark tile (no image files).
// shipIcon(class, hull, px) -> html. shipKind(text) -> kind name.
(function(){
// right half of each hull, nose to tail, as [dx from centre, y] on a 64x64 tile; mirrored to make the whole outline
var H={
 frig:{o:[[0,5],[4,20],[8,32],[18,50],[19,56],[10,52],[5,58],[0,55]],i:[[0,14],[3,28],[5,44],[0,48]]},
 dest:{o:[[0,3],[5,14],[6,34],[16,44],[17,52],[8,50],[6,58],[0,60]],i:[[0,10],[3,24],[3,50],[0,54]]},
 crus:{o:[[0,3],[7,14],[11,30],[18,40],[18,54],[9,56],[5,60],[0,58]],i:[[0,12],[5,30],[5,52],[0,54]]},
 bc:{o:[[0,2],[6,10],[12,22],[21,34],[22,50],[13,56],[7,61],[0,58]],i:[[0,10],[7,30],[7,52],[0,55]]},
 bs:{o:[[0,2],[8,8],[16,20],[24,30],[26,48],[17,58],[8,62],[0,60]],i:[[0,10],[9,28],[9,54],[0,56]]},
 cap:{o:[[0,1],[5,6],[10,16],[24,26],[27,44],[18,54],[12,63],[0,61]],i:[[0,8],[6,26],[8,54],[0,58]]},
 haul:{o:[[0,6],[10,8],[13,18],[14,52],[10,58],[0,58]],i:[[0,14],[9,16],[9,50],[0,52]]},
 mine:{o:[[0,8],[8,6],[14,20],[16,48],[9,58],[0,56]],i:[[0,16],[8,22],[8,46],[0,50]]},
 rec:{o:[[0,4],[3,22],[22,40],[24,50],[10,46],[4,58],[0,52]],i:[[0,16],[2,30],[10,42],[0,44]]}};
var COL={pod:'#9aa4ad',frig:'#5aa9d6',dest:'#4fd08a',crus:'#d8c25a',bc:'#e69a4c',bs:'#e05a5a',haul:'#a78bdc',mine:'#c9a06a',cap:'#ff7a3d',rec:'#5fd6cc'};
var NAME={pod:'Capsule',frig:'Frigate',dest:'Destroyer',crus:'Cruiser',bc:'Battlecruiser',bs:'Battleship',haul:'Industrial',mine:'Mining',cap:'Capital',rec:'Recon'};
function poly(r){var a=[],b=[],i;for(i=0;i<r.length;i++)a.push((32+r[i][0])+','+r[i][1]);
 for(i=r.length-1;i>=0;i--)if(r[i][0]!==0)b.push((32-r[i][0])+','+r[i][1]);return a.concat(b).join(' ')}
function kind(s){s=(s||'').toLowerCase();
 if(/capsule|\bpod\b/.test(s))return'pod';
 if(/titan|supercarrier|carrier|dread|auxiliary|capital|rorqual/.test(s))return'cap';
 if(/freighter|hauler|transport|blockade|industrial|orca|porpoise/.test(s))return'haul';
 if(/barge|hulk|exhumer|retriever|miner|mining|salvage|foreman/.test(s))return'mine';
 if(/recon|covert|black ops|stealth|expedition|electronic/.test(s))return'rec';
 if(/battleship|marauder/.test(s))return'bs';
 if(/battlecruiser|command ship/.test(s))return'bc';
 if(/cruiser/.test(s))return'crus';
 if(/destroyer|interdictor/.test(s))return'dest';
 return'frig'}

// generated pilot portrait and corp badge: colour from a hash of the name, so a name always looks the same
function hue(t){var h=0;for(var i=0;i<(t||'').length;i++)h=(h*31+t.charCodeAt(i))>>>0;return h%360}
function ini(t){var w=(t||'?').replace(/[^A-Za-z0-9 ]/g,' ').trim().split(/\s+/);return ((w[0]||'?')[0]+(w.length>1?w[1][0]:(w[0][1]||''))).toUpperCase()}
window.pilotPic=function(name,px){px=px||34;var h=hue(name);
 return '<svg width="'+px+'" height="'+px+'" viewBox="0 0 64 64" style="flex:none;border:1px solid #2b323b;border-radius:3px;background:hsl('+h+',35%,16%)" role="img" aria-label="'+(name||'').replace(/"/g,'')+'"><circle cx="32" cy="24" r="11" fill="hsl('+h+',30%,58%)"/><path d="M10 64 C10 44 20 38 32 38 C44 38 54 44 54 64 Z" fill="hsl('+h+',40%,42%)"/><path d="M21 22 C21 12 43 12 43 22 C40 16 24 16 21 22 Z" fill="hsl('+((h+40)%360)+',30%,22%)"/></svg>'};
window.corpPic=function(name,px){px=px||24;var h=hue(name);
 return '<svg width="'+px+'" height="'+px+'" viewBox="0 0 64 64" style="flex:none;border-radius:3px;background:hsl('+h+',55%,30%);border:1px solid hsl('+h+',55%,50%)" role="img" aria-label="'+(name||'').replace(/"/g,'')+'"><polygon points="32,6 56,20 56,44 32,58 8,44 8,20" fill="none" stroke="hsl('+h+',70%,70%)" stroke-width="3"/><text x="32" y="40" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="22" fill="#fff">'+ini(name)+'</text></svg>'};
// pilot cell: portrait + corp badge beside the text html
window.whoCell=function(name,corp,text,px){return '<div style="display:flex;gap:6px;align-items:center">'+pilotPic(name,px||34)+(corp?corpPic(corp,px||34):'')+'<div>'+text+'</div></div>'};
window.shipKind=kind;
window.shipIcon=function(cls,hull,px){var k=kind((cls||'')+' '+(hull||''));px=px||40;var c=COL[k],g;
 if(k==='pod')g='<ellipse cx="32" cy="34" rx="14" ry="19" fill="#15181b" stroke="'+c+'" stroke-width="2"/><ellipse cx="27" cy="25" rx="5" ry="8" fill="#fff" fill-opacity=".18" transform="rotate(-18 27 25)"/>';
 else{var h=H[k],sc={frig:.8,dest:.85,crus:.9,bc:.95,haul:.9,mine:.85,rec:.9}[k]||1;g='<g transform="translate(32 32) scale('+sc+') translate(-32 -32)"><polygon points="'+poly(h.o)+'" fill="#262d36" stroke="'+c+'" stroke-width="2" stroke-linejoin="round"/>'
  +'<polygon points="'+poly(h.i)+'" fill="'+c+'" fill-opacity=".55"/>'
  +'<line x1="32" y1="'+h.o[0][1]+'" x2="32" y2="'+(h.o[h.o.length-1][1]-2)+'" stroke="#000" stroke-opacity=".5" stroke-width="1"/>'
  +'<circle cx="28" cy="'+(h.o[h.o.length-1][1]+1)+'" r="2.2" fill="#ffb060"/><circle cx="36" cy="'+(h.o[h.o.length-1][1]+1)+'" r="2.2" fill="#ffb060"/>'+(k==='cap'?'<rect x="8" y="30" width="4" height="16" fill="'+c+'" fill-opacity=".5"/><rect x="52" y="30" width="4" height="16" fill="'+c+'" fill-opacity=".5"/><line x1="22" y1="20" x2="22" y2="54" stroke="'+c+'" stroke-opacity=".6"/><line x1="42" y1="20" x2="42" y2="54" stroke="'+c+'" stroke-opacity=".6"/>':'')+'</g>'}
 return '<svg class="shi" width="'+px+'" height="'+px+'" viewBox="0 0 64 64" style="vertical-align:middle;margin-right:6px;background:#0b0e12;border:1px solid #2b323b;border-radius:3px" role="img" aria-label="'+NAME[k]+'"><title>'+NAME[k]+'</title>'+g+'</svg>'}
})();
