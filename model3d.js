(function(){
var el=document.getElementById('model');if(!el||!window.THREEX)return;var T=window.THREEX;
var W=el.clientWidth,H=el.clientHeight;
var r=new T.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(2,devicePixelRatio||1));r.setSize(W,H);
r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.1;el.appendChild(r.domElement);
var sc=new T.Scene(),cam=new T.PerspectiveCamera(30,W/H,1,3000);cam.position.set(60,380,300);
var ctl=new T.OrbitControls(cam,r.domElement);ctl.target.set(0,22,10);ctl.enableDamping=true;ctl.enableZoom=false;ctl.enablePan=false;ctl.autoRotate=!window.__noRotate;ctl.autoRotateSpeed=0.8;ctl.minPolarAngle=0.3;ctl.maxPolarAngle=1.5;
sc.add(new T.HemisphereLight(0xe4e8ff,0x161428,1.1));
var k=new T.DirectionalLight(0xffffff,2.4);k.position.set(80,200,120);sc.add(k);
var k2=new T.DirectionalLight(0xbfc8ff,0.8);k2.position.set(-150,60,-60);sc.add(k2);
var rim=new T.PointLight(0xa78bfa,1.2,0,0);rim.position.set(-120,60,-100);sc.add(rim);
// model group in mm, Z-up source -> rotate to Y-up
var g=new T.Group();g.rotation.x=-Math.PI/2;sc.add(g);
var cx=-42.5,cy=-49.1,cz=-25; // center base footprint, floor at 0
var box=new T.MeshPhysicalMaterial({color:0xe6e8ec,roughness:0.55,metalness:0.05,clearcoat:0.15,side:T.DoubleSide});
var lidM=new T.MeshPhysicalMaterial({color:0xe6e8ec,roughness:0.55,clearcoat:0.15,side:T.DoubleSide});
var lid=new T.Group();g.add(lid);var base=new T.Group();g.add(base);
var L=new T.STLLoader();

L.load('box_base.stl',function(geo){geo.computeVertexNormals();var m=new T.Mesh(geo,box);m.position.set(cx,cy,cz);base.add(m);done()});
L.load('box_lid.stl',function(geo){geo.computeVertexNormals();var m=new T.Mesh(geo,lidM);m.position.set(cx,cy,cz);lid.add(m);done()});
var pending=2;function done(){if(--pending>0)return;fit()}
function fit(){var b=new T.Box3().setFromObject(g);var c=new T.Vector3(),sz=new T.Vector3(),c2=new T.Vector3();b.getCenter(c2);b.getSize(sz);new T.Box3().setFromObject(base).getCenter(c);c.lerp(c2,0.35);var dir=cam.position.clone().sub(ctl.target).normalize();var R=sz.length()*0.5;var d=R/Math.sin(cam.fov*Math.PI/360)*1.05;c.y-=R*0.06;ctl.target.copy(c);cam.position.copy(c.clone().add(dir.multiplyScalar(d)));ctl.update()}
function loadBin(url,parent,px,py,pz,flip){fetch(url).then(function(x){return x.arrayBuffer()}).then(function(b){var dv=new DataView(b),o=0,n=dv.getUint32(o,true);o+=4;var pg=new T.Group();
for(var q=0;q<n;q++){var c=[dv.getFloat32(o,true),dv.getFloat32(o+4,true),dv.getFloat32(o+8,true)];o+=12;var np=dv.getUint32(o,true),ni=dv.getUint32(o+4,true);o+=8;
var p=new Float32Array(b.slice(o,o+np*4));o+=np*4;var ix=new Uint32Array(b.slice(o,o+ni*4));o+=ni*4;
var geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(p,3));geo.setIndex(new T.BufferAttribute(ix,1));geo.computeVertexNormals();
var col=new T.Color(c[0],c[1],c[2]);pg.add(new T.Mesh(geo,new T.MeshStandardMaterial({color:col,roughness:c[0]>0.8&&c[1]>0.8?0.35:0.6,metalness:(c[0]==c[1]&&c[1]==c[2]&&c[0]>0.4&&c[0]<0.6)?0.7:0.05})))}
pg.position.set(px,py,pz);if(flip)pg.rotation.x=Math.PI;parent.add(pg);done()})}

var ledG=new T.Group();ledG.position.set(cx+80.6,cy+29.75,cz+63);lid.add(ledG);
var bk=new T.Mesh(new T.BoxGeometry(9,24,10),new T.MeshStandardMaterial({color:0x1a1a1e,roughness:0.5}));ledG.add(bk);
for(var i=0;i<10;i++){var on=i<7;var sg=new T.Mesh(new T.BoxGeometry(6.5,1.6,0.6),new T.MeshStandardMaterial({color:on?(i<2?0xe0452b:0xf2b33a):0x3a2a1e,emissive:on?(i<2?0xe0452b:0xf2b33a):0x000000,emissiveIntensity:on?1.4:0}));sg.position.set(0,-10.4+i*2.3,5.2);ledG.add(sg)}


// label sticker on the lid (original design)
var lc=document.createElement('canvas');lc.width=924;lc.height=720;var x=lc.getContext('2d');
x.fillStyle='#f7f7f5';x.fillRect(0,0,924,720);
x.fillStyle='#c62f34';x.save();x.transform(1,0,-0.3,1,0,0);x.fillRect(330,34,560,18);x.restore();
x.lineWidth=12;x.strokeStyle='#c62f34';x.beginPath();x.arc(170,170,66,-1.2,2.2);x.stroke();x.strokeStyle='#8e9aa8';x.beginPath();x.arc(170,170,66,2.4,4.9);x.stroke();
x.fillStyle='#c62f34';x.beginPath();x.moveTo(170,122);x.bezierCurveTo(205,165,218,185,218,203);x.arc(170,203,48,0,Math.PI);x.bezierCurveTo(122,185,135,165,170,122);x.fill();
x.font='600 86px IBM Plex Sans, Arial, sans-serif';x.fillStyle='#1e2433';x.fillText('Shock',265,195);var w=x.measureText('Shock').width;x.fillStyle='#c62f34';x.fillText('sight',265+w,195);
x.font='500 24px IBM Plex Sans, Arial, sans-serif';x.fillStyle='#4a5160';x.fillText('MULTI-VITAL AI FOR SEPTIC SHOCK EARLY DETECTION',268,238);
x.strokeStyle='#2a3142';x.lineWidth=3;x.beginPath();x.roundRect?x.roundRect(110,290,700,330,14):x.rect(110,290,700,330);x.stroke();
x.fillStyle='#1e2433';x.fillRect(110,290,330,52);x.fillStyle='#fff';x.font='600 26px IBM Plex Sans, Arial, sans-serif';x.fillText('STATUS INDICATOR',132,326);
[['#2b5fbf','BLUE: STANDBY / SENSOR MISPLACED'],['#2f7a3a','GREEN: STABLE PATIENT'],['#e08a1e','YELLOW: SEPTIC SHOCK RISK IN 3 TO 5 HOURS'],['#b3262b','RED: POSSIBLE SEPTIC SHOCK IN 1 TO 2 HOURS']].forEach(function(t,i){x.fillStyle=t[0];x.beginPath();x.arc(150,380+i*62,16,0,6.3);x.fill();x.fillStyle='#2a3142';x.font='500 24px IBM Plex Sans, Arial, sans-serif';x.fillText(t[1],182,388+i*62);if(i<3){x.strokeStyle='#c9ced8';x.lineWidth=1.5;x.beginPath();x.moveTo(130,410+i*62);x.lineTo(790,410+i*62);x.stroke()}});
x.strokeStyle='#c62f34';x.lineWidth=4;x.beginPath();x.moveTo(110,672);x.lineTo(360,672);x.lineTo(380,642);x.lineTo(400,700);x.lineTo(420,672);x.lineTo(700,672);x.stroke();
x.fillStyle='#1e2433';x.save();x.transform(1,0,-0.3,1,0,0);x.fillRect(560,690,380,16);x.restore();
var lt=new T.CanvasTexture(lc);lt.colorSpace=T.SRGBColorSpace;lt.anisotropy=4;var lab=new T.Mesh(new T.PlaneGeometry(77,60),new T.MeshStandardMaterial({map:lt,roughness:0.6}));lab.position.set(cx+33.5,cy+42,cz+71.12);lid.add(lab);


// ---------- accessories: switch, ECG, PPG, cuff ----------
function Mt(c,o){o=o||{};o.color=c;o.roughness=o.roughness||0.55;return new T.MeshStandardMaterial(o)}
// rocker switch in the lid hole
var sw=new T.Group();sw.position.set(cx+80.25,cy+61,cz+71);lid.add(sw);
var swb=new T.Mesh(new T.BoxGeometry(8.4,8.4,2),Mt(0x141416));swb.position.z=0.6;sw.add(swb);
var swr=new T.Mesh(new T.BoxGeometry(6.2,6.2,2.2),Mt(0xc8262b,{emissive:0x3a0000}));swr.position.z=1.8;swr.rotation.y=0.18;sw.add(swr);
// fade texture for cables (alpha along the length)
var fc=document.createElement('canvas');fc.width=256;fc.height=4;var fx=fc.getContext('2d');var gr=fx.createLinearGradient(0,0,256,0);gr.addColorStop(0,'#fff');gr.addColorStop(0.55,'#ddd');gr.addColorStop(1,'#555');fx.fillStyle=gr;fx.fillRect(0,0,256,4);
var fade=new T.CanvasTexture(fc);
var acc=new T.Group();g.add(acc);
function cable(pts,r,col){var cv=new T.CatmullRomCurve3(pts.map(function(p){return new T.Vector3(p[0],p[1],p[2])}));var m=new T.Mesh(new T.TubeGeometry(cv,90,r,10,false),new T.MeshStandardMaterial({color:col,roughness:0.45,alphaMap:fade,transparent:true}));acc.add(m);return m}
function ghost(m,op){m.material.transparent=true;m.material.opacity=op;return m}

// ECG: leads leave through the large round boss on the back wall (+y)
var ecgG=new T.Mesh(new T.CylinderGeometry(6.5,6.5,7,28),Mt(0xb9bdc4,{metalness:0.8,roughness:0.3}));ecgG.position.set(20.2,51.5,27.2);acc.add(ecgG);
var ecgN=new T.Mesh(new T.CylinderGeometry(4.2,4.2,5,24),Mt(0x1b1b1e));ecgN.position.set(20.2,56.5,27.2);acc.add(ecgN);
var pads=[];var ecg=[[0xd63a3a,[-2,98,60]],[0x1a1a1c,[24,110,76]],[0x3b6fd6,[48,96,56]]];
ecg.forEach(function(e,i){var end=e[1];cable([[20.2,58,27.2],[20.2+(i-1)*3,72,32],[end[0]*0.6+8,end[1]-24,end[2]-20],[end[0],end[1]-6,end[2]-5]],0.9,e[0]);
 var pad=new T.Group();pad.position.set(end[0],end[1],end[2]);acc.add(pad);
 var foam=ghost(new T.Mesh(new T.CylinderGeometry(11,11,1.2,32),Mt(0xf2f2ee)),0.92);foam.rotation.x=Math.PI/2;pad.add(foam);
 var gel=ghost(new T.Mesh(new T.CylinderGeometry(5,5,1.4,24),Mt(0xb9c4d6)),0.92);gel.rotation.x=Math.PI/2;gel.position.z=-0.3;pad.add(gel);
 var snap=new T.Mesh(new T.CylinderGeometry(2.4,2.4,3,20),Mt(0xc9ccd3,{metalness:0.85,roughness:0.25}));snap.rotation.x=Math.PI/2;snap.position.set(0,0,1.8);pad.add(snap);
 var clip=new T.Mesh(new T.BoxGeometry(5,9,3),Mt(e[0]));clip.position.set(-3.5,-5,3.2);clip.rotation.z=0.5;pad.add(clip);
 pads.push(pad)});
// PPG: longer black cable from the small round hole on the back wall
var pg1=new T.Mesh(new T.CylinderGeometry(3.4,3.4,6,20),Mt(0x1b1b1e));pg1.position.set(-30.6,36,34.3);acc.add(pg1);
cable([[-30.6,38,34.3],[-34,56,30],[-44,74,24],[-58,88,22],[-70,98,26]],1.5,0x1b1b1e);
var ppg=new T.Group();ppg.position.set(-80,106,30);ppg.rotation.z=0.75;acc.add(ppg);
var c1=ghost(new T.Mesh(new T.BoxGeometry(26,15,7),Mt(0x2f6fd8,{roughness:0.4})),0.9);c1.position.z=5;ppg.add(c1);
var c2=ghost(new T.Mesh(new T.BoxGeometry(26,15,7),Mt(0x2a63c4,{roughness:0.4})),0.9);c2.position.z=-5;c2.rotation.y=0.12;ppg.add(c2);
var hin=new T.Mesh(new T.CylinderGeometry(2,2,15,16),Mt(0x1d4fa3));hin.position.set(-12,0,0);ppg.add(hin);
var led=new T.Mesh(new T.BoxGeometry(4,4,0.8),Mt(0xff3b3b,{emissive:0xff2020,emissiveIntensity:1.5}));led.position.set(4,0,1.2);ppg.add(led);
// microSD card in its slot
var sd=new T.Mesh(new T.BoxGeometry(11,4,0.9),Mt(0x1b1d24));sd.position.set(-9.8,35.2,21);acc.add(sd);
// cuff: air tube from the left wall to the cuff
var tc=new T.Mesh(new T.CylinderGeometry(2.8,2.8,7,16),Mt(0x2a2c31));tc.rotation.z=Math.PI/2;tc.position.set(-61,0,18);acc.add(tc);
cable([[-63,0,18],[-74,-6,14],[-84,-4,16],[-92,4,24]],1.6,0x9097a3);
var cuff=new T.Group();cuff.position.set(-104,12,24);acc.add(cuff);
var band=new T.Mesh(new T.CylinderGeometry(17,17,36,48,1,true),new T.MeshStandardMaterial({color:0x3b4150,roughness:0.85,side:T.DoubleSide}));band.rotation.x=Math.PI/2;cuff.add(band);
var band2=new T.Mesh(new T.CylinderGeometry(17.6,17.6,10,48,1,true,0,3.2),new T.MeshStandardMaterial({color:0x5b6273,roughness:0.9,side:T.DoubleSide}));band2.rotation.x=Math.PI/2;band2.rotation.y=2.2;band2.position.z=8;cuff.add(band2);
sc.updateMatrixWorld(true);pads.forEach(function(p){p.lookAt(cam.position)});
var open=false,cur=0;var btn=document.getElementById('lidBtn');if(btn)btn.onclick=function(){open=!open;btn.textContent=open?'Close lid':'Open lid'};
var on=true;function vis(){on=!document.hidden&&el.offsetParent!==null}document.addEventListener('visibilitychange',vis);addEventListener('hashchange',function(){setTimeout(vis,50)});
function rs(){W=el.clientWidth;H=el.clientHeight;if(!W||!H)return;r.setSize(W,H);cam.aspect=W/H;cam.updateProjectionMatrix()}addEventListener('resize',rs);
(function a(){requestAnimationFrame(a);if(!on)return;cur+=((open?1:0)-cur)*0.07;lid.position.z=cur*42;lid.rotation.x=cur*0.10;ctl.update();r.render(sc,cam)})();
})();
