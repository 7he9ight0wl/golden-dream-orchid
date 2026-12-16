import {RoomEnvironment} from './RoomEnvironment.js';
import {RoundedBoxGeometry} from './RoundedBoxGeometry.js';
import * as T from './three.module.min.js';
const S=new T.Scene,C=new T.PerspectiveCamera(72,1,.025,60),R=new T.WebGLRenderer({alpha:true,antialias:true}),E=R.domElement;
document.body.append(E);document.querySelector('#tip').remove();R.setPixelRatio(Math.min(2,devicePixelRatio));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.06;
const pm=new T.PMREMGenerator(R),env=pm.fromScene(new RoomEnvironment(R),.04).texture;pm.dispose();S.environment=env;S.environmentIntensity=.48;
const sun=new T.DirectionalLight(0xffe4b5,1.45);sun.position.set(10,6,2);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.013;sun.shadow.radius=3;const hemi=new T.HemisphereLight(0xf4f8ff,0xffe4c4,1.15);S.add(sun,hemi);
const box=new T.BoxGeometry(),mats={},walls=[],floors=[],tops=[],tags=[],barriers=[],ink=0x2e3030,w=0xfffdf3,oak=0xb79f80;
function grain(color,n,r){let data=new Uint8Array(256*256*4);for(let i=0;i<data.length;i+=4){data[i]=data[i+1]=data[i+2]=255-n*Math.random();data[i+3]=255}let map=new T.DataTexture(data,256,256);map.magFilter=T.LinearFilter;map.needsUpdate=true;return new T.MeshStandardMaterial({color,map,roughness:r})}
const loader=new T.TextureLoader();
function photoTex(src,ox,oy,rx,ry){let t=loader.load(src,()=>draw());t.colorSpace=T.SRGBColorSpace;t.offset.set(ox,oy);t.repeat.set(rx,ry);t.anisotropy=4;return t}
const stoneBump=grain(0xffffff,180,.14).map;
const stone=new T.MeshStandardMaterial({map:photoTex('granite.jpg',0,0,1,1),bumpMap:stoneBump,bumpScale:.003,roughness:.14,envMap:env,envMapIntensity:.7});
const paint=grain(0xfff6e6,11,.85),tile=grain(0xebe2d3,14,.14);
paint.envMap=env;paint.envMapIntensity=.22;tile.envMap=env;tile.envMapIntensity=.62;
const wallTileMat=new T.MeshStandardMaterial({map:photoTex('room2.jpg',.48,.48,.22,.22),bumpMap:stoneBump,bumpScale:.0015,roughness:.14,envMap:env,envMapIntensity:.6});
const kTileMat=new T.MeshStandardMaterial({map:photoTex('ktile.jpg',0,0,1,1),bumpMap:stoneBump,bumpScale:.0015,roughness:.12,envMap:env,envMapIntensity:.65});
const bathFloorMat=new T.MeshStandardMaterial({map:photoTex('bfloor.jpg',0,0,1,1),bumpMap:stoneBump,bumpScale:.0025,roughness:.24,envMap:env,envMapIntensity:.42});
const kadappaMat=new T.MeshStandardMaterial({color:0x363634,roughness:.28,envMap:env,envMapIntensity:.45});
const oakMat=new T.MeshStandardMaterial({color:oak,roughness:.45,envMap:env,envMapIntensity:.3});
const kitViewTex=photoTex('view7.jpg',0,0,1,1);
function b(x,y,z,a,h,d,m,g=box){let obj=new T.Mesh(g,m.isMaterial?m:(mats[m]??=new T.MeshStandardMaterial({color:m})));obj.position.set(x,y,z);obj.scale.set(a,h,d);obj.castShadow=obj.receiveShadow=true;S.add(obj);return obj}
const rooms=[[0,-1.15,3.65,6.75],[-3.35,3.92,3.35,1.68],[-1.52,-.21,1.52,3.38],[3.65,1.6,3.80,4.0]];
for(let [x,z,a,d] of rooms){b(x+a/2,-.092,z+d/2,a,.175,d,0x827767);let A=Math.round(a/.59),D=Math.round(d/.59);for(let j=0;j<A;j++)for(let k=0;k<D;k++)floors.push(b(x+(j+.5)*a/A,-.005,z+(k+.5)*d/D,a/A-.005,.01,d/D-.005,tile));tops.push(b(x+a/2,2.82,z+d/2,a,.04,d,w));let l=new T.PointLight(0xfff6e9,1.25,5);l.position.set(x+a/2,2.25,z+d/2);S.add(l)}
function wall(x,z,a,d){walls.push(b(x,1.4,z,a,2.8,d,paint));b(x,.052,z,a+.018,.104,d+.018,0xb5a991);barriers.push([x,z,a,d])}
const X=(x,a,c)=>wall(x,(a+c)/2,.09,c-a),Z=(z,a,c)=>wall((a+c)/2,z,c-a,.09);
X(0,-1.15,1.37);X(0,2.23,4.01);X(0,5.48,5.6);X(3.65,-1.15,3.65);X(3.65,4.59,5.6);X(7.45,1.6,5.6);Z(5.6,-3.35,1.62);Z(5.6,2.6,7.45);X(-3.35,3.92,5.6);Z(3.92,-3.35,-2.85);Z(3.92,-1.75,0);b(-2.3,.5775,3.92,1.10,1.155,.09,paint);tops.push(b(-2.3,2.50,3.92,1.10,.60,.09,paint));Z(-.21,-1.52,0);Z(3.17,-1.52,0);X(-1.52,-.21,3.17);for(let z of [1.29,2.23]){Z(z,-1.52,-1.3);Z(z,-.26,0);tops.push(b(-.78,2.47,z,1.06,.7,.1,paint))}
for(let [x,z,d] of [[0,4.745,1.47],[3.65,4.12,.94]]){for(let a of [-1,1])b(x,1.08,z+a*d/2,.14,2.16,.05,oakMat);tops.push(b(x,2.47,z,.12,.7,d+.06,paint))}
tops.push(b(0,2.47,1.80,.12,.7,.92,paint));
for(let a=0;a<2;a++)for(let j=0;j<3;j++)tops.push(b(-1.14+a*.75,2.40,.30+j*1.12,.74,.03,1.10,0xe6e1d6));
tops.push(b(2.11,2.47,5.6,.98,.7,.09,paint));
const atlas=new T.TextureLoader().load('materials.png',()=>{for(let map of maps){map.image=atlas.image;map.needsUpdate=true}draw()});
const maps=[];
function patch(x,y){let map=atlas.clone();map.colorSpace=T.SRGBColorSpace;map.repeat.set(.488,.488);map.offset.set(.006+x*.5,.006+y*.5);map.anisotropy=4;maps.push(map);return map}
const living=patch(0,1),bed=patch(1,1);
paint.map=patch(0,0);paint.color.set(0xffffff);paint.bumpMap=null;
tile.map=patch(1,0);tile.color.set(0xffffff);tile.roughness=.16;tile.bumpMap=null;
function shading(mat,isTile){
 mat.onBeforeCompile=shader=>{
 shader.uniforms.living={value:living};shader.uniforms.bed={value:bed};
 shader.vertexShader='varying vec3 wp;\n'+shader.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nwp=(modelMatrix*vec4(transformed,1.)).xyz;');
 shader.fragmentShader='varying vec3 wp;uniform sampler2D living;uniform sampler2D bed;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',(isTile?`
 vec3 rd=normalize(wp-cameraPosition);rd.y=-rd.y;
 float wz=wp.x>3.65?1.6:-1.15;
 vec3 hit=wp+rd*((wz-wp.z)/min(-.001,rd.z));
 vec2 uv=vec2((hit.x-(wp.x>3.65?3.97:.32))/(wp.x>3.65?3.16:3.01),(hit.y-.44)/1.92);
 if(rd.z<0.&&wp.x>0.&&min(uv.x,uv.y)>0.&&max(uv.x,uv.y)<1.){
 vec2 st=uv*.488+.006+vec2(wp.x>3.65?.5:0.,.5);
 vec3 glow=texture2D(living,st,1.7).rgb;
 outgoingLight=mix(outgoingLight,glow,.34);
 }
 float edge=min(min(abs(wp.x),abs(wp.x-3.65)),min(abs(wp.x-7.45),abs(wp.z-wz)));
 outgoingLight*=.78+.22*smoothstep(0.,.35,edge);`:`
 float falloff=min(wp.y,2.8-wp.y);
 outgoingLight*=.70+.30*smoothstep(.0,.52,falloff);
 float cAO=min(min(abs(wp.x),abs(wp.x-3.65)),min(abs(wp.z+1.15),abs(wp.z-5.6)));
 outgoingLight*=.82+.18*smoothstep(.0,.55,cAO);`)+'\n#include <opaque_fragment>');
 };mat.customProgramCacheKey=()=>isTile?'tile':'plaster'
}
shading(tile,true);shading(paint,false);

for(let [x,z,a] of [[0,-1.15,3.65],[3.65,1.6,3.80]]){barriers.push([x+a/2,z,a,.1]);Z(z,x,x+.32);Z(z,x+a-.32,x+a);b(x+a/2,.22,z,a-.64,.44,.1,paint);tops.push(b(x+a/2,2.58,z,a-.64,.44,.1,paint));b(x+a/2,1.4,z,a-.64,1.92,.025,new T.MeshBasicMaterial({map:x===0?living:bed})).castShadow=false;
b(x+a/2,.44,z+.05,a-.58,.046,.16,0x6e6358);
for(let dx of [x+.32,x+a-.32])b(dx,1.4,z+.02,.035,1.92,.05,ink);for(let dy of [.45,2.35])b(x+a/2,dy,z+.02,a-.62,.035,.05,ink);
let cols=x===0?3:2;for(let c=1;c<cols;c++)b(x+.32+c*(a-.64)/cols,1.4,z+.02,.03,1.92,.04,ink);
for(let r=1;r<=6;r++)b(x+a/2,.44+r*.27,z+.025,a-.64,.012,.012,ink);
let l=new T.PointLight(0xfffafa,2.1,5);l.position.set(x+a/2,1.71,z+.57);S.add(l);b(x+a/2,2.47,z+.09,1.12,.05,.052,w)}
b(-1.125,.86,5.24,2.15,.075,.62,stone);b(-.08,.41,5.24,.065,.82,.62,stone);for(let x of [-1.48,-.78])b(x,.41,5.24,.045,.82,.6,kadappaMat);
b(-2.78,1.4,5.26,1.18,2.8,.68,paint);b(-2.78,.052,4.91,1.20,.104,.02,0xb5a991);b(-2.17,1.4,5.24,.03,2.8,.64,paint);
for(let a=0;a<2;a++)for(let j=0;j<5;j++)b(-2.15,.99+j*.294,5.08+a*.32,.015,.29,.315,kTileMat);
b(-1.82,.91,5.23,.66,.04,.44,0xa0aaa6);b(-1.82,.932,5.23,.57,.01,.35,0x475256);
function tap(x,y,z){b(x,y,z,.034,.28,.034,ink);b(x,y+.14,z-.08,.034,.034,.19,ink)}
const oval=new T.SphereGeometry(.55,32,18);
const basinMat=new T.MeshStandardMaterial({color:0xf7f7f4,roughness:.14,metalness:.04,envMap:env,envMapIntensity:.45});
const basinTile=new T.MeshStandardMaterial({map:photoTex('btile.jpg',0,0,1,1),roughness:.16,envMap:env,envMapIntensity:.5});

const porcelain=new T.MeshStandardMaterial({color:0xfafaf8,roughness:.09}),steel=new T.MeshStandardMaterial({color:0x92999b,metalness:.48,roughness:.26});
function pipe(x,y,z,r,h,m,dir='y'){let o=b(x,y,z,r,h,r,m,new T.CylinderGeometry(1,1,1,28));if(dir==='x')o.rotation.z=Math.PI/2;if(dir==='z')o.rotation.x=Math.PI/2;return o}
for(let [lo,hi] of [[-.16,1.245],[2.275,3.12]]){
 for(let i=0;i<3;i++)for(let j=0;j<8;j++){
 let h=.297,y=.15+.3*j;
 for(let z of [lo+.008,hi-.008])if(z<.45||z>2.95)b(-1.23+i*.47,y,z,.468,h,.014,wallTileMat);
 for(let x of [-1.464,-.056])b(x,y,lo+(i+.5)*(hi-lo)/3,.014,h,(hi-lo)/3-.003,wallTileMat);
 }
 for(let i=0;i<5;i++)for(let j=0;j<4;j++)b(-1.32+i*.28,.005,lo+(j+.5)*(hi-lo)/4,.278,.009,(hi-lo)/4-.003,bathFloorMat);
 pipe(-1.22,.016,lo+.32,.054,.006,steel);for(let a=-2;a<=2;a++)b(-1.22+.014*a,.02,lo+.32,.006,.002,.066,ink);
}
steel.envMap=env;steel.envMapIntensity=1.65;steel.metalness=.93;steel.roughness=.15;
porcelain.envMap=env;porcelain.envMapIntensity=.65;
function round(x,y,z,a,h,d,r,m){return b(x,y,z,1,1,1,m,new RoundedBoxGeometry(a,h,d,3,r))}
function hose(coords,r,m){let curve=new T.CatmullRomCurve3(coords.map(t=>new T.Vector3(...t)));return b(0,0,0,1,1,1,m,new T.TubeGeometry(curve,42,r,12,false))}
const profile=[[.15,0],[.155,.035],[.114,.15],[.119,.21],[.167,.256],[.196,.33],[.193,.37],[.176,.386],[.143,.38],[.127,.31],[.065,.26],[0,.25]].map(([r,h])=>new T.Vector2(r,h));
b(-.78,.012,.305,1,1,1.32,porcelain,new T.LatheGeometry(profile,64));

round(-.78,.29,.09,.31,.19,.26,.04,porcelain);
for(let [y,m] of [[.405,0xd2d3cc],[.422,porcelain]]){let seat=b(-.78,y,.31,.175,.245,.175,m,new T.TorusGeometry(1,.14,16,64));seat.rotation.x=Math.PI/2}
round(-.78,.459,.31,.395,.034,.54,.017,porcelain);round(-.78,.476,.31,.33,.012,.45,.006,0xf4f5f0);
for(let x of [-.90,-.66]){pipe(x,.432,.04,.024,.066,steel,'x');round(x,.445,.045,.032,.014,.032,.004,steel)}
pipe(-.78,.50,-.036,.033,.47,porcelain);
round(-.78,.875,-.051,.439,.32,.198,.042,porcelain);
round(-.78,1.04,-.051,.449,.037,.206,.016,porcelain);
pipe(-.78,1.064,-.046,.042,.012,steel);for(let dx of [-.011,.011])b(-.78+dx,1.071,-.046,.016,.006,.024,0xd0d4d6);
pipe(-.95,.68,-.04,.018,.045,steel,'z');hose([[-.95,.68,-.01],[-.93,.74,-.03],[-.90,.78,-.05]],.007,steel);
pipe(-.43,.91,-.046,.018,.29,steel,'x');pipe(-.305,.91,-.10,.026,.117,steel,'z');
b(-.78,1.78,-.141,.60,.9,.026,ink);for(let i=0;i<7;i++)b(-.78,1.418+i*.12,-.115,.54,.11,.015,0x66797b).rotation.x=-.2;
b(-.78,1.32,-.089,.65,.036,.15,stone);
pipe(-1.389,.57,.42,.028,.15,steel,'x');pipe(-1.36,.725,.73,.024,.148,steel);
hose([[-1.32,.57,.42],[-1.30,.26,.52],[-1.28,.23,.70],[-1.36,.66,.73]],.011,steel);
round(-1.33,.811,.73,.11,.046,.046,.018,steel);
for(let x of [-1.285,-.275])for(let z of [1.29,2.23])b(x,1.08,z,.064,2.16,.12,oakMat);
round(-.78,.95,3.018,.33,.067,.088,.024,steel);
for(let x of [-.90,-.66]){pipe(x,.95,3.07,.034,.106,steel,'z');pipe(x,.95,3.10,.067,.015,steel,'z');pipe(x,1.01,3.012,.023,.11,steel);pipe(x,1.07,3.012,.015,.093,steel,'x')}
hose([[-.78,.95,3.00],[-.78,.95,2.85],[-.78,.91,2.815]],.023,steel);
pipe(-.78,2.06,2.99,.018,.245,steel,'z');pipe(-.78,2.06,3.09,.053,.026,steel,'z');pipe(-.78,2.022,2.87,.077,.055,steel);pipe(-.78,1.99,2.87,.068,.009,ink);
for(let a=0;a<16;a++)pipe(-.78+.054*Math.cos(a*.3927),1.982,2.87+.054*Math.sin(a*.3927),.003,.009,steel);
for(let a=0;a<5;a++)for(let j=0;j<5;j++)b(-2.00+a*.43,.99+j*.294,5.535,.426,.29,.018,kTileMat);
for(let a=0;a<3;a++)for(let j=0;j<4;j++)b(-1.465,.15+j*.295,1.46+a*.30,.016,.29,.295,basinTile);
round(-1.26,.81,1.76,.46,.075,.56,.032,basinMat);round(-1.45,.865,1.76,.065,.045,.54,.018,basinMat);round(-1.24,.745,1.76,.35,.12,.43,.085,basinMat);
b(-1.22,.845,1.76,.31,.015,.41,0xc6cecd,oval);pipe(-1.22,.846,1.76,.028,.006,steel);for(let a of [0,1])b(-1.22,.850,1.76,.036,.002,.005,ink).rotation.y=a*Math.PI/2;
pipe(-1.40,.852,1.59,.024,.008,steel);pipe(-1.40,.895,1.59,.014,.085,steel);
hose([[-1.40,.92,1.59],[-1.36,.96,1.59],[-1.31,.97,1.59],[-1.28,.94,1.59]],.011,steel);
pipe(-1.28,.935,1.59,.013,.014,steel);round(-1.39,.952,1.59,.042,.01,.018,.004,steel);round(-1.408,.946,1.59,.008,.006,.008,.002,0x2563eb);
for(let [x,z] of [[.07,.95],[3.576,2.4],[7.37,4.03]]){b(x,1.02,z,.025,.13,.24,w);for(let i of [-.07,0,.07])b(x,1.02,z+i,.031,.081,.044,0xdad5c9)}

hose([[-1.82,1.1,5.53],[-1.82,1.1,5.43],[-1.82,1.27,5.41],[-1.82,1.295,5.27],[-1.82,1.21,5.24]],.016,steel);
pipe(-1.82,1.1,5.513,.052,.024,steel,'z');
pipe(-1.82,.938,5.23,.032,.005,ink);
round(-.82,1.15,5.52,.17,.12,.025,.008,w);for(let dx of [-.045,0,.045])round(-.82+dx,1.15,5.505,.028,.05,.012,.003,0xdad5c9);
pipe(-1.82,1.56,5.48,.016,.11,steel,'z');pipe(-1.82,1.56,5.52,.042,.02,steel,'z');pipe(-1.82,1.53,5.43,.014,.05,steel);
tops.push(b(-1.85,2.52,5.26,.72,.56,.56,paint));pipe(.06,2.48,5.18,.11,.04,ink,'x');
hose([[-1.24,.69,1.76],[-1.24,.48,1.74],[-1.28,.22,1.69],[-1.36,.02,1.64]],.021,0xdedad0);
b(-1.36,.006,1.64,.14,.004,.14,0xdad5c9);pipe(-1.36,.012,1.64,.048,.008,w);
pipe(-1.44,.58,1.64,.024,.06,steel,'x');hose([[-1.41,.58,1.64],[-1.39,.72,1.60],[-1.40,.84,1.59]],.008,steel);
pipe(-1.44,2.08,1.76,.045,.04,w,'x');b(-1.39,2.04,1.76,.05,.05,.05,new T.MeshBasicMaterial({color:0xfffbe6}),new T.SphereGeometry(.5,16,12));
pipe(-1.05,1.72,3.10,.028,.018,steel,'z');pipe(-1.05,1.72,3.06,.009,.06,steel,'z');pipe(-1.05,1.75,3.035,.009,.04,steel);
pipe(-1.42,.95,2.35,.025,.05,steel,'x');b(-1.38,.95,2.35,.045,.045,.045,steel,new T.SphereGeometry(.5,16,12));
b(1.69,1.04,5.54,.03,.16,.02,ink);b(1.69,.90,5.54,.14,.025,.02,ink);
round(-3.29,1.12,4.28,.028,.125,.19,.012,w);
for(let [y,z] of [[1.14,4.25],[1.10,4.22],[1.10,4.28]])pipe(-3.27,y,z,.009,.017,ink,'x');
round(-3.27,1.12,4.34,.02,.042,.028,.004,0xdad5c9);
pipe(-3.22,.80,4.78,.022,.16,steel,'x');pipe(-3.29,.80,4.78,.052,.024,steel,'x');pipe(-3.15,.765,4.78,.02,.075,steel);
b(-3.00,.006,4.72,.16,.004,.16,0xdad5c9);pipe(-3.00,.012,4.72,.054,.006,steel);for(let a=-2;a<=2;a++)b(-3.00+.014*a,.016,4.72,.006,.002,.066,ink);
b(-2.3,1.68,3.92,1.06,1.04,.02,new T.MeshBasicMaterial({map:kitViewTex}));b(-2.3,1.155,3.95,1.14,.045,.18,stone);
for(let x of [-2.85,-1.75])b(x,1.68,3.92,.035,1.06,.06,ink);for(let y of [1.16,2.20])b(-2.3,y,3.92,1.12,.035,.06,ink);
for(let x of [-2.68,-2.49,-2.30,-2.11,-1.92])b(x,1.68,3.92,.012,1.02,.012,ink);
for(let y of [1.42,1.68,1.94])b(-2.3,y,3.92,1.08,.012,.012,ink);
const bronze=new T.MeshStandardMaterial({color:0x513c2a,metalness:.65,roughness:.39,envMap:env}),glowMat=new T.MeshBasicMaterial({color:0xffffff}),fans=[];
function addFan(fx,fz){
 pipe(fx,2.57,fz,.019,.4,bronze);pipe(fx,2.764,fz,.084,.065,bronze);
 let spin=new T.Group();spin.position.set(fx,2.397,fz);S.add(spin);
 const addP=(px,py,pz,sx,sy,sz,m,g=box)=>{let o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(px,py,pz);o.castShadow=true;spin.add(o);return o};
 addP(0,0,0,.256,.078,.256,bronze,new T.CylinderGeometry(.5,.5,1,24));
 addP(0,-.048,0,.188,.026,.188,bronze,new T.CylinderGeometry(.5,.5,1,24));
 for(let i=0;i<3;i++){let a=2*Math.PI*i/3;
  let b1=new T.Mesh(new RoundedBoxGeometry(.5,.013,.105,3,.006),bronze);b1.position.set(.37*Math.cos(a),0,.37*Math.sin(a));b1.rotation.y=-a;b1.castShadow=true;spin.add(b1);
  let b2=addP(.126*Math.cos(a),0,.126*Math.sin(a),.165,.016,.049,bronze);b2.rotation.y=-a}
 tops.push(spin);fans.push(spin);
}
function addTube(tx,ty,tz,dir='z'){
 round(tx,ty+.036,tz,dir==='z'?.085:1.17,.05,dir==='z'?1.17:.085,.015,w);
 pipe(tx,ty,tz,.021,1.13,glowMat,dir);
 for(let d of [-.56,.56])b(tx+(dir==='x'?d:0),ty+.009,tz+(dir==='z'?d:0),.055,.063,.04,0xb0aaa0);
}
addFan(1.82,.65);addFan(1.82,3.60);addFan(5.55,3.60);
addTube(1.82,2.731,2.15,'z');addTube(1.82,2.731,4.65,'z');addTube(5.55,2.47,1.72,'x');addTube(-1.1,2.48,5.50,'x');
for(let [lx,lz] of [[-.76,1.76],[-.76,2.70],[-.76,.54]]){let o=pipe(lx,2.38,lz,.09,.016,glowMat);tops.push(o)}
for(let [x,z] of [[.074,.95],[3.576,2.4],[7.37,4.03]])for(let i of [-.066,0,.066])round(x,.998,z+i,.04,.056,.038,.004,0xe0dbcf);
b(3.57,1.23,1.61,.13,2.46,.12,paint);b(3.57,2.42,.84,.13,.12,1.57,paint);
pipe(2.42,.965,5.516,.056,.045,steel,'z');pipe(2.362,.965,5.461,.017,.158,steel,'x');
for(let obj of S.children)if(obj.isMesh&&obj.position.y>2.25&&!walls.includes(obj)&&!tops.includes(obj))tops.push(obj);
const roomLights=[];
for(let [lx,ly,lz,li] of [[-1.3,2.3,4.7,1.45],[-.78,2.25,2.7,1.2],[-.78,2.25,.55,1.2],[-.78,2.15,1.78,1.1],[5.55,2.3,3.6,1.5],[1.82,2.45,3.7,1.1]]){let pl=new T.PointLight(0xfff5e4,li,4.8);pl.position.set(lx,ly,lz);pl.userData.base=li;S.add(pl);roomLights.push(pl)}
const doors=[],doorMeshes=[],doorMat=new T.MeshStandardMaterial({map:photoTex('door.jpg',0,0,1,1),bumpMap:stoneBump,bumpScale:.0012,roughness:.36,envMap:env,envMapIntensity:.38});
const furnishGroup=new T.Group();furnishGroup.visible=false;S.add(furnishGroup);
const fAdd=(x,y,z,a,h,d,m,g=box)=>{let o=new T.Mesh(g,m.isMaterial?m:(mats[m]??=new T.MeshStandardMaterial({color:m,roughness:.55})));o.position.set(x,y,z);o.scale.set(a,h,d);o.castShadow=o.receiveShadow=true;furnishGroup.add(o);return o};
const fRound=(x,y,z,a,h,d,r,m)=>fAdd(x,y,z,1,1,1,m,new RoundedBoxGeometry(a,h,d,3,r));
const sofaMat=new T.MeshStandardMaterial({color:0x6e7f74,roughness:.78}),woodMat=new T.MeshStandardMaterial({color:0x8c6747,roughness:.45,envMap:env,envMapIntensity:.3}),tvMat=new T.MeshStandardMaterial({color:0x111518,roughness:.18,metalness:.3,envMap:env,envMapIntensity:.8});
// Hall: Plush 3-Seater Sofa + Cushions, Coffee Table, TV Console + 49" TV, Plant
// Hall: Bigger Plush 3-Seater Sofa + Cushions, Coffee Table, TV Console + 65" TV
fRound(3.12,.18,.15,.92,.22,2.38,.05,sofaMat);
for(let dz of [-.74,0,.74]){fRound(3.05,.34,.15+dz,.84,.14,.70,.05,0x7c8e82);fRound(3.40,.56,.15+dz,.16,.46,.68,.05,0x7c8e82)}
for(let dz of [-1.06,1.06])fRound(3.12,.40,.15+dz,.86,.34,.15,.04,sofaMat);
fRound(3.07,.46,-.62,.12,.30,.30,.04,0xd4e9a8);fRound(3.07,.46,.92,.12,.30,.30,.04,0xf5efe2);
fRound(1.98,.22,.15,.64,.05,1.12,.02,woodMat);for(let dx of [-.24,.24])for(let dz of [-.46,.46])fAdd(1.98+dx,.10,.15+dz,.03,.20,.03,ink);
fRound(.24,.26,.15,.40,.40,1.85,.02,woodMat);
const tvScreen=fRound(.08,1.32,.15,.04,.88,1.55,.015,tvMat);tvScreen.userData.onToggle=()=>{let on=!tvScreen.userData.on;tvScreen.userData.on=on;tvScreen.material=on?new T.MeshStandardMaterial({color:0x38bdf8,emissive:0x1e6091,emissiveIntensity:.85,roughness:.15}):tvMat;draw()};
fRound(.42,.18,-.96,.22,.36,.22,0xb87a56,new T.CylinderGeometry(.5,.38,1,20));fAdd(.42,.52,-.96,.32,.42,.32,0x3a6b47,new T.SphereGeometry(.5,16,12));
fRound(.06,1.55,3.12,.03,.76,.56,.01,0x2b241d);fRound(.07,1.55,3.12,.02,.66,.46,.005,0xf5efe2);fRound(.075,1.62,3.12,.015,.28,.24,.005,0x3a6b47);
// Bedroom: Bigger King Bed flush against right wall (x=7.40), Wardrobe in corner
fRound(6.30,.22,3.10,2.20,.28,1.95,.04,woodMat);fRound(6.30,.42,3.10,2.12,.18,1.86,.04,0xf4f1ea);
fRound(7.35,.68,3.10,.08,.82,1.95,.03,woodMat);for(let dz of [-.45,.45])fRound(7.14,.55,3.10+dz,.30,.12,.58,.03,0xffffff);
fRound(5.96,.44,3.10,1.42,.16,1.84,.03,0x6e7f74);
fRound(7.08,1.05,4.90,.58,2.08,1.15,.02,woodMat);fRound(6.78,1.05,4.90,.02,1.96,1.08,.01,0xdccbb5);
// Bedroom PC Desk + Monitor + Chair (near window corner)
fRound(4.35,.74,2.05,1.12,.04,.55,.015,woodMat);for(let dx of [-.50,.50])for(let dz of [-.22,.22])fAdd(4.35+dx,.36,2.05+dz,.03,.72,.03,ink);
fRound(4.35,1.04,1.88,.62,.36,.03,.01,tvMat);fAdd(4.35,.82,1.88,.06,.14,.04,ink);fRound(4.35,.77,2.08,.36,.015,.13,.005,ink);
fRound(4.35,.45,2.52,.44,.06,.44,.02,sofaMat);fRound(4.35,.72,2.72,.42,.46,.05,.02,sofaMat);fAdd(4.35,.22,2.52,.05,.42,.05,ink);
// Kitchen: Gas Stove + Metallic Double-Door Fridge + Under-counter Stainless Dishwasher, Drawers & Cabinets
fRound(-.85,.92,5.24,.62,.05,.44,.015,0x1a1d20);for(let dx of [-.16,.16])fAdd(-.85+dx,.95,5.24,.14,.02,.14,steel,new T.CylinderGeometry(.5,.5,1,20));
const fridgeMat=new T.MeshStandardMaterial({color:0xcbd2d6,metalness:.55,roughness:.22,envMap:env,envMapIntensity:.8});
const fridgeBody=fRound(-1.10,.88,4.28,.72,1.72,.66,.03,fridgeMat);fridgeBody.userData.onToggle=()=>{let on=!fridgeBody.userData.on;fridgeBody.userData.on=on;fridgeBody.material=new T.MeshStandardMaterial({color:on?0xe8f4f8:0xcbd2d6,emissive:on?0x1e3a44:0x000000,metalness:.55,roughness:.22,envMap:env});draw()};
fAdd(-1.10,1.26,4.62,.68,.015,.02,ink);fAdd(-.80,1.46,4.62,.018,.26,.02,steel);fAdd(-.80,.90,4.62,.018,.38,.02,steel);fRound(-1.26,1.18,4.61,.16,.24,.02,.01,0x1f2428);
fRound(-1.83,.41,5.22,.60,.78,.54,.02,fridgeMat);fRound(-1.83,.72,4.94,.56,.12,.02,.01,0x2a3034);fRound(-1.83,.62,4.94,.36,.02,.03,.005,steel);
for(let dy of [.22,.56])fRound(-1.13,dy,5.22,.62,.32,.54,.015,0xe6dfd3),fRound(-1.13,dy+.08,4.94,.22,.018,.025,.005,steel);
fRound(-.43,.41,5.22,.62,.78,.54,.015,0xe6dfd3);for(let dx of [-.14,.14])fRound(-.43+dx,.41,4.94,.29,.74,.02,.01,0xf0eae0),fRound(-.43+dx*0.3,.52,4.92,.018,.12,.025,.005,steel);
// Utility: Front-load Washing Machine tucked in deeper corner
fRound(-2.90,.43,4.55,.58,.84,.60,.03,0xf2f4f5);fAdd(-2.60,.46,4.55,.03,.38,.38,0x2a3236,new T.CylinderGeometry(.5,.5,1,24));
// Washroom: Wall Geyser
fRound(-1.32,2.02,2.96,.28,.44,.26,.06,0xf4f5f2);
tops.push(b(2.11,1.4,5.6,.98,2.8,.09,doorMat));
function makeDoor(hx,hz,len,dir,rotOpen,roomName){
 let g=new T.Group();g.position.set(hx,0,hz);S.add(g);
 let leaf=new T.Mesh(box,doorMat);leaf.castShadow=leaf.receiveShadow=true;
 if(dir==='z'){leaf.scale.set(.04,2.12,len);leaf.position.set(0,1.06,-len/2)}
 else{leaf.scale.set(len,2.12,.04);leaf.position.set(len/2,1.06,0)}
 g.add(leaf);
 let d={group:g,open:false,rotOpen,roomName,anim:0};
 const addPart=(px,py,pz,sx,sy,sz,m,geo=box)=>{let o=new T.Mesh(geo,m);o.scale.set(sx,sy,sz);o.position.set(px,py,pz);o.userData.door=d;g.add(o);doorMeshes.push(o);return o};
 leaf.userData.door=d;doorMeshes.push(leaf);
 if(dir==='z'){
  for(let s of [-.032,.032])addPart(s,.96,-len+.11,.025,.045,.11,steel);
  for(let s of [-.022,.022]){addPart(s,.96,-len+.08,.01,.14,.04,steel);addPart(s,.89,-len+.08,.012,.032,.022,ink)}
  addPart(.028,1.42,-len+.09,.018,.14,.025,steel);addPart(.034,1.42,-len+.13,.014,.02,.06,steel);
 }else{
  for(let s of [-.04,.04])addPart(len-.11,.96,s,.048,.048,.048,steel,new T.SphereGeometry(.5,16,12));
  for(let s of [-.025,.025]){addPart(len-.11,.96,s,.035,.035,.02,steel);addPart(len-.11,.89,s,.024,.028,.014,ink)}
  let ls=roomName==='Toilet'?-.028:.028;
  addPart(len-.10,1.34,ls,.024,.12,.016,steel);addPart(len-.07,1.34,ls*1.15,.05,.018,.012,steel);
 }
 doors.push(d);return d;
}
makeDoor(3.65,4.56,.88,'z',-Math.PI/2,'Bedroom');
makeDoor(-1.26,2.23,.96,'x',-Math.PI/2,'Washroom');
makeDoor(-1.26,1.29,.96,'x',Math.PI/2,'Toilet');
function toggleDoor(d,force){
 let next=force!==undefined?force:!d.open;if(next===d.open&&force!==undefined)return;
 d.open=next;cancelAnimationFrame(d.anim);
 let from=d.group.rotation.y,to=d.open?d.rotOpen:0,start=performance.now();
 function step(now){let t=clamp((now-start)/320,0,1),u=t*t*(3-2*t);d.group.rotation.y=from+(to-from)*u;draw();if(t<1)d.anim=requestAnimationFrame(step)}
 d.anim=requestAnimationFrame(step);
}
barriers.push([-1.125,5.24,2.15,.64],[-2.60,5.26,.84,.68],[-1.33,1.82,.53,.59],[-.78,.23,.46,.81]);
const views={Layout:null,Hall:[1.82,5.3,0],Kitchen:[.55,4.45,-1.65],Basin:[.68,1.78,-1.57],Washroom:[-.78,1.66,Math.PI],Toilet:[-.78,2.03,0],Utility:[-1.45,4.45,-1.57],Bedroom:[4.75,4.95,.28]};
for(let [name,x,z] of [['Kitchen',-1.15,4.55],['Utility',-2.6,4.72],['Washroom',-.78,2.77],['Basin',-.6,1.82],['Toilet',-.78,.39],['Bedroom',5.55,3.60],['Hall',1.82,1.82],['Entry',2.11,5.78]]){
let c=document.createElement('canvas');c.width=512;c.height=116;let g=c.getContext('2d');g.fillStyle='#163e35';g.beginPath();g.roundRect(2,2,508,112,54);g.fill();g.fillStyle='white';g.font='500 55px Arial';g.textAlign='center';g.fillText(name,256,78);let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;let tag=new T.Sprite(new T.SpriteMaterial({map,depthTest:false}));tag.renderOrder=100;tag.position.set(x,1.08,z);tag.scale.set(1.44,.326,1);tag.name=name==='Entry'?'Hall':name;S.add(tag);tags.push(tag)}
const $=id=>document.getElementById(id),photo=$('photo'),stage360=$('stage360'),viewWrap=$('viewWrap'),hotspots=$('hotspots'),buttons=[],clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),ray=new T.Raycaster(),cursor=new T.Vector2();
let pos=[1.46,5.3],target=[1.25,2.9],angle=0,pitch=-.31,zoom=1,layout=false,anim,active,photoMode=false,px=50,py=50,pzoom=1;
const roomPhotos={
 Hall:{src:'panorama.png',x:50,y:50,z:1,fit:'cover',hs:[{l:'Kitchen →',x:22,y:58,to:'Kitchen'},{l:'Basin & Bath →',x:38,y:64,to:'Basin'},{l:'Bedroom →',x:78,y:60,to:'Bedroom'},{l:'3D Layout',x:50,y:84,to:'Layout'}]},
 Kitchen:{src:'Kitchen-AI.png',x:50,y:52,z:1,fit:'contain',hs:[{l:'Utility Corner →',x:68,y:64,to:'Utility'},{l:'← Hall',x:22,y:82,to:'Hall'}]},
 Utility:{src:'Kitchen-AI.png',x:68,y:56,z:1.55,fit:'cover',hs:[{l:'← Kitchen Counter',x:28,y:76,to:'Kitchen'},{l:'← Hall',x:50,y:86,to:'Hall'}]},
 Basin:{src:'room18.jpg',x:50,y:50,z:1,fit:'contain',hs:[{l:'← Toilet',x:24,y:56,to:'Toilet'},{l:'Washroom →',x:76,y:56,to:'Washroom'},{l:'↓ Hall',x:50,y:86,to:'Hall'}]},
 Washroom:{src:'room2.jpg',x:50,y:50,z:1,fit:'contain',hs:[{l:'← Back to Basin',x:28,y:82,to:'Basin'}]},
 Toilet:{src:'room0.jpg',x:50,y:50,z:1,fit:'contain',hs:[{l:'← Back to Basin',x:28,y:82,to:'Basin'}]},
 Bedroom:{src:'room10.jpg',x:50,y:50,z:1,fit:'contain',hs:[{l:'← Back to Hall',x:24,y:82,to:'Hall'},{l:'3D Layout',x:76,y:82,to:'Layout'}]}
};
function renderPhoto(){
 viewWrap.style.transform=`scale(${pzoom.toFixed(2)})`;
 photo.style.objectPosition=`${px.toFixed(1)}% ${py.toFixed(1)}%`;
}
function showRoomPhoto(k){
 let cfg=roomPhotos[k]||roomPhotos.Hall;
 viewWrap.style.opacity='0';
 setTimeout(()=>{
  photo.src=cfg.src;photo.style.objectFit=cfg.fit;
  px=cfg.x;py=cfg.y;pzoom=cfg.z;renderPhoto();
  hotspots.replaceChildren();
  cfg.hs.forEach(h=>{
   let btn=document.createElement('button');btn.className='hs';btn.textContent=h.l;
   btn.style.left=h.x+'%';btn.style.top=h.y+'%';
   btn.onclick=e=>{e.stopPropagation();select(h.to)};
   hotspots.append(btn);
  });
  viewWrap.style.opacity='1';
 },140);
}
const ring=new T.Mesh(new T.RingGeometry(.105,.15,48),new T.MeshBasicMaterial({color:0x167663,side:T.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.visible=false;S.add(ring);
function draw(){if(layout){let r=Math.max(12.8,12.1/C.aspect)*zoom;C.position.set(target[0]+r*Math.cos(pitch)*Math.sin(angle),r*Math.sin(pitch),target[1]+r*Math.cos(pitch)*Math.cos(angle));C.lookAt(target[0],.48,target[1]);C.fov=43;$('compass').style.transform=`rotate(${(90+angle*180/Math.PI).toFixed(1)}deg)`}else{let [x,z]=pos;C.position.set(x,1.43,z);C.lookAt(x+Math.sin(angle),1.43+pitch,z-Math.cos(angle));C.fov=Math.min(103,(C.aspect<1?83:65)*zoom);$('compass').style.transform=`rotate(${(90-angle*180/Math.PI).toFixed(1)}deg)`}C.updateProjectionMatrix();R.render(S,C)}
function mark(k){active=k;buttons.forEach(el=>el.setAttribute('aria-pressed',el.textContent===k));$('swap').hidden=true;$('compass').hidden=false;stage360.hidden=true;document.querySelector('footer span').textContent=layout?'Drag to orbit & tilt · Right-drag to pan · Scroll to zoom · Tap room to enter':'Tap floor to walk · Drag to turn · Pinch to zoom';}
$('compass').onclick=()=>{if(layout){angle=0;pitch=.68;target=[1.4,2.6];zoom=.82;draw()}else{angle=0;pitch=-.13;draw()}};
$('furnish').onclick=()=>{furnishGroup.visible=!furnishGroup.visible;$('furnish').setAttribute('aria-pressed',furnishGroup.visible);draw()};
const SUN_MODES={morning:{p:[10,6,2],c:0xffe4b5,i:1.45,h:1.15,e:1.08},noon:{p:[2,14,2],c:0xffffff,i:1.25,h:1.30,e:1.04},evening:{p:[-10,4,-2],c:0xffb36b,i:.95,h:.85,e:.96}};
document.querySelectorAll('#sunbar button').forEach(btn=>btn.onclick=()=>{let m=SUN_MODES[btn.dataset.t];sun.position.set(...m.p);sun.color.setHex(m.c);sun.intensity=m.i;hemi.intensity=m.h;R.toneMappingExposure=m.e;document.querySelectorAll('#sunbar button').forEach(x=>x.setAttribute('aria-pressed',x===btn));draw()});
$('swap').onclick=()=>{photoMode=!photoMode;mark(active);if(photoMode)showRoomPhoto(active);else draw()};
function select(k){cancelAnimationFrame(anim);layout=k==='Layout';if(!layout){let [x,z,a]=views[k];pos=[x,z];angle=a;pitch=k==='Toilet'?-.44:k==='Washroom'?-.346:-.13;for(let d of doors)if(d.roomName===k)toggleDoor(d,true);if(photoMode)showRoomPhoto(k)}else{target=[1.4,2.6];angle=-.45;pitch=.68}zoom=layout?.82:1;ring.visible=false;walls.forEach(m=>{m.scale.y=layout?1.85:2.8;m.position.y=m.scale.y/2});doors.forEach(d=>d.group.scale.y=layout?1.85/2.12:1);tops.forEach(m=>m.visible=!layout);tags.forEach(m=>m.visible=layout);mark(k);draw()}
const gates=[[1.42,4.36],[1.38,1.81],[.25,4.42],[-.29,4.42],[2.82,4.1],[3.55,4.1],[.31,1.81],[-.72,1.81],[-.72,.81],[-.72,2.69]];
function segment(a,b){for(let i=1;i<=66;i++)if(!safe(a[0]+(b[0]-a[0])*i/66,a[1]+(b[1]-a[1])*i/66))return false;return true}
function route(dest){
const nodes=[pos,...gates,dest],cost=nodes.map(()=>Infinity),prev=[],used=new Set();cost[0]=0;
for(let t=0;t<nodes.length;t++){let u=-1;for(let j=0;j<nodes.length;j++)if(!used.has(j)&&(u<0||cost[j]<cost[u]))u=j;
if(u<0||!isFinite(cost[u]))break;used.add(u);
nodes.forEach((v,j)=>{let d=cost[u]+Math.hypot(nodes[u][0]-v[0],nodes[u][1]-v[1]);if(d<cost[j]&&segment(nodes[u],v)){cost[j]=d;prev[j]=u}})}
let i=nodes.length-1,res=[];if(!isFinite(cost[i]))return [];while(i){res.unshift(nodes[i]);i=prev[i]}return res
}
function travel(k){
if(layout||k==='Layout'||!active||photoMode)return select(k);
for(let d of doors)if(d.roomName===k)toggleDoor(d,true);
cancelAnimationFrame(anim);let [x,z,a]=views[k],path=route([x,z]);if(!path.length)return;
let begin=performance.now(),old=angle,tilt=pitch,heading=Math.atan2(Math.sin(a-old),Math.cos(a-old)),endPitch=k==='Toilet'?-.45:k==='Washroom'?-.34:-.14;
let p=[pos,...path],lens=[0];for(let i=1;i<p.length;i++)lens.push(lens.at(-1)+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));
let total=lens.at(-1),duration=clamp(570+total*325,640,2750);mark(k);ring.visible=false;
function step(now){let t=clamp((now-begin)/duration,0,1),u=t*t*(3-2*t),d=u*total,i=1;while(i<lens.length-1&&lens[i]<d)i++;let f=(d-lens[i-1])/Math.max(.00001,lens[i]-lens[i-1]);pos=p[i].map((v,j)=>p[i-1][j]+(v-p[i-1][j])*f);angle=old+heading*u;pitch=tilt+(endPitch-tilt)*u;draw();if(t<1)anim=requestAnimationFrame(step)}
anim=requestAnimationFrame(step)}

for(let k of Object.keys(views)){let m=document.createElement('button');m.textContent=k;m.onclick=()=>travel(k);document.querySelector('nav').append(m);buttons.push(m)}
function safe(x,z){return !(x<-.18&&z<-.015)&& rooms.some(([a,c,d,e])=>x>=a&&x<=a+d&&z>=c&&z<=c+e)&&x> -3.18&&x<7.28&&z>-.97&&z<5.43&&!(x>3.65&&z<1.76)&&!barriers.some(([i,j,u,v])=>Math.abs(x-i)<u/2+.105&&Math.abs(z-j)<v/2+.105)}
function walk(x,z){cancelAnimationFrame(anim);let [u,v]=pos,dx=x-u,dz=z-v,len=Math.hypot(dx,dz);if(len<.04)return;let t=0;for(let i=1;i<=160;i++){if(!safe(u+dx*i/160,v+dz*i/160))break;t=i/160}
if(t<.01)return;ring.visible=true;ring.position.set(u+dx*t,.025,v+dz*t);
let start=performance.now(),ms=clamp(len*t*360,260,1050);
function tick(now){let f=clamp((now-start)/ms,0,1),q=t*f*f*(3-2*f);pos=[u+dx*q,v+dz*q];if(f===1){ring.visible=false;let [a,b]=pos;mark(a< -1.8&&b>3.92?'Utility':a>3.65?'Bedroom':a>=0?'Hall':b>3.92?'Kitchen':b>2.23?'Washroom':b<1.29?'Toilet':'Basin')}else anim=requestAnimationFrame(tick);draw()}anim=requestAnimationFrame(tick)}
function aim(e){cursor.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);ray.setFromCamera(cursor,C);if(layout){let hit=ray.intersectObjects(tags)[0];if(hit)return select(hit.object.name)}let dhit=ray.intersectObjects(doorMeshes)[0];if(dhit){toggleDoor(dhit.object.userData.door);return}let fhitObj=ray.intersectObjects(furnishGroup.children)[0];if(fhitObj&&fhitObj.object.userData.onToggle){fhitObj.object.userData.onToggle();return}let swHit=ray.intersectObjects(S.children.filter(o=>o.isMesh&&o.position.y>0.9&&o.position.y<1.2&&o.scale.x<.2&&o.scale.y<.2))[0];if(swHit){let on=glowMat.color.getHex()!==0xffffff;glowMat.color.setHex(on?0xffffff:0x555555);roomLights.forEach(l=>l.intensity=on?l.userData.base:0);draw();return}if(layout){let fhit=ray.intersectObjects(floors)[0];if(fhit){let a=fhit.point.x,d=fhit.point.z;if(safe(a,d)){select('Hall');pos=[a,d];mark(a< -1.8&&d>3.92?'Utility':a>3.65?'Bedroom':a>=0?'Hall':d>3.92?'Kitchen':d>2.23?'Washroom':d<1.29?'Toilet':'Basin');draw()}}return}let hit=ray.intersectObjects(floors)[0];if(hit){let a=hit.point.x,d=hit.point.z;if(safe(a,d)&&!segment(pos,[a,d])){let k=a>3.65?'Bedroom':a>=0?'Hall':d>3.92?'Kitchen':d>2.23?'Washroom':d<1.29?'Toilet':'Basin';if(k!==active)return travel(k)}walk(a,d)}else walk(pos[0]+ray.ray.direction.x*1.1,pos[1]+ray.ray.direction.z*1.1)}
let pts=new Map(),origin,moved,panning=false;const dist=()=>{let [a,b]=pts.values();return Math.hypot(a.x-b.x,a.y-b.y)};
E.oncontextmenu=e=>e.preventDefault();
E.onpointerdown=e=>{cancelAnimationFrame(anim);ring.visible=false;E.setPointerCapture(e.pointerId);origin=e;moved=pts.size>0;panning=layout&&(e.button===2||e.button===1||e.shiftKey);pts.set(e.pointerId,e)};
E.onpointermove=e=>{let p=pts.get(e.pointerId);if(!p)return;let d=pts.size===2?dist():0;pts.set(e.pointerId,e);if(Math.hypot(origin.x-e.x,origin.y-e.y)>4)moved=true;if(d){zoom=clamp(zoom*d/dist(),layout?.22:.52,layout?1.45:1.32)}else if(moved){let dx=e.x-p.x,dy=e.y-p.y;if(panning&&layout){let s=.009*zoom,ca=Math.cos(angle),sa=Math.sin(angle);target=[clamp(target[0]-(dx*ca+dy*sa)*s,-3.2,7.1),clamp(target[1]-(-dx*sa+dy*ca)*s,-.95,5.8)]}else{angle-=dx*.005;pitch=clamp(pitch+dy*.005,layout?.15:-1.55,layout?1.54:1)}}draw()};
E.onpointerup=e=>{if(!moved&&!panning)aim(e);pts.delete(e.pointerId);if(!pts.size)panning=false};E.onpointercancel=e=>{pts.delete(e.pointerId);if(!pts.size)panning=false};
E.onwheel=e=>{e.preventDefault();zoom=clamp(zoom+e.deltaY*.001,layout?.22:.52,layout?1.45:1.32);draw()};
$('forward').onclick=()=>{if(layout)select('Hall');else walk(pos[0]+Math.sin(angle)*1.12,pos[1]-Math.cos(angle)*1.12)};
let pDrag=null;
stage360.onpointerdown=e=>{if(e.target.closest('.hs'))return;stage360.setPointerCapture(e.pointerId);pDrag={x:e.clientX,y:e.clientY}};
stage360.onpointermove=e=>{if(!pDrag)return;px=clamp(px-(e.clientX-pDrag.x)*.16,0,100);py=clamp(py-(e.clientY-pDrag.y)*.16,0,100);pDrag={x:e.clientX,y:e.clientY};renderPhoto()};
stage360.onpointerup=()=>{pDrag=null};stage360.onpointercancel=()=>{pDrag=null};
stage360.onwheel=e=>{e.preventDefault();pzoom=clamp(pzoom-e.deltaY*.001,1,2.4);renderPhoto()};
window.onresize=()=>{C.aspect=innerWidth/innerHeight;R.setSize(innerWidth,innerHeight);draw()};select('Hall');window.onresize();
(function spinLoop(){requestAnimationFrame(spinLoop);if(!layout&&!photoMode){fans.forEach(f=>f.rotation.y+=.035);R.render(S,C)}})();
