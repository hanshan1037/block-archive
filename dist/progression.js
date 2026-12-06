'use strict';

const categories = ['建筑','红石','生存','速通','叙事','整活'];
const chapterNames = ['初次亮相','崭露头角','代表作时期'];
const roleTraits = [
  ['地形塑造','城市规划','室内设计','园林造景'],
  ['活塞机械','自动化农场','逻辑电路','红石载具'],
  ['极限生存','生物图鉴','生存基地','维度探索'],
  ['速通路线','末影龙速杀','地狱竞速','随机种子'],
  ['方块动画','地图叙事','角色演绎','分镜制作'],
  ['多人企划','限时挑战','规则实验','道具整活']
];
const aliases = [
  '灰砖旅人','风井工程师','棱川','砂糖末影','钟楼剪影','苦力怕电台',
  '雪线邮差','磁石榫','苔古','碎门','海盐帧','不合规火把',
  '铜穹','逆轨','松针食堂','余秒','月下底片','羊毛法庭',
  '云沿','眠灯线圈','旧图标','零点矿车','灰纸剧团','落地水桶'
];

function hashWord(word) {
  let hash = 2166136261;
  for (const char of word) hash = Math.imul(hash ^ char.charCodeAt(0),16777619);
  return hash >>> 0;
}
function seededRandom(seed) {
  let value = seed;
  return () => {
    value = (value + 0x6D2B79F5) | 0;
    let next = value;
    next = Math.imul(next ^ next >>> 15,next | 1);
    next ^= next + Math.imul(next ^ next >>> 7,next | 61);
    return ((next ^ next >>> 14) >>> 0) / 4294967296;
  };
}
function fictionalRoster() {
  return aliases.flatMap((name,index) => {
    const role = index % categories.length;
    const random = seededRandom(hashWord('identity-s01-'+index));
    const side = (role + 1 + Math.floor(random()*5)) % categories.length;
    const base = categories.map((_,i) => 31 + Math.floor(random()*26) + (i === role ? 21 : i === side ? 10 : 0));
    const traits = [roleTraits[role][Math.floor(index / 6)], roleTraits[side][Math.floor(random()*4)]];
    const startMonth = 2 + Math.floor(random()*4);
    const startAudience = 100 + Math.round(random()*750);
    const growth = 1.6 + random()*2.8;
    const year = 2016 + Math.floor(random()*10);
    return chapterNames.map((chapter,stage) => {
      const episode = seededRandom(hashWord('episode-s01-'+index+'-'+stage));
      const ranks = stage === 0 ? [0,0,0,1,1,2] : stage === 1 ? [1,1,2,2,2,3] : [2,3,3,4,4,5];
      const rank = ranks[Math.floor((index * 7 % 24)/4)];
      const specialty = [traits[0], ...(stage ? [traits[1]] : []), ...(stage === 2 ? [roleTraits[role][(Math.floor(index/6)+1)%4]] : [])];
      const stats = base.map((n,i) => Math.min(99,n+stage*(i===role ? 9 : i===side ? 7 : 4)+Math.floor(episode()*5)));
      const months = startMonth + [0,12,32][stage] + Math.floor(episode()*3);
      return {
        id:40+index*3+stage, creator:'f'+index, name, chapter, stage, rank:fictionalRank(index,stage,rank),
        category:categories[role], platform:'虚构', traits:specialty, stats, months, year,
        score:Math.round(stats.reduce((sum,n)=>sum+n,0)/stats.length + specialty.length*5),
        audience:Math.round(startAudience * growth**stage * (1+rank*.3)),
        milestone:[`首次公开${specialty[0]}作品`,`以${specialty.at(-1)}完成系列企划`,`发布${specialty[0]}生涯代表作`][stage]
      };
    });
  });
}

const legacySeedLimit = 100_000_000_000;
const proceduralLimit = 101_000_000_000;
const rarityCount = 9;
const proceduralStart = 112;
const expansionStart = proceduralStart+proceduralLimit*3;
const hermits = new Set([14,15,16,17,18,24,25,26,27,28,29,30,31,32,33,34,35,36,37]);
const genreWords = ['远岬','铜雾','浅井','星砂','风蚀','绿砾','烛岩','白榆','峭桥','浮灯','青垣','墨瓦','月栈','苔谷','霜砂','潮影','琥盐','静岸','北索','灰栀','夜松','赤川','素沙','冷杉'];
const givenNames=['小池','阿井','栖栖','扶灯','木乐','栗子','小岛','禾野','程木','拾柒','阿砖','风间','三两','南河','小白榆','吃吃','葡萄','晓杉','眠眠','木桥','蓝莓','山雀','折枝','阿渡','米团','醒山','浅浅','松子','大麦','柚乐','小满','小枫','北辰','安鹿','苔米','慕沙'];
const handleWords=['Vex','Milo','Brim','Fen','Ari','Luma','Nox','Wren','Cinder','Flint','Peb','Ros','Aven','Oak','Moss','Vail','Riv','Koa','Rune','Elio','Kite','Ash','Sol','Tavi','Nova','Lyn','Caly','Lum','Neve','Orin','Fin','Crew'];
const handleEnds=['craft','leaf','ton','byte','vale','stone','fold','kin','well','haven','link','son','ner','wick','bell','mere','burn','loft','le','rix','fall','grove','lane','field'];
function creatorNickname(seed){
  const random=seededRandom(hashWord('block-handle:'+seed));
  const pick=list=>list[Math.floor(random()*list.length)];
  const name=pick(givenNames);
  const word=pick(handleWords)+pick(handleEnds);
  const options=[
    name, name+'official', name+'Channel', name+'的方块间', '会搭房子的'+name,
    '今天'+name+'开荒', name+'不熬夜', word, word+'MC', word+'Plays',
    pick(genreWords)+''+pick(['小筑','日记','研究所','放映室','工房']),
    pick(['今天也在挖矿','天黑先回家','没有带床','红石又亮了','岩浆旁的猫'])+'的'+name,
    name+'_'+word, word, name+'在'+pick(['造桥','修城','种树','看海','铺路','采矿']),
  ];
  return pick(options);
}
function fictionalRank(seed,stage,base){
  if(base>=6)return base;
  const bonus=[.12,.14,.15,.13,.10,.07][base];
  return hashWord('block-tier-v7:'+seed+':'+stage)/4294967296<bonus?base+1:base;
}
function creatorLevel(item){
  return Math.round(item.months*.52+(item.score-20)*.56+Math.log10(1+item.audience)*4+1);
}
function proceduralCard(seed,stage) {
  const random=seededRandom(hashWord('block2-identity-'+seed));
  const role=Math.floor(random()*categories.length);
  const side=(role+1+Math.floor(random()*5))%categories.length;
  random();
  random();
  const base=categories.map((_,i)=>30+Math.floor(random()*31)+(i===role?19:i===side?8:0));
  const primary=roleTraits[role][Math.floor(random()*4)];
  const second=roleTraits[side][Math.floor(random()*4)];
  const year=2014+Math.floor(random()*12);
  const firstMonth=1+Math.floor(random()*7);
  const growth=1.7+random()*2.4;
  const legacyRank=seed<legacySeedLimit?Math.min(5,seed%6+stage):6+(seed-legacySeedLimit)%3;
  const rank=fictionalRank(seed,stage,legacyRank);
  const traits=[primary,...(stage?[second]:[]),...(stage===2?[roleTraits[role][(roleTraits[role].indexOf(primary)+1)%4]]:[])];
  const stats=base.map((n,i)=>Math.min(99,n+stage*(i===role?10:i===side?6:3)));
  return {
    id:proceduralStart+seed*3+stage,seed,creator:'p'+seed,name:creatorNickname(seed),chapter:chapterNames[stage],stage,rank,
    category:categories[role],platform:'虚构',traits,stats,year,
    months:firstMonth+[0,13,35][stage],audience:Math.round((100+seed%620)*growth**stage*(1+legacyRank*.4)),
    score:Math.round(stats.reduce((sum,n)=>sum+n,0)/stats.length+traits.length*5),
    milestone:[`首次公开${primary}作品`,`推出${second}系列`,`完成${primary}代表作`][stage]
  };
}
function randomProcedural(rank) {
  // The saved seed stays stable. New pulls still enter the exact rolled rarity.
  const stage=Math.floor(Math.random()*(Math.min(2,rank)+1));
  if(rank>=6){
    if(rank===6&&Math.random()<.35){
      const residue=5-stage;
      const slots=Math.ceil((legacySeedLimit-residue)/6);
      for(let i=0;i<42;i++){
        const seed=Math.floor(Math.random()*slots)*6+residue;
        if(fictionalRank(seed,stage,5)===6)return proceduralCard(seed,stage);
      }
    }
    const residue=rank-6;
    const slots=Math.ceil((proceduralLimit-legacySeedLimit-residue)/3);
    return proceduralCard(legacySeedLimit+Math.floor(Math.random()*slots)*3+residue,stage);
  }
  const residue=rank-stage;
  const slots=Math.ceil((legacySeedLimit-residue)/6);
  let seed;
  do { seed=Math.floor(Math.random()*slots)*6+residue; }
  while(fictionalRank(seed,stage,rank)!==rank);
  return proceduralCard(seed,stage);
}
const packTypes = [
  {id:'basic',name:'创世纪基础包',mark:'◇',count:1,color:'#a5d6d0',kind:'基础',description:'真人与虚构混合。'},
  {id:'bili',name:'哔哩哔哩包',mark:'B',count:3,color:'#ff9cb6',kind:'平台',description:'保底一张 B 站真实创作者，其余可出现独立虚构创作者。',platform:'B站'},
  {id:'yt',name:'YouTube 包',mark:'▶',count:3,color:'#ff8e83',kind:'平台',description:'保底一张 YouTube 真实创作者，其余可出现独立虚构创作者。',platform:'YouTube'},
  {id:'build',name:'建筑创作包',mark:'▧',count:3,color:'#75d9d4',kind:'主题',description:'至少一张真实建筑创作者。',category:'建筑'},
  {id:'redstone',name:'红石创作包',mark:'✦',count:3,color:'#ffac83',kind:'主题',description:'至少一张真实红石创作者。',category:'红石'},
  {id:'mega',name:'超大稀有包',mark:'✺',count:10,color:'#c4a2ff',kind:'稀有',description:'10 张卡，最低 R。',minRank:1,level:6},
  {id:'gold',name:'黄金真实创作者包',mark:'♜',count:1,color:'#ffd986',kind:'黄金',description:'1 张 SSR 或 UR 真人卡。',real:true,minRank:3,maxRank:4,level:10},
  {id:'real',name:'真实创作者包',mark:'✣',count:1,color:'#aaacee',kind:'真人',description:'1 张真实创作者卡。',real:true},
  {id:'animation',name:'动画创作包',mark:'▣',count:5,color:'#8bcafe',kind:'主题',description:'至少一张真实动画创作者。',category:'动画'},
  {id:'survival',name:'生存实况包',mark:'♜',count:5,color:'#9bbcff',kind:'主题',description:'至少一张真实实况创作者。',category:'实况',level:4},
  {id:'challenge',name:'挑战企划包',mark:'⚑',count:3,color:'#7cb3fa',kind:'主题',description:'至少一张真实挑战创作者。',category:'挑战',level:4},
  {id:'hermit',name:'Hermitcraft 包',mark:'⬡',count:5,color:'#72bde8',kind:'团体',description:'至少一张真人 Hermitcraft 成员卡。其余卡可含独立虚构创作者。',group:'Hermitcraft',level:3},
  {id:'hermit-r',name:'稀有 Hermitcraft 包',mark:'⬢',count:3,color:'#94d7ff',kind:'稀有团体',description:'至少一张真人 Hermitcraft 成员卡，全包最低 R。',group:'Hermitcraft',minRank:1,level:6},
  {id:'build-r',name:'稀有建筑包',mark:'▦',count:3,color:'#7bc2fa',kind:'稀有主题',description:'至少一张真实建筑创作者，全包最低 R。',category:'建筑',minRank:1,level:5},
  {id:'redstone-r',name:'稀有红石包',mark:'✧',count:3,color:'#93c5ff',kind:'稀有主题',description:'至少一张真实红石创作者，全包最低 R。',category:'红石',minRank:1,level:5},
  {id:'animation-r',name:'稀有动画包',mark:'◈',count:3,color:'#b0baff',kind:'稀有主题',description:'至少一张真实动画创作者，全包最低 R。',category:'动画',minRank:1,level:7}
];
const packById = Object.fromEntries(packTypes.map(pack => [pack.id,pack]));
const xpByRank = [1,2,3,4,6,8,11,15,20];
const realChanceByRank = [0,.12,.07,.035,.025,.018,.018,.018,.13];
const initialStock = {basic:10,bili:2,yt:2};
const xpPerLevel = 10;
const marketWindow = 5*60*1000;
const basicCooldown = 5*60*1000;

function levelFor(xp) { return Math.floor(xp/xpPerLevel)+1; }
function baseOdds(level, weights) {
  const log = Math.log1p(Math.max(0,level-1));
  const growth = 1.25*log/(4.8+log);
  const factors = [-.09,-.026,.11,.21,.30,.40,.48,.56,.63];
  const biased = weights.map((weight,index) => weight*Math.exp(growth*factors[index]));
  const sum = biased.reduce((a,b)=>a+b,0);
  return biased.map(weight=>100*weight/sum);
}
function oddsFor(pack, possible, level, weights, pity = 0) {
  const bias=pack.id==='mega'?[0,1.4,1.4,1.4,1.3,1.2,1.1,1.04,1]:pack.id==='gold'?[0,0,0,1,1.65,0,0,0,0]:null;
  const valid = baseOdds(level,weights).map((weight,rank) =>
    possible.includes(rank) ? weight * (bias?.[rank] ?? 1) * (pack.id==='basic' && rank>=2 ? 1 + .008*Math.min(10,pity) : 1) : 0
  );
  const sum = valid.reduce((a,b)=>a+b,0);
  return valid.map(weight=>sum ? weight*100/sum : 0);
}
function withinPack(item,rank,pack) {
  return (!pack.platform || pack.platform===item.platform) &&
    (!pack.real || item.platform!=='虚构') &&
    (!pack.category || item.category===pack.category) &&
    (!pack.group || item.group===pack.group) &&
    rank>=(pack.minRank ?? 0) && rank<=(pack.maxRank ?? rarityCount-1);
}
function stockFromSave(saved) {
  const stock = {...initialStock,...saved};
  if (stock.fiction) stock.bili += stock.fiction;
  delete stock.fiction;
  return stock;
}
const shelfWeights={bili:24,yt:24,build:24,redstone:24,real:18,animation:14,survival:14,challenge:14,hermit:10,'build-r':5,'redstone-r':5,'hermit-r':3.5,'animation-r':3.5,mega:2};
function marketItems(round,level) {
  const anchor=round%2===0?'bili':'yt';
  const candidates=packTypes.filter(type=>!['basic','gold','bili','yt'].includes(type.id) && level>=(type.level||1));
  const random=seededRandom(hashWord('block-market-v3-'+round));
  const slots=4;
  const offers=[anchor];
  while(offers.length<slots && candidates.length){
    let point=random()*candidates.reduce((sum,type)=>sum+shelfWeights[type.id],0);
    const index=candidates.findIndex(type=>(point-=shelfWeights[type.id])<0);
    offers.push(candidates.splice(index,1)[0].id);
  }
  return offers;
}
function goldMilestones(level,claimed){
  return Math.max(0,Math.floor(level/10)-claimed);
}
const trophyTiers = ['石','铁','紫晶','金','下界合金'];
const trophyColors = ['#a6b8c6','#84bcff','#b69af4','#ffd077','#f495bd'];
const trophyDefinitions = [
  ['图鉴','cards','档案收藏家','收录不同卡牌版本',[5,15,35,65,100]],
  ['图鉴','bili','哔哩哔哩档案','收录不同的 B 站创作者',[1,3,6,9,11]],
  ['图鉴','yt','YouTube 档案','收录不同的 YouTube 创作者',[1,5,10,18,28]],
  ['图鉴','build','建筑考察','收录不同的建筑卡',[1,3,6,10,16]],
  ['图鉴','redstone','红石工房','收录不同的红石卡',[1,3,6,9,14]],
  ['图鉴','favorites','策展人','同时标记收藏的卡牌',[1,3,5,10,20]],
  ['生涯','fiction','虚构人物志','认识不同的虚构创作者',[1,4,8,16,24]],
  ['生涯','traits','流派考据','见过不同的虚构专长',[2,5,10,16,24]],
  ['生涯','chapters','完整生涯','收齐三个阶段的虚构人物',[1,2,4,8,16]],
  ['开包','packs','拆封记录','开启卡包次数',[1,5,15,35,80]],
  ['开包','rare','闪卡收藏家','抽到 SR 或以上卡的次数',[1,3,10,25,50]],
  ['开包','kinds','开包实验','开启不同种类的卡包',[1,2,4,6,8]],
  ['成长','level','档案研究员','达到玩家等级',[2,5,10,20,40]],
  ['成长','chests','储藏室','领取升级宝箱次数',[1,3,8,18,35]],
  ['成长','claims','补给常客','领取市场补给次数',[1,3,8,18,35]]
];
const giftPrefix = 'BLOCK1';
const fastHashes = ["744bed5033a3d1d8481736a5d4320dcf6e544af1188756d20b7a4e8c87f94163", "a61d4f8e59c7217f88464e2c9282a5e358b05171b53015bea3e225a5e604f780"];
async function fastTierFor(code) {
  const normalized=code.trim().toUpperCase();
  if(!/^BLOCK-V[12](?:-[A-Z2-9]{5}){3}$/.test(normalized)||!globalThis.crypto?.subtle)return 0;
  const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(normalized));
  const fingerprint=Array.from(new Uint8Array(hash),value=>value.toString(16).padStart(2,'0')).join('');
  return fingerprint==='a61d4f8e59c7217f88464e2c9282a5e358b05171b53015bea3e225a5e604f780'?2:fastHashes.indexOf(fingerprint)+1;
}
async function isPackChoiceCode(code){
  const normalized=code.trim().toUpperCase();
  if(!/^BLOCK-PACK(?:-[A-Z2-9]{5}){3}$/.test(normalized)||!globalThis.crypto?.subtle)return false;
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(normalized));
  const fingerprint=Array.from(new Uint8Array(digest),value=>value.toString(16).padStart(2,'0')).join('');
  return fingerprint==='62ca9c6b4bdabff86e33e5c73d0e2bc5c60eb76fc70b1853ab2e9e2709754806';
}
function giftFor(id) {
  if(id>=expansionStart){
    const card=(id-expansionStart).toString(36);
    return 'BLOCK3-'+card+'-'+hashWord('block3-'+card).toString(36).padStart(7,'0');
  }
  if (id>=proceduralStart) {
    const seed = Math.floor((id-proceduralStart)/3).toString(36);
    const stage = (id-proceduralStart)%3;
    return 'BLOCK2-'+seed+'-'+stage+'-'+hashWord('block2-'+seed+'-'+stage).toString(36).padStart(7,'0');
  }
  const card = id.toString(36);
  return giftPrefix+'-'+card+'-'+hashWord('block-card-s01-'+card).toString(36).padStart(7,'0');
}
function readGift(code) {
  const normalized = code.trim().toLowerCase();
  const expansion=/^block3-([0-9a-z]{1,3})-([0-9a-z]{7})$/.exec(normalized);
  if(expansion){
    const id=expansionStart+parseInt(expansion[1],36);
    return giftFor(id).toLowerCase()===normalized?id:null;
  }
  const procedural = /^block2-([0-9a-z]{1,8})-([0-2])-([0-9a-z]{7})$/.exec(normalized);
  if (procedural) {
    const seed=parseInt(procedural[1],36);
    const id=proceduralStart+seed*3+Number(procedural[2]);
    return seed<proceduralLimit && giftFor(id).toLowerCase()===normalized ? id : null;
  }
  const match = /^block1-([0-9a-z]{1,3})-([0-9a-z]{7})$/.exec(normalized);
  if (!match) return null;
  const id = parseInt(match[1],36);
  return giftFor(id).toLowerCase()===normalized ? id : null;
}

const customGiftActions={"99040d186e428ba217eb9d6d5e5ea7c33554aaa64e95fbbae4a8603e4793be9e": "packs", "6d508b6721e7883d207b63a1bb6383918e91a29c5a848620f4c30d2417c388bb": "level", "55a65609ec8c21ec08401aaa6411b61fbcf879d8a228d939902331cf7288656e": "chests", "52f85b6652b72dcd8217321f35270bf2d53f53d26c77e272a2ecec5867a95bc5": "cards"};
async function customGiftFor(code){
  const normalized=code.trim().toUpperCase();
  if(!/^BLOCK-(CHOOSE|LEVEL|CHEST|CARDS)(?:-[A-Z2-9]{5}){3}$/.test(normalized)||!globalThis.crypto?.subtle)return null;
  const data=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(normalized));
  const hash=Array.from(new Uint8Array(data),value=>value.toString(16).padStart(2,'0')).join('');
  return customGiftActions[hash]??null;
}
