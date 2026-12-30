/* Cinematic scroll study using original Mystical Ocarina assets. */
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

  async function start(T) {
    const A=window.OCARINA_WORLD;
    if(!A) throw Error("Missing world assets");
    const mobile=()=>innerWidth<720;
    const renderer=new T.WebGLRenderer({canvas,antialias:!mobile(),powerPreference:"high-performance"});
    renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.03;
    renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
    let pixelRatio=Math.min(devicePixelRatio||1,mobile()?1.0:1.35);
    const camera=new T.PerspectiveCamera(43,1,.08,140);
    const exterior=new T.Scene(), sanctuary=new T.Scene();
    exterior.background=new T.Color(0x8caaa2);exterior.fog=new T.FogExp2(0x9cb7a5,.019);
    sanctuary.background=new T.Color(0x101918);sanctuary.fog=new T.FogExp2(0x1c2825,.032);
    let seed=93673; const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
    const pick=a=>a[Math.floor(rand()*a.length)];
    const loader=new T.TextureLoader();
    function prepare(tex){tex.colorSpace=T.SRGBColorSpace;tex.magFilter=T.NearestFilter;tex.minFilter=T.NearestMipmapNearestFilter;tex.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());return tex;}
    const tex={};
    await Promise.all(Object.entries(A.textures).map(async ([key,url])=>{tex[key]=prepare(await loader.loadAsync(url));}));
    // Original, deliberately distinct pixel materials for scenery not included in the add-on.
    function pixel(base,mode="speck"){
      const c=document.createElement("canvas");c.width=c.height=32;const g=c.getContext("2d");
      const colors=base.map(v=>new T.Color(v));const col=new T.Color();
      for(let y=0;y<32;y++)for(let x=0;x<32;x++){
        let k=colors[(rand()<.24?Math.floor(rand()*colors.length):0)];
        if(mode==="bark"){k=colors[Math.floor((x+Math.floor(y/7))%base.length)];}
        if(mode==="brick"&&(y===0||y===15||y===16||((x+(y<16?0:16))%32===0)))k=colors[colors.length-1];
        if(mode==="grassSide"&&y>6+Math.floor(3*Math.sin(x*.68)))k=colors[2+Math.floor(rand()*Math.max(1,colors.length-2))];
        else if(mode==="grassSide")k=colors[Math.floor(rand()*2)];
        col.copy(k).multiplyScalar(.82+rand()*.30);
        g.fillStyle=col.getStyle();g.fillRect(x,y,1,1);
      }
      return prepare(new T.CanvasTexture(c));
    }
    const mat=(map,color=0xffffff,extra={})=>new T.MeshStandardMaterial({map,color,roughness:1,metalness:0,...extra});
    const m={
      grass:mat(pixel([0x627f3c,0x77984e,0x4e7137,0x9eaa58])),
      grassSide:mat(pixel([0x6b8a44,0x567638,0x755340,0x624b35,0x9b7351],"grassSide")),
      soil:mat(pixel([0x785b40,0x624633,0x956f49,0x503a29])),
      stone:mat(pixel([0x7d8179,0x686a63,0x969b8b,0x4b514c],"brick")),
      moss:mat(pixel([0x697b50,0x798866,0x535d4d,0x464b3f],"brick")),
      temple:mat(tex.stone),note:mat(tex.note),
      bark:mat(pixel([0x624332,0x6f5135,0x3f382d,0x8b6842],"bark")),
      leaves:mat(pixel([0x405b39,0x5f7d3c,0x767e42,0x304c34])),
      foliage:mat(pixel([0x6d944f,0x85a955,0x3f713b])),
      plank:mat(pixel([0x927450,0x70553c,0xa98a5f,0x524331],"brick")),
      metal:mat(null,0x383e3d,{roughness:.6,metalness:.2}),
      candle:mat(null,0xd4c7a5),flame:mat(null,0xffdd8d,{emissive:0xffa044,emissiveIntensity:1.6}),
      flower:mat(null,0xffffff),glass:mat(null,0xffffff,{transparent:true,opacity:.68,roughness:.24,emissive:0x6b522f,emissiveIntensity:.15}),
      pedestal:mat(tex.pedestal,0xffffff,{alphaTest:.1,roughness:.82}),
      artifact:mat(tex.ocarina,0xffffff,{roughness:.7,alphaTest:.15,emissive:0xffffff,emissiveMap:tex.ocarina,emissiveIntensity:.17}),
      alt:mat(tex.ocarinaAlt,0xffffff,{roughness:.75,alphaTest:.15,emissive:0xffffff,emissiveMap:tex.ocarinaAlt,emissiveIntensity:.17}),
      fairy:new T.MeshBasicMaterial({map:tex.fairy,alphaTest:.18,side:T.DoubleSide}),
      owl:mat(tex.owl,0xffffff,{alphaTest:.12})
    };
    m.grassBlock=[m.grassSide,m.grassSide,m.grass,m.soil,m.grassSide,m.grassSide];
    const cube=new T.BoxGeometry(1,1,1);
    function batch(scene){
      const groups=new Map(), dummy=new T.Object3D(), color=new T.Color();
      function box(key,x,y,z,sx=1,sy=1,sz=1,tint=0xffffff,ry=0,rz=0){
        if(!groups.has(key))groups.set(key,[]);groups.get(key).push([x,y,z,sx,sy,sz,tint,ry,rz]);
      }
      function flush(){
        for(const [key,list] of groups){
          const mesh=new T.InstancedMesh(cube,m[key],list.length);
          for(let i=0;i<list.length;i++){const [x,y,z,sx,sy,sz,tint,ry,rz]=list[i];dummy.position.set(x,y,z);dummy.scale.set(sx,sy,sz);dummy.rotation.set(0,ry,rz);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);mesh.setColorAt(i,color.setHex(tint));}
          mesh.castShadow=!["glass","flower","flame"].includes(key);mesh.receiveShadow=key!=="flame";mesh.computeBoundingSphere();scene.add(mesh);
        }
      }
      return {box,flush};
    }
    // Convert the add-on's native Bedrock cube model, UV atlas and bone transforms.
    function model(g,material,scale,center=false){
      const pos=[],nor=[],uvs=[],desc=g.description;const boneMap=new Map(g.bones.map(b=>[b.name,b]));
      function rotate(geo,p,r){if(!r)return;const [x,y,z]=p||[0,0,0];geo.translate(-x,-y,-z);geo.rotateX(r[0]*Math.PI/180);geo.rotateY(r[1]*Math.PI/180);geo.rotateZ(r[2]*Math.PI/180);geo.translate(x,y,z);}
      for(const bone of g.bones)for(const c of bone.cubes||[]){
        const [w,h,d]=c.size,[x,y,z]=c.origin,inf=c.inflate||0;
        const b=new T.BoxGeometry(Math.max(.002,w+2*inf),Math.max(.002,h+2*inf),Math.max(.002,d+2*inf));
        const uv=b.attributes.uv;const faces=["east","west","up","down","south","north"];
        let rects;
        if(Array.isArray(c.uv)){const [u,v]=c.uv;rects=[[u+d+w,v+d,d,h],[u,v+d,d,h],[u+d,v,w,d],[u+d+w,v,w,d],[u+d,v+d,w,h],[u+2*d+w,v+d,w,h]];}
        else rects=faces.map(name=>{const r=c.uv&&c.uv[name];return r?[...r.uv,...(r.uv_size||[w,h])]:null;});
        rects.forEach((r,face)=>{if(!r)return;const [px,py,pw,ph]=r;for(let j=0;j<4;j++){const k=face*4+j;let a=uv.getX(k),v=uv.getY(k);if(c.mirror||bone.mirror)a=1-a;uv.setXY(k,(px+a*pw)/desc.texture_width,1-(py+(1-v)*ph)/desc.texture_height);}});
        b.translate(x+w/2,y+h/2,z+d/2);rotate(b,c.pivot||bone.pivot,c.rotation);
        let q=bone;for(let i=0;q&&i<20;i++,q=boneMap.get(q.parent))rotate(b,q.pivot,q.rotation);
        const n=b.toNonIndexed();
        for(let face=0;face<6;face++){if(!rects[face])continue;for(let j=0;j<6;j++){const k=face*6+j;pos.push(n.attributes.position.getX(k),n.attributes.position.getY(k),n.attributes.position.getZ(k));nor.push(n.attributes.normal.getX(k),n.attributes.normal.getY(k),n.attributes.normal.getZ(k));uvs.push(n.attributes.uv.getX(k),n.attributes.uv.getY(k));}}
        b.dispose();n.dispose();
      }
      const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));geo.setAttribute("normal",new T.Float32BufferAttribute(nor,3));geo.setAttribute("uv",new T.Float32BufferAttribute(uvs,2));if(center)geo.center();geo.computeBoundingSphere();
      const mesh=new T.Mesh(geo,material);mesh.scale.setScalar(scale);mesh.castShadow=true;mesh.receiveShadow=true;return mesh;
    }
    function lights(scene,outside){
      scene.add(new T.HemisphereLight(outside?0xffe5c0:0xb6cfca,outside?0x425640:0x33372c,outside?1.1:0.67));
      const key=new T.DirectionalLight(outside?0xffd6a0:0xf8db9c,outside?2.3:1.7);
      key.position.set(outside?-15:-4,outside?24:7,outside?-20:4);key.target.position.set(0,outside?3:1,0);key.castShadow=true;
      key.shadow.mapSize.set(mobile()?768:1536,mobile()?768:1536);
      const radius=outside?25:9;Object.assign(key.shadow.camera,{left:-radius,right:radius,top:radius,bottom:-radius,near:.5,far:outside?80:30});key.shadow.bias=-.0003;key.shadow.normalBias=.035;key.shadow.radius=2.2;scene.add(key,key.target);
      const fill=new T.DirectionalLight(outside?0xb7e7f4:0x79bcbd,outside?.68:.9);fill.position.set(7,7,11);scene.add(fill);
      if(!outside){const warm=new T.PointLight(0xffb95b,8,13,2);warm.position.set(-1,3,-3);scene.add(warm);}
    }
    lights(exterior,true);lights(sanctuary,false);
    // Background sky uses a single shader, with warm sun and atmospheric haze, no postprocessing.
    const sky=new T.Mesh(new T.SphereGeometry(100,24,12),new T.ShaderMaterial({
      side:T.BackSide,depthWrite:false,fog:false,uniforms:{sunDir:{value:new T.Vector3(-.36,.43,-.82).normalize()}},
      vertexShader:"varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader:"varying vec3 vP;uniform vec3 sunDir;void main(){vec3 d=normalize(vP);float h=max(d.y,0.);float s=max(dot(d,sunDir),0.);vec3 c=mix(vec3(.72,.78,.64),vec3(.19,.37,.49),pow(h,.68));c+=vec3(.25,.14,.04)*pow(s,12.);c+=vec3(1.0,.74,.38)*smoothstep(.9982,.9991,s);gl_FragColor=vec4(c,1.);}"
    }));sky.renderOrder=-10;exterior.add(sky);
    const ext=batch(exterior), sub=batch(sanctuary);
    const grassTints=[0xffffff,0xe1e8b1,0xc9d5aa,0xe1e8ce];
    function grassTuft(B,x,y,z,flower=false){
      const tint=pick([0x71954a,0x91a951,0x52783d,0xb3be70]);const h=.15+rand()*.45;
      B.box("foliage",x-.08,y+h/2,z,.055,h,.08,tint,0,-.3);
      B.box("foliage",x+.05,y+h*.42,z,.065,h*.84,.065,tint,0,.25);
      B.box("foliage",x,y+h*.55,z+.1,.055,h*1.1,.065,tint);
      if(flower){let tint=pick([0xffd16d,0xe4c1da,0xe5e9f3,0xf9a46d]);B.box("flower",x,y+h+.07,z,.16,.12,.16,tint);}
    }
    function tree(B,x,z,y,height){
      for(let i=0;i<height;i++)B.box("bark",x,y+i+.5,z,.82,1,.82,0xffffff);
      const crown=y+height;
      for(let dy=-1;dy<3;dy++){const rad=dy===2?1:dy===-1?1:2;for(let dx=-rad;dx<=rad;dx++)for(let dz=-rad;dz<=rad;dz++){if(Math.abs(dx)+Math.abs(dz)>rad*1.75||rand()<.15)continue;B.box("leaves",x+dx,crown+dy,z+dz,1,1,1,pick([0xffffff,0xc7d6a1,0xabbf8f,0xe9e7b6]));}}
    }
    // Terrain extends beyond the exact structure, with no floating-island edge.
    for(let x=-34;x<=34;x++)for(let z=-34;z<=34;z++){
      if(x>=-9&&x<=10&&z>=-9&&z<=10)continue;
      const d=Math.max(Math.abs(x),Math.abs(z));const hill=Math.max(0,(d-12)/8);
      const y=-1+Math.round(Math.sin(x*.15)*Math.cos(z*.19)*hill);
      ext.box("grassBlock",x,y-.5,z,1,1,1,pick(grassTints));
      if(d<25&&rand()<.1)grassTuft(ext,x+.2,y,z+.16,rand()<.2);
      if(d>=13&&d<31&&rand()<.017&&Math.abs(x)>7)tree(ext,x,z,y,4+Math.floor(rand()*4));
    }
    // Trees frame the real church without hiding the nave.
    for(const [x,z,y,h] of [[-11,-6,-1,8],[11,-7,-1,7],[-13,7,-1,6],[13,4,-1,7],[-9,-13,-1,6],[8,-15,-1,8]])tree(ext,x,z,y,h);
    // Render the supplied .mcstructure's visible blocks, respecting basic shapes.
    function drawBlock(B,scene,x,y,z,id,outside){
      const [n,dir,up]=A.palette[id];let ky=y+.5;
      if(n.startsWith("ocarina_pedestal")){
        const g=A.geometry.pedestal[n];if(g){const mesh=model(g,m.pedestal,1/16);mesh.position.set(x,y,z);scene.add(mesh);}return;
      }
      if(n==="dirt"||n.includes("coarse_dirt")||n==="dirt_with_roots"||n==="podzol"){if(outside&&y>=-1)B.box("soil",x,ky,z);return;}
      if(n==="grass_block"){B.box("grassBlock",x,ky,z,1,1,1,pick(grassTints));return;}
      if(n.includes("grass")||n.includes("fern")||n==="firefly_bush"){grassTuft(B,x,y,z);return;}
      if(/dandelion|cornflower|daisy|bluet|poppy/.test(n)){grassTuft(B,x,y,z,true);return;}
      if(n==="vine"){B.box("foliage",x+.44,ky,z,.07,.92,.72,0x8bb75b);return;}
      if(n.includes("glass_pane")){
        const c=n.includes("orange")?0xfc9e45:n.includes("red")?0xd84c41:n.includes("yellow")?0xf9d47c:n.includes("green")||n.includes("lime")?0x8fc979:0x7fc6e3;
        B.box("glass",x,ky,z,.93,1,.1,c);return;
      }
      if(n.includes("bars")){for(let k=-1;k<=1;k++) B.box("metal",x+k*.29,ky,z,.065,1,.08);B.box("metal",x,ky+.3,z,1,.07,.07);return;}
      if(n.includes("ladder")){B.box("plank",x-.35,ky,z-.42,.08,1,.08);B.box("plank",x+.35,ky,z-.42,.08,1,.08);for(let k=-1;k<=1;k++)B.box("plank",x,ky+k*.28,z-.42,.7,.07,.08);return;}
      if(n.includes("candle")||n.includes("lantern")){const w=n.includes("lantern")?.38:.13;B.box("metal",x,y+.06,z,w*1.4,.12,w*1.4);B.box("candle",x,y+.26,z,w,.4,w);B.box("flame",x,y+.48,z,w*.55,.13,w*.55);return;}
      const k=n.startsWith("temple_tuff")?(n.includes("ocarina")?"note":"temple"):n.includes("moss")?"moss":n.includes("spruce")?"plank":n.includes("wool")?"flower":"stone";
      if(n.includes("wall")){B.box(k,x,ky,z,.65,1,.65);return;}
      if(n.includes("stairs")){
        const angles={north:0,south:Math.PI,east:Math.PI/2,west:-Math.PI/2,0:Math.PI/2,1:-Math.PI/2,2:0,3:Math.PI};
        const a=angles[dir]||0;
        B.box(k,x,y+(up?.75:.25),z,1,.5,1,0xffffff,a);B.box(k,x+Math.sin(a)*.25,y+(up?.25:.75),z+Math.cos(a)*.25,1,.5,.5,0xffffff,a);return;
      }
      if(n.includes("slab")||n.includes("trapdoor")||n.includes("sign")){B.box(k,x,y+.13,z,.97,.25,.97);return;}
      if(n==="flower_pot"){B.box("soil",x,y+.16,z,.38,.32,.38);grassTuft(B,x,y+.32,z,true);return;}
      B.box(k,x,ky,z,1,1,1,k==="flower"?0x8f3f39:0xffffff);
    }
    A.areas[0].forEach(([x,y,z,id])=>drawBlock(ext,exterior,x,y,z,id,true));
    // Original underground room layout, cut open at the front for a cinematic camera.
    A.areas[1].forEach(([x,y,z,id])=>{const n=A.palette[id][0];if(y>0&&z>=4&&!n.startsWith("ocarina_pedestal"))return;drawBlock(sub,sanctuary,x,y,z,id,false);});
    // Recessed masonry surrounding the chamber, shadowed edge and real owl sculptures.
    for(let x=-8;x<=8;x++)for(let z=-7;z<=7;z++)if(Math.abs(x)>3||z< -5||z>3)sub.box("stone",x,-.6,z,1,1,1,0x77857b);
    for(const x of [-2.1,2.1]){const owl=model(A.geometry.owl,m.owl,1/16);owl.position.set(x,1,-3.0);owl.rotation.y=Math.PI;sanctuary.add(owl);}
    // Two authentic ocarina variants share the same actual model.
    const artifact=new T.Group(),primary=model(A.geometry.ocarina,m.artifact,.12,true),alternate=model(A.geometry.ocarina,m.alt,.12,true);
    artifact.add(primary,alternate);alternate.visible=false;artifact.position.set(0,2.35,0);sanctuary.add(artifact);
    const fairyGeo=model(A.geometry.fairy,m.fairy,.13,true);
    const fairies=[fairyGeo,fairyGeo.clone()];fairies.forEach(f=>{f.castShadow=false;sanctuary.add(f);});
    ext.flush();sub.flush();
    // One small sprite texture for glows; lightweight visual bloom, dust and fireflies.
    const glowCanvas=document.createElement("canvas");glowCanvas.width=glowCanvas.height=64;
    const GC=glowCanvas.getContext("2d"),gradient=GC.createRadialGradient(32,32,0,32,32,32);
    gradient.addColorStop(0,"rgba(255,255,255,0.95)");gradient.addColorStop(.18,"rgba(255,255,255,0.56)");gradient.addColorStop(.46,"rgba(255,255,255,0.12)");gradient.addColorStop(1,"rgba(255,255,255,0)");GC.fillStyle=gradient;GC.fillRect(0,0,64,64);
    const glowTex=new T.CanvasTexture(glowCanvas);glowTex.colorSpace=T.SRGBColorSpace;
    function glow(scene,x,y,z,size,color,opacity){
      const sprite=new T.Sprite(new T.SpriteMaterial({map:glowTex,color,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending}));
      sprite.position.set(x,y,z);sprite.scale.set(size,size,1);scene.add(sprite);return sprite;
    }
    const fairyGlows=fairies.map(()=>glow(sanctuary,0,0,0,1.9,0x8ceaf4,.6));
    const aura=glow(sanctuary,0,2.35,-.45,4.8,0x51bad0,.22);
    function dust(scene,count,range,h,color,size){
      const p=[];for(let i=0;i<count;i++)p.push((rand()-.5)*range,.7+rand()*h,(rand()-.5)*range);
      const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));
      const obj=new T.Points(g,new T.PointsMaterial({map:glowTex,color,transparent:true,opacity:.78,size,depthWrite:false,blending:T.AdditiveBlending}));scene.add(obj);return obj;
    }
    const outdoorDust=dust(exterior,85,26,9,0xffe5a3,.24),indoorDust=dust(sanctuary,60,7,5,0xc5f6e0,.14);
    // Low-cost shaft-like light from the open ceiling. No full-screen raymarch or bloom.
    const shafts=new T.Group();
    for(let i=0;i<3;i++){
      const geo=new T.ConeGeometry(.65+i*.31,8,16,1,true);
      const sm=new T.MeshBasicMaterial({color:0xffe9b3,transparent:true,opacity:.018-i*.003,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending});
      const beam=new T.Mesh(geo,sm);beam.position.set(-.45+i*.3,5,-.5);beam.rotation.z=.12;shafts.add(beam);
    }
    sanctuary.add(shafts);
    // Keep all navigation in the existing page. Camera tracks progress continuously.
    const veil=document.createElement("div");veil.className="scene-transition";world.appendChild(veil);
    const V=a=>new T.Vector3(...a);
    const outdoorPath=[{p:V([17,10,31]),t:V([0,6.5,0])},{p:V([10,6.5,19]),t:V([0,5.2,-.5])}];
    const indoorPath=[{p:V([1.9,3.2,7.1]),t:V([0,2.0,-.6])},{p:V([1.15,2.8,5.15]),t:V([0,2.15,0])},{p:V([-1.4,2.85,4.35]),t:V([0,2.35,0])}];
    const clamp01=x=>Math.max(0,Math.min(1,x));const smooth=x=>{x=clamp01(x);return x*x*(3-2*x);};
    function resize(){camera.fov=mobile()?56:43;camera.aspect=innerWidth/Math.max(1,innerHeight);camera.updateProjectionMatrix();renderer.setPixelRatio(pixelRatio);renderer.setSize(innerWidth,innerHeight,false);}
    addEventListener("resize",()=>{pixelRatio=Math.min(devicePixelRatio||1,mobile()?1:1.35);resize();},{passive:true});resize();
    const position=new T.Vector3(),target=new T.Vector3(),right=new T.Vector3(),direction=new T.Vector3(),up=new T.Vector3(0,1,0);
    const pointer=new T.Vector2(),pointerGoal=new T.Vector2();addEventListener("pointermove",e=>pointerGoal.set(e.clientX/innerWidth-.5,e.clientY/innerHeight-.5),{passive:true});
    let current=pageProgress(),first=true,stopped=false,last=0,slow=0,frameCount=0;
    canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();stopped=true;world.classList.remove("ready");fail("WebGL context lost");});
    function animate(now){
      if(stopped)return;requestAnimationFrame(animate);if(document.hidden)return;
      const interval=mobile()?32:23,dt=now-last;if(dt<interval)return;last=now;
      if(frameCount++>40&&dt>48)slow++;else slow=Math.max(0,slow-1);
      if(slow>25&&pixelRatio>.75){pixelRatio=Math.max(.75,pixelRatio*.82);resize();slow=0;}
      const goal=pageProgress();current=reduced?goal:current+(goal-current)*Math.min(.22,dt*.0034);
      pointer.lerp(pointerGoal,.08);
      const time=reduced?0:now/1000,inside=current>=.30;
      let a,b,f;
      if(!inside){[a,b]=outdoorPath;f=smooth(current/.3);}
      else {const p=clamp01((current-.3)/.7)*2;const i=Math.min(1,Math.floor(p));a=indoorPath[i];b=indoorPath[i+1];f=smooth(p-i);}
      position.copy(a.p).lerp(b.p,f);target.copy(a.t).lerp(b.t,f);
      direction.copy(target).sub(position).normalize();right.crossVectors(direction,up).normalize();
      // Reserve the left third for readable project information.
      if(!mobile()){
        const w=position.distanceTo(target)*Math.tan(camera.fov*Math.PI/360)*camera.aspect;
        target.addScaledVector(right,-w*(inside?.40:.35));
      }else target.y-=inside?.65:2.0;
      if(!reduced){position.addScaledVector(right,pointer.x*(inside?.14:.48));position.y+=pointer.y*.13;}
      camera.position.copy(position);camera.lookAt(target);
      const fade=reduced?0:Math.max(0,1-Math.abs(current-.30)/.065);
      veil.style.opacity=String(smooth(fade));
      const bob=reduced?0:Math.sin(time*1.35)*.085;
      artifact.position.y=2.35+bob;artifact.rotation.y=.2+current*2.25+(reduced?0:Math.sin(time*.45)*.16);artifact.rotation.z=-.12;
      primary.visible=slide!==2;alternate.visible=slide===2;
      fairyGlows.forEach((g,i)=>{const a=time*.55+i*Math.PI;fairies[i].position.set(Math.cos(a)*1.85,2.6+Math.sin(a*1.7)*.45,Math.sin(a)*1.2);fairies[i].rotation.y=-a;g.position.copy(fairies[i].position);});
      aura.position.y=artifact.position.y;
      if(!reduced){outdoorDust.rotation.y=time*.012;indoorDust.rotation.y=time*.035;}
      // Avoid redrawing expensive static shadow maps whenever only the camera moves.
      renderer.shadowMap.autoUpdate=false; if(inside?(frameCount%3===0||!sanctuary.userData.shadowReady):(!exterior.userData.shadowReady||first)){renderer.shadowMap.needsUpdate=true;(inside?sanctuary:exterior).userData.shadowReady=true;}
      renderer.render(inside?sanctuary:exterior,camera);
      if(first){first=false;loading.hidden=true;world.classList.add("ready");}
    }
    requestAnimationFrame(animate);
  }
})();