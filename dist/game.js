'use strict';

const q = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const tiers = ['N','R','SR','SSR','UR','SP','SSP','EX','SEC'];
const weights = [57.7,31.8,8.7,1.52,.235,.039,.0052,.00072,.00008];
const colors = ['#b4c4c8','#70bbff','#c48ffd','#ffd37a','#8ef3dd','#ff82bf','#918dff','#9affed','#f8f5ff'];
const coreCreators = [
  ['不风采的琴', '动画', 8], ['月影Yancie', '动画', 2], ['方块轩', '动画', 3], ['失败者silpaeja', '动画', 1],
  ['国家建筑师Cthuwork', '建筑', 3], ['凉和他的虚拟美术馆', '建筑', 2], ['GNwork团队', '建筑', 1], ['籽岷', '实况', 4],
  ['五歌歌不鸽', '实况', 2], ['大橙子', '实况', 1], ['粉鱼', '实况', 1], ['Pig-King_Daniel', '动画', 0],
  ['Dream', '挑战', 4], ['Technoblade', '挑战', 5], ['Grian', '建筑', 3], ['Mumbo Jumbo', '红石', 3],
  ['GoodTimesWithScar', '建筑', 2], ['BdoubleO100', '建筑', 1], ['EthosLab', '红石', 2], ['ilmango', '红石', 1],
  ['CaptainSparklez', '实况', 3], ['Alan Becker', '动画', 4], ['Squared Media', '动画', 3], ['Stampy', '实况', 3],
  ['GeminiTay', '建筑', 1], ['SmallishBeans', '建筑', 1], ['PearlescentMoon', '建筑', 1], ['Tango Tek', '红石', 1],
  ['Docm77', '红石', 1], ['ImpulseSV', '红石', 0], ['Xisumavoid', '实况', 0], ['ZombieCleo', '建筑', 0],
  ['Rendog', '实况', 0], ['Keralis', '建筑', 0], ['VintageBeef', '实况', 0], ['Cubfan135', '建筑', 0],
  ['FalseSymmetry', '建筑', 0], ['Zedaph', '红石', 0], ['Pixlriffs', '实况', 0], ['SB737', '挑战', 1]
].map(([name, category, rank], id) => ({id, name, category, rank, platform:id < 12 ? 'B站' : 'YouTube',group:hermits.has(id)?'Hermitcraft':undefined,...(creatorProfiles[id]||{}),...(typeof avatarCorrections!=='undefined'?avatarCorrections[id]:{})}));

const unstableCreators=[
  {
    "id": 303000000290,
    "name": "Wifies",
    "category": "叙事",
    "rank": 4,
    "platform": "YouTube",
    "url": "https://www.youtube.com/channel/UCiVJZlfcmWMUiXv5oywnDhQ",
    "channelTitle": "Unstable Universe · Wifies",
    "group": "Unstable SMP"
  },
  {
    "id": 303000000291,
    "name": "ManePear",
    "category": "挑战",
    "rank": 3,
    "platform": "YouTube",
    "url": "https://www.youtube.com/channel/UCu-bJoeEhX72x1R3ADEV-eg",
    "channelTitle": "Unstable Universe · ManePear",
    "group": "Unstable SMP"
  },
  {
    "id": 303000000292,
    "name": "Mapicc",
    "category": "叙事",
    "rank": 2,
    "platform": "社区",
    "url": "https://unstable-universe-mc.fandom.com/wiki/Mapicc",
    "channelTitle": "Unstable Universe · 角色资料",
    "group": "Unstable SMP",
    "storyCharacter": true
  },
  {
    "id": 303000000293,
    "name": "Ashswagg",
    "category": "叙事",
    "rank": 3,
    "platform": "社区",
    "url": "https://unstable-universe-mc.fandom.com/wiki/Ashswagg",
    "channelTitle": "Unstable Universe · 角色资料",
    "group": "Unstable SMP",
    "storyCharacter": true
  },
  {
    "id": 303000000294,
    "name": "EggChan",
    "category": "叙事",
    "rank": 2,
    "platform": "社区",
    "url": "https://unstable-universe-mc.fandom.com/wiki/All_Members",
    "channelTitle": "Unstable Universe · 角色资料",
    "group": "Unstable SMP",
    "storyCharacter": true
  },
  {
    "id": 303000000295,
    "name": "Leow0ok",
    "category": "叙事",
    "rank": 2,
    "platform": "社区",
    "url": "https://unstable-universe-mc.fandom.com/wiki/All_Members",
    "channelTitle": "Unstable Universe · 角色资料",
    "group": "Unstable SMP",
    "storyCharacter": true
  },
  {
    "id": 303000000296,
    "name": "ClownPierce",
    "category": "挑战",
    "rank": 4,
    "platform": "社区",
    "url": "https://unstable-universe-mc.fandom.com/wiki/All_Members",
    "channelTitle": "Unstable Universe · 角色资料",
    "group": "Unstable SMP",
    "storyCharacter": true
  },
  {
    "id": 303000000297,
    "name": "TheobaldTheBird",
    "category": "叙事",
    "rank": 2,
    "platform": "社区",
    "url": "https://unstable-universe.com/",
    "channelTitle": "Unstable Universe · 角色资料",
    "group": "Unstable SMP",
    "storyCharacter": true
  },
  {
    "id": 303000000298,
    "name": "Lomedy",
    "category": "叙事",
    "rank": 2,
    "platform": "社区",
    "url": "https://unstable-universe.com/",
    "channelTitle": "Unstable Universe · 角色资料",
    "group": "Unstable SMP",
    "storyCharacter": true
  }
];
const unstableExisting=new Set([303000000136,303000000138,303000000145,303000000146]);
const supplementalCreators=[
  ...unstableCreators,
  ...(typeof biliAdditions==='undefined'?[]:biliAdditions),
  ...creatorExpansion.map(item=>unstableExisting.has(item.id)?{...item,group:'Unstable SMP'}:item),
  ...biliSeason,
  ...biliWave,
  {id:303000000229,name:'Controls209',category:'实况',rank:6,platform:'社区',url:coreCreators[0].url,channelTitle:'不风采的琴 · 动画角色',avatar:'avatars/303000000229.webp',avatarProvided:true}
];
const realRoster=[...coreCreators,...supplementalCreators].map(item=>({...item,rank:Math.max(1,item.rank)}));
const roster = [...realRoster,...fictionalRoster()];
const creatorsByCard = new Map(roster.map(item=>[item.id,item]));
function cardById(id) {
  id=Number(id);
  if(!Number.isSafeInteger(id)||id<0)return null;
  if(id<proceduralStart||id>=expansionStart)return creatorsByCard.get(id) || null;
  const seed=Math.floor((id-proceduralStart)/3);
  return seed<proceduralLimit?proceduralCard(seed,(id-proceduralStart)%3):null;
}
let collectionCache;
function collectedCards() {
  return collectionCache??=Object.keys(state.copies).filter(id=>state.copies[id]>0).map(cardById).filter(Boolean);
}
function relatedChapters(item) {
  return item.seed===undefined?roster.filter(card=>card.creator===item.creator):chapterNames.map((_,stage)=>proceduralCard(item.seed,stage));
}
const key = 'block-archive-s01-v1';
const defaults = {
  version:4,fastTier:0,hideFiction:false,copies:{},overrides:{},changes:[],draws:0,sound:true,volume:75,reduceMotion:false,
  xp:0,chests:0,opened:0,stock:initialStock,pity:0,rareDraws:0,goldClaimed:0,
  openedKinds:{},chestClaims:0,marketClaims:0,favorites:{},seen:{},peaks:{},
  gifted:{},giftDaily:{date:'',count:0},recentPulls:[],packChoiceClaimed:false,marketRound:0,shelfClaims:{},basicLast:0
};
let state = {...defaults, stock:stockFromSave()};
try {
  const saved = JSON.parse(localStorage.getItem(key) || '{}');
  state = {...defaults,...saved,stock:stockFromSave(saved.stock)};
  if (!saved.version && state.draws) {
    state.xp = state.draws * xpByRank[0];
    state.chests = levelFor(state.xp)-1;
    state.opened = state.draws;
    state.openedKinds = {basic:true};
  }
  state.fastTier=saved.fastTier ?? (saved.fast?1:0);
  delete state.fast;
  state.version=4;
  if(!Array.isArray(state.recentPulls))state.recentPulls=[];
} catch {}
function save() {
  try { localStorage.setItem(key, JSON.stringify(state)); }
  catch { q('footer span:last-child').textContent = '浏览器存档不可用'; }
}
const currentRank = item => Math.max(item.rank,state.overrides[item.id]??0);
const ownedCount = () => collectedCards().length;
let experienceReveal=null;
function renderExperience(xp) {
  const progress=xp%xpPerLevel;
  q('#level').textContent=`等级 ${levelFor(xp)}`;
  q('#xp-value').textContent=`${progress} / ${xpPerLevel} XP`;
  const track=q('#xp-track');
  track.setAttribute('aria-valuenow',progress);
  track.style.setProperty('--xp-fill',progress/xpPerLevel*100+'%');
}
function advanceExperience() {
  const sequence=experienceReveal;
  if(!sequence||sequence.next>=pulls.length)return;
  const before=levelFor(sequence.xp);
  sequence.xp+=xpByRank[pulls[sequence.next++].rank];
  renderExperience(sequence.xp);
  soundCue('experience',levelFor(sequence.xp)>before?xpPerLevel:sequence.xp%xpPerLevel);
  if(!motionQuery.matches){
    const glow=q('#xp-glow');
    glow.style.setProperty('--xp-pulse',levelFor(sequence.xp)>before?'100%':(sequence.xp%xpPerLevel)/xpPerLevel*100+'%');
    sequence.pulse?.cancel();
    sequence.pulse=glow.animate([{opacity:.9},{opacity:0}],{duration:260});
  }
}
function playSummaryExperience() {
  const sequence=experienceReveal;
  if(!sequence||sequence.next>=pulls.length)return;
  const pace=scenePace(lockedOpenSequence);
  const interval=Math.min(112,4400/(pulls.length-sequence.next));
  const tick=async()=>{
    while(experienceReveal===sequence&&sequence.next<pulls.length){
      advanceExperience();
      if(sequence.next<pulls.length)await pace.wait(interval);
    }
    pace.finish();
  };
  tick();
}
function updateRecord() {
  const count = String(ownedCount()).padStart(2, '0');
  q('#owned').textContent = count;
  q('#collection-total').textContent = count;
  q('#record').textContent = `累计 ${state.draws} 张 · 已开 ${state.opened} 包`;
  renderExperience(experienceReveal?.xp??state.xp);
  q('#chest-total').textContent = state.chests;
  q('#chests').disabled = !state.chests;
}
function acquire(item) {
  const previous = state.copies[item.id] || 0;
  state.copies[item.id] = previous+1;
  if(!previous){
    state.seen[item.id]=Date.now();
    collectionCache=undefined;
  }
  return !previous;
}

const stage = q('#stage');
const pack = q('#pack-hit');
const reveal = q('#reveal');
const status = q('#stage-status');
const soundButton = q('#sound');
const systemMotion = matchMedia('(prefers-reduced-motion: reduce)');
const motionQuery = {get matches(){return state.reduceMotion||systemMotion.matches;}};
const readyText = '拖动包身旋转 · 点击卡包或横划封口开启';
let chosen = 'all';
let selectedPack = 'basic';
let gainedLevel = null;
let trophyNotice = '';
let phase = 'idle';
let pulls = [];
let cursor = 0;
let flipped = false;
let gesture = null;
let ignoreClick = false;
let tear={...sealedFoil}, frameTime=0, inputTick=0;
let ruptureRank=null, tearOrigin=null;
const tearCanvas=q('#foil-light');
const renderTearLight=createFoilLight(tearCanvas);
const tearReturn=createSpring(0,{duration:.38,bounce:0});
const pose={yaw:-.27,pitch:.1,roll:-.1};
const target={...pose};
const poseMotion=Object.fromEntries(Object.entries(pose).map(([axis,value])=>[axis,createSpring(value)]));
let foilInertia=false;
let foilCanvas=q('#foil-3d');
let foilRenderer=createFoilRenderer(foilCanvas);
function switchToSoftware() {
  const canvas=make('canvas');
  canvas.id='foil-3d';
  canvas.setAttribute('aria-hidden','true');
  foilCanvas.replaceWith(canvas);
  foilCanvas=canvas;
  foilRenderer=createCanvasFoilRenderer(canvas);
  canvas.dataset.renderer=foilRenderer?'software':'image';
  canvas.hidden=!foilRenderer;
}
if(foilRenderer){
  foilCanvas.dataset.renderer='webgl';
  foilCanvas.addEventListener('webglcontextlost',switchToSoftware,{once:true});
} else switchToSoftware();
let foilFrame=0;
function renderFoil(now) {
  foilFrame=0;
  if(q('#pack-view').hidden||q('#pack-view').inert||document.hidden||(phase!=='idle'&&phase!=='tear'))return;
  if(foilCanvas.dataset.renderer==='software' && !gesture && phase==='idle' && !tear.edge && now-frameTime<24){foilFrame=requestAnimationFrame(renderFoil);return;}
  const dt=Math.min(.05,(now-frameTime)/1000||.016);
  frameTime=now;
  for(const [axis,spring] of Object.entries(poseMotion)){
    if(!gesture?.moved){
      if(foilInertia && axis==='yaw'){
        advanceInertia(spring,dt);
        target.yaw=spring.position;
        if(!spring.velocity)foilInertia=false;
      } else {
        spring.setTarget(target[axis]);
        if(motionQuery.matches){spring.position=target[axis];spring.velocity=0;}
        else spring.advance(dt);
      }
    }
    pose[axis]=spring.position;
  }
  if(phase==='idle'&&!gesture&&tear.edge){
    tearReturn.advance(dt);
    tear.edge=Math.max(0,tearReturn.position);
  }
  const time=motionQuery.matches?0:now/1000;
  if(foilRenderer)foilRenderer.draw(packById[selectedPack],pose,time,tear);
  else {
    const back=Math.cos(pose.yaw)<0;
    const image=q('#foil-fallback');
    const type=packById[selectedPack];
    const key=type.id+String(back);
    if(image.dataset.texture!==key){image.src=foilTexture(type,back).toDataURL();image.dataset.texture=key;}
    image.style.transform=`rotateY(${pose.yaw}rad) rotateX(${pose.pitch}rad) rotateZ(${pose.roll}rad)`;
    image.style.opacity=1-tear.release;
  }
  const finish=rainbowFinishes[tiers[ruptureRank]];
  tearOrigin=renderTearLight(pose,time,tear,finish?.glow??colors[ruptureRank],finish??(ruptureRank===4?{colors:prismColors,duration:7}:null));
  foilFrame=requestAnimationFrame(renderFoil);
}
function startFoil(){if(!foilFrame)foilFrame=requestAnimationFrame(renderFoil);}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){frameTime=0;startFoil();}});
let audio;
let packSound;
let activePace, openingPace;
let lockedOpenSequence=false;
let particles = [];
let flashes = [];
let paintFrame = 0;

function setPhase(next) {
  phase=next;
  stage.dataset.phase=next;
  syncPack();
  if(next==='idle'||next==='tear')startFoil();
}
function syncPack() {
  if(phase==='idle' && !state.stock[selectedPack]) selectedPack=packTypes.find(type=>state.stock[type.id]>0)?.id || 'basic';
  const type=packById[selectedPack];
  const available=state.stock[type.id] || 0;
  const active=phase==='idle';
  q('#chests').disabled=!active||!state.chests;
  q('#redeem').disabled=!active;
  pack.disabled=!active || !available;
  const allowed=canBatch(type);
  const quantity=batchQuantity(type);
  q('#open').disabled=!active || !allowed || !quantity;
  q('#fast-controls').hidden=!allowed || !available || !active;
  q('#open').textContent=type.id==='basic' ? `全开基础包 · ${available}` : `连开 ${quantity} 包`;
  q('.amount').hidden=type.id==='basic';
  all('.amount button').forEach(button => {
    button.disabled=!active || (button.dataset.count!=='all' && Number(button.dataset.count)>available);
    button.setAttribute('aria-pressed',String(button.dataset.count===chosen));
  });
  q('#pack-name').textContent=type.name;
  q('#pack-meta').textContent=`${type.count} 张 / 包 · 库存 ${available}`;
  q('#stage-label').textContent=(available||!active)?type.name:'卡包工坊';
  stage.dataset.empty=String(!available && active);
  q('#pack-info').textContent=active ? available?`${type.count} 张 / 包 · 库存 ${available}`:'库存为空，可前往补给站' : '';
  stage.style.setProperty('--pack-color',type.color);
  renderStock();
}
function canBatch(type) {
  return state.fastTier>=2 || (state.fastTier===1 && type.id==='basic');
}
function batchQuantity(type) {
  const available=state.stock[type.id]||0;
  return !canBatch(type) ? 0 : type.id==='basic'||chosen==='all' ? available : Math.min(available,Number(chosen));
}
function renderStock() {
  const root=q('#pack-stock');
  const scroll=root.scrollLeft;
  root.replaceChildren();
  packTypes.filter(type=>state.stock[type.id]>0).forEach(type=>{
    const tile=button('pack-tile','',()=>{
      if(phase!=='idle')return;
      selectedPack=type.id;
      foilInertia=false;
      chosen='all';
      target.yaw=-.27;target.pitch=.1;target.roll=-.11;
      syncPack();
      status.textContent=readyText;
      root.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
    });
    tile.dataset.stock=type.id;
    tile.style.setProperty('--tile-color',type.color);
    tile.setAttribute('aria-pressed',String(type.id===selectedPack));
    tile.disabled=phase!=='idle';
    tile.append(packImage(type),make('strong','',type.name),make('span','pack-quantity','×'+state.stock[type.id]));
    root.append(tile);
  });
  if(!root.children.length)root.append(make('p','muted','暂时没有卡包'));
  root.scrollLeft=scroll;
}
function resetPack() {
  reveal.hidden=true;
  reveal.replaceChildren();
  stage.style.removeProperty('--flare');
  setRevealRainbow(null);
  stage.classList.remove('rare-charge','prism-release','rainbow-charge');
  delete stage.dataset.charge;
  tear={...sealedFoil};
  ruptureRank=null;
  tearOrigin=null;
  experienceReveal?.pulse?.cancel();
  experienceReveal=null;
  renderExperience(state.xp);
  target.yaw=-.27;target.pitch=.1;target.roll=-.11;
  setPhase('idle');
  status.textContent=state.stock[selectedPack]?readyText:'到补给站领取卡包';
  if(trophyNotice){showToast(trophyNotice);trophyNotice='';}
}
function pickPool(type) {
  return realRoster.filter(item=>withinPack(item,currentRank(item),type));
}
function mixed(type){return !type.real;}
function hasGuarantee(type){return mixed(type)&&!!(type.platform||type.group||type.category);}
function poolWeights(pool,type,guaranteed=false,level=levelFor(state.xp)) {
  const possible=mixed(type)&&!guaranteed ? tiers.map((_,rank)=>rank).filter(rank=>rank>=(type.minRank??0)&&rank<=(type.maxRank??rarityCount-1)) : [...new Set(pool.map(currentRank))];
  return oddsFor(type,possible,level,weights,state.pity);
}
function draw(pool,chances,type,guaranteed,ownedFiction) {
  let remaining=Math.random()*chances.reduce((a,b)=>a+b,0);
  const rank=chances.findIndex(weight=>(remaining-=weight)<0);
  const candidates=pool.filter(item=>currentRank(item)===rank);
  const chance=realChanceByRank[rank]*(hasGuarantee(type)?.26:1);
  const recent=state.recentPulls.slice(-20);
  const recentIds=new Set(recent);
  const recentNames=new Set(recent.map(id=>cardById(id)?.name).filter(Boolean));
  const freshEnough=item=>!recentIds.has(item.id)&&!recentNames.has(item.name);
  const pick=items=>items[Math.floor(Math.random()*items.length)];
  if(mixed(type)&&!guaranteed&&(!candidates.length||Math.random()>=chance)) {
    const repeats=(ownedFiction?.[rank]||[]).filter(freshEnough);
    const repeatChance=rank<=1?.08:.12;
    if(repeats.length&&Math.random()<repeatChance)return {item:pick(repeats),rank};
    let fallback;
    for(let i=0;i<24;i++){
      const item=randomProcedural(rank);
      if(!fallback||freshEnough(item))fallback=item;
      if(freshEnough(item)&&!state.copies[item.id])return {item,rank};
    }
    return {item:fallback,rank};
  }
  const nonRecent=candidates.filter(freshEnough);
  const eligible=nonRecent.length?nonRecent:candidates;
  const unowned=eligible.filter(item=>!state.copies[item.id]);
  return {item:pick(unowned.length&&Math.random()<.88?unowned:eligible),rank};
}
function animate(node, frames, duration, easing = 'cubic-bezier(.18,.84,.29,1.05)') {
  if (motionQuery.matches) return Promise.resolve();
  return node.animate(frames, {duration, easing}).finished.catch(() => {});
}
function make(tag, css, text) {
  const node = document.createElement(tag);
  if (css) node.className = css;
  if (text !== undefined) node.textContent = text;
  return node;
}
function button(css, label, action) {
  const node = make('button', css, label);
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
}

function syncSound() {
  soundButton.setAttribute('aria-pressed',String(state.sound));
  packSound?.setVolume(state.sound?state.volume/100:0);
}
function wakeAudio(){
  if(!state.sound)return;
  const Audio=window.AudioContext||window.webkitAudioContext;
  if(!Audio)return;
  try{
    if(!audio){audio=new Audio();packSound=createPackSound(audio);packSound.setVolume(state.volume/100);}
    if(audio.state==='suspended')audio.resume().catch(()=>{});
  }catch{}
}
function soundCue(event,rank){
  if(!state.sound||!audio)return;
  if(audio.state==='running')packSound?.play(event,rank);
  else if(event==='tear-start'||event==='tear'||event==='pack-arrive'||event==='toggle'||event==='market')audio.resume().then(()=>{if(state.sound)packSound?.play(event,rank);}).catch(()=>{});
}
soundButton.addEventListener('click',()=>{
  state.sound=!state.sound;
  syncSound();
  save();
  wakeAudio();
  audio?.resume().then(()=>soundCue('toggle')).catch(()=>{});
});

function scenePace(locked=false){
  const moving=new Set();
  let rate=locked?12:1, lastTap=0, streak=0, timer=0;
  function setRate(value){
    rate=value;
    moving.forEach(motion=>motion.updatePlaybackRate(value));
  }
  const controller={
    wait(duration,step){
      if(motionQuery.matches){step?.(1);return Promise.resolve();}
      return new Promise(resolve=>{
        let last=performance.now(),elapsed=0;
        function tick(now){
          elapsed+=Math.max(0,now-last)*rate;
          last=now;
          const progress=Math.min(1,elapsed/duration);
          step?.(progress);
          if(progress===1)resolve();else requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    },
    animation(node,frames,options){
      if(motionQuery.matches)return Promise.resolve();
      const motion=node.animate(frames,options);
      motion.updatePlaybackRate(rate);
      moving.add(motion);
      return motion.finished.catch(()=>{}).finally(()=>moving.delete(motion));
    },
    get locked(){return locked;},
    accelerate(){
      if(locked)return;
      const now=performance.now();
      streak=now-lastTap<650?streak+1:1;
      lastTap=now;
      clearTimeout(timer);
      if(streak>=10){
        locked=true;
        setRate(12);
      }else{
        setRate(Math.min(3.5,1.95+(streak-1)*.7));
        timer=setTimeout(()=>setRate(1),340);
      }
    },
    finish(){
      clearTimeout(timer);
      if(activePace===controller)activePace=null;
    }
  };
  activePace=controller;
  return controller;
}
document.addEventListener('pointerdown',event=>{
  if(!activePace||motionQuery.matches||!event.isPrimary||event.button!==0)return;
  const target=event.target;
  if(target.closest('button,a,input,select,summary,dialog'))return;
  activePace.accelerate();
},true);

const fx = q('#effects');
const ctx = fx.getContext('2d');
let width = 1;
let height = 1;
function resizeEffects() {
  const ratio = Math.min(devicePixelRatio || 1, 1.45);
  width = stage.clientWidth;
  height = stage.clientHeight;
  fx.width = Math.round(width * ratio);
  fx.height = Math.round(height * ratio);
  ctx?.setTransform(ratio, 0, 0, ratio, 0, 0);
}
new ResizeObserver(resizeEffects).observe(stage);
const prismColors=['#91faff','#66a7ff','#ab92ff','#f597ff','#ffafaf','#ffe3a1'];
const rainbowFinishes={
  SP:{
    metal:'linear-gradient(124deg,#8e365d 0%,#d96398 21%,#f5b7d2 37%,#ffecf1 44%,#d18ab9 51%,#a74e94 68%,#d68dbd 85%,#f4c6e1 100%)',plate:'#21192c',glow:'#ffb9d7',
    angle:12,duration:7,colors:['#a32d75','#ffadd9','#ffd4ae','#d2a0ff','#5ddbdc','#e9c3ff','#f25bb0']
  },
  SSP:{
    metal:'linear-gradient(127deg,#4b427c,#8174be 20%,#c5bdf4 35%,#eae8ff 42%,#9b9cdb 49%,#6566a4 64%,#a79be1 82%,#e3ddfc)',plate:'#1b2035',glow:'#c8c4ff',
    angle:18,duration:6,colors:['#6552bf','#c7b6ff','#8deeff','#f8d5ff','#f9e6b3','#799dfb']
  },
  EX:{
    metal:'linear-gradient(128deg,#255b58,#4b9b8b 21%,#98d6bc 34%,#e1f8e7 42%,#99d9ce 50%,#387e77 66%,#7ebdab 82%,#d2f4e6)',plate:'#152b2d',glow:'#bafce4',
    angle:50,duration:5,colors:['#168c91','#97f6c9','#f6f5c1','#69d3f4','#a6a2ff','#c9ffe2']
  },
  SEC:{
    metal:'linear-gradient(126deg,#66594c,#9e8a6d 15%,#d9c5a3 28%,#fff6df 39%,#d9d7cc 44%,#a8b3b7 51%,#797d81 62%,#c4bca8 77%,#f2e8cd 90%,#c1cdd2)',plate:'#252520',glow:'#fff0c9',
    angle:25,duration:4.8,colors:['#a38451','#fff0c8','#f0a6e9','#a2b8ff','#90f5ec','#fff4b7','#ffb5a4','#eeeaff']
  }
};
function rainbowGradient(finish){
  const stops=[...finish.colors,finish.colors[0]];
  return `conic-gradient(from ${finish.angle}deg,${stops.join(',')})`;
}
const rainbowViewport=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries)target.classList.toggle('rainbow-visible',isIntersecting);
});
function syncRainbowMotion(){
  document.documentElement.toggleAttribute('data-reduced-motion',state.reduceMotion);
}
syncRainbowMotion();

function setRevealRainbow(finish){
  if(finish)stage.style.setProperty('--reveal-rainbow',rainbowGradient(finish));
  else stage.style.removeProperty('--reveal-rainbow');
}
const effectSprites=new Map();
function effectSprite(color,beam=false){
  const key=color+beam;
  if(effectSprites.has(key))return effectSprites.get(key);
  const sprite=make('canvas');
  sprite.width=beam?128:96;
  sprite.height=beam?14:96;
  const layer=sprite.getContext('2d');
  const glow=beam?layer.createLinearGradient(0,0,128,0):layer.createRadialGradient(48,48,0,48,48,48);
  glow.addColorStop(0,'#fff');
  glow.addColorStop(.28,color);
  glow.addColorStop(1,color+'00');
  layer.fillStyle=glow;
  if(beam){
    layer.beginPath();
    layer.moveTo(0,7);layer.lineTo(128,0);layer.lineTo(128,14);layer.closePath();layer.fill();
  }else layer.fillRect(0,0,96,96);
  effectSprites.set(key,sprite);
  return sprite;
}
function burst(rank,tearing=false){
  if(!ctx||motionQuery.matches)return;
  const now=performance.now();
  let x=width/2,y=height*(tearing?.31:.44);
  if(tearing&&tearOrigin){
    const bounds=tearCanvas.getBoundingClientRect(), stageBounds=stage.getBoundingClientRect();
    x=bounds.left-stageBounds.left+tearOrigin[0];
    y=bounds.top-stageBounds.top+tearOrigin[1];
  }
  const finish=rainbowFinishes[tiers[rank]];
  const color=finish?.glow??colors[rank];
  const palette=finish?.colors??(rank===4?[color,...prismColors]:[color,'#f2faff',color]);
  const quantity=tearing?20+rank*4:Math.min(65,15+rank*8);
  if(particles.length+quantity>98)particles.splice(0,particles.length+quantity-98);
  for(let i=0;i<quantity;i++){
    const angle=tearing?-Math.PI*(.12+Math.random()*.76):Math.random()*2*Math.PI;
    const speed=29+Math.random()*(tearing?126:106+rank*17);
    particles.push({
      x:x+(tearing?(Math.random()-.5)*Math.min(135,width*.34):0),y,
      vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,
      size:1+Math.random()*(rank>=2?3.9:2.2),color:palette[i%palette.length],
      rotation:angle*2,spin:(Math.random()-.5)*7,kind:i%5,start:now,life:300+Math.random()*(460+rank*48)
    });
  }
  if(flashes.length>=3)flashes.shift();
  const beams=tearing?5:rank>=3?7:0;
  const beamSprites=Array.from({length:beams},(_,i)=>effectSprite(palette[i%palette.length],true));
  flashes.push({x,y,palette,rainbow:!!finish,sprite:effectSprite(color),beamSprites,start:now,life:tearing?530:505+rank*71,rank,tearing});
  if(!paintFrame)paintFrame=requestAnimationFrame(paint);
}
function paint(now){
  ctx.clearRect(0,0,width,height);
  flashes=flashes.filter(f=>now-f.start<f.life);
  for(const f of flashes){
    const progress=Math.max(0,(now-f.start)/f.life);
    const fade=(1-progress)**2;
    const radius=28+progress*Math.min(width,height)*(f.tearing?.33:.49);
    ctx.globalAlpha=fade*(f.tearing?.38:f.rank>=2?.58:.25);
    ctx.drawImage(f.sprite,f.x-radius,f.y-radius,radius*2,radius*2);
    if(!f.tearing&&f.rank>=2){
      for(let i=0;i<(f.rank>=4?3:2);i++){
        const r=radius*(1+i*.2);
        ctx.lineWidth=i===0?1.6:.7;
        ctx.globalAlpha=fade*(.46-i*.09);
        if(f.rainbow){
          const length=Math.PI*2/f.palette.length;
          for(const [index,color] of f.palette.entries()){
            const angle=index*length+progress*(.65+i*.21);
            ctx.strokeStyle=color;
            ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.82,i*.21,angle,angle+length*.77);ctx.stroke();
          }
        }else{
          ctx.strokeStyle=f.palette[i%f.palette.length];
          ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.82,i*.21,0,Math.PI*2);ctx.stroke();
        }
      }
    }
    for(const [i,sprite] of f.beamSprites.entries()){
      const angle=f.tearing?-Math.PI*(.14+i*.18):i*Math.PI*2/f.beamSprites.length+progress*.17;
      ctx.save();ctx.translate(f.x,f.y);ctx.rotate(angle);
      ctx.globalAlpha=fade*(f.tearing?.29:.36);
      ctx.drawImage(sprite,0,-4-i,radius*2.3,8+i*2);
      ctx.restore();
    }
  }
  particles=particles.filter(p=>now-p.start<p.life);
  for(const p of particles){
    const elapsed=Math.max(0,now-p.start),t=elapsed/1000;
    const x=p.x+p.vx*t,y=p.y+p.vy*t+46*t*t;
    ctx.globalAlpha=(1-elapsed/p.life)**1.35;
    if(p.kind===0){
      ctx.strokeStyle=p.color;ctx.lineWidth=1;
      ctx.beginPath();ctx.moveTo(x-p.vx*.039,y-p.vy*.039);ctx.lineTo(x,y);ctx.stroke();
    }else{
      ctx.fillStyle=p.color;
      ctx.save();ctx.translate(x,y);ctx.rotate(p.rotation+p.spin*t);
      ctx.fillRect(-p.size*.43,-p.size*.43,p.size*.86,p.size*.86);
      ctx.restore();
    }
  }
  ctx.globalAlpha=1;
  paintFrame=particles.length||flashes.length?requestAnimationFrame(paint):0;
}

const themeByCategory={
  '建筑':'build','红石':'redstone','实况':'survival','生存':'survival',
  '挑战':'challenge','速通':'challenge','叙事':'animation','动画':'animation','整活':'arcade'
};
const galleryPortraitCards=new WeakMap();
const galleryPortraits=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
    if(!isIntersecting)continue;
    galleryPortraits.unobserve(target);
    const record=galleryPortraitCards.get(target);
    if(!record||!target.isConnected)continue;
    record.avatar.src=skinTextures(record.item).portrait;
    record.avatar.hidden=false;
  }
},{rootMargin:'160px'});

function cardFace({item,rank,isNew,layout='tile'},label=item.name,subtitle=item.chapter?`${item.chapter} · ${item.category}`:`${item.platform} · ${item.group||item.category}`) {
  const card=make('div','card');
  card.dataset.layout=layout;
  if(layout==='full'&&item.avatarProvided)card.dataset.sparse='true';
  card.style.setProperty('--rarity',colors[rank]);
  card.dataset.rarity=tiers[rank];
  const finish=rainbowFinishes[tiers[rank]];
  if(finish){
    card.classList.add('rainbow-card');
    card.style.setProperty('--finish',finish.metal);
    card.style.setProperty('--plate',finish.plate);
    card.style.setProperty('--card-rainbow',rainbowGradient(finish));
    card.style.setProperty('--rainbow-speed',finish.duration+'s');
    card.style.setProperty('--rainbow-glow',finish.glow);
    if(layout==='gallery')rainbowViewport.observe(card);
  }else if(rank>=3)card.classList.add('foil-card');
  const art=make('div','card-art');
  const landscape=make('img','card-landscape');
  landscape.alt='';
  landscape.src='card-art/'+(themeByCategory[item.category]||'survival')+'.webp';
  landscape.loading=layout==='full'?'eager':'lazy';
  art.append(landscape);
  if(item.chapter){
    art.classList.add('has-avatar');
    const avatar=make('img','card-avatar');
    avatar.alt='';
    if(layout==='gallery'){
      avatar.hidden=true;
      galleryPortraitCards.set(art,{item,avatar});
      galleryPortraits.observe(art);
    }else avatar.src=skinTextures(item).portrait;
    art.append(avatar);
  }else if(item.avatar){
    const avatar=make('img','creator-avatar');
    avatar.alt=item.name+(item.avatarProvided?'的卡面头像':'的频道头像');
    avatar.referrerPolicy='no-referrer';
    avatar.loading=layout==='full'?'eager':'lazy';
    avatar.addEventListener('error',()=>{avatar.remove();art.classList.remove('has-channel-avatar');},{once:true});
    avatar.src=item.avatar;
    art.classList.add('has-channel-avatar');
    art.append(avatar);
  }
  const kind=make('span','creator-badge'+(item.chapter?' fiction-badge':''),item.chapter?'虚构创作者':item.storyCharacter?'剧集角色':'真实创作者');
  const flags=make('div','art-flags');
  flags.append(make('span','card-rarity',tiers[rank]));
  if(isNew)flags.append(make('span','new-flag','新卡'));
  const id=item.seed!==undefined?'#'+item.seed.toString(36).toUpperCase()
    :'A'+String(item.id>=expansionStart?item.id-expansionStart+41:item.id+1).padStart(3,'0');
  const mast=make('div','card-masthead');
  mast.append(make('b','','BLOCK / S01'),make('span','',id));
  const caption=make('div','card-caption');
  const identity=make('div','card-identity');
  identity.append(make('strong','',label),make('small','',subtitle));
  caption.append(identity);
  if(layout==='full'){
    art.append(flags,kind);
    appendCardData(caption,identity,item,rank);
  } else {
    if(!item.chapter)art.append(kind);
    art.append(flags);
  }
  if(finish)card.append(make('span','rainbow-sweep'));
  card.append(mast,art,caption);
  return card;
}

function tierTrack(rank){
  const track=make('div','card-tier-track');
  track.setAttribute('aria-label','卡牌稀有度 '+tiers[rank]);
  tiers.forEach((tier,index)=>{
    const chip=make('span',index===rank?'current-tier':'',tier);
    chip.style.setProperty('--chip',colors[index]);
    track.append(chip);
  });
  return track;
}
function drawSkills(values,rank){
  const chart=make('canvas','card-radar');
  chart.width=130;chart.height=118;
  chart.setAttribute('aria-hidden','true');
  const pen=chart.getContext('2d');
  if(!pen)return chart;
  const point=(index,factor)=>[65+Math.sin(index*Math.PI/3)*51*factor,59-Math.cos(index*Math.PI/3)*51*factor];
  function shape(getScale){
    pen.beginPath();
    for(let i=0;i<6;i++){
      const [x,y]=point(i,getScale(i));
      if(i===0)pen.moveTo(x,y);else pen.lineTo(x,y);
    }
    pen.closePath();
  }
  pen.lineWidth=1.5;
  pen.strokeStyle='#7ca9c647';
  for(const radius of [.36,.68,1]){shape(()=>radius);pen.stroke();}
  shape(i=>values[i]/100);
  pen.strokeStyle=colors[rank];
  pen.fillStyle=colors[rank]+'53';
  pen.fill();pen.lineWidth=2;pen.stroke();
  return chart;
}
function appendCardData(caption,identity,item,rank){
  const virtual=!!item.chapter;
  const header=make('div','card-info-head');
  header.append(identity);
  if(item.score!==undefined||item.audience!==undefined){
    const metric=make('div','card-metric');
    const count=make('strong','reveal-count','0');
    count.dataset.value=virtual?item.score:item.audience;
    metric.append(count,make('span','',virtual?'综合能力':item.platform==='B站'?'粉丝':'订阅'));
    header.append(metric);
  }
  caption.append(header);
  const meta=make('div','card-information-row');
  if(virtual){
    meta.append(make('span','',`关注 ${presentationCount.format(item.audience)}`),make('span','',`创作者 Lv.${creatorLevel(item)}`),make('span','',`生涯 ${item.months} 月`));
    const skills=make('div','card-skill-box');
    const numbers=make('dl','card-skill-grid');
    item.stats.forEach((stat,index)=>{
      const pair=make('div');
      pair.append(make('dt','',categories[index]),make('dd','',stat));
      numbers.append(pair);
    });
    skills.append(drawSkills(item.stats,rank),numbers);
    caption.append(meta,skills);
    const tags=make('div','card-trait-row');
    item.traits.forEach(trait=>tags.append(make('span','',trait)));
    caption.append(tags);
  }else{
    if(Number.isSafeInteger(item.uploads))meta.append(make('span','',`投稿 ${presentationCount.format(item.uploads)}`));
    if(item.uid)meta.append(make('span','',`UID ${item.uid}`));
    else if(item.url)meta.append(make('span','',item.group?item.group:item.platform+' 频道'));
    if(meta.childElementCount)caption.append(meta);
  }
  caption.append(tierTrack(rank));
}
const revealBeats=[
  {name:'silver',color:'#d7e7ef',time:480},
  {name:'mint',color:'#87edd1',time:385},
  {name:'blue',color:'#74b8ff',time:300},
  {name:'violet',color:'#c08aff',time:255},
  {name:'gold',color:'#ffd690',time:495},
  {name:'prism',color:'#88f1df',time:375},
  {name:'rose',tier:'SP',color:'#ff79b9',time:320},
  {name:'nebula',tier:'SSP',color:'#a9a2fa',time:340},
  {name:'aurora',tier:'EX',color:'#d2fff5',time:350},
  {name:'eclipse',tier:'SEC',color:'#fff3d4',time:500},
];
const lastRevealBeat=[0,2,3,4,5,6,7,8,9];
const presentationCount=new Intl.NumberFormat('zh-CN');
async function animateFaceData(counter,value,pace){
  if(!counter)return;
  await pace.wait(650,progress=>{
    const count=Math.min(value,Math.floor(value*(1-(1-progress)**3.8)));
    counter.textContent=presentationCount.format(count);
  });
}

async function playSpring(pace,duration,channels,draw){
  let previous=0;
  await pace.wait(duration,progress=>{
    let remaining=(progress-previous)*duration/1000;
    previous=progress;
    while(remaining>.001){
      const step=Math.min(.07,remaining);
      channels.forEach(channel=>channel.advance(step));
      remaining-=step;
    }
    draw(channels.map(channel=>channel.position),progress);
  });
}
function bindRevealedCard(turn,turnover){
  const lift=createSpring(0);
  const glide=driveSpring(lift,value=>{turn.style.transform=`translateY(${value}px)`;});
  let down=null;
  turn.addEventListener('dragstart',event=>event.preventDefault());
  turn.addEventListener('pointerdown',event=>{
    if(!flipped||!event.isPrimary||event.button!==0)return;
    down={id:event.pointerId,x:event.clientX,y:event.clientY,at:performance.now()};
    turn.setPointerCapture(event.pointerId);
  });
  turn.addEventListener('pointermove',event=>{
    if(!down||down.id!==event.pointerId)return;
    const dx=event.clientX-down.x,dy=event.clientY-down.y;
    if(dy<-12&&-dy>Math.abs(dx)*1.2){
      const now=performance.now();
      lift.drag(Math.max(-130,dy*.72),(now-down.at)/1000);
      down.at=now;
      turn.style.transform=`translateY(${lift.position}px)`;
    }
  });
  function release(event){
    if(!down||down.id!==event.pointerId)return;
    const dx=event.clientX-down.x,dy=event.clientY-down.y;
    down=null;
    if(event.type==='pointerup'&&dy<-78&&-dy>Math.abs(dx)*1.2){
      advance(lift.position);
      return;
    }
    glide(0,motionQuery.matches);
    if(event.type==='pointerup'&&Math.hypot(dx,dy)<8){
      const front=turn.dataset.face!=='front';
      turnover(front?180:0,motionQuery.matches);
      turn.dataset.face=front?'front':'back';
      turn.querySelector('.card').setAttribute('aria-hidden',String(!front));
      soundCue('turn',0);
    }
  }
  turn.addEventListener('pointerup',release);
  turn.addEventListener('pointercancel',release);
}

async function showCard(pace=scenePace(lockedOpenSequence)) {
  flipped=false;
  setRevealRainbow(null);
  setPhase('reveal');
  reveal.hidden=false;
  const pull=pulls[cursor];
  const rare=pull.rank>=2;
  stage.classList.remove('prism-release');
  stage.dataset.rarity=tiers[pull.rank];
  stage.style.setProperty('--flare','#abdcf3');
  const flow=make('div','card-flow cinematic');
  const turn=make('div','flip');
  turn.id='flip-card';
  turn.dataset.face='back';
  const cardInner=make('div','flip-inner');
  const back=make('div','card-back');
  const rune=make('b','card-rune','◇');
  const etching=make('span','back-etching');
  etching.setAttribute('aria-hidden','true');
  back.append(etching);
  back.append(rune,make('span','card-back-brand','BLOCK ARCHIVE'));
  const face=cardFace({...pull,layout:'full'});
  face.setAttribute('aria-hidden','true');
  const counter=face.querySelector('.reveal-count');
  const value=Number(counter?.dataset.value)||0;
  cardInner.append(back,face);
  turn.append(cardInner);
  const actions=make('div','reveal-actions');
  flow.append(turn,actions);
  reveal.replaceChildren(flow);
  status.textContent=`第 ${cursor+1} / ${pulls.length} 张`;
  const rise=createSpring(97,{duration:.55,bounce:.19,epsilon:.03});
  const scale=createSpring(.48,{duration:.56,bounce:.17});
  const spin=createSpring(-37,{duration:.56,bounce:.14,epsilon:.03});
  rise.setTarget(0);
  scale.setTarget(1);
  spin.setTarget(0);
  if(!motionQuery.matches){
    await playSpring(pace,525,[rise,scale,spin],([y,zoom,angle],progress)=>{
      turn.style.opacity=String(Math.min(1,progress*5));
      turn.style.transform=`translateY(${y}px) scale(${zoom}) rotateY(${angle}deg)`;
    });
    turn.style.transform='none';
  }
  const finalBeat=lastRevealBeat[pull.rank];
  if(!motionQuery.matches) {
    stage.classList.add('rare-charge');
    for(let index=0;index<=finalBeat;index++){
      const beat=revealBeats[index];
      const duration=finalBeat===0?150:index===0&&!rare?210:beat.time;
      stage.dataset.charge=beat.name;
      const finish=rainbowFinishes[beat.tier];
      stage.classList.toggle('rainbow-charge',!!finish);
      setRevealRainbow(finish);
      stage.style.setProperty('--flare',finish?.glow??beat.color);
      if(index>0)soundCue('charge',Math.min(8,index));
      pace.animation(rune,[
        {transform:'scale(.95) rotate(-8deg)'},
        {transform:'scale(1.13) rotate(0deg)',offset:.35},
        {transform:'scale(1) rotate(0deg)'}
      ],{duration});
      await pace.wait(duration);
    }
  }
  if(q('#flip-card')!==turn)return;
  stage.classList.remove('rare-charge','rainbow-charge');
  delete stage.dataset.charge;
  const finish=rainbowFinishes[tiers[pull.rank]];
  setRevealRainbow(finish);
  stage.style.setProperty('--flare',finish?.glow??colors[pull.rank]);
  soundCue('turn',pull.rank);
  const turnSpring=createSpring(0,{duration:.55,bounce:.16,epsilon:.03});
  const turnCard=driveSpring(turnSpring,value=>{cardInner.style.transform=`rotateY(${value}deg)`;});
  turnSpring.setTarget(180);
  const flip=playSpring(pace,445,[turnSpring],([angle],progress)=>{
    cardInner.style.transform=`rotateY(${progress===1?180:angle}deg)`;
  });
  await pace.wait(147);
  if(q('#flip-card')!==turn)return;
  turn.dataset.face='front';
  face.setAttribute('aria-hidden','false');
  if(experienceReveal?.next===cursor)advanceExperience();
  const incoming=pace.animation(etching,[{opacity:.2},{opacity:.72},{opacity:0}],{duration:rare?610:290});
  stage.classList.toggle('prism-release',pull.rank>=3&&!motionQuery.matches);
  if(finish)pace.animation(face.querySelector('.rainbow-sweep'),[
    {transform:'translateX(-75%)',opacity:.3},
    {opacity:.66,offset:.42},
    {transform:'translateX(75%)',opacity:0}
  ],{duration:1050});
  burst(pull.rank);
  await pace.wait(105);
  soundCue('reveal',pull.rank);
  const metrics=animateFaceData(counter,value,pace);
  await Promise.all([flip,incoming,metrics]);
  if(q('#flip-card')!==turn)return;
  lockedOpenSequence=pace.locked;
  pace.finish();
  openingPace=null;
  flipped=true;
  bindRevealedCard(turn,turnCard);
  const last=cursor>=pulls.length-1;
  actions.append(button('secondary','查看卡片',()=>showDetail(pull.item,'pack')),button('primary',last?'收好卡片':'下一张',()=>advance()));
  if(canBatch(packById[selectedPack]) && !last)actions.append(button('secondary','全部揭晓',showSummary));
  status.textContent=`${cursor+1} / ${pulls.length} · ${tiers[pull.rank]}${pull.isNew?' · 新收录':''}`;
}
async function advance(from=0) {
  if(phase!=='reveal'||!flipped)return;
  flipped=false;
  const turn=q('#flip-card');
  reveal.querySelectorAll('button').forEach(button=>{button.disabled=true;});
  if(turn&&!motionQuery.matches){
    const flight=createSpring(from,{duration:.32,bounce:.04,epsilon:.1});
    flight.setTarget(-143);
    const pace=scenePace(lockedOpenSequence);
    await playSpring(pace,245,[flight],([y],progress)=>{
      turn.style.transform=`translateY(${y}px) scale(${1-.36*progress}) rotateX(${-20*progress}deg)`;
      turn.style.opacity=String(1-progress);
    });
    lockedOpenSequence=pace.locked;
    pace.finish();
  }
  if(cursor<pulls.length-1){cursor++;showCard();}
  else finishSession();
}
function showSummary() {
  if(!['tear','reveal'].includes(phase)||!canBatch(packById[selectedPack]))return;
  setPhase('summary');
  reveal.hidden=false;
  stage.classList.remove('rare-charge','prism-release','rainbow-charge');
  const best=pulls.reduce((rank,pull)=>Math.max(rank,pull.rank),0);
  stage.style.setProperty('--flare',colors[best]);
  const summary=make('div','summary');
  const pageSize=4;
  const pages=Math.ceil(pulls.length/pageSize);
  summary.dataset.size=Math.min(pulls.length,pageSize);
  summary.append(make('h2','',`共 ${pulls.length} 张 · ${pulls.filter(pull=>pull.isNew).length} 张新卡`));
  const grid=make('div','summary-grid');
  const actions=make('div','reveal-actions');
  let page=0;
  const previous=button('secondary','上一页',()=>{page--;renderPage();});
  const next=button('secondary','下一页',()=>{page++;renderPage();});
  const indicator=make('span','summary-pages');
  function renderPage(){
    grid.replaceChildren(...pulls.slice(page*pageSize,(page+1)*pageSize).map(pull=>{
      const card=button('summary-card-link','',()=>showDetail(pull.item,'pack'));
      card.setAttribute('aria-label','查看 '+pull.item.name);
      card.append(cardFace({...pull,layout:'summary'}));
      return card;
    }));
    previous.disabled=page===0;
    next.disabled=page>=pages-1;
    indicator.textContent=`${page+1} / ${pages}`;
    grid.scrollTop=0;
  }
  if(pages>1)actions.append(previous,indicator,next);
  actions.append(button('primary','收好卡片',finishSession));
  summary.append(grid,actions);
  reveal.replaceChildren(summary);
  renderPage();
  status.textContent='';
  setRevealRainbow(null);
  burst(best);
  playSummaryExperience();
}
async function openPack(fast=false) {
  if(phase!=='idle')return;
  const type=packById[selectedPack];
  const requested=fast?batchQuantity(type):1;
  if(!requested||(state.stock[type.id]||0)<requested)return;
  const pool=pickPool(type);
  if(!pool.length&&(!mixed(type)||hasGuarantee(type)))return;
  wakeAudio();
  foilInertia=false;
  const xpBefore=state.xp;
  const oldLevel=levelFor(xpBefore);
  const ownedFiction=tiers.map(()=>[]);
  if(mixed(type)){
    for(const card of collectedCards()){
      if(card.chapter)ownedFiction[currentRank(card)].push(card);
    }
  }
  let guaranteedSlot=-1;
  pulls=Array.from({length:type.count*requested},(_,index)=>{
    const position=index%type.count;
    if(position===0 && hasGuarantee(type))guaranteedSlot=Math.floor(Math.random()*type.count);
    const guaranteed=position===guaranteedSlot;
    const pull=draw(pool,poolWeights(pool,type,guaranteed,oldLevel),type,guaranteed,ownedFiction);
    state.recentPulls=[...state.recentPulls.slice(-19),pull.item.id];
    if(type.id==='basic')state.pity=pull.rank>=2?0:state.pity+1;
    if(pull.rank>=2)state.rareDraws++;
    state.xp+=xpByRank[pull.rank];
    return {...pull,isNew:acquire(pull.item)};
  });
  const newLevel=levelFor(state.xp);
  if(newLevel>oldLevel){gainedLevel={oldLevel,newLevel};state.chests+=newLevel-oldLevel;}
  state.stock[type.id]-=requested;
  state.opened+=requested;
  state.openedKinds[type.id]=true;
  state.draws+=pulls.length;
  saveWithTrophies(true);
  experienceReveal={xp:xpBefore,next:0};
  updateRecord();
  cursor=0;
  setPhase('tear');
  status.textContent='封口开启';
  target.yaw=wrapYaw(pose.yaw)*.27;
  target.pitch=-.035;
  target.roll=-.075*tear.direction;
  lockedOpenSequence=false;
  openingPace=scenePace();
  ruptureRank=pulls.reduce((rank,pull)=>Math.max(rank,pull.rank),0);
  const startingEdge=tear.edge;
  const tearAudio={edge:startingEdge,time:-Infinity};
  if(startingEdge===0)soundCue('tear-start',0);
  await openingPace.wait(startingEdge>0?285:375,progress=>{
    tear.edge=startingEdge+(1.15-startingEdge)*(1-(1-progress)**1.36);
    playTearProgress(tearAudio,tear.edge);
  });
  burst(ruptureRank,true);
  soundCue('tear-release',ruptureRank);
  await openingPace.wait(345,progress=>{tear.release=progress;});
  lockedOpenSequence=openingPace.locked;
  if(fast){openingPace.finish();openingPace=null;showSummary();}
  else showCard(openingPace);
}

const packTilt=Math.PI*.28;
const tearThreshold=.8;
function playTearProgress(tracker,edge){
  if(edge<tracker.edge){tracker.edge=edge;return;}
  const now=performance.now(),delta=edge-tracker.edge;
  if(delta<.025||now-tracker.time<32)return;
  tracker.edge=edge;tracker.time=now;
  soundCue('tear-drag',Math.min(8,Math.round(delta*40)));
}
function sealProgress(drag,x){
  return Math.min(1,Math.max(0,(x-drag.x)*drag.direction/drag.sealWidth));
}
function wrapYaw(yaw){return Math.atan2(Math.sin(yaw),Math.cos(yaw));}
pack.addEventListener('pointerdown',event=>{
  if(phase!=='idle'||!event.isPrimary||event.button!==0)return;
  const bounds=pack.getBoundingClientRect();
  const time=motionQuery.matches?0:frameTime/1000;
  const project=foilProjection(pose,time,bounds.width,bounds.height,sealedFoil);
  const [left,topLeft]=project(0,.944,1);
  const [right,topRight]=project(1,.944,1);
  const at=Math.min(1,Math.max(0,(event.clientX-bounds.left-left)/(right-left||1)));
  const seamY=topLeft+(topRight-topLeft)*at;
  const overSeam=Math.abs(event.clientY-bounds.top-seamY)<Math.max(23,bounds.height*.09);
  const front=Math.cos(pose.yaw)>.48;
  foilInertia=false;
  gesture={
    id:event.pointerId,x:event.clientX,y:event.clientY,last:performance.now(),
    seam:front&&overSeam,mode:'pending',dx:0,dy:0,
    yaw:poseMotion.yaw.position,pitch:poseMotion.pitch.position,speed:0,
    sealWidth:Math.max(110,Math.abs(right-left)),
    radiansPerPixel:Math.PI/Math.max(115,bounds.width*.69)
  };
  pack.setPointerCapture(event.pointerId);
});
pack.addEventListener('pointermove',event=>{
  if(!gesture||gesture.id!==event.pointerId||phase!=='idle')return;
  const drag=gesture;
  const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
  if(drag.mode==='pending'){
    if(Math.hypot(dx,dy)<9)return;
    drag.mode=drag.seam&&Math.abs(dx)>Math.abs(dy)*1.45?'tear':'rotate';
    drag.moved=true;
    for(const axis of ['yaw','pitch','roll'])target[axis]=poseMotion[axis].position;
  }
  const now=performance.now(),dt=Math.max(.007,(now-drag.last)/1000);
  drag.last=now;
  if(drag.mode==='tear'){
    if(!drag.direction){
      drag.direction=Math.sign(dx);
      tear.direction=drag.direction;
      wakeAudio();
      soundCue('tear-start',0);
      drag.tearAudio={edge:0,time:-Infinity};
    }
    tear.edge=sealProgress(drag,event.clientX);
    playTearProgress(drag.tearAudio,tear.edge);
    target.roll=drag.direction*Math.min(.08,tear.edge*.14);
    if(tear.edge>tearThreshold){
      endGesture(event,true);
      return;
    }
  }else{
    drag.speed=drag.speed*.60+(dx-drag.dx)*drag.radiansPerPixel/dt*.40;
    target.yaw=drag.yaw+dx*drag.radiansPerPixel;
    target.pitch=Math.max(-packTilt,Math.min(packTilt,drag.pitch-dy*.009));
    target.roll=Math.max(-.29,Math.min(.29,(dx-drag.dx)*.008));
  }
  drag.dx=dx;
  drag.dy=dy;
  for(const axis of ['yaw','pitch','roll'])poseMotion[axis].drag(target[axis],dt);
});
function endGesture(event,commit=false) {
  if(!gesture||gesture.id!==event.pointerId)return;
  const drag=gesture;
  gesture=null;
  if(!drag.moved)return;
  ignoreClick=true;
  const tick=++inputTick;
  setTimeout(()=>{if(tick===inputTick)ignoreClick=false;},260);
  const released=event.type==='pointerup';
  if(drag.mode==='tear'){
    if(released)tear.edge=sealProgress(drag,event.clientX);
    if((released||commit)&&tear.edge>tearThreshold){
      openPack();
      return;
    }
  }
  if(motionQuery.matches)tear.edge=0;
  tearReturn.position=tear.edge;
  tearReturn.velocity=0;
  tearReturn.setTarget(0);
  target.roll=-.055;
  target.pitch=.085;
  target.yaw=poseMotion.yaw.position=wrapYaw(poseMotion.yaw.position);
  const speed=drag.speed*Math.exp(-(performance.now()-drag.last)/90);
  foilInertia=released&&drag.mode==='rotate'&&!motionQuery.matches&&Math.abs(speed)>.25;
  poseMotion.yaw.velocity=foilInertia?Math.max(-11,Math.min(11,speed)):0;
}
pack.addEventListener('pointerup',endGesture);
pack.addEventListener('pointercancel',endGesture);
pack.addEventListener('lostpointercapture',endGesture);
pack.addEventListener('click',event=>{if(!ignoreClick||event.detail===0)openPack();});
q('#open').addEventListener('click',()=>openPack(true));
all('.amount button').forEach(node=>node.addEventListener('click',()=>{chosen=node.dataset.count;syncPack();}));
const dialog = q('#dialog');
const dialogBody = q('#dialog-body');
function finishSession() {
  resetPack();
  if (gainedLevel) {
    const {oldLevel,newLevel} = gainedLevel;
    gainedLevel = null;
    showLevelUp(oldLevel,newLevel);
  } else {
    pack.focus({preventScroll:true});
  }
}
syncSound();
updateRecord();
resizeEffects();
