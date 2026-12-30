/* Cinematic 3D prototype. The project model is imported from its original
   Bedrock geometry; the environment is an original procedural diorama. */
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const world = document.querySelector(".world");
  const canvas = document.getElementById("scene");
  const loading = document.getElementById("loading");
  const fallbackNote = document.getElementById("webgl-note");
  const progressBar = document.getElementById("progress-bar");
  const sectionEls = [...document.querySelectorAll(".chapter")];
  const stageButtons = [...document.querySelectorAll(".chapter-nav button")];
  const slides = [
    {kicker:"The project",title:"A playable magical instrument",copy:"An add-on that gives players a playable ocarina and ties musical interaction to magical gameplay abilities."},
    {kicker:"My contribution",title:"From idea to implementation",copy:"I built the project independently, working across gameplay logic, custom mechanics, interactive content, development and testing."},
    {kicker:"Published project",title:"Mystical Ocarina",copy:"Published on CurseForge as an independent Neon Sprout Studios release. Explore the add-on and watch the official trailer."}
  ];
  let slide = 0;
  const tabs = [...document.querySelectorAll(".case-tab")];
  function updateSlide(index) {
    slide = (index + slides.length) % slides.length;
    const info = slides[slide];
    document.getElementById("case-kicker").textContent = info.kicker;
    document.getElementById("case-title").textContent = info.title;
    document.getElementById("case-copy").textContent = info.copy;
    document.getElementById("case-count").textContent = String(slide+1).padStart(2,"0")+" / "+String(slides.length).padStart(2,"0");
    tabs.forEach((tab,i)=>{tab.classList.toggle("selected", i===slide);tab.setAttribute("aria-pressed",String(i===slide));});
  }
  tabs.forEach(tab=>tab.addEventListener("click",()=>updateSlide(Number(tab.dataset.slide))));
  document.getElementById("prev").addEventListener("click",()=>updateSlide(slide-1));
  document.getElementById("next").addEventListener("click",()=>updateSlide(slide+1));
  stageButtons.forEach(button=>button.addEventListener("click",()=>sectionEls[Number(button.dataset.stage)].scrollIntoView({behavior:reduced?"auto":"smooth"})));
  const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
  function pageProgress(){
    return clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight));
  }
  function syncUI() {
    progressBar.style.width = (pageProgress()*100)+"%";
    let active=0, distance=Infinity;
    sectionEls.forEach((section,i)=>{const b=section.getBoundingClientRect(), d=Math.abs((b.top+b.bottom)/2-innerHeight/2);if(d<distance){distance=d;active=i;}});
    stageButtons.forEach((button,i)=>{if(i===active)button.setAttribute("aria-current","step");else button.removeAttribute("aria-current");});
  }
  addEventListener("scroll",syncUI,{passive:true});
  addEventListener("resize",syncUI,{passive:true});syncUI();
  function fail(error) {
    console.warn("3D showcase unavailable:",error);
    loading.hidden=true; fallbackNote.hidden=false;
  }
  import("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js").then(start).catch(fail);

  async function start(THREE) {
    if (!window.OCARINA_ASSET) throw Error("Missing project model data");
    let renderer;
    try {renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:"high-performance"});}catch(e){fail(e);return;}
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.65));
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.42;
    renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    const scene=new THREE.Scene();scene.background=new THREE.Color(0x152922);scene.fog=new THREE.FogExp2(0x152922,0.026);
    const camera=new THREE.PerspectiveCamera(44,1,.1,135);
    const ambient=new THREE.HemisphereLight(0xe3f2c5,0x283b35,2.0);scene.add(ambient);
    const sun=new THREE.DirectionalLight(0xffe1a4,3.0);sun.position.set(-7,13,9);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
    sun.shadow.camera.left=-12;sun.shadow.camera.right=12;sun.shadow.camera.top=12;sun.shadow.camera.bottom=-12;sun.shadow.camera.near=.5;sun.shadow.camera.far=42;sun.shadow.bias=-.0004;sun.shadow.normalBias=.05;scene.add(sun);
    const rim=new THREE.DirectionalLight(0x92ebc4,1.4);rim.position.set(8,4,-10);scene.add(rim);
    const glow=new THREE.PointLight(0xcafb91,26,12,2);glow.position.set(0,4.0,1);scene.add(glow);
    const mistLight=new THREE.PointLight(0x5dc9b4,16,18,2);mistLight.position.set(-5,2,-5);scene.add(mistLight);

    // Seeded geometry keeps the ruin and grove the same on every visit.
    let seed=71293;
    const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
    const pick=array=>array[Math.floor(rand()*array.length)];
    const pixelCanvas=document.createElement("canvas");pixelCanvas.width=pixelCanvas.height=16;
    const ctx=pixelCanvas.getContext("2d");for(let y=0;y<16;y++)for(let x=0;x<16;x++){let v=190+Math.floor(rand()*66);ctx.fillStyle="rgb("+v+","+v+","+v+")";ctx.fillRect(x,y,1,1);}
    const pixelTex=new THREE.CanvasTexture(pixelCanvas);pixelTex.magFilter=THREE.NearestFilter;pixelTex.minFilter=THREE.NearestMipmapNearestFilter;pixelTex.colorSpace=THREE.SRGBColorSpace;
    const blockMaterial=new THREE.MeshStandardMaterial({map:pixelTex,roughness:1,metalness:0});
    const untextured=new THREE.MeshStandardMaterial({roughness:.85,metalness:0});
    const luminousMaterial=new THREE.MeshStandardMaterial({color:0xe1ffc3,emissive:0x9ade69,emissiveIntensity:1.4,roughness:.5});
    const cubeGeo=new THREE.BoxGeometry(1,1,1);const blocks=[],solidBlocks=[],glowing=[];
    const block=(x,y,z,sx,sy,sz,color,opts={})=>{
      const t={x,y,z,sx,sy,sz,color,rx:opts.rx||0,ry:opts.ry||0,rz:opts.rz||0};
      (opts.glow?glowing:opts.solid?solidBlocks:blocks).push(t);
    };
    const soil=[0x433d2c,0x514a34,0x3d3a2f,0x5a523a], rock=[0x5d6a61,0x718075,0x56635b,0x82877b], grass=[0x6e944d,0x7f9b58,0x4a753e,0x547a41,0x8ca15b];
    // Floating island: terraced earth silhouette, grass cap, stone foundation.
    for(let x=-8;x<=8;x++)for(let z=-7;z<=7;z++){
      const d=Math.sqrt((x/8.5)**2+(z/7.5)**2);
      if(d>1.025+rand()*.045)continue;
      const top=d>.78&&rand()>.6?-.25:0;
      block(x,top-.16,z,.99,.32,.99,pick(grass));
      block(x,top-.68,z,1, .72,1,pick(soil));
      const depth=Math.max(1,Math.floor((1-d)*3.7+rand()*1.45));
      for(let j=0;j<depth;j++)block(x,top-1.55-j*.85,z,.98,.85,.98,pick(rock));
    }
    // A raised stone platform, recessed tiles, stepped base and inlaid accents.
    const stones=[0x9b9c88,0xa9ad94,0x838b7e,0x929a86],moss=[0x566f48,0x73815b,0x85906d],trim=[0x9c9269,0xb3a57a,0x7e7958];
    for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++){
      block(x,.12,z,.97,.23,.97,pick(stones));if((Math.abs(x)==3||Math.abs(z)==3)&&rand()>.38)block(x,.26,z,.92,.05,.92,pick(moss));
    }
    for(let i=0;i<3;i++){
      const w=5.4-i*1.02, y=.37+i*.25;block(0,y,0,w,.24,w*.86,pick(stones));
      for(const sign of [-1,1]){block(0,y+.125,sign*w*.43,w,.06,.12,pick(trim));block(sign*w/2,y+.125,0,.12,.06,w*.86,pick(trim));}
    }
    block(0,1.03,0,2.3,.26,2.3,0x8a9a85);
    block(0,1.22,0,1.92,.12,1.92,0x6c8065);
    // Glowing inset rune blocks mark the center without obscuring the model.
    for(const [x,z] of [[-1,0],[1,0],[0,-1],[0,1]])block(x,1.3,z,.2,.13,.2,0xd3f5aa,{glow:true});
    // Broken colonnade frames the shrine and creates a strong silhouette.
    for(const [x,z,h] of [[-4,-3.6,4],[4,-3.6,4.7],[-4,3.2,2.6],[4,3.2,1.7],[-1.6,-4.6,3.6],[1.6,-4.6,3.8]]){
      block(x,.22,z,1.25,.44,1.25,pick(stones));
      block(x,.53,z,1.06,.19,1.06,pick(trim));
      for(let y=.88;y<h;y+=.63){block(x,y,z,.82,.61,.82,pick(stones));if(rand()>.5)block(x+.43,y,z,.08,.19,.36,pick(moss));}
      block(x,h+.05,z,1.01,.21,1.01,pick(stones));
      if(h>3.5){block(x,h+.22,z,1.18,.13,1.18,pick(trim));block(x,h+.36,z,.8,.16,.8,pick(moss));}
    }
    block(0,4.28,-4.6,4.4,.55,.82,pick(stones));block(0,4.63,-4.6,3.1,.14,.92,pick(trim));
    // Original voxel foliage, roots, moss and little light crystals.
    function tree(x,z,h,variant=0) {
      const bark=[0x56422c,0x725a3d,0x493a2e];
      for(let i=0;i<h;i++)block(x,.45+i*.72,z,.62,.72,.63,pick(bark));
      const leaf=variant?[0x3e7047,0x54864d,0x6f9754]:[0x47754d,0x5b8d50,0x7b9c5c];
      const y=.7+h*.72;
      for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++){
        const d=Math.abs(dx)+Math.abs(dz);if(d>3||rand()<.17)continue;
        block(x+dx*.65,y+(d<2?.38:0)+rand()*.35,z+dz*.65,.7,.68,.7,pick(leaf));
      }
      for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++)if(rand()>.16)block(x+dx*.65,y+.94,z+dz*.65,.75,.65,.75,pick(leaf));
    }
    tree(-5.7,-2.4,5);tree(5.7,-2.9,6,1);tree(-4.9,4.2,3,1);tree(5,3.5,4);tree(-1.5,-6.1,5,1);
    for(let i=0;i<60;i++){
      const x=(rand()-.5)*14,z=(rand()-.5)*12;
      if(Math.hypot(x,z)>7||Math.abs(x)<3.6&&Math.abs(z)<3.6)continue;
      const h=.16+rand()*.28;block(x,h/2,z,.09,h,.09,pick(grass));
      if(rand()<.28){block(x,h+.08,z,.17,.15,.17,pick([0xd6c67c,0xea9b58,0xf1d4b2]),{solid:true});}
    }
    for(const [x,z] of [[-3.2,4.3],[3.5,4.2],[-5.1,1.2],[5.2,.9],[-2.3,-3.3],[2.2,-3.2]]){
      block(x,.25,z,.68,.5,.68,0x576963);
      block(x,.64,z,.26,.69,.26,0xc6f3a3,{ry:.785,rz:(rand()-.5)*.18,glow:true});
      block(x+.27,.35,z+.1,.16,.36,.16,0xc2e3a6,{rz:.25,glow:true});
    }
    // Background floating fragments create parallax and depth.
    for(let j=0;j<16;j++){
      const a=rand()*Math.PI*2,r=14+rand()*19,x=Math.cos(a)*r,z=Math.sin(a)*r,y=-3.5-rand()*6;
      for(let i=0;i<5;i++)block(x+(rand()-.5)*2.1,y-(rand()*1.5),z+(rand()-.5)*2.1,.9+rand(),.6+rand()*1.6,.9+rand(),pick(rock));
    }
    const dummy=new THREE.Object3D(), col=new THREE.Color();
    function instanced(arr,material,shadow=true){if(!arr.length)return;const mesh=new THREE.InstancedMesh(cubeGeo,material,arr.length);arr.forEach((b,i)=>{dummy.position.set(b.x,b.y,b.z);dummy.rotation.set(b.rx,b.ry,b.rz);dummy.scale.set(b.sx,b.sy,b.sz);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);mesh.setColorAt(i,col.setHex(b.color));});mesh.castShadow=shadow;mesh.receiveShadow=shadow;mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true;scene.add(mesh);return mesh;}
    instanced(blocks,blockMaterial);instanced(solidBlocks,untextured);instanced(glowing,luminousMaterial,false);

    // Convert the original project's 54 cuboids and Bedrock box UVs into a single
    // shaded Three.js mesh. No reconstructed or replacement ocarina geometry.
    const asset=window.OCARINA_ASSET;
    const geometry=asset.geometry, desc=geometry.description;
    const cubes=geometry.bones.flatMap(b=>b.cubes||[]);
    const min=new THREE.Vector3(Infinity,Infinity,Infinity),max=new THREE.Vector3(-Infinity,-Infinity,-Infinity);
    for(const cube of cubes){min.min(new THREE.Vector3(...cube.origin));max.max(new THREE.Vector3(...cube.origin).add(new THREE.Vector3(...cube.size)));}
    const center=min.clone().add(max).multiplyScalar(.5), parts={positions:[],normals:[],uvs:[]};
    for(const cube of cubes){
      const [w,h,d]=cube.size,[u,v]=cube.uv,[x,y,z]=cube.origin;
      const g=new THREE.BoxGeometry(w,h,d);
      // BoxGeometry face order: east, west, up, down, south, north.
      // Bedrock uses an unfolded pixel atlas for cuboids.
      const rects=[[u+d+w,v+d,d,h],[u,v+d,d,h],[u+d,v,w,d],[u+d+w,v,w,d],[u+d,v+d,w,h],[u+2*d+w,v+d,w,h]];
      const uv=g.attributes.uv;
      rects.forEach(([px,py,pw,ph],face)=>{for(let j=0;j<4;j++){const i=face*4+j;const a=uv.getX(i),b=uv.getY(i);uv.setXY(i,(px+a*pw)/desc.texture_width,1-(py+(1-b)*ph)/desc.texture_height);}});
      g.translate(x+w/2-center.x,y+h/2-center.y,z+d/2-center.z);
      const n=g.toNonIndexed();
      parts.positions.push(...n.attributes.position.array);parts.normals.push(...n.attributes.normal.array);parts.uvs.push(...n.attributes.uv.array);
      g.dispose();n.dispose();
    }
    const modelGeo=new THREE.BufferGeometry();
    modelGeo.setAttribute("position",new THREE.Float32BufferAttribute(parts.positions,3));
    modelGeo.setAttribute("normal",new THREE.Float32BufferAttribute(parts.normals,3));
    modelGeo.setAttribute("uv",new THREE.Float32BufferAttribute(parts.uvs,2));
    modelGeo.computeBoundingSphere();
    const texture=await new THREE.TextureLoader().loadAsync(asset.texture);
    texture.magFilter=THREE.NearestFilter;texture.minFilter=THREE.NearestMipmapNearestFilter;
    texture.colorSpace=THREE.SRGBColorSpace;
    const modelMaterial=new THREE.MeshStandardMaterial({map:texture,roughness:.65,metalness:.03,alphaTest:.2});
    const instrument=new THREE.Mesh(modelGeo,modelMaterial);
    instrument.scale.setScalar(.34);instrument.castShadow=true;instrument.receiveShadow=true;
    const artifact=new THREE.Group();artifact.add(instrument);artifact.position.set(0,3.75,0);scene.add(artifact);

    // Animated, soft fireflies; a local circular aura around the artifact.
    const points=[], colors=[], orbitPoints=[];
    for(let i=0;i<180;i++){
      const angle=rand()*Math.PI*2,r=1.3+rand()*10;
      points.push(Math.cos(angle)*r,rand()*6.5-.4,Math.sin(angle)*r);
      const c=new THREE.Color(pick([0xd9fcae,0x9bcba4,0xfcdd9f]));colors.push(c.r,c.g,c.b);
    }
    const pGeo=new THREE.BufferGeometry();pGeo.setAttribute("position",new THREE.Float32BufferAttribute(points,3));pGeo.setAttribute("color",new THREE.Float32BufferAttribute(colors,3));
    const pMat=new THREE.PointsMaterial({size:.095,vertexColors:true,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false});
    const particles=new THREE.Points(pGeo,pMat);scene.add(particles);
    for(let i=0;i<48;i++){const a=i/48*Math.PI*2;orbitPoints.push(Math.cos(a)*3.04,Math.sin(a*.7)*.23,Math.sin(a)*3.04);}
    const oGeo=new THREE.BufferGeometry();oGeo.setAttribute("position",new THREE.Float32BufferAttribute(orbitPoints,3));
    const orbit=new THREE.Points(oGeo,new THREE.PointsMaterial({color:0xdcffb0,size:.072,transparent:true,opacity:.78,depthWrite:false,blending:THREE.AdditiveBlending}));
    orbit.position.set(0,2.05,0);scene.add(orbit);

    // Three distinct camera stops: an establishing view, a shallow orbit and
    // a close-up. Scrolling interpolates both camera position and focal point.
    const wide=[
      {p:[12.5,8.5,16.5],t:[0,2.6,0]},
      {p:[-7.8,6.6,13.2],t:[0,3.3,0]},
      {p:[4.4,5.5,10.5],t:[0,3.6,0]}
    ];
    const narrow=[
      {p:[10.1,7.4,16.8],t:[0,2.2,0]},
      {p:[-6.5,6.2,12.5],t:[0,2.3,0]},
      {p:[3.7,4.9,10.3],t:[0,2.5,0]}
    ];
    let isMobile=false;
    function resize(){isMobile=innerWidth<=650;camera.fov=isMobile?57:44;camera.aspect=innerWidth/Math.max(1,innerHeight);camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight,false);}
    addEventListener("resize",resize,{passive:true});resize();
    let current=pageProgress();
    const pointer=new THREE.Vector2(),desiredPointer=new THREE.Vector2();
    addEventListener("pointermove",event=>{desiredPointer.set((event.clientX/innerWidth-.5)*2,(event.clientY/innerHeight-.5)*2);},{passive:true});
    const pos=new THREE.Vector3(),target=new THREE.Vector3(),right=new THREE.Vector3(),direction=new THREE.Vector3(),up=new THREE.Vector3(0,1,0);
    const time0=performance.now();let firstFrame=true,stopped=false;
    canvas.addEventListener("webglcontextlost",event=>{event.preventDefault();stopped=true;world.classList.remove("ready");fail("WebGL context lost");});
    function animate(now){
      if(stopped)return;requestAnimationFrame(animate);
      if(document.hidden)return;
      const time=(now-time0)/1000;
      if(reduced){current=0;}else{current+=(pageProgress()-current)*.075;}
      pointer.lerp(desiredPointer,.045);
      const path=isMobile?narrow:wide;
      const section=Math.min(1,Math.floor(current*2)),linear=clamp(current*2-section),smooth=linear*linear*(3-2*linear);
      const a=path[section],b=path[section+1];
      pos.set(...a.p).lerp(new THREE.Vector3(...b.p),smooth);
      target.set(...a.t).lerp(new THREE.Vector3(...b.t),smooth);
      direction.copy(target).sub(pos).normalize();right.crossVectors(direction,up).normalize();
      if(!isMobile){const halfWidth=pos.distanceTo(target)*Math.tan(camera.fov*Math.PI/360)*camera.aspect;target.addScaledVector(right,-halfWidth*.42);}
      else {target.y-=.9;}
      if(!reduced){pos.addScaledVector(right,pointer.x*.34);pos.y-=pointer.y*.17;}
      camera.position.copy(pos);camera.lookAt(target);
      artifact.position.y=3.75+(reduced?0:Math.sin(time*1.5)*.17);
      artifact.rotation.y=.05+current*2.35+(reduced?0:Math.sin(time*.72)*.16);
      artifact.rotation.x=.07+(reduced?0:Math.sin(time*.9)*.08);
      artifact.rotation.z=-.09;
      particles.rotation.y=reduced?0:time*.035;
      particles.position.y=reduced?0:Math.sin(time*.46)*.16;
      orbit.rotation.y=reduced?0:time*.22;orbit.rotation.x=.14;
      glow.intensity=24+(reduced?0:Math.sin(time*1.2)*3);
      renderer.render(scene,camera);
      if(firstFrame){firstFrame=false;loading.hidden=true;world.classList.add("ready");}
    }
    requestAnimationFrame(animate);
  }
})();
