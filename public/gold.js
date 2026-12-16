(()=>{// One WebGL surface. The scroll path and manual spin have independent rotations.
const route={turn:0,pitch:0,roll:0},travel=null
const coin=document.querySelector('.obj2 .spinner'),pi=Math.PI,rot={x:-.19,y:-.43,z:-.12}
let draw=()=>{
 const angle=rot.y+route.turn,back=Math.cos(angle)<0
 const el=coin.firstChild
 el.textContent=back?'W':'18'
 el.style.transform='rotateZ('+(rot.z+route.roll)+'rad) rotateY('+(angle+(back?pi:0))+'rad)'
}
try{
 const T=THREE,renderer=new T.WebGLRenderer({alpha:true,antialias:true}),scene=new T.Scene(),cam=new T.PerspectiveCamera(34,1,.1,50)
 renderer.setPixelRatio(Math.min(1.5,devicePixelRatio))
 cam.position.z=5.3
 const group=new T.Group();scene.add(group)
 function mesh(geom,mat){let m=new T.Mesh(geom,mat);group.add(m);return m}
 const env=document.createElement('canvas');env.width=1024;env.height=512
 let g=env.getContext('2d'),grad=g.createLinearGradient(0,0,600,512)
 ;['#3d260d','#fff','#fff','#6c5c49','#ece8dc','#fff','#291e12','#fff7e8','#948e85','#faf6ef'].forEach((c,i)=>grad.addColorStop(i/9,c))
 g.fillStyle=grad;g.fillRect(0,0,1024,512)
 const map=new T.CanvasTexture(env);map.mapping=T.EquirectangularReflectionMapping;map.colorSpace=T.SRGBColorSpace;scene.environment=map
 const gold=new T.MeshStandardMaterial({color:0xf0a02c,metalness:.86,roughness:.24,envMapIntensity:1.35})
 const edge=mesh(new T.CylinderGeometry(1.29,1.29,.22,160),gold);edge.rotation.x=pi/2
 const ridges=new T.InstancedMesh(new T.BoxGeometry(.033,.024,.202),gold,180)
 for(let j=0;j<180;j++){let a=j*pi/90;ridges.setMatrixAt(j,new T.Matrix4().makeRotationZ(a).setPosition(1.29*Math.cos(a),1.29*Math.sin(a),0))}
 group.add(ridges)
 for(let side of [1,-1]){
 const cv=document.createElement('canvas');cv.width=cv.height=1024
 const c=cv.getContext('2d');c.fillStyle='#e3ab48';c.fillRect(0,0,1024,1024);c.translate(512,512)
 c.textAlign='center';c.textBaseline='middle'
 for(let j=0;j<140;j++){c.fillStyle='#ffde89';c.fillRect(-3,-476,6,21);c.rotate(pi/70)}
 c.strokeStyle='#ffda82';c.lineWidth=5
 for(let r of [330,340,447]){c.beginPath();c.arc(0,0,r,0,pi*2);c.stroke()}
 function engrave(s,x,y){
 c.fillStyle='#995014';c.fillText(s,x+5,y+7);c.fillStyle='#fff1a1';c.fillText(s,x-3,y-4);c.fillStyle='#ffd576';c.fillText(s,x,y)}
 c.font='bold 53px Arial'
 let label='WEALTHZZ   ✦   EVERY BLESSING   ✦   '
 ;[...label].forEach((v,i)=>{c.save();c.rotate((i-3.5)*2*pi/label.length);engrave(v,0,-393);c.restore()})
 c.font=side===1?'bold 450px Arial':'bold 510px Arial';engrave(side===1?'18':'W',0,14)
 const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace
 const face=mesh(new T.CircleGeometry(1.26,160),new T.MeshStandardMaterial({map:tex,metalness:.68,roughness:.37,bumpMap:tex,bumpScale:.025,envMapIntensity:.95}))
 face.position.z=side*.114;face.rotation.y=side===1?0:pi
 mesh(new T.TorusGeometry(1.262,.039,16,160),gold).position.z=side*.10
 }
 const light=new T.DirectionalLight(0xfff3e3,1.5);light.position.set(-4,6,5);scene.add(light,new T.AmbientLight(0xffebbe,.25))
 coin.replaceChildren(renderer.domElement);coin.style.transform="none";window.turnGold=(x,y)=>{rot.x=x*pi/180-.19;rot.y=y*pi/180-.43;draw()}
 draw=()=>{group.rotation.set(rot.x+route.pitch,rot.y+route.turn,rot.z+route.roll);renderer.render(scene,cam)}
 function size(){cam.aspect=coin.clientWidth/coin.clientHeight;cam.updateProjectionMatrix();renderer.setSize(coin.clientWidth,coin.clientHeight,false);draw()}
 size();new ResizeObserver(size).observe(coin)
}catch(e){console.warn('Using CSS coin',e.message)}



})()