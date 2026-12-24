
(function(){
const host=document.getElementById("cr-model-host"),anchor=document.getElementById("sn-anchor");if(!host||!anchor)return;
let started=false,visible=false,draw=null;
function ready(){if(started||!visible||p.data||anchor.hidden)return;started=true;import("https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js").then(build).catch(()=>{started=false;host.dataset.status="illustration fallback"})}
if("IntersectionObserver" in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible){ready();if(draw)draw()}},{rootMargin:"120px"}).observe(host);else{visible=true;ready()}
new MutationObserver(()=>{if(p.data){host.classList.remove("loaded");if(host.querySelector("canvas"))host.querySelector("canvas").hidden=true}else{ready();if(draw)draw()}}).observe(document.body,{attributes:true,attributeFilter:["class"]});
function build(T){
let renderer;try{renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:"low-power"})}catch{return}
renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.22;renderer.domElement.setAttribute("aria-label","Original procedural 3D female humanoid robot in saree");host.append(renderer.domElement);
const scene=new T.Scene(),camera=new T.PerspectiveCamera(32,1,.1,60);camera.position.set(0,1.52,6.1);camera.lookAt(0,1.43,0);
scene.add(new T.HemisphereLight(0xe6faff,0x253b50,2.2));const key=new T.DirectionalLight(0xffe7c7,3.0);key.position.set(-3,5,4);scene.add(key);const rim=new T.DirectionalLight(0x55d8e0,2.7);rim.position.set(3,2,-4);scene.add(rim);const fill=new T.DirectionalLight(0xa8b5ff,.7);fill.position.set(2,1,4);scene.add(fill);
const mat=(color,metalness=.0,roughness=.4)=>new T.MeshStandardMaterial({color,metalness,roughness});
const skin=mat(0xf1d5bc,.03,.38),ceramic=mat(0xe8e9e2,.28,.22),steel=mat(0x829ea8,.75,.23),dark=mat(0x192c38,.5,.3),hair=mat(0x242022,.05,.42),gold=mat(0xcba25c,.8,.23),silk=mat(0x146e68,.14,.32),teal=mat(0x248f80,.15,.29),lips=mat(0xa66359,.03,.42),white=mat(0xf7f3e7,.08,.24),iris=mat(0x2d827b,.2,.22),pupil=mat(0x0b151b,0,.24);
const glow=new T.MeshStandardMaterial({color:0x6affda,emissive:0x28e4b8,emissiveIntensity:1.0,metalness:.1,roughness:.25});
const person=new T.Group();scene.add(person);
function mesh(g,m,x,y,z,parent=person){const o=new T.Mesh(g,m);o.position.set(x,y,z);parent.add(o);return o}
function ell(m,x,y,z,sx,sy,sz,parent=person,seg=36){const o=mesh(new T.SphereGeometry(1,seg,24),m,x,y,z,parent);o.scale.set(sx,sy,sz);return o}
function tube(a,b,r1,r2,m,parent=person){const v=new T.Vector3(...a),w=new T.Vector3(...b),d=w.clone().sub(v);const o=mesh(new T.CylinderGeometry(r2,r1,d.length(),32),m,...v.clone().add(w).multiplyScalar(.5).toArray(),parent);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o}
function torus(m,x,y,z,r,t,parent=person){return mesh(new T.TorusGeometry(r,t,12,48),m,x,y,z,parent)}
const base=mesh(new T.CylinderGeometry(.88,1.0,.12,64),dark,0,-.13,0);const ring=torus(glow,0,-.065,0,.83,.012);ring.rotation.x=Math.PI/2;
const lower=mesh(new T.CylinderGeometry(.31,.61,1.13,64),silk,0,.48,0);lower.scale.z=.65;
for(let i=0;i<42;i++){const a=2*Math.PI*i/42;let low=[.60*Math.cos(a),-.075,.39*Math.sin(a)],high=[.31*Math.cos(a),1.04,.20*Math.sin(a)];tube(low,high,.009,.004,i%6===0?gold:teal)}
const hem=torus(gold,0,-.015,0,.60,.024);hem.rotation.x=Math.PI/2;hem.scale.y=.65;
ell(silk,0,1.23,0,.48,.45,.25);ell(silk,0,.98,0,.32,.30,.20);
tube([0,1.48,0],[0,1.79,0],.117,.10,ceramic);for(let i=0;i<3;i++){const t=torus(steel,0,1.54+i*.055,0,.113,.013);t.rotation.x=Math.PI/2}
const collar=torus(gold,0,1.52,.035,.21,.016);collar.rotation.x=Math.PI/2;collar.scale.y=.8;ell(gold,0,1.47,.24,.042,.06,.022);ell(glow,0,1.48,.261,.019,.027,.008);
// Sculpted sari pallu using a curved double-sided fabric surface and gold border.
const vertices=[],indices=[];const W=22,H=48;
for(let i=0;i<=H;i++){const t=i/H;for(let j=0;j<=W;j++){const u=j/W;const x=.39-.69*t+(u-.5)*(.27+.10*t);const y=1.61-1.62*t+.035*Math.sin(u*Math.PI);const z=.13+.20*Math.sin(Math.PI*t)+.10*Math.sin(Math.PI*u)+.018*Math.sin(u*6*Math.PI+t*12);vertices.push(x,y,z)}}
for(let i=0;i<H;i++)for(let j=0;j<W;j++){const a=i*(W+1)+j;indices.push(a,a+W+1,a+1,a+1,a+W+1,a+W+2)}
const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(vertices,3));geo.setIndex(indices);geo.computeVertexNormals();const cloth=teal.clone();cloth.side=T.DoubleSide;mesh(geo,cloth,0,0,0);
for(const j of [0,W]){const pts=[];for(let i=0;i<=H;i++){const n=(i*(W+1)+j)*3;pts.push(new T.Vector3(vertices[n],vertices[n+1],vertices[n+2]+.01))}mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),64,.014,8,false),gold,0,0,0)}
for(let i=4;i<H;i+=5)for(let j=3;j<W;j+=6){const n=(i*(W+1)+j)*3;ell(gold,vertices[n],vertices[n+1],vertices[n+2]+.014,.013,.009,.005)}
const arms=[];
for(const side of [-1,1]){const arm=new T.Group();arm.position.set(side*.42,1.47,0);person.add(arm);arms.push(arm);ell(steel,0,0,0,.14,.14,.14,arm);tube([0,-.02,0],[side*.11,-.42,.02],.12,.085,ceramic,arm);ell(dark,side*.11,-.43,.02,.085,.085,.085,arm);tube([side*.11,-.43,.02],[-side*.12,-.66,.28],.083,.054,ceramic,arm);ell(ceramic,-side*.17,-.68,.31,.09,.047,.07,arm);for(let i=0;i<4;i++){const x=-side*.18+(i-1.5)*.035;ell(ceramic,x,-.73,.34,.017,.047,.017,arm)}const bracelet=torus(gold,-side*.10,-.65,.27,.064,.012,arm);bracelet.rotation.y=side*.8;bracelet.rotation.x=.7}
const head=new T.Group();head.position.set(0,1.85,.015);person.add(head);
ell(skin,0,.27,0,.285,.36,.238,head,64);ell(skin,0,.10,.018,.245,.24,.21,head,48);ell(skin,0,-.02,.08,.175,.125,.15,head,48);
ell(hair,0,.43,-.035,.302,.245,.245,head,48);ell(hair,0,.26,-.115,.286,.35,.17,head);ell(hair,0,.35,-.24,.155,.16,.14,head);
for(const side of [-1,1]){ell(steel,side*.275,.23,-.005,.047,.10,.065,head);ell(skin,side*.283,.23,.025,.034,.065,.036,head);const ear=torus(gold,side*.287,.125,.022,.038,.011,head);ell(gold,side*.287,.071,.023,.027,.035,.018,head);ell(skin,side*.155,.19,.182,.096,.087,.053,head)}
const eyes=[];for(const side of [-1,1]){const x=side*.111;const socket=ell(dark,x,.29,.206,.087,.045,.030,head);const eye=new T.Group();eye.position.set(x,.292,.233);head.add(eye);eyes.push(eye);ell(white,0,0,0,.077,.034,.026,eye);ell(iris,0,0,.024,.026,.026,.009,eye);ell(pupil,0,0,.032,.012,.014,.006,eye);ell(white,.010,.010,.037,.006,.006,.003,eye);
const browPts=[new T.Vector3(x-.07,.352,.211),new T.Vector3(x,.368,.238),new T.Vector3(x+.065,.354,.213)];mesh(new T.TubeGeometry(new T.CatmullRomCurve3(browPts),22,.011,8,false),hair,0,0,0,head)}
ell(skin,0,.225,.238,.037,.088,.045,head);ell(skin,0,.167,.266,.050,.033,.041,head);for(const side of [-1,1])ell(skin,side*.035,.154,.243,.024,.019,.025,head);
const mouth=ell(lips,0,.087,.226,.075,.018,.017,head);ell(lips,0,.069,.226,.061,.015,.016,head);ell(dark,0,.082,.242,.052,.004,.005,head);ell(skin,0,.015,.179,.080,.056,.054,head);
ell(mat(0x9f3c35,.04,.5),0,.37,.227,.012,.018,.008,head);for(const side of [-1,1]){const pts=[new T.Vector3(side*.225,.33,.17),new T.Vector3(side*.243,.22,.16),new T.Vector3(side*.202,.086,.16)];mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),28,.005,8,false),steel,0,0,0,head)}
let frame=0;const reduced=matchMedia("(prefers-reduced-motion: reduce)");
function paint(now){frame=0;if(!visible||document.hidden||anchor.hidden||p.data||anchor.classList.contains("flight"))return;const box=host.getBoundingClientRect();if(!box.width||!box.height)return;renderer.domElement.hidden=false;host.classList.add("loaded");if(renderer.domElement.width!==Math.round(box.width*renderer.getPixelRatio())||renderer.domElement.height!==Math.round(box.height*renderer.getPixelRatio())){renderer.setSize(box.width,box.height,false);camera.aspect=box.width/box.height;camera.updateProjectionMatrix()}
const still=p.motion||reduced.matches,t=still?0:now/1000;person.rotation.y=Math.sin(t*.44)*.13;head.rotation.y=Math.sin(t*.65)*.09;head.rotation.z=Math.sin(t*.52)*.035;arms[1].rotation.z=Math.sin(t*.6)*.08;const blink=t%5.6;for(const eye of eyes)eye.scale.y=!still&&blink>5.35&&blink<5.51?.07:1;mouth.scale.y=anchor.classList.contains("speaking")?(.015+.012*Math.abs(Math.sin(t*13))):.018;renderer.render(scene,camera);if(!still)frame=requestAnimationFrame(paint)}
draw=()=>{if(frame)cancelAnimationFrame(frame);frame=0;if(!p.data&&visible&&!anchor.hidden&&!anchor.classList.contains("flight"))frame=requestAnimationFrame(paint)};
new ResizeObserver(draw).observe(host);new MutationObserver(draw).observe(anchor,{attributes:true,attributeFilter:["class","hidden"]});document.addEventListener("visibilitychange",draw);reduced.addEventListener?.("change",draw);renderer.domElement.addEventListener("webglcontextlost",ev=>{ev.preventDefault();if(frame)cancelAnimationFrame(frame);host.classList.remove("loaded");renderer.domElement.hidden=true;draw=null});draw();
}
})();
