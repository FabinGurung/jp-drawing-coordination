function compileAnita(siteTable,optionTable,roomTable,revision='R000002'){
 if(!/^R\d{6}$/.test(revision))throw Error('Explicit immutable revision required');
 const FT=.3048, EPS=1e-6, S=Object.fromEntries(siteTable.slice(1).map(r=>[r[0],r[1]])), W=Number(S["Building width"]),D=Number(S["Building depth"]),PW=Number(S["Plot width"]),PD=Number(S["Plot depth"]),west=Number(S["West boundary gap"]),south=Number(S["South court"]),E=Number(S["External wall"]),I=Number(S["Internal wall"]),rise=Number(S["Floor rise"])*FT;
 const close=(a,b)=>Math.abs(a-b)<EPS, round=v=>Math.round(v*1e6)/1e6, m=v=>round(v*FT), ascii=s=>String(s).replace(/[^\x20-\x7e]/g,"-"), fmt=n=>Number(n.toFixed(2)).toString();
 const must=(ok,msg)=>{if(!ok)throw Error(msg);};must(close(W+west+Number(S["East gap"]),PW)&&close(D+south+Number(S["North gap"]),PD),"Site envelope does not close");must(W*D/(PW*PD)<=.7,"Owner ceiling exceeded");must(west===0,"West boundary condition changed: review");must(Number(S["Parking west X"])+Number(S["Parking width"])<=PW&&Number(S["Parking south Y"])+Number(S["Parking depth"])<=south,"Parking bay outside front court");
 const opts=optionTable.slice(1).map(r=>({id:r[0],name:r[1],a:+r[2],s:+r[3],mid:+r[4],b:+r[5],k:+r[6],d:+r[7],t:+r[8]}));
 const zones=roomTable.slice(1).map(r=>({option:r[0],floor:r[1],id:r[2],name:r[3],x0:+r[4],y0:+r[5],x1:+r[6],y1:+r[7],use:r[8],access:r[9],window:r[10]}));
 const area=r=>(r.x1-r.x0)*(r.y1-r.y0), inBounds=(r,w,d)=>r.x0>=0&&r.y0>=0&&r.x1<=w&&r.y1<=d&&r.x1>r.x0&&r.y1>r.y0;
 const files={},results=[],configs=[],audit=[],floorNames={GF:"Ground floor",FF:"First floor",HF:"Half floor / terrace"};
 function graphFor(opt,f,rooms){
  const top=f==="HF", depth=top?opt.s:D, enclosed=rooms.filter(r=>r.use!=="terrace"), by=Object.fromEntries(rooms.map(r=>[r.id,r]));
  must(rooms.every(r=>inBounds(r,W,D)),opt.id+" "+f+" bounds");
  for(let i=0;i<rooms.length;i++)for(let j=i+1;j<rooms.length;j++){const a=rooms[i],b=rooms[j];must(Math.min(a.x1,b.x1)-Math.max(a.x0,b.x0)<=EPS||Math.min(a.y1,b.y1)-Math.max(a.y0,b.y0)<=EPS,"Zone overlap "+opt.id+"/"+f+"/"+a.id+"/"+b.id);}
  must(close(rooms.reduce((n,r)=>n+area(r),0),W*D),"Zone partition has gap "+opt.id+"/"+f);
  must(close(by.STAIR.x1,opt.a)&&close(by.STAIR.y1,opt.s),"Stair bay does not match vertical core");
  if(!top){must(by.DUCT.use==="void"&&close(by.DUCT.x1,by.BATH.x0)&&close(by.DUCT.y0,by.BATH.y0)&&close(by.DUCT.y1,by.BATH.y1),"Wet room not adjoining shaft");}
  const adjust=r=>({x0:close(r.x0,0)?E/2:r.x0,x1:close(r.x1,W)?W-E/2:r.x1,y0:close(r.y0,0)?E/2:r.y0,y1:close(r.y1,depth)?depth-E/2:r.y1});
  const lines=new Map();function add(h,c,lo,hi,id){const key=h+":"+c;if(!lines.has(key))lines.set(key,{h,c,spans:[]});lines.get(key).spans.push({lo,hi,id});}
  for(const r of enclosed){const a=adjust(r);add("H",a.y0,a.x0,a.x1,r.id);add("H",a.y1,a.x0,a.x1,r.id);add("V",a.x0,a.y0,a.y1,r.id);add("V",a.x1,a.y0,a.y1,r.id);}
  const segments=[];
  for(const {h,c,spans} of lines.values()){const cuts=[...new Set(spans.flatMap(s=>[s.lo,s.hi]))].sort((a,b)=>a-b);for(let i=1;i<cuts.length;i++){const lo=cuts[i-1],hi=cuts[i],mid=(lo+hi)/2,owners=[...new Set(spans.filter(s=>s.lo<mid&&s.hi>mid).map(s=>s.id))].sort();if(!owners.length)continue;
   const side=h==="H"?(close(c,E/2)?"S":close(c,depth-E/2)?"N":null):(close(c,E/2)?"W":close(c,W-E/2)?"E":null);
   must((side&&owners.length===1)||(!side&&owners.length===2),"Disconnected wall boundary "+opt.id+"/"+f+" "+owners);must(m(hi-lo)>=.25,"Short wall segment "+opt.id+"/"+f);
   segments.push({h,c,lo,hi,owners,side,thick:side?E:I,ap:[]});}}
  segments.sort((a,b)=>a.h.localeCompare(b.h)||a.c-b.c||a.lo-b.lo);
  const walls=[],nodes=[],nmap=new Map(),node=(x,y)=>{const k=x+","+y;if(!nmap.has(k)){const id="N"+String(nodes.length+1).padStart(3,"0");nmap.set(k,id);nodes.push({id,x:m(x),z:m(D-y)});}return nmap.get(k);};
  const pt=(s,t)=>s.h==="H"?[t,s.c]:[s.c,t],wallIds=new Set();
  for(const s of segments){let id="W-"+(s.side||s.h)+"-"+s.owners.join("-");if(wallIds.has(id)){let n=2;while(wallIds.has(id+"-"+n))n++;id+="-"+n;}wallIds.add(id);s.id=id;s.a=pt(s,s.lo);s.b=pt(s,s.hi);walls.push({id,a:node(...s.a),b:node(...s.b),thickness:m(s.thick),source:"AAD-ANITA-KARKI-001/ROOMS",status:"CONCEPT_ONLY"});}
  const exterior=["S","E","N","W"].flatMap(side=>segments.filter(s=>s.side===side).sort((a,b)=>(side==="N"||side==="W")?b.lo-a.lo:a.lo-b.lo));
  // The first wall runs east; subsequent perimeter walls share successive endpoints.
  const openings=[],connections=[];
  function host(id,target,side){const a=segments.filter(s=>s.owners.includes(id)&&(target?s.owners.includes(target):s.side===side)).sort((a,b)=>(b.hi-b.lo)-(a.hi-a.lo));must(a.length,"Missing opening host "+opt.id+"/"+f+"/"+id+"/"+(target||side));return a[0];}
  function aperture(id,s,kind,width,height,sill,center){let length=s.hi-s.lo;must(width+.16<=length+EPS,"Opening too wide "+opt.id+"/"+f+"/"+id);const offset=center===undefined?(length-width)/2:center-width/2;must(offset>=.08-EPS&&offset+width<=length-.08+EPS,"Opening exceeds host "+id);must(s.ap.every(a=>offset+width+.06<=a.offset||a.offset+a.width+.06<=offset),"Opening overlap "+id);const o={id,kind,wallId:s.id,offset:m(offset),width:m(width),height:m(height),sill:m(sill),source:"AAD-ANITA-KARKI-001/ROOMS",status:"CONCEPT_ONLY"};s.ap.push({id,kind,offset,width,height,sill});openings.push(o);}
  for(const r of enclosed){if(r.access==="NONE")continue;
   const target=by[r.access]&&r.access!=="TERRACE"?r.access:null;
   const side=r.access==="SOUTH_ENTRY"?"S":r.access==="EAST_ENTRY"?"E":r.access==="TERRACE"?"N":null;
   // FF lobby and passage share one door, not two duplicates.
   if(target&&connections.some(c=>c.includes(r.id)&&c.includes(target)))continue;
   const s=host(r.id,target,side);let w=r.use==="wet"?2.75:r.use==="stair"?3.25:r.access==="EAST_ENTRY"?3.25:r.use==="circulation"&&target?Math.min(5,s.hi-s.lo-.45):3;
   if(opt.id==="A03"&&["SOUTH_MID","NORTH_EAST"].includes(r.id)&&f==="GF")w=Math.min(5,s.hi-s.lo-.45);
   const center=r.access==="EAST_ENTRY"?w/2+.35:undefined;aperture("D-"+r.id,s,"door",w,7,0,center);connections.push([r.id,target||r.access]);}
  for(const r of enclosed){
   if(r.window==="NONE")continue;
   const s=host(r.id,r.window==="DUCT"?"DUCT":null,r.window==="DUCT"?null:r.window);
   if(r.window==="DUCT"){aperture("V-"+r.id,s,"window",2,2,5.5);continue;}
   if(r.id==="LOBBY"&&f==="GF"){
    const width=2,center=s.hi-s.lo-width/2-.35;
    if(s.ap.every(a=>a.offset+a.width+.06<=center-width/2||center+width/2+.06<=a.offset))aperture("W-"+r.id,s,"window",width,3,4,center);
    continue;
   }
   const required=r.use==="kitchen"?area(r)*.125:area(r)*.1;
   const ww=Math.min(s.hi-s.lo-.5,Math.max(3,Math.ceil(required/4*1.3*2)/2),6.5);
   aperture("W-"+r.id,s,"window",ww,4,3);
  }
  must(!segments.some(s=>s.side==="W"&&s.ap.length),"Opening at zero setback west");
  if(f==="GF"){must(connections.filter(c=>c.includes("STAIR")).length===1&&connections.some(c=>c[0]==="STAIR"&&c[1]==="SOUTH_ENTRY"),"Ground stair access not isolated");}
  const start=f==="GF"?"EAST_ENTRY":f==="FF"?"STAIR":"TERRACE",seen=new Set([start]);for(let i=0;i<connections.length+1;i++)for(const [a,b] of connections){if(seen.has(a))seen.add(b);if(seen.has(b))seen.add(a);}
  must(enclosed.filter(r=>r.use!=="void"&&!(f==="GF"&&r.id==="STAIR")).every(r=>seen.has(r.id)),"Unreachable room "+opt.id+"/"+f);
  const clearArea=(W-E)*(depth-E)*FT*FT,labels={};for(const r of enclosed)labels["R-"+r.id]=r.name;
  const model={schema:"jp-cad://linked-one-bay-demo/0.5",height:round(rise),length:m(depth),width:m(W),wallThickness:m(E),floorGraph:{nodes,walls,perimeter:exterior.map(s=>s.id),openings,labels},projectNote:"Owner-input architectural concept, nominal coordinates. No construction or structural approval."};
  return {model,segments,rooms,depth,connections,sourceArea:round(clearArea)};
 }
 function elementsFor(opt,graphs){
  const list=[];const box=(id,kind,f,x,y,w,d,h,elev,colour,status)=>list.push({id,kind,level:f.toLowerCase(),name:id.replaceAll("-"," "),ifcType:"IfcBuildingElementProxy",x:m(x+w/2),z:m(D-y-d/2),y:round(elev+h/2),dx:m(w),dz:m(d),dy:round(h),colour,source:"AAD-ANITA-KARKI-001/ROOMS",status,provenance:{basis:"Coordinate-derived concept display only; not structural design",sourceId:id}});
  box("SITE-PLOT","site","GF",-west,-south,PW,PD,.04,-.06,"#d9d9d9","OWNER_MEASURED_RECTANGLE");
  box("PARKING-BAY","site","GF",Number(S["Parking west X"])-west,Number(S["Parking south Y"])-south,Number(S["Parking width"]),Number(S["Parking depth"]),.02,-.02,"#aaaaaa","PARKING_ENVELOPE_ONLY");
  for(const [i,f] of ["GF","FF","HF"].entries()){
   const elev=i*rise,rooms=graphs[f].rooms;
   for(const r of rooms.filter(r=>r.use!=="void"&&r.use!=="terrace"&&!(i>0&&r.use==="stair")))box(f+"-FINISH-"+r.id,"floor",f,r.x0,r.y0,r.x1-r.x0,r.y1-r.y0,.035,elev-.035,"#dedede","FLOOR_FINISH_PROXY");
   if(f==="HF"){
    const v=graphs.FF.rooms.find(r=>r.id==="DUCT");
    box("HF-TERRACE-EAST","floor",f,v.x1,opt.s,W-v.x1,D-opt.s,.035,elev-.035,"#c8c8c8","OPEN_TERRACE_PROXY");
    box("HF-TERRACE-NORTHWEST","floor",f,0,v.y1,v.x1,D-v.y1,.035,elev-.035,"#c8c8c8","OPEN_TERRACE_PROXY");
    box("HF-ROOF","roof",f,0,0,W,opt.s,.12,elev+rise,"#c2c2c2","ARCHITECTURAL_ROOF_PROXY");
    // Guard is a nonstructural display proxy; void remains open.
    for(const [id,x,y,w,d] of [["NORTH",0,D-.15,W,.15],["EAST",W-.15,opt.s,.15,D-opt.s],["WEST",0,opt.s,.15,D-opt.s],["DUCT-N",v.x0,v.y1-.15,v.x1-v.x0,.15],["DUCT-E",v.x1-.15,v.y0,.15,v.y1-v.y0]])box("HF-GUARD-"+id,"guard",f,x,y,w,d,1.05,elev,"#bbbbbb","GUARD_DISPLAY_ONLY");
   }
   if(i<2){
    // Two 0.95 m flights, 18 risers, 8 treads per flight, 250 mm tread.
    const run=2/.3048,landing=.95/.3048,lane=.95/.3048,bottom=E+.95/.3048,clearW=opt.a-E-I/2;must(clearW>=2*lane+.45&&opt.s-E-I/2>=bottom-E+run+landing,"Stair concept envelope insufficient");
    for(let j=0;j<8;j++){const y=bottom+j*(.25/FT);box(f+"-STEP-A"+(j+1),"stair",f,E+.15,y,lane,.25/FT,.12,elev+(j+1)*rise/18-.12,"#b6b6b6","STAIR_DISPLAY_ONLY");const y2=bottom+(7-j)*(.25/FT);box(f+"-STEP-B"+(j+1),"stair",f,E+.15+lane+.45,y2,lane,.25/FT,.12,elev+(j+10)*rise/18-.12,"#b6b6b6","STAIR_DISPLAY_ONLY");}
    box(f+"-MID-LANDING","landing",f,E+.15,bottom+run,2*lane+.45,landing,.12,elev+rise/2-.12,"#b6b6b6","LANDING_DISPLAY_ONLY");
   }
  }
  return list;
 }
 function primitives(opt,graphs,f,overview){
  const p=[],Wpt=1191,Hpt=842,sc=10.5,ox=88,oy=112;
  const text=(x,y,s,size=11,bold=false,align="left")=>p.push({t:"text",x,y,s:ascii(s),size,bold,align});
  const line=(x1,y1,x2,y2,w=.65,g=0,dash=false)=>p.push({t:"line",x1,y1,x2,y2,w,g:0,dash});
  const rect=(x,y,w,h,g=null,stroke=0,lw=.7,dash=false)=>p.push({t:"rect",x,y,w,h,g:g===null?null:(g===0?0:1),stroke:0,lw,dash});
  const poly=(points,g=null,stroke=0,lw=.7)=>p.push({t:"poly",points,g:g===null?null:(g===0?0:1),stroke:0,lw});
  function hatch(x,y,w,h,step=5,lw=.24){for(let t=-h;t<w;t+=step){const a=Math.max(0,t),b=Math.min(w,t+h);if(b>a)line(x+a,y+a-t,x+b,y+b-t,lw);}}
  const X=x=>ox+x*sc,Y=y=>oy+y*sc, bx=x=>X(x+west), by=y=>Y(y+south);
  const rs=graphs[f].rooms;rect(24,24,Wpt-48,Hpt-48,null,0,.8);text(42,796,"ANITA KARKI RESIDENCE",20,true);
  text(42,773,opt.id+"  |  "+opt.name+"  |  "+(overview?"SITE & MASSING":floorNames[f].toUpperCase()),13,true);
  text(1148,796,"ARCHITECTURAL CONCEPT  /  "+revision,10,true,"right");line(42,755,1149,755,.8);
  rect(X(0),Y(0),PW*sc,PD*sc,.98,0,1.25);
  // Plot context on every floor, no site lines confused with wall outlines.
  rect(X(Number(S["Parking west X"])),Y(Number(S["Parking south Y"])),Number(S["Parking width"])*sc,Number(S["Parking depth"])*sc,.93,.35,.7,true);
  const cx=Number(S["Parking west X"])+Number(S["Parking width"])/2,cy=Number(S["Parking south Y"])+Number(S["Parking depth"])/2;
  rect(X(cx-3),Y(cy-7.5),6*sc,15*sc,.82,.3,.7);rect(X(cx-2.4),Y(cy-3.4),4.8*sc,6.8*sc,.97,.4,.5);text(X(cx),Y(cy-9.7),fmt(Number(S["Parking width"]))+" x "+fmt(Number(S["Parking depth"]))+" ft bay",8,false,"center");
  text(X(2),Y(8),"SOUTH COURT",9,true);text(X(2),Y(6),fmt(south)+" ft open depth",8);
  rect(bx(0),by(0),W*sc,D*sc,.97,0,.8);
  for(const r of rs){const isVoid=r.use==="void",terrace=r.use==="terrace",stair=r.use==="stair";const g=isVoid?1:terrace?.95:stair?.88:r.use==="wet"?.91:.985;
   rect(bx(r.x0),by(r.y0),(r.x1-r.x0)*sc,(r.y1-r.y0)*sc,null,0,.28);
   if(isVoid||terrace||r.use==="wet"){hatch(bx(r.x0)+2,by(r.y0)+2,(r.x1-r.x0)*sc-4,(r.y1-r.y0)*sc-4,isVoid?7:terrace?15:10,.18);}
   if(isVoid||terrace||r.use==="wet"){const ww=(r.x1-r.x0)*sc-6;rect(bx(r.x0)+3,by((r.y0+r.y1)/2)-15,ww,31,1,0,0);}
   const cx=(r.x0+r.x1)/2,cy=stair?r.y1-1.25:(r.y0+r.y1)/2;
   let name=r.id==="DUCT"?"OPEN SHAFT":r.id==="BATH"?"BATH / WC":r.id==="STAIR"?"STAIR":r.name.toUpperCase();
   const avail=(r.x1-r.x0)*sc-12, words=name.split(" "),parts=[];let row="";
   for(const word of words){const trial=(row?row+" ":"")+word;if(trial.length*4.3>avail&&row){parts.push(row);row=word;}else row=trial;}if(row)parts.push(row);
   const size=Math.max(6.2,Math.min(8.5,avail/Math.max(...parts.map(t=>t.length))/.56));
   const lineHeight=size+2,top=by(cy)+(parts.length-1)*lineHeight/2+4;
   parts.forEach((t,j)=>text(bx(cx),top-j*lineHeight,t,size,true,"center"));
   text(bx(cx),top-parts.length*lineHeight-2,fmt(r.x1-r.x0)+" x "+fmt(r.y1-r.y0)+" ft",Math.min(7.5,avail/7.5),false,"center");
  }
  // Draw actual wall-centerline graph with hosted opening gaps.
  for(const s of graphs[f].segments){
   const draw=(a,b,w,g=0)=>{const pt=t=>s.h==="H"?[bx(t),by(s.c)]:[bx(s.c),by(t)];if(w>=3){const [x,y]=pt(a),length=(b-a)*sc, wx=s.h==="H"?x:x-w/2,wy=s.h==="H"?y-w/2:y,ww=s.h==="H"?length:w,hh=s.h==="H"?w:length;rect(wx,wy,ww,hh,1,0,.62);hatch(wx,wy,ww,hh,4,.28);}else line(...pt(a),...pt(b),w);};
   let cur=s.lo;const aps=[...s.ap].sort((a,b)=>a.offset-b.offset);
   for(const o of aps){let a=s.lo+o.offset,b=a+o.width;if(a>cur)draw(cur,a,s.thick*sc,.12);
    if(o.kind==="window"){draw(a,b,1.6,.2);const a2=s.h==="H"?[bx(a),by(s.c-.14)]:[bx(s.c-.14),by(a)],b2=s.h==="H"?[bx(b),by(s.c-.14)]:[bx(s.c-.14),by(b)];line(...a2,...b2,.7,.25);}
    else {const q=s.h==="H"?[bx(a),by(s.c)]:[bx(s.c),by(a)];const rr=o.width*sc;const sign=s.side==="N"?-1:1;if(s.h==="H"){line(q[0],q[1],q[0],q[1]+rr*sign,.7,.3);const pts=Array.from({length:9},(_,i)=>[q[0]+rr*Math.cos(i*Math.PI/16),q[1]+sign*rr*Math.sin(i*Math.PI/16)]);for(let i=1;i<pts.length;i++)line(...pts[i-1],...pts[i],.45,.45);}else{line(q[0],q[1],q[0]-rr,q[1],.7,.3);const pts=Array.from({length:9},(_,i)=>[q[0]-rr*Math.sin(i*Math.PI/16),q[1]+rr*Math.cos(i*Math.PI/16)]);for(let i=1;i<pts.length;i++)line(...pts[i-1],...pts[i],.45,.45);}}
    cur=b;
   }if(cur<s.hi)draw(cur,s.hi,s.thick*sc,.12);
  }
  // Show shaft on roof terrace, not a fictitious floor plate.
  if(f==="HF"){const r=graphs.FF.rooms.find(r=>r.id==="DUCT");rect(bx(r.x0),by(r.y0),(r.x1-r.x0)*sc,(r.y1-r.y0)*sc,1,.1,1.1,true);text(bx((r.x0+r.x1)/2),by((r.y0+r.y1)/2),"VOID",8,true,"center");}
  const stair=rs.find(r=>r.id==="STAIR");
  if(f!=="HF"){const lane=.95/FT,base=E+.95/FT,run=2/FT,left=E+.15;
   for(let j=0;j<=8;j++){const y=base+j*.25/FT;line(bx(left),by(y),bx(left+lane),by(y),.5,.3);line(bx(left+lane+.45),by(y),bx(left+2*lane+.45),by(y),.5,.3);}
   line(bx(left+lane/2),by(base),bx(left+lane/2),by(base+run),.7,.2);text(bx(left+lane/2),by(base+run+.25),"UP",7,true,"center");
  }
  // Dimension strings always use true plot geometry and outer building faces.
  function dh(a,b,y,label){line(a,y,b,y,.7);line(a,y-4,a,y+4,.7);line(b,y-4,b,y+4,.7);text((a+b)/2,y+6,label,9,true,"center");}
  function dv(a,b,x,label){line(x,a,x,b,.7);line(x-4,a,x+4,a,.7);line(x-4,b,x+4,b,.7);text(x-6,(a+b)/2,label,8,true,"right");}
  dh(X(0),X(PW),Y(PD)+18,fmt(PW)+" ft plot");dh(bx(0),bx(W),by(D)+7,fmt(W)+" ft building");dh(bx(W),X(PW),Y(south+8),fmt(PW-west-W)+" ft");dv(Y(0),Y(PD),X(0)-18,fmt(PD)+" ft");dv(by(0),by(D),X(0)-5,fmt(D)+" ft");dv(Y(0),by(0),X(PW)+29,fmt(south)+" ft");dv(by(D),Y(PD),X(PW)+29,fmt(PD-south-D)+" ft");
  line(X(PW)+65,Y(PD)-22,X(PW)+65,Y(PD)+8,1.2);poly([[X(PW)+65,Y(PD)+9],[X(PW)+60,Y(PD)-2],[X(PW)+70,Y(PD)-2]],0);text(X(PW)+65,Y(PD)+15,"N",10,true,"center");
  text(X(0),Y(0)-17,"SOUTH FRONT / ROAD & ROW TO VERIFY",9,true);text(X(0),Y(0)-31,"WEST boundary: 0 ft proposed, no exterior opening.",8);
  if(f==="GF"){text(bx(stair.x1/2),by(0)-13,"SOUTH STAIR ENTRY",7.5,true,"center");text(X(PW)+16,by(opt.s+1.5),"EAST",8,true);text(X(PW)+16,by(opt.s+.4),"ENTRY",8,true);}
  const right=530;text(right,721,overview?"SITE SCHEDULE":"ROOM SCHEDULE / NOMINAL ZONES",14,true);
  const shaft=graphs.GF.rooms.find(r=>r.id==="DUCT");
  const metrics=[["Plot",fmt(PW*PD)+" sq ft / "+fmt(PW*PD*FT*FT)+" m2"],["Gross envelope",fmt(W*D)+" sq ft (incl. shaft)"],["Coverage envelope",fmt(100*W*D/(PW*PD))+"%"],["Open-to-sky shaft",fmt(area(shaft))+" sq ft gross"],["GF + FF enclosed",fmt(W*D-area(shaft))+" sq ft each, nominal"],["Half-floor enclosure",fmt(W*opt.s)+" sq ft gross"],["Front parking court",fmt(PW*south)+" sq ft gross"],["Stair core",fmt(opt.a)+" x "+fmt(opt.s)+" ft"]];
  if(overview){metrics.forEach((r,i)=>{const y=692-i*20;text(right,y,r[0],10,true);text(right+198,y,r[1],10);line(right,y-5,1139,y-5,.3,.65);});
   // Axonometric envelope uses the same site, floor heights and partial upper footprint.
   const ax=795,ay=285,iso=(x,y,z)=>[ax+5.6*(x-.72*y),ay+3.1*(x*.55+y)+z*5.8];function block(x0,y0,x1,y1,z0,z1,g){const a=iso(x0,y0,z0),b=iso(x1,y0,z0),c=iso(x1,y1,z0),d=iso(x0,y1,z0),A=iso(x0,y0,z1),B=iso(x1,y0,z1),C=iso(x1,y1,z1),D0=iso(x0,y1,z1);poly([a,b,B,A],g-.12,0,.7);poly([b,c,C,B],g-.2,0,.7);poly([A,B,C,D0],g,0,.7);}
   // Massing only, no fabricated structure; open shaft shown in terrace.
   poly([iso(-west,-south,0),iso(PW-west,-south,0),iso(PW-west,PD-south,0),iso(-west,PD-south,0)],.96,.3,.6);
   block(0,0,W,D,0,2*rise/FT,.88);block(0,0,W,opt.s,2*rise/FT,3*rise/FT,.94);const v=shaft;poly([iso(v.x0,v.y0,(2*rise/FT+.05)),iso(v.x1,v.y0,(2*rise/FT+.05)),iso(v.x1,v.y1,(2*rise/FT+.05)),iso(v.x0,v.y1,(2*rise/FT+.05))],.25,0,.7);
   text(right,174,"3D MASSING / SAME ENVELOPE",12,true);text(right,157,"Open upper terrace, aligned stair, ventilation void.",10);
  }else{
   const headerY=694;text(right,headerY,"ROOM / ZONE",9,true);text(right+290,headerY,"NOMINAL FT",9,true);text(1136,headerY,"SQ FT",9,true,"right");line(right,headerY-7,1139,headerY-7,.8);
   rs.forEach((r,i)=>{const y=670-i*22;text(right,y,r.name,10,true);text(right+290,y,fmt(r.x1-r.x0)+" x "+fmt(r.y1-r.y0),10);text(1136,y,fmt(area(r)),10,false,"right");line(right,y-7,1139,y-7,.35,.65);});
   const yy=670-rs.length*22-18;text(right,yy,"ACCESS & VENTILATION",11,true);const notes=f==="GF"?["East door opens to common lobby.","South stair entrance is independent; no house-to-stair door.","SE kitchen; bedrooms have exterior opening locations as drawn.","Bathroom vent faces open-to-sky shaft, never the west boundary."]:f==="FF"?["Stair opens to common passage; no bedroom is a transit route.","Shaft and wet room align with ground floor.","Openings are nominal; glazing and effective ventilation need review."]:["Independent stair exits to the open terrace.","Shaft remains unroofed; guard location is schematic.","Roof and tank loads require structural design."];
   notes.forEach((s,i)=>text(right,yy-18*(i+1),s,10));
  }
  line(right,119,1139,119,.7);text(right,102,"CONCEPT DRAWING - NOT FOR CONSTRUCTION",12,true);text(right,86,"Survey, municipal setbacks, road reserve, stair, ventilation and engineering to be verified.",9);text(right,72,"Dimensions in feet; nominal planning sizes, not clear finished dimensions.",9);
  const lx=right,ly=143;rect(lx,ly,30,10,1,0,.65);hatch(lx,ly,30,10,4,.28);text(lx+38,ly+2,"Walls (schematic)",8);rect(lx+162,ly,30,10,1,0,.5);hatch(lx+162,ly,30,10,10,.18);text(lx+200,ly+2,"Wet / open zones",8);
  text(42,72,"GRAPHIC SCALE (ft)",7,true);for(let j=0;j<4;j++)rect(42+j*2.5*sc,58,2.5*sc,5,j%2?1:0,0,.4);text(42,51,"0",6);text(42+5*sc,51,"5",6,false,"center");text(42+10*sc,51,"10",6,false,"right");
  text(530,43,"A"+opt.id.slice(1)+"  /  "+(overview?"S01":f)+"  |  North assumed as shown",9,true);text(1149,43,revision+"  |  "+(overview?"1":f==="GF"?"2":f==="FF"?"3":"4")+" / 4",9,true,"right");
  return p;
 }
 function svg(pr){const esc=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),g=n=>"rgb("+[0,0,0].map(()=>Math.round(n*255)).join(",")+")";return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1191 842" role="img"><rect width="1191" height="842" fill="white"/>`+pr.map(a=>{if(a.t==="text")return `<text x="${a.x}" y="${842-a.y}" font-family="Arial,sans-serif" font-size="${a.size}" font-weight="${a.bold?700:400}" text-anchor="${a.align==="center"?"middle":a.align==="right"?"end":"start"}">${esc(a.s)}</text>`;if(a.t==="line")return `<line x1="${a.x1}" y1="${842-a.y1}" x2="${a.x2}" y2="${842-a.y2}" stroke="${g(a.g)}" stroke-width="${a.w}" ${a.dash?'stroke-dasharray="4 3"':''}/>`;if(a.t==="rect")return `<rect x="${a.x}" y="${842-a.y-a.h}" width="${a.w}" height="${a.h}" fill="${a.g===null?"none":g(a.g)}" stroke="${g(a.stroke)}" stroke-width="${a.lw}" ${a.dash?'stroke-dasharray="4 3"':''}/>`;return `<polygon points="${a.points.map(q=>q[0]+","+(842-q[1])).join(" ")}" fill="${a.g===null?"none":g(a.g)}" stroke="${g(a.stroke)}" stroke-width="${a.lw}"/>`;}).join("")+"</svg>\n";}
 function pdf(pages){
 const RW={" ":278,"!":278,"\"":355,"#":556,"$":556,"%":889,"&":667,"'":191,"(":333,")":333,"*":389,"+":584,",":278,"-":333,".":278,"/":278,"0":556,"1":556,"2":556,"3":556,"4":556,"5":556,"6":556,"7":556,"8":556,"9":556,":":278,";":278,"<":584,"=":584,">":584,"?":556,"@":1015,"A":667,"B":667,"C":722,"D":722,"E":667,"F":611,"G":778,"H":722,"I":278,"J":500,"K":667,"L":556,"M":833,"N":722,"O":778,"P":667,"Q":778,"R":722,"S":667,"T":611,"U":722,"V":667,"W":944,"X":667,"Y":667,"Z":611,"[":278,"\\":278,"]":278,"^":469,"_":556,"`":333,"a":556,"b":556,"c":500,"d":556,"e":556,"f":278,"g":556,"h":556,"i":222,"j":222,"k":500,"l":222,"m":833,"n":556,"o":556,"p":556,"q":556,"r":333,"s":500,"t":278,"u":556,"v":500,"w":722,"x":500,"y":500,"z":500,"{":334,"|":260,"}":334,"~":584},BW={" ":278,"!":333,"\"":474,"#":556,"$":556,"%":889,"&":722,"'":238,"(":333,")":333,"*":389,"+":584,",":278,"-":333,".":278,"/":278,"0":556,"1":556,"2":556,"3":556,"4":556,"5":556,"6":556,"7":556,"8":556,"9":556,":":333,";":333,"<":584,"=":584,">":584,"?":611,"@":975,"A":722,"B":722,"C":722,"D":722,"E":667,"F":611,"G":778,"H":722,"I":278,"J":556,"K":722,"L":611,"M":833,"N":722,"O":778,"P":667,"Q":778,"R":722,"S":667,"T":611,"U":722,"V":667,"W":944,"X":667,"Y":667,"Z":611,"[":333,"\\":278,"]":333,"^":584,"_":556,"`":333,"a":556,"b":611,"c":556,"d":611,"e":556,"f":333,"g":611,"h":611,"i":278,"j":278,"k":556,"l":278,"m":889,"n":611,"o":611,"p":611,"q":611,"r":389,"s":556,"t":333,"u":611,"v":556,"w":778,"x":556,"y":556,"z":500,"{":389,"|":280,"}":389,"~":584};
  const n=v=>Number(v.toFixed(3)).toString(),esc=s=>ascii(s).replaceAll("\\","\\\\").replaceAll("(","\\(").replaceAll(")","\\)");
  const render=pr=>pr.map(a=>{
   if(a.t==="text"){const approx=[...a.s].reduce((sum,ch)=>sum+(a.bold?BW[ch]??556:RW[ch]??556),0)*a.size/1000,x=a.align==="center"?a.x-approx/2:a.align==="right"?a.x-approx:a.x;return `0 g BT /${a.bold?"F2":"F1"} ${n(a.size)} Tf 1 0 0 1 ${n(x)} ${n(a.y)} Tm (${esc(a.s)}) Tj ET\n`;}
   if(a.t==="line")return `q ${n(a.g)} G ${n(a.w)} w ${a.dash?"[4 3] 0 d":""} ${n(a.x1)} ${n(a.y1)} m ${n(a.x2)} ${n(a.y2)} l S Q\n`;
   const pre=`q ${n(a.stroke)} G ${n(a.lw)} w ${a.dash?"[4 3] 0 d":""} ${a.g===null?"":n(a.g)+" g"} `;
   const path=a.t==="rect"?`${n(a.x)} ${n(a.y)} ${n(a.w)} ${n(a.h)} re`:a.points.map((q,i)=>`${n(q[0])} ${n(q[1])} ${i?"l":"m"}`).join(" ")+" h";
   return pre+path+(a.g===null?" S Q\n":" B Q\n");
  }).join("");
  const objs=["<< /Type /Catalog /Pages 2 0 R >>",`<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_,i)=>5+i*2+" 0 R").join(" ")}] >>`,"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>"];
  pages.forEach((p,i)=>{const str=render(p);objs.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 1191 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${6+2*i} 0 R >>`,`<< /Length ${str.length} >>\nstream\n${str}endstream`);});
  let out="%PDF-1.4\n",offsets=[0];objs.forEach((s,i)=>{offsets.push(out.length);out+=`${i+1} 0 obj\n${s}\nendobj\n`;});const pos=out.length;
  out+=`xref\n0 ${offsets.length}\n0000000000 65535 f \n`+offsets.slice(1).map(o=>String(o).padStart(10,"0")+" 00000 n \n").join("")+`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${pos}\n%%EOF\n`;return out;
 }
 for(const opt of opts){
  const graphs={};for(const f of ["GF","FF","HF"])graphs[f]=graphFor(opt,f,zones.filter(r=>r.option===opt.id&&r.floor===f));
  must(["x0","y0","x1","y1"].every(key=>close(graphs.GF.rooms.find(r=>r.id==="DUCT")[key],graphs.FF.rooms.find(r=>r.id==="DUCT")[key])),"Duct mismatch");
  const tag=opt.id.toLowerCase()+"-"+revision.toLowerCase(),dir="public/data/projects/anita-karki/",manifestPath=dir+tag+".json";
  const roomEnvelopes={};for(const f of ["GF","FF","HF"])roomEnvelopes[f]=graphs[f].rooms.map(r=>({id:f+"-"+r.id,name:r.name.toUpperCase(),bbox:[r.x0,r.y0,r.x1,r.y1].map(v=>Math.round(v*304.8)),fill:"#ffffff"}));
  const duct=graphs.FF.rooms.find(r=>r.id==="DUCT");roomEnvelopes.HF.push({id:"HF-VOID",name:"OPEN SHAFT",bbox:[duct.x0,duct.y0,duct.x1,duct.y1].map(v=>Math.round(v*304.8)),fill:"#ffffff",void:true});
  const elements=elementsFor(opt,graphs);
  const manifest={schema:"jp-cad://aad-building/1",projectId:"AAD-ANITA-KARKI-001",name:"Anita Karki Residence - "+opt.name,revision:tag,representation:"ARCHITECTURAL_REVIEW_ONLY",coordinateSystem:{units:"m",axes:"X east; Z south; Y elevation",worldOrigin:"northwest building outer corner; owner rectangle, not surveyed"},levels:["GF","FF","HF"].map((f,i)=>({id:f.toLowerCase(),name:floorNames[f],elevation:round(i*rise),height:round(rise),model:tag+"-"+f.toLowerCase()+".json",sourceArea:graphs[f].sourceArea,status:"CENTRELINE_AREA_CONCEPT_ONLY",transform:{x:0,z:0,rotationDeg:0}})),presentation:{schema:"jp-cad://architectural-presentation/1",outerBounds:[0,0,m(W),m(D)],plotBounds:[m(-west),m(-(PD-south-D)),m(PW-west),m(D+south)],sourceYLength:m(D),fitPlot:true,siteZones:[{id:"parking",name:"Parking "+S["Parking width"]+" x "+S["Parking depth"]+" ft",bbox:[m(Number(S["Parking west X"])-west),m(D+south-Number(S["Parking south Y"])-Number(S["Parking depth"])),m(Number(S["Parking west X"])-west+Number(S["Parking width"])),m(D+south-Number(S["Parking south Y"]))]}],northRotationDeg:0,cameraDirection:[1,.9,1],defaultCutaway:true,defaultLevel:"gf",defaultView:"split",wallHeight:round(rise-.15),floorToFloor:round(rise),stairBay:[m(opt.a),m(opt.s)],roomEnvelopes,elements,wallColour:"#dedede",wallLegend:"230 mm external; 114 mm internal nominal",frontCaption:"SOUTH FRONT / parking court",rearCaption:"NORTH / rear",grid:{minor:.1,medium:.5,major:1},roofCoverDefault:true},restrictions:{issueForConstruction:false,engineeringApproval:"HOLD"},reviewHolds:[{code:"MUNICIPAL_SURVEY",message:"Owner-stated rectangular plot; west zero, east 5 ft, north 3 ft subject to current municipal code, ROW and survey."},{code:"STRUCTURAL_STAIR_VENT",message:"Architecture only. Stair headroom, glazing, bathroom vent, parking swept path, structural and sanitary design pending."}]};
  for(const f of ["GF","FF","HF"])files[dir+tag+"-"+f.toLowerCase()+".json"]=JSON.stringify(graphs[f].model,null,2)+"\n";
  files[manifestPath]=JSON.stringify(manifest,null,2)+"\n";
  const drawings=[primitives(opt,graphs,"GF",true),...["GF","FF","HF"].map(f=>primitives(opt,graphs,f,false))],pdfName="anita-karki-"+tag+".pdf",projectDir="public/projects/anita-karki/";
  files[projectDir+"pdf/"+pdfName]=pdf(drawings);
  for(const [i,f] of ["site","gf","ff","hf"].entries())files[projectDir+"drawings/"+tag+"-"+f+".svg"]=svg(drawings[i]);
  const rel=manifestPath.replace(/^public\//,"");
  configs.push({id:tag,kind:"design-option",lifecycle:"SOURCE_REVIEW",snapshotPolicy:"PROJECT_CONTROLLED_SOURCE",predecessorId:revision==="R000002"&&Number(opt.id.slice(1))<=5?opt.id.toLowerCase()+"-r000001":null,sourceRef:rel,manifest:rel,name:opt.id+" - "+opt.name,basis:"Owner brief, site/parking envelope, verified nominal partitions; not for construction. Municipal/structural approvals pending.",levels:["GF","FF","HF"].map(f=>({id:f.toLowerCase(),name:floorNames[f],note:"Concept only"}))});
  const shaft=graphs.GF.rooms.find(r=>r.id==="DUCT"),count=f=>graphs[f].model.floorGraph.walls.length;
  results.push({id:opt.id,name:opt.name,gross:W*D,void:area(shaft),enclosed:W*D-area(shaft),top:W*opt.s,bedroomsGF:graphs.GF.rooms.filter(r=>/bedroom/i.test(r.name)).length,bedroomsFF:graphs.FF.rooms.filter(r=>/bedroom/i.test(r.name)).length,wallCount:count("GF")+count("FF")+count("HF"),openingCount:["GF","FF","HF"].reduce((s,f)=>s+graphs[f].model.floorGraph.openings.length,0),pdf:pdfName,pdfBytes:files[projectDir+"pdf/"+pdfName].length});
  audit.push({option:opt.id,partition:"PASS",bounds:"PASS",westOpenings:0,stairGF:"INDEPENDENT",shaft:"ALIGNED",floorGraph:"GENERATED",engineering:"HOLD"});
 }
 return {files,results,configs,audit,source:{site:siteTable,options:optionTable,rooms:roomTable.map(r=>r.slice(0,11))}};
}
export {compileAnita};
