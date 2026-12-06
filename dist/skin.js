'use strict';

const skinsByCreator=new Map();
const skinTones=[['象牙','#f7ddbc'],['蜜桃','#edbd99'],['暖棕','#c78861'],['红棕','#a86a51'],['深棕','#79513f'],['冷米','#d8b5a5']];
const hairDyes=[['墨黑','#292535'],['铜褐','#794733'],['亚麻','#d4a65a'],['银白','#d3e1eb'],['雾蓝','#536da4'],['浆果紫','#854e8b'],['赤褐','#9f493b'],['松绿','#3c776d'],['粉莓','#cb79a2'],['霜灰','#77889a']];
const irisDyes=[['海蓝','#4289b1'],['翡翠','#4d996e'],['琥珀','#b77b35'],['玫紫','#a44780'],['茶黑','#493146'],['冰灰','#7ca1b8'],['晶紫','#7959b3'],['赤金','#c35f4c']];
const outfits=[['野营夹克','#485d43','#e5ca95'],['红石工装','#853e4d','#ffd28b'],['探险连帽衫','#345674','#8fdbed'],['旧皮大衣','#785641','#fad797'],['天文制服','#48436c','#b8e4f6'],['霓虹运动衣','#254851','#75fae1'],['雪地斗篷','#789aac','#e2edf2'],['学院背心','#66516d','#ffb2b8'],['青瓷长衣','#3d7871','#eddfaa'],['矿洞工作服','#78603b','#eccc6c']];
const hairstyles=['短碎发','侧分','长直发','高马尾','双辫','翘刘海','齐刘海','理寸','卷发','发带'];
const eyeShapes=['圆瞳','锐眼','困倦眼','豆豆眼','双瞳高光','细长眼'];
const expressions=['微笑','平静','惊讶','得意','眨眼','害羞','认真','大笑'];
const homes=['潮汐港','霜松林','红砂谷','玄岩岛','悬灯城','白石原','风车岬','星井站','云底峡','玻璃河'];

function skinProfile(identity){
  const random=seededRandom(hashWord('block-skin-1:'+identity));
  const pick=list=>list[Math.floor(random()*list.length)];
  const hair=pick(hairstyles);
  const eyes=pick(eyeShapes);
  const expression=pick(expressions);
  const hairDye=pick(hairDyes);
  const iris=pick(irisDyes);
  const alternate=pick(irisDyes);
  const unusual=random()<.105 && alternate!==iris;
  return {hair,eyes,expression,hairDye,iris,secondIris:unusual?alternate:iris,skin:pick(skinTones),outfit:pick(outfits),home:pick(homes),trim:random()<.35};
}
function shadeSkin(color,adjust){
  const value=parseInt(color.slice(1),16);
  const channels=[value>>16,(value>>8)&255,value&255].map(c=>Math.max(0,Math.min(255,Math.round(c+adjust))));
  return '#'+channels.map(c=>c.toString(16).padStart(2,'0')).join('');
}
function skinTextures(item){
  const identity=item.creator;
  if(skinsByCreator.has(identity))return skinsByCreator.get(identity);
  const profile=skinProfile(identity);
  const canvas=document.createElement('canvas');
  canvas.width=64;canvas.height=64;
  const c=canvas.getContext('2d');
  const fill=(t,x,y,w=1,h=1)=>{c.fillStyle=t;c.fillRect(x,y,w,h);};
  function cuboid(x,y,w,h,d,tint){
    const faces={top:[x+d,y,w,d],bottom:[x+d+w,y,w,d],right:[x,y+d,d,h],front:[x+d,y+d,w,h],left:[x+d+w,y+d,d,h],back:[x+d+w+d,y+d,w,h]};
    Object.entries(faces).forEach(([side,box])=>fill(shadeSkin(tint,({top:17,bottom:-22,right:-19,front:0,left:-12,back:-11})[side]),...box));
    return faces;
  }
  const skin=profile.skin[1],hair=profile.hairDye[1],shirt=profile.outfit[1],trim=profile.outfit[2];
  const legs=shadeSkin(shirt,-32),boot=shadeSkin(shirt,-59);
  const head=cuboid(0,0,8,8,8,skin);
  const body=cuboid(16,16,8,12,4,shirt);
  const rightArm=cuboid(40,16,4,12,4,shirt);
  const leftArm=cuboid(32,48,4,12,4,shirt);
  const rightLeg=cuboid(0,16,4,12,4,legs);
  const leftLeg=cuboid(16,48,4,12,4,legs);
  [rightArm,leftArm].forEach(arm=>['front','right','left','back'].forEach(key=>{
    const [x,y,w]=arm[key];
    fill(trim,x,y+7,w);
    fill(skin,x,y+8,w,4);
  }));
  [rightLeg,leftLeg].forEach(leg=>['front','right','left','back'].forEach(key=>{
    const [x,y,w]=leg[key];
    fill(boot,x,y+9,w,3);
  }));
  const [bx,by]=body.front;
  const attire=outfits.findIndex(entry=>entry[0]===profile.outfit[0]);
  fill(shadeSkin(shirt,16),bx,by,8,2);
  fill(trim,bx+3,by,2,2);
  if(attire%3===0){fill(trim,bx+1,by+4,6,2);fill(shadeSkin(shirt,-22),bx+3,by+6,2,6);}
  if(attire%3===1){fill(trim,bx+2,by+4,1,6);fill(trim,bx+5,by+4,1,6);fill(shadeSkin(shirt,20),bx+2,by+8,4,3);}
  if(attire%3===2){fill(trim,bx+3,by+3);fill(trim,bx+4,by+6);fill(trim,bx+2,by+10,4);}
  if(profile.trim){fill(trim,bx,by+2);fill(trim,bx+7,by+2);}
  fill(hair,...head.top);
  const hairstyle=hairstyles.indexOf(profile.hair);
  for(const side of ['right','left','back']){
    const [x,y]=head[side];
    fill(shadeSkin(hair,side==='back'?5:-9),x,y,8,side==='back'?(hairstyle===2||hairstyle===3?8:6):hairstyle===2||hairstyle===4?7:4);
    if(hairstyle===3)fill(shadeSkin(hair,12),x+3,y+4,2,4);
    if(hairstyle===9)fill(trim,x,y+2,8);
  }
  const [hx,hy]=head.front;
  const face=(color,x,y,w=1,h=1)=>fill(color,hx+x,hy+y,w,h);
  face(hair,0,0,8,2);
  face(shadeSkin(hair,25),1,0,5);
  if([0,5].includes(hairstyle)){face(hair,1,2,2);face(hair,4,2,3);if(hairstyle===5)face(hair,3,3);}
  if([2,3,4].includes(hairstyle)){face(hair,0,2,1,6);face(hair,7,2,1,6);if(hairstyle===4)face(shadeSkin(hair,-17),1,6);}
  if(hairstyle===1){face(hair,0,2,4);face(hair,0,3,2);}
  if(hairstyle===6)face(hair,1,2,6);
  if(hairstyle===8){face(hair,0,2);face(hair,2,2);face(hair,5,2);face(hair,7,2);}
  if(hairstyle===9)face(trim,0,2,8);
  const shape=eyeShapes.indexOf(profile.eyes);
  const left=profile.iris[1],right=profile.secondIris[1];
  face(shadeSkin(hair,-18),1,3,2);
  face(shadeSkin(hair,-18),5,3,2);
  if(shape===3){face(left,2,4);face(right,5,4);}
  else {
    face('#f9f7ed',1,4,2);face('#f9f7ed',5,4,2);
    face(left,2,4);face(right,5,4);
    if(shape===0||shape===4){face(shadeSkin(left,28),2,5);face(shadeSkin(right,28),5,5);}
    if(shape===1||shape===5){face(shadeSkin(left,-30),1,4);face(shadeSkin(right,-30),6,4);}
    if(shape===2){face(shadeSkin(skin,-14),1,3,2);face(shadeSkin(skin,-14),5,3,2);}
  }
  const smile='#924d51';
  switch(profile.expression){
    case '微笑':face(smile,3,6,2);face(shadeSkin(smile,47),3,7,2);break;
    case '惊讶':face(smile,3,6,2,2);face('#e09c95',4,7);break;
    case '得意':face(smile,3,6,3);face(shadeSkin(smile,38),5,5);break;
    case '眨眼':face(shadeSkin(hair,-8),5,4,2);face(smile,3,6,2);break;
    case '害羞':face('#e88d88',1,5,2);face('#e88d88',5,5,2);face(smile,3,6,2);break;
    case '认真':face(shadeSkin(hair,-12),2,3);face(shadeSkin(hair,-12),5,3);face(smile,3,6,2);break;
    case '大笑':face(smile,2,6,4,2);face('#f5ede3',3,6,2);break;
    default:face(shadeSkin(skin,-44),3,6,2);
  }
  const portrait=document.createElement('canvas');
  portrait.width=116;portrait.height=118;
  const out=portrait.getContext('2d');
  out.imageSmoothingEnabled=false;
  function paintFace(face,a,b,d){
    const [x,y,w,h]=face;
    out.save();
    out.transform((b[0]-a[0])/w,(b[1]-a[1])/w,(d[0]-a[0])/h,(d[1]-a[1])/h,a[0],a[1]);
    out.drawImage(canvas,x,y,w,h,0,0,w,h);
    out.restore();
  }
  function portraitPart(faces,x,y,w,h,depth){
    paintFace(faces.top,[x,y],[x+w,y],[x+depth,y-depth*.57]);
    paintFace(faces.left,[x+w,y],[x+w+depth,y-depth*.57],[x+w,y+h]);
    paintFace(faces.front,[x,y],[x+w,y],[x,y+h]);
  }
  portraitPart(rightArm,15,86,22,43,9);
  portraitPart(leftArm,78,86,20,43,9);
  portraitPart(body,32,79,48,48,13);
  portraitPart(head,24,29,59,53,17);
  const result={profile,png:canvas.toDataURL(),portrait:portrait.toDataURL()};
  if(skinsByCreator.size>180)skinsByCreator.delete(skinsByCreator.keys().next().value);
  skinsByCreator.set(identity,result);
  return result;
}
