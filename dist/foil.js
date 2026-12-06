'use strict';

const foilArt = new Map();
function foilTexture(type,back=false) {
  const key=type.id+(back?'-back':'-front');
  if (foilArt.has(key)) return foilArt.get(key);
  const art=document.createElement('canvas');
  art.width=384; art.height=536;
  const c=art.getContext('2d');
  const tint=type.color;
  const gradient=c.createLinearGradient(0,0,384,0);
  [[0,'#172636'],[.06,'#e5f7ff'],[.13,tint],[.22,'#496a86'],[.48,'#253a53'],[.80,'#507394'],[.91,tint],[.955,'#e5f7ff'],[1,'#1d2d3d']].forEach(([at,color])=>gradient.addColorStop(at,color));
  c.fillStyle=gradient;c.fillRect(0,0,384,536);
  c.fillStyle=tint+'45'; c.fillRect(20,38,344,454);
  const shadow=c.createLinearGradient(0,35,0,503);
  shadow.addColorStop(0,'#17294182');shadow.addColorStop(.42,'#253a5533');shadow.addColorStop(1,'#071923c9');
  c.fillStyle=shadow;c.fillRect(18,36,348,463);
  c.strokeStyle=tint+'99';c.lineWidth=1;c.strokeRect(25.5,44.5,333,446);
  c.strokeStyle='#ffffff39';c.strokeRect(34.5,52.5,315,427);
  const grain=seededRandom(hashWord('foil-finishing-'+type.id));
  for(let i=0;i<3100;i++){
    const x=grain()*384,y=grain()*536;
    c.fillStyle=i%2?'#f3fbff18':'#0a142328';
    c.fillRect(x,y,.4+grain()*2,.55);
  }
  for(const y of [0,506]){
    const seal=c.createLinearGradient(0,y,0,y+30);
    [[0,'#263951'],[.10,'#f4faff'],[.23,tint],[.51,'#8194ad'],[.79,'#bdceda'],[.92,'#f3f6fa'],[1,'#304258']].forEach(([at,color])=>seal.addColorStop(at,color));
    c.fillStyle=seal;c.fillRect(0,y,384,30);
    for(let x=0;x<384;x+=5){
      const rib=23+grain()*4;
      c.fillStyle='#192b438a';c.fillRect(x,y+2,1.4,rib);
      c.fillStyle='#f9fdff8c';c.fillRect(x+1.6,y+2,1,rib);
    }
  }
  for(const x of [8,371]){
    c.fillStyle='#0f223a80';c.fillRect(x,31,5,474);
    c.fillStyle='#f6fafa80';c.fillRect(x+1,31,1,474);
  }
  c.save();
  c.translate(192,268);
  for(let i=0;i<8;i++) {
    c.strokeStyle=tint+(i%2===0?'48':'20');
    c.beginPath();c.ellipse(0,0,72+i*13,56+i*13,-.6,0,2*Math.PI);c.stroke();
  }
  for(let i=0;i<6;i++){
    const x=Math.cos(Math.PI*i/3)*111;
    const y=Math.sin(Math.PI*i/3)*111;
    c.fillStyle=tint;c.fillRect(x-2,y-2,4,4);
  }
  c.restore();
  c.fillStyle='#e2f6ff';c.font='900 62px system-ui';c.fillText('BLOCK',48,114);
  c.fillStyle=tint;c.fillRect(268,101,10,10);
  c.fillStyle='#e7f2fa';c.font='700 15px monospace';c.fillText('CREATOR ARCHIVE   /   S01',51,138);
  if (back) {
    c.fillStyle='#dbe9ee'; c.font='700 21px system-ui';c.fillText('创世纪 · 创作者档案',47,206);
    c.strokeStyle=tint;c.lineWidth=2;c.beginPath();c.moveTo(49,310);
    for(let i=0;i<24;i++)c.lineTo(49+i*12,309+Math.sin(i*6)*37/(1+i*.07));
    c.stroke();
    c.fillStyle='#e5edf2';
    for(let i=0,x=53;i<41;i++){const w=2+(i*13%5);c.fillRect(x,363,w,40);x+=w+2;}
  } else {
    const emblem=c.createRadialGradient(192,266,12,192,266,140);
    emblem.addColorStop(0,tint+'d2');
    emblem.addColorStop(.48,tint+'50');
    emblem.addColorStop(1,tint+'00');
    c.fillStyle=emblem;c.fillRect(43,131,298,292);
    const hex=Array.from({length:6},(_,i)=>{
      const a=(i*60-90)*Math.PI/180;
      return [192+93*Math.cos(a),270+93*Math.sin(a)];
    });
    function poly(points,paint,edge){
      c.beginPath();
      points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
      c.closePath();
      if(paint){c.fillStyle=paint;c.fill();}
      if(edge){c.strokeStyle=edge;c.lineWidth=2;c.stroke();}
    }
    poly(hex,'#102636f0','#f1ffffa0');
    const inside=hex.map(([x,y])=>[192+(x-192)*.91,270+(y-270)*.91]);
    poly(inside,null,tint+'af');
    function gem(x,y,r,h) {
      const top=c.createLinearGradient(x-r,y-h,x+r,y+r*.48);
      top.addColorStop(0,'#f5ffff');top.addColorStop(.27,tint);top.addColorStop(1,'#3b7496');
      const left=c.createLinearGradient(x-r,y,x,y+h);
      left.addColorStop(0,tint);left.addColorStop(1,'#183449');
      poly([[x,y-r*.75],[x+r,y-r*.19],[x,y+r*.39],[x-r,y-r*.19]],top,'#e5ffffa8');
      poly([[x-r,y-r*.19],[x,y+r*.39],[x,y+h],[x-r,y+h-r*.57]],left,tint+'ad');
      poly([[x,y+r*.39],[x+r,y-r*.19],[x+r,y+h-r*.57],[x,y+h]],'#4e779e',tint+'96');
      c.fillStyle='#f2ffff9f';c.fillRect(x-r*.18,y-r*.52,r*.12,r*.12);
    }
    const random=seededRandom(hashWord('pack-art-'+type.id));
    for(let i=0;i<62;i++){
      const x=36+random()*310,y=153+random()*252;
      const distant=Math.hypot(x-192,y-270)>96;
      if(!distant)continue;
      c.fillStyle=i%3===0?tint+'bd':'#eaffff5b';
      const size=i%7===0?3:1.5;
      c.fillRect(x,y,size,size);
    }
    const pattern=hashWord(type.id)%3;
    if(pattern===0 || type.id==='basic') {
      gem(152,277,24,30);gem(233,283,25,34);gem(191,249,45,61);
    } else if(pattern===1){
      gem(159,261,28,44);gem(222,259,32,46);gem(191,234,37,66);
    } else {
      gem(194,282,37,42);gem(165,249,27,45);gem(218,240,29,49);
    }
    c.fillStyle='#e5f9ff';
    c.font='800 15px ui-monospace,monospace';
    c.textAlign='center';
    c.fillText(type.id.toUpperCase().replace(/-/g,' / '),192,386);
    c.textAlign='start';
  }
  const strip=c.createLinearGradient(33,423,351,468);
  strip.addColorStop(0,'#d5e5ee');strip.addColorStop(.32,'#f3f7fa');strip.addColorStop(.76,tint);strip.addColorStop(1,'#d6eff5');
  c.fillStyle=strip;c.fillRect(33,423,318,45);
  c.fillStyle='#152938';c.font='800 '+(type.name.length>13?16:20)+'px system-ui';c.fillText(type.name,44,452,246);
  c.fillStyle='#1b3045';c.fillRect(291,432,49,26);
  c.fillStyle='#f4fbff';c.font='800 14px system-ui';c.fillText(type.count+' 张',298,451);
  foilArt.set(key,art);
  return art;
}
const foilThumbnails=new Map();
function packImage(type,css='foil-thumb') {
  if(!foilThumbnails.has(type.id)) foilThumbnails.set(type.id,foilTexture(type).toDataURL('image/webp',.85));
  const image=document.createElement('img');
  image.className=css;
  image.src=foilThumbnails.get(type.id);
  image.alt='';
  return image;
}

function foilSurface(u,v,face) {
  const x=u*2-1;
  const margin=Math.min(v,1-v);
  const shoulder=Math.sin(Math.PI*v);
  const pinch=.626+.051*shoulder-.023*Math.exp(-margin*30);
  const curve=Math.sin(Math.PI*v)**1.13*Math.max(0,1-x*x);
  const fold=Math.abs(x)**3*Math.sin(v*52+u*14)*.004+Math.exp(-margin*12)*Math.sin(x*13+v*23)*.010;
  const crimp=margin<.058?Math.cos(u*175)*.0055:0;
  return [x*pinch,(v-.5)*1.94+(x*x*.019+fold)*Math.cos(v*Math.PI),face*(.012+.168*curve+fold+crimp)];
}
function foilNormal(u,v,face){
  const dx=foilSurface(Math.min(1,u+.004),v,face)[2]-foilSurface(Math.max(0,u-.004),v,face)[2];
  const dy=foilSurface(u,Math.min(1,v+.004),face)[2]-foilSurface(u,Math.max(0,v-.004),face)[2];
  const normal=[-dx/.0105,-dy/.0155,1];
  return normal.map(value=>value*face/Math.hypot(...normal));
}

const sealedFoil={edge:0,direction:1,release:0};
function foilProjection(pose,time,width,height,tear) {
  const a=Math.cos(pose.pitch),b=Math.sin(pose.pitch);
  const c=Math.cos(pose.yaw),d=Math.sin(pose.yaw);
  const e=Math.cos(pose.roll),f=Math.sin(pose.roll);
  const bob=Math.sin(time*1.65)*.027;
  return (u,v,face)=>{
    let [x,y,z]=foilSurface(u,v,face);
    const across=tear.direction>0?u:1-u;
    const split=tear.edge?Math.min(1,Math.max(0,(tear.edge-across)*7)):0;
    const opening=split*split*(3-2*split);
    const seam=Math.max(0,1-Math.abs(v-.944)*11);
    const jag=(Math.sin(u*92)+Math.sin(u*159)*.48)*.0065;
    const lip=v>.9435;
    const release=tear.release**2;
    y+=opening*(seam*(lip?.133+jag:-.073+jag))+(lip?.83:-.30)*release;
    x+=tear.direction*(lip?.77:-.13)*release;
    z+=opening*seam*(lip?.019:-.014)+(lip?.29:-.25)*release;
    [y,z]=[a*y-b*z,b*y+a*z];
    [x,z]=[c*x+d*z,-d*x+c*z];
    [x,y]=[e*x-f*y,f*x+e*y+bob];
    const perspective=1/(1-z*.28);
    return [width/2+x*height*.495*perspective,height/2-y*height*.425*perspective,z];
  };
}

function createFoilRenderer(canvas) {
  const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});
  if (!gl) return null;
  const vertex=`
    precision mediump float;
    attribute vec3 aPos;
    attribute vec3 aNormal;
    attribute vec2 aUv;
    attribute float aU;
    uniform vec3 uRot;
    uniform float uAspect,uTime,uRelease,uEdge,uDirection;
    varying vec2 vUv;
    varying vec3 vNorm;
    varying float vFoil;
    vec3 rotate(vec3 p){
      float x=cos(uRot.x),y=sin(uRot.x);
      p=vec3(p.x,x*p.y-y*p.z,y*p.y+x*p.z);
      x=cos(uRot.y);y=sin(uRot.y);
      p=vec3(x*p.x+y*p.z,p.y,-y*p.x+x*p.z);
      x=cos(uRot.z);y=sin(uRot.z);
      return vec3(x*p.x-y*p.y,y*p.x+x*p.y,p.z);
    }
    void main(){
      vec3 p=aPos;
      float u=aU;
      float across=uDirection>0.?u:1.-u;
      float opening=smoothstep(0.,1.,(uEdge-across)*7.);
      float seam=max(0.,1.-abs(aUv.y-.944)*11.);
      float jag=(sin(u*92.)+sin(u*159.)*.48)*.0065;
      float release=uRelease*uRelease;
      if(aUv.y>.9435){
        p.y+=opening*seam*(.133+jag)+.83*release;
        p.x+=uDirection*.77*release;
        p.z+=opening*seam*.019+.29*release;
      }else{
        p.y+=opening*seam*(-.073+jag)-.30*release;
        p.x-=uDirection*.13*release;
        p.z-=opening*seam*.014+.25*release;
      }
      p=rotate(p);
      p.y+=sin(uTime*1.65)*.027;
      vUv=aUv;vNorm=rotate(aNormal);vFoil=p.x;
      gl_Position=vec4(p.x/uAspect*.99,p.y*.85,-p.z*.32,1.-p.z*.28);
    }`;
  const fragment=`
    precision mediump float;
    uniform sampler2D uArt;
    uniform float uTime,uRelease;
    varying vec2 vUv;
    varying vec3 vNorm;
    varying float vFoil;
    void main(){
      vec3 normal=normalize(vNorm);
      vec3 ink=texture2D(uArt,vUv).rgb;
      vec3 light=normalize(vec3(-.34+.24*sin(uTime*.7),.70,1.));
      vec3 rim=normalize(vec3(.9,-.24,.55));
      vec3 view=normalize(vec3(-vFoil*.22,0.,1.));
      float diffuse=max(0.,dot(light,normal));
      float spec=pow(max(0.,dot(normal,normalize(light+view))),25.);
      float bounce=pow(max(0.,dot(normal,normalize(rim+view))),38.);
      float strip=pow(.5+.5*sin((normal.x*.74+vFoil*.23+vUv.y*.25+sin(uTime*.62)*.29)*9.5),9.);
      float fresnel=pow(1.-abs(dot(view,normal)),2.4);
      vec3 metal=ink*(.6+diffuse*.54)+vec3(.97,.89,.76)*spec*.37+vec3(.55,.8,1.)*(bounce*.30+strip*.24+fresnel*.17);
      gl_FragColor=vec4(metal,1.-smoothstep(.28,1.,uRelease));
    }`;
  function shader(kind,source) {
    const stage=gl.createShader(kind);gl.shaderSource(stage,source);gl.compileShader(stage);
    if (!gl.getShaderParameter(stage,gl.COMPILE_STATUS)) return null;
    return stage;
  }
  const vs=shader(gl.VERTEX_SHADER,vertex), fs=shader(gl.FRAGMENT_SHADER,fragment);
  if(!vs||!fs)return null;
  const program=gl.createProgram();
  gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null;
  gl.useProgram(program);
  const attrs=['aPos','aNormal','aUv','aU'].map(key=>gl.getAttribLocation(program,key));
  const uniforms=Object.fromEntries(['uRot','uAspect','uTime','uRelease','uEdge','uDirection','uArt'].map(key=>[key,gl.getUniformLocation(program,key)]));
  const nx=36, ny=26;
  const row=y=>y<=ny-2?.943*y/(ny-2):.944+.056*(y-(ny-1));
  function point(x,v,face,normal){
    const u=x/nx;
    return [...foilSurface(u,v,face),...(normal||foilNormal(u,v,face)),face>0?u:1-u,v,u];
  }
  function mesh(face) {
    const data=[];
    const quad=(a,b,c,d)=>data.push(...a,...b,...c,...a,...c,...d);
    for(let y=0;y<ny;y++){
      const lo=row(y),hi=row(y+1);
      if(lo===.943&&hi===.944)continue;
      for(let x=0;x<nx;x++)quad(point(x,lo,face),point(x+1,lo,face),point(x+1,hi,face),point(x,hi,face));
      if(face>0)for(const side of [0,nx]){
        const normal=[side===0?-1:1,0,0];
        quad(point(side,lo,1,normal),point(side,hi,1,normal),point(side,hi,-1,normal),point(side,lo,-1,normal));
      }
    }
    if(face>0)for(const v of [0,.943,.944,1]){
      const normal=[0,(v===0||v===.944)?-1:1,0];
      for(let x=0;x<nx;x++)quad(point(x,v,1,normal),point(x+1,v,1,normal),point(x+1,v,-1,normal),point(x,v,-1,normal));
    }
    const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);
    const texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    return {buffer,texture,count:data.length/9};
  }
  const sides=[mesh(1),mesh(-1)];
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
  gl.uniform1i(uniforms.uArt,0);
  let typeId, lost=false;
  canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();lost=true;canvas.hidden=true;});
  return {
    draw(type,pose,time,tear) {
      if(lost)return;
      const scale=Math.min(devicePixelRatio||1,1.75);
      const w=Math.round(canvas.clientWidth*scale), h=Math.round(canvas.clientHeight*scale);
      if(!w||!h)return;
      if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h;}
      if(typeId!==type.id) {
        sides.forEach((side,index)=>{
          gl.bindTexture(gl.TEXTURE_2D,side.texture);
          gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,foilTexture(type,index===1));
        });
        typeId=type.id;
      }
      gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(uniforms.uAspect,w/h);
      gl.uniform3f(uniforms.uRot,pose.pitch,pose.yaw,pose.roll);
      gl.uniform1f(uniforms.uTime,time);
      gl.uniform1f(uniforms.uRelease,tear.release);
      gl.uniform1f(uniforms.uEdge,tear.edge);
      gl.uniform1f(uniforms.uDirection,tear.direction);
      for(const side of sides) {
        gl.bindTexture(gl.TEXTURE_2D,side.texture);gl.bindBuffer(gl.ARRAY_BUFFER,side.buffer);
        attrs.forEach((attr,i)=>{gl.enableVertexAttribArray(attr);gl.vertexAttribPointer(attr,[3,3,2,1][i],gl.FLOAT,false,36,[0,12,24,32][i]);});
        gl.drawArrays(gl.TRIANGLES,0,side.count);
      }
    }
  };
}

function createCanvasFoilRenderer(canvas) {
  const c=canvas.getContext('2d');
  if(!c)return null;
  let width,height,scale;
  function triangle(art,screen,uv,color) {
    const [a,b,d]=screen;
    const [[sx0,sy0],[sx1,sy1],[sx2,sy2]]=uv;
    const du=sx1-sx0,dv=sy2-sy0,hu=sx2-sx0,hv=sy1-sy0;
    const denominator=du*dv-hu*hv;
    if(Math.abs(denominator)<.0001)return;
    const rx=b[0]-a[0],ry=b[1]-a[1],qx=d[0]-a[0],qy=d[1]-a[1];
    const mx=(rx*dv-qx*hv)/denominator,my=(ry*dv-qy*hv)/denominator;
    const nx=(qx*du-rx*hu)/denominator,ny=(qy*du-ry*hu)/denominator;
    const center=[(a[0]+b[0]+d[0])/3,(a[1]+b[1]+d[1])/3];
    const padded=screen.map(([x,y])=>{
      const r=Math.hypot(x-center[0],y-center[1]) || 1;
      return [x+(x-center[0])*.37/r,y+(y-center[1])*.37/r];
    });
    c.save();c.beginPath();c.moveTo(...padded[0]);c.lineTo(...padded[1]);c.lineTo(...padded[2]);c.closePath();c.clip();
    c.transform(mx,my,nx,ny,a[0]-mx*sx0-nx*sy0,a[1]-my*sx0-ny*sy0);
    c.drawImage(art,0,0);
    if(color){c.fillStyle=color;c.fillRect(0,0,art.width,art.height);}
    c.restore();
  }
  return {
    draw(type,pose,time,tear) {
      scale=Math.min(devicePixelRatio||1,1.5);
      width=canvas.clientWidth;height=canvas.clientHeight;
      if(!width||!height)return;
      const w=Math.round(width*scale),h=Math.round(height*scale);
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
      c.setTransform(scale,0,0,scale,0,0);c.clearRect(0,0,width,height);
      c.globalAlpha=1-Math.max(0,(tear.release-.28)/.72);
      const project=foilProjection(pose,time,width,height,tear);
      const side=Math.cos(pose.yaw)>=0?1:-1;
      const art=foilTexture(type,side<0), faces=[];
      const rows=[0,.053,.22,.43,.65,.83,.943,.944,1];
      const columns=tear.edge?12:7;
      const projected=rows.map(v=>Array.from({length:columns+1},(_,x)=>project(x/columns,v,side)));
      const edge=(1-Math.abs(Math.cos(pose.yaw)))*.23;
      const lightCenter=.43+Math.sin(time*1.1+pose.yaw)*.38;
      const sheen=Array.from({length:columns},(_,x)=>{
        const light=Math.pow(1-Math.min(1,Math.abs(x/columns-lightCenter)*3),4)*.28-edge;
        if(Math.abs(light)<.015)return '';
        return light>0?`rgba(189,240,254,${light})`:`rgba(11,23,38,${-light})`;
      });
      for(let y=0;y<rows.length-1;y++) {
        if(rows[y]===.943)continue;
        const lo=rows[y],hi=rows[y+1];
        for(let x=0;x<columns;x++) {
          const u=x/columns,v=(x+1)/columns;
          const corners=[[u,lo],[v,lo],[v,hi],[u,hi]];
          const points=[projected[y][x],projected[y][x+1],projected[y+1][x+1],projected[y+1][x]];
          const uv=corners.map(([u2,v2])=>[(side>0?u2:1-u2)*art.width,(1-v2)*art.height]);
          faces.push({points,uv,color:sheen[x],depth:points.reduce((n,p)=>n+p[2],0)/4});
        }
      }
      faces.sort((a,b)=>a.depth-b.depth);
      faces.forEach(({points,uv,color})=>{
        triangle(art,[points[0],points[1],points[2]],[uv[0],uv[1],uv[2]],color);
        triangle(art,[points[0],points[2],points[3]],[uv[0],uv[2],uv[3]],color);
      });
      c.globalAlpha=1;
    }
  };
}


const foilLightSprites=new Map();
function foilLightSprite(color) {
  if(foilLightSprites.has(color))return foilLightSprites.get(color);
  const sprite=document.createElement('canvas');
  sprite.width=96;
  sprite.height=128;
  const context=sprite.getContext('2d');
  const glow=context.createRadialGradient(48,117,0,48,117,108);
  glow.addColorStop(0,'#fff');
  glow.addColorStop(.13,color);
  glow.addColorStop(.39,color+'66');
  glow.addColorStop(1,color+'00');
  context.fillStyle=glow;
  context.fillRect(0,0,96,128);
  foilLightSprites.set(color,sprite);
  return sprite;
}

function createFoilLight(canvas) {
  const context=canvas.getContext('2d');
  let active=false;
  return (pose,time,tear,color,finish)=>{
    if(!context||(!tear.edge&&!active))return null;
    const width=canvas.clientWidth,height=canvas.clientHeight;
    if(!width||!height)return null;
    const scale=Math.min(devicePixelRatio||1,1.35);
    const w=Math.round(width*scale),h=Math.round(height*scale);
    if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h;}
    context.setTransform(scale,0,0,scale,0,0);
    context.clearRect(0,0,width,height);
    active=tear.edge>0&&tear.release<.69;
    if(!active)return null;
    const project=foilProjection(pose,time,width,height,tear);
    const end=Math.min(1,tear.edge);
    const points=Array.from({length:16},(_,i)=>tear.direction>0?end*i/15:1-end*i/15);
    const upper=points.map(u=>project(u,.944,1));
    const lower=points.map(u=>project(u,.943,1));
    const middle=Math.floor(points.length*.48);
    const origin=[(upper[middle][0]+lower[middle][0])/2,(upper[middle][1]+lower[middle][1])/2];
    const trace=path=>{
      context.moveTo(path[0][0],path[0][1]);
      for(let i=1;i<path.length;i++)context.lineTo(path[i][0],path[i][1]);
    };
    context.globalAlpha=1-Math.min(1,tear.release/.69);
    const rainbow=finish?.colors;
    const shift=rainbow?time/finish.duration*rainbow.length:0;
    const hue=(index,offset=0)=>rainbow[(index+Math.floor(shift)+offset)%rainbow.length];
    if(color){
      const brightness=context.globalAlpha;
      for(let i=1;i<14;i+=2){
        const [x,y]=lower[i];
        const spread=27+15*Math.sin(i*32.1)**2;
        context.save();
        context.translate(x,y);
        context.rotate((i-7)*.09+Math.sin(time*2+i)*.06);
        context.globalAlpha=brightness*(.43+.21*Math.sin(i*4+time*9)**2);
        const beamOpacity=context.globalAlpha;
        const fraction=shift%1;
        const sprite=foilLightSprite(rainbow?hue(i):color);
        context.globalAlpha=beamOpacity*(1-fraction);
        context.drawImage(sprite,-spread/2,-spread*1.77,spread,spread*1.94);
        if(rainbow){
          context.globalAlpha=beamOpacity*fraction;
          context.drawImage(foilLightSprite(hue(i,1)),-spread/2,-spread*1.77,spread,spread*1.94);
        }
        context.restore();
      }
    }
    if(rainbow){
      context.lineWidth=3.5;
      for(const line of [upper,lower]){
        for(let i=1;i<line.length;i++){
          context.strokeStyle=hue(Math.floor(i*rainbow.length/16));
          context.beginPath();
          context.moveTo(line[i-1][0],line[i-1][1]);
          context.lineTo(line[i][0],line[i][1]);
          context.stroke();
        }
      }
    }
    const outlines=rainbow?[['#fffff1',.8]]:[[color||'#8d9aa9',color?4:1.2],[color?'#fffff1':'#b4c1cc',.8]];
    for(const [stroke,lineWidth] of outlines){
      context.strokeStyle=stroke;
      context.lineWidth=lineWidth;
      context.beginPath();
      trace(upper);
      trace(lower);
      context.stroke();
    }
    context.globalAlpha=1;
    return origin;
  };
}
