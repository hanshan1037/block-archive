'use strict';

let rarityFilter = '';
let toastTimer;
let seenMarketRound;
let rewardFlight=0;
let detailOrigin='collection';
let detailScroll=0;
let detailRoute=false;
const formatCount = new Intl.NumberFormat('zh-CN');
const isOwned = item => !!state.copies[item.id];
const categoriesInPool = [...new Set([...realRoster.map(item=>item.category),...categories])];
for (const categoryName of categoriesInPool) {
  q('#gallery-category').append(make('option','',categoryName));
}

const galleryKey='block-gallery-filters-v1';
const galleryFields=['platform','category','owned','sort','group'];
const hideFiction=q('#hide-fiction');
function restoreGalleryPreferences(){
  let preferences={};
  try{preferences=JSON.parse(localStorage.getItem(galleryKey)||'{}')||{};}catch{}
  for(const field of galleryFields){
    const select=q('#gallery-'+field);
    const value=preferences[field];
    if([...select.options].some(option=>option.value===value))select.value=value;
  }
  if(typeof preferences.search==='string')q('#search').value=preferences.search;
  if(tiers.includes(preferences.rarity))rarityFilter=preferences.rarity;
  state.hideFiction=preferences.hideFiction??state.hideFiction;
  hideFiction.setAttribute('aria-pressed',String(state.hideFiction));
}
function saveGalleryPreferences(){
  const preferences={search:q('#search').value,rarity:rarityFilter,hideFiction:state.hideFiction};
  for(const field of galleryFields)preferences[field]=q('#gallery-'+field).value;
  try{localStorage.setItem(galleryKey,JSON.stringify(preferences));}catch{}
}
restoreGalleryPreferences();

function showToast(message) {
  const note = q('#reward-note');
  note.textContent = message;
  note.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>{ note.hidden = true; },4200);
}
function showModal(title) {
  dialog.classList.remove('level-up-dialog');
  dialog.querySelector('form[method=dialog] button').textContent='关闭';
  dialogBody.replaceChildren(make('h2','',title));
  if (!dialog.open) {
    dialog.showModal();
    modalMotion(1,motionQuery.matches);
  }
}
function oddsLine(rank,before,after){
  const row=make('div','odds-row');
  const badge=make('strong','rarity-medal',tiers[rank]);
  badge.dataset.rarity=tiers[rank];
  const digits=after===undefined?before<.01&&before>0?6:3:Math.min(before,after)<.01?6:4;
  row.append(badge,make('span','',before.toFixed(digits)+'%'));
  if(after!==undefined){
    const direction=Math.sign(after-before);
    const value=make('strong',direction>0?'increased':direction<0?'decreased':'steady',after.toFixed(digits)+'%');
    const arrow=make('span','odds-arrow',direction>0?'↗':direction<0?'↘':'–');
    arrow.setAttribute('aria-label',direction>0?'上升':direction<0?'下降':'持平');
    value.append(arrow);
    row.append(value);
  }
  return row;
}
q('#odds').addEventListener('click',()=>{
  const type = packById[selectedPack];
  const pool = pickPool(type);
  showModal(type.name+' · 概率');
  dialogBody.append(make('p','',type.description));
  dialogBody.append(make('p','muted',`该包可抽到 ${pool.length} 位真人。图鉴只显示已收录的卡。`));
  if(mixed(type))dialogBody.append(make('p','muted','抽中虚构卡时，优先从已收录的同稀有度角色中重抽。'));
  poolWeights(pool,type).forEach((chance,rank)=>dialogBody.append(oddsLine(rank,chance)));
  if(hasGuarantee(type)) {
    dialogBody.append(make('h3','','保底真人位'));
    poolWeights(pool,type,true).forEach((chance,rank)=>dialogBody.append(oddsLine(rank,chance)));
  }
  if(type.id==='basic') dialogBody.append(make('p','muted',`已连续 ${state.pity} 张未出 SR 或以上。真人从 R 档起出现。混合包的高稀有度主要来自虚构卡池。`));
});
function showLevelUp(oldLevel,newLevel) {
  showModal('收藏等级提升');
  soundCue('level');
  dialog.classList.add('level-up-dialog');
  dialog.querySelector('form[method=dialog] button').textContent='继续游戏';
  const heading=dialogBody.firstElementChild;
  const mark=make('span','level-mark','◇');
  mark.setAttribute('aria-hidden','true');
  heading.prepend(mark);
  const hero=make('div','level-hero');
  const progression=make('div','level-numbers');
  const before=make('span','',oldLevel);
  const after=make('strong','',newLevel);
  const arrow=make('i','level-arrow');
  arrow.setAttribute('aria-hidden','true');
  progression.setAttribute('aria-label',`从 ${oldLevel} 级提升至 ${newLevel} 级`);
  progression.append(before,arrow,after);
  hero.append(heading,progression,make('b','level-chest',`升级宝箱 +${newLevel-oldLevel} · 已到账`));
  const odds=make('section','level-odds');
  odds.append(make('h3','','基础包概率变化'));
  const header=make('div','odds-row odds-head');
  header.append(make('span','','稀有度'),make('span','','升级前'),make('span','','升级后'));
  odds.append(header);
  const basic=packById.basic;
  const oldOdds=poolWeights(realRoster,basic,false,oldLevel);
  const newOdds=poolWeights(realRoster,basic,false,newLevel);
  oldOdds.forEach((chance,rank)=>odds.append(oddsLine(rank,chance,newOdds[rank])));
  dialogBody.append(hero,odds);
}
async function flyRewards(rewards,source,destination,onFinish,{chest=false}={}){
  const layer=q('#reward-flight');
  const serial=++rewardFlight;
  layer.replaceChildren();
  if(motionQuery.matches){onFinish?.();return;}
  const pace=scenePace();
  const start=source?.getBoundingClientRect();
  const display=make('div','reward-display reward-stream');
  display.dataset.single=String(rewards.length===1);
  const row=make('div','reward-items');
  display.append(row);
  layer.replaceChildren(display);
  const pending=[],flights=[];
  const rect=row.getBoundingClientRect();
  const originX=start?.width?Math.max(-120,Math.min(120,start.x+start.width/2-innerWidth/2)):0;
  const originY=start?.height?Math.max(-160,Math.min(65,start.y+start.height/2-rect.y)):-100;
  wakeAudio();
  if(chest){
    const chestArt=make('div','reward-chest');
    const box=make('div','reward-chest-box');
    const lid=make('div','reward-chest-lid');
    const light=make('div','reward-chest-light');
    const lock=make('div','reward-chest-lock','◇');
    chestArt.append(light,box,lid,lock);
    display.prepend(chestArt);
    soundCue('chest-start');
    await pace.animation(chestArt,[
      {opacity:0,transform:'translateY(18px) scale(.82)'},
      {opacity:1,transform:'translateY(-3px) scale(1.04)',offset:.72},
      {opacity:1,transform:'none'}
    ],{duration:205,fill:'both'});
    if(serial!==rewardFlight){pace.finish();return;}
    soundCue('chest-open');
    pace.animation(lid,[{transform:'rotateX(0deg)'},{transform:'rotateX(-111deg)'}],{duration:280,fill:'forwards'});
    pace.animation(lock,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-23px) scale(.54)'}],{duration:220,fill:'forwards'});
    pace.animation(light,[{opacity:0,transform:'scale(.66)'},{opacity:1,transform:'scale(1.12)',offset:.22},{opacity:0,transform:'scale(1.4)'}],{duration:530,fill:'both'});
    await pace.wait(183);
    pace.animation(chestArt,[{opacity:1},{opacity:.74,offset:.2},{opacity:0}],{duration:350,fill:'forwards'}).then(()=>chestArt.remove());
  }

  function depart({item,id,index}){
    if(serial!==rewardFlight)return;
    item.classList.add('reward-departing');
    const box=item.getBoundingClientRect();
    const tile=id?destination?.querySelector(`[data-stock="${id}"]`):null;
    const slot=tile && tile.offsetWidth && tile.getBoundingClientRect();
    const target=slot && slot.right>0 && slot.left<innerWidth?slot:destination?.getBoundingClientRect();
    const endX=target?.width?Math.max(24,Math.min(innerWidth-24,target.x+target.width/2)):innerWidth/2;
    const endY=target?.height?Math.min(innerHeight-56,target.y+target.height/2):innerHeight-56;
    const x=endX-box.x-box.width/2,y=endY-box.y-box.height/2;
    flights.push(pace.animation(item,[
      {opacity:1,transform:'none'},
      {opacity:1,transform:`translate(${x*.32}px,${y*.32-24}px) scale(.82) rotate(13deg) rotateY(26deg)`,offset:.38},
      {opacity:.58,transform:`translate(${x*.88}px,${y*.85}px) scale(.39) rotate(24deg) rotateY(46deg)`,offset:.85},
      {opacity:0,transform:`translate(${x}px,${y}px) scale(.19) rotate(27deg) rotateY(53deg)`}
    ],{duration:420,fill:'forwards',easing:'cubic-bezier(.31,.53,.37,1)'}).then(()=>{
      item.remove();
      if(serial!==rewardFlight)return;
      if(!pace.locked||index%4===0)soundCue('pack-land');
      if(tile)pace.animation(tile,[{filter:'brightness(1.55)'},{filter:'none'}],{duration:215});
    }));
  }

  for(let i=0;i<rewards.length;i++){
    if(serial!==rewardFlight){pace.finish();return;}
    const {art,id,label,tint}=rewards[i];
    const item=make('div','reward-item');
    item.style.gridColumn=String(i%4+1);
    item.style.setProperty('--reward-tint',tint||'#b7c8ff');
    item.style.setProperty('--lean',((i%4-1.5)*6)+'deg');
    const frame=make('div','reward-frame');
    frame.append(typeof art==='function'?art():art);
    item.append(frame,make('strong','',label));
    row.append(item);
    pending.push({item,id,index:i});
    const arrive=pace.animation(item,[
      {opacity:.36,transform:`translate(${originX*.6}px,${originY*.58}px) scale(.63) rotateY(-46deg)`},
      {opacity:1,transform:'translateY(-8px) scale(1.07) rotateY(9deg)',offset:.69},
      {opacity:1,transform:'none'}
    ],{duration:180,fill:'both',easing:'cubic-bezier(.18,.76,.23,1)'});
    if(!pace.locked||i%4===0)soundCue('pack-arrive',i%8);
    if(pending.length===4)depart(pending.shift());
    if(i+1<rewards.length)await pace.wait(182);
    else await arrive;
  }
  await pace.wait(rewards.length===1?960:110);
  for(const entry of pending){
    if(serial!==rewardFlight){pace.finish();return;}
    depart(entry);
    await pace.wait(135);
  }
  await Promise.all(flights);
  if(serial===rewardFlight){
    layer.replaceChildren();
    onFinish?.();
  }
  pace.finish();
}
function claimChest() {
  if(!state.chests)return;
  const source=q('#chests');
  const origin=source?.getBoundingClientRect();
  const number=state.chests;
  const level=levelFor(state.xp);
  const eligible=packTypes.filter(type=>type.id!=='basic'&&type.id!=='gold'&&level>=(type.level||1));
  const sequence=['mega','real','build','redstone','bili','yt'];
  const delivered=[];
  for(let i=0;i<number;i++){
    const position=state.chestClaims+i;
    const rewardId=sequence[position] || eligible[position%eligible.length].id;
    state.stock[rewardId]=(state.stock[rewardId]||0)+1;
    delivered.push(packById[rewardId]);
  }
  state.chests=0;
  state.chestClaims+=number;
  saveWithTrophies();
  updateRecord();
  syncPack();
  if(dialog.open)dialog.close();
  const pictures=delivered.map(type=>({id:type.id,art:()=>packImage(type),label:type.name,tint:type.color}));
  flyRewards(pictures,{getBoundingClientRect:()=>origin},q('#pack-stock'),()=>{
    showToast(`${number} 个奖励卡包已入库`);
  },{chest:true});
}
q('#chests').addEventListener('click',claimChest);
function closeDetail() {
  if(detailRoute){history.back();return;}
  setView(detailOrigin);
  window.scrollTo(0,detailScroll);
}
window.addEventListener('popstate',()=>{
  if(q('#detail-view').hidden)return;
  detailRoute=false;
  setView(detailOrigin);
  window.scrollTo(0,detailScroll);
});
function showDetail(item,origin) {
  const root=q('#detail-view');
  if(root.hidden){
    detailOrigin=origin||'collection';
    detailScroll=window.scrollY;
    history.pushState({blockDetail:true},'',location.pathname+location.search+'#card-'+item.id);
    detailRoute=true;
    setView('detail');
  } else history.replaceState({blockDetail:true},'',location.pathname+location.search+'#card-'+item.id);
  root.replaceChildren();
  const returnButton=button('secondary detail-return',detailOrigin==='pack'?'返回开包':'返回图鉴',closeDetail);
  const heading=make('h1','',item.name);
  root.append(returnButton,heading);
  heading.tabIndex=-1;
  heading.focus({preventScroll:true});
  window.scrollTo(0,0);
  const count=state.copies[item.id]||0;
  const rank=currentRank(item);
  const header = make('div','detail-header');
  const detail = make('div','detail-card');
  detail.append(cardFace({item,rank},item.name));
  const facts = make('div','detail-facts');
  facts.append(make('span','',`${item.platform} · ${item.category}`),make('strong','',`${tiers[rank]} · 持有 ${count} 张`));
  header.append(detail,facts);
  root.append(header,tierTrack(rank));
  if (item.chapter) {
    facts.append(make('span','',`${item.year} 年出道 · 生涯第 ${item.months} 月`),make('span','',`模拟关注 ${formatCount.format(item.audience)} · 综合分 ${item.score}`),make('span','',`创作者等级 Lv.${creatorLevel(item)}`));
    root.append(make('p','detail-event',item.milestone));
    const meterGroup = make('div','skills');
    item.stats.forEach((value,index)=>{
      const row = make('div','skill');
      const meter = make('meter');
      meter.min = 0;
      meter.max = 100;
      meter.value = value;
      meter.setAttribute('aria-label',categories[index]);
      row.append(make('span','',categories[index]),meter,make('b','',value));
      meterGroup.append(row);
    });
    const traits = make('div','trait-list');
    item.traits.forEach(trait=>traits.append(make('span','',trait)));
    const {profile,png}=skinTextures(item);
    const skinData=make('dl','skin-traits');
    for(const [label,value] of [
      ['发型',profile.hair],['发色',profile.hairDye[0]],['眼型',profile.eyes],['瞳色',profile.iris===profile.secondIris?profile.iris[0]:profile.iris[0]+' / '+profile.secondIris[0]],
      ['服装',profile.outfit[0]],['表情',profile.expression],['出生地',profile.home]
    ]){
      const fact=make('div');fact.append(make('dt','',label),make('dd','',value));skinData.append(fact);
    }
    const download=make('a','secondary channel-link','下载 64×64 皮肤');
    download.href=png;download.download='block-skin-'+item.creator+'.png';
    root.append(skinData,download);
    const chapters=relatedChapters(item).filter(isOwned);
    root.append(meterGroup,traits,make('h3','',`生涯收藏 ${chapters.length} / ${chapterNames.length}`));
    const timeline=make('div','timeline');
    chapters.forEach(card=>{
      const stop=button('secondary',card.chapter,()=>showDetail(card));
      stop.disabled=item.id===card.id;
      timeline.append(stop);
    });
    root.append(timeline);
  } else {
    let link;
    if(item.avatarProvided)facts.append(make('span','','头像由玩家提供'));
    if(item.url||item.platform!=='社区'){
      link=make('a','secondary channel-link',item.url?'打开频道主页':item.platform==='B站'?'在 B 站搜索':'在 YouTube 搜索');
      const query=encodeURIComponent(item.name+' Minecraft');
      link.href=item.url||(item.platform==='B站' ? 'https://search.bilibili.com/all?keyword='+encodeURIComponent(item.name) : 'https://www.youtube.com/results?search_query='+query);
      link.target='_blank';
      link.rel='noopener noreferrer';
    }
    if(item.channelTitle)facts.append(make('span','','频道 · '+item.channelTitle));
    if(item.group)facts.append(make('span','',item.group));
    if(item.audience){
      const source=make('a','snapshot-link',`${formatCount.format(item.audience)} ${item.platform==='B站'?'粉丝':'订阅'} · 快照`);
      source.href=item.source||item.url;source.target='_blank';source.rel='noopener noreferrer';
      facts.append(source);
    }
    if(link)facts.append(link);
  }
  const actions = make('div','detail-actions');
  const favorite = button('secondary',state.favorites[item.id]?'取消最爱':'设为最爱',()=>{
    if (state.favorites[item.id]) delete state.favorites[item.id];
    else state.favorites[item.id] = true;
    saveWithTrophies();
    favorite.textContent = state.favorites[item.id]?'取消最爱':'设为最爱';
    renderGallery();
  });
  actions.append(favorite,button('secondary','复制礼物码',async()=>{
    const code = giftFor(item.id);
    const codeBox = make('input','gift-input');
    codeBox.value = code;
    codeBox.readOnly = true;
    codeBox.setAttribute('aria-label','可复制的礼物码');
    root.querySelector('.gift-input')?.remove();
    root.append(codeBox);
    try {
      await navigator.clipboard.writeText(code);
      codeBox.setAttribute('aria-label','礼物码已复制');
      codeBox.title = '礼物码已复制';
      showToast('已复制礼物码');
    } catch { codeBox.focus(); codeBox.select(); }
  }));
  root.append(actions);
}

function numberField(title,min,max,value){
  const root=make('div','number-field');
  const label=make('label','',title);
  const input=make('input','gift-input');
  input.type='number';
  input.required=true;
  input.min=String(min);
  input.max=String(max);
  input.step='1';
  input.value=String(value);
  const set=(amount)=>{input.value=String(Math.min(max,Math.max(min,amount)));};
  const nudge=(delta)=>set((Number.isFinite(input.valueAsNumber)?Math.round(input.valueAsNumber):min)+delta);
  const controls=make('span','number-controls');
  const less=button('secondary','−',()=>nudge(-1));
  const more=button('secondary','+',()=>nudge(1));
  less.setAttribute('aria-label','减一');
  more.setAttribute('aria-label','加一');
  controls.append(button('secondary','MIN',()=>set(min)),less,input,more,button('secondary','MAX',()=>set(max)));
  input.setAttribute('aria-label',title);
  label.htmlFor='code-quantity';
  input.id='code-quantity';
  root.append(label,controls);
  return {root,input};
}
function chooseGiftPack(repeatable=false){
  showModal(repeatable?'自选卡包补给':'自选一份卡包');
  const quantity=numberField('加入库存的包数',1,50,1);
  if(repeatable)dialogBody.append(quantity.root);
  const list=make('div','gift-pack-picker');
  for(const type of packTypes){
    const choice=button('gift-pack-option','',()=>{
      if(!repeatable&&state.packChoiceClaimed)return;
      if(repeatable&&!quantity.input.reportValidity())return;
      const amount=repeatable?quantity.input.valueAsNumber:1;
      if(!Number.isInteger(amount)||amount<1||amount>50)return;
      if(!repeatable)state.packChoiceClaimed=true;
      state.stock[type.id]=(state.stock[type.id]||0)+amount;
      save();
      syncPack();
      dialog.close();
      showToast(type.name+' ×'+amount+' 已入库');
    });
    choice.append(packImage(type),make('strong','',type.name),make('small','',type.count+' 张 / 包'));
    list.append(choice);
  }
  dialogBody.append(list);
}
function chooseGiftCards(){
  showModal('自选稀有度卡牌');
  const form=make('form','cheat-form');
  const label=make('label','number-field','卡牌稀有度');
  const select=make('select');
  select.setAttribute('aria-label','卡牌稀有度');
  for(const [rank,tier] of tiers.entries()){
    const option=make('option','',tier);
    option.value=String(rank);
    select.append(option);
  }
  select.value='3';
  label.append(select);
  const {root,input}=numberField('收录张数',1,50,1);
  form.append(label,root,make('button','primary','收录卡牌'));
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(!dialog.open||!form.isConnected||!form.reportValidity())return;
    const rank=Number(select.value),amount=input.valueAsNumber;
    if(!tiers[rank]||!Number.isInteger(amount)||amount<1||amount>50)return;
    const realCards=realRoster.filter(item=>currentRank(item)===rank&&!isOwned(item));
    let newCards=0;
    for(let count=0;count<amount;count++){
      const item=realCards.length?realCards.splice(Math.floor(Math.random()*realCards.length),1)[0]:randomProcedural(rank);
      if(acquire(item))newCards++;
    }
    saveWithTrophies();
    updateRecord();
    dialog.close();
    showToast(`已收录 ${amount} 张 ${tiers[rank]} 卡 · 新卡 ${newCards} 张`);
  });
  dialogBody.append(form);
}
function customizePlayer(action){
  const level=action==='level';
  showModal(level?'自定义玩家等级':'添加升级宝箱');
  const form=make('form','cheat-form');
  const max=level?1000:250;
  const {root,input}=numberField(level?'玩家等级（1–1000）':'宝箱数量（1–250）',1,max,level?Math.min(max,levelFor(state.xp)):5);
  form.append(root,make('p','muted',level?'直接设置本浏览器的玩家等级。宝箱通过专用兑换码添加。':'宝箱到账后，在卡包工坊点击「升级宝箱」打开。'),make('button','primary','确认'));
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const amount=Number(input.value);
    if(!form.reportValidity()||!Number.isInteger(amount))return;
    if(level)state.xp=(amount-1)*xpPerLevel;
    else state.chests+=amount;
    if(level)save();else saveWithTrophies();
    updateRecord();
    syncPack();
    dialog.close();
    showToast(level?`玩家等级已设为 ${amount}`:`升级宝箱 +${amount}`);
  });
  dialogBody.append(form);
  input.focus();
}
q('#redeem').addEventListener('click',()=>{
  showModal('兑换礼物码');
  const form = make('form','gift-form');
  const input = make('input','gift-input');
  input.placeholder = '粘贴方块档案礼物码';
  input.setAttribute('aria-label','礼物码');
  input.autocomplete = 'off';
  const submit = make('button','primary','兑换');
  const result = make('p','gift-result');
  result.setAttribute('role','status');
  form.append(input,submit,result);
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    if(submit.disabled)return;
    submit.disabled=true;
    const raw=input.value.trim();
    const [tier,chooser,custom]=await Promise.all([fastTierFor(raw),isPackChoiceCode(raw),customGiftFor(raw)]);
    submit.disabled=false;
    if(!form.isConnected||!dialog.open)return;
    if(custom){
      if(custom==='packs')chooseGiftPack(true);
      else if(custom==='cards')chooseGiftCards();
      else customizePlayer(custom);
      return;
    }
    if(chooser){
      if(state.packChoiceClaimed)result.textContent='这份自选奖励已在本浏览器领取。';
      else chooseGiftPack();
      return;
    }
    if(tier) {
      state.fastTier=Math.max(state.fastTier,tier);
      save();
      syncPack();
      dialog.close();
      showToast(state.fastTier===2?'已解锁全开基础包与其他卡包连开':'已解锁全开基础包');
      return;
    }
    const id=readGift(raw);
    const item=id===null?null:cardById(id);
    if(!item){result.textContent='未识别到这张方块档案卡。';return;}
    if(state.gifted[id]){result.textContent='这个礼物码已在本浏览器兑换。';return;}
    state.gifted[id]=true;
    acquire(item);
    saveWithTrophies();
    updateRecord();
    dialog.close();
    showToast(`已收录「${item.name}${item.chapter?' · '+item.chapter:''}」`);
  });
  dialogBody.append(form);
  input.focus();
});

const galleryPageSize=32;
let galleryPage=0;
let galleryCriteria='';
function renderGallery() {
  if (q('#collection-view').hidden) return;
  const term = q('#search').value.trim().toLowerCase();
  const platform = q('#gallery-platform').value;
  const category = q('#gallery-category').value;
  const ownership = q('#gallery-owned').value;
  const sort = q('#gallery-sort').value;
  const group=q('#gallery-group').value;
  const criteria=JSON.stringify([term,platform,category,ownership,sort,group,state.hideFiction,rarityFilter]);
  if(criteria!==galleryCriteria){
    galleryPage=0;
    galleryCriteria=criteria;
  }
  const library=collectedCards();
  const base = library.filter(item=>
    (!state.hideFiction||item.platform!=='虚构') &&
    (!group || (group==='independent'?!item.group&&item.platform!=='虚构':item.group===group)) &&
    (!platform || platform===item.platform) &&
    (!category || category===item.category) &&
    (!ownership || state.favorites[item.id]) &&
    (!term || [item.name,item.chapter,item.category,item.platform,item.group,...(item.traits || [])].join(' ').toLowerCase().includes(term))
  );
  const filters = q('#rarity-filters');
  filters.replaceChildren();
  const counts=Array(tiers.length).fill(0);
  base.forEach(item=>{counts[currentRank(item)]++;});
  ['',...tiers].forEach((tier,index)=>{
    const count=tier?counts[index-1]:base.length;
    const filter = button('rarity-chip',`${tier || '全部'} ${count}`,()=>{
      rarityFilter = tier;
      saveGalleryPreferences();
      renderGallery();
      filters.children[index].focus({preventScroll:true});
    });
    if (tier) filter.style.setProperty('--chip-color',colors[index-1]);
    filter.setAttribute('aria-pressed',String(rarityFilter===tier));
    filters.append(filter);
  });
  const matching = base.filter(item=>!rarityFilter || tiers[currentRank(item)]===rarityFilter);
  const sorting = {
    audience:(a,b)=>{
      const virtualA=!!a.chapter,virtualB=!!b.chapter;
      if(virtualA!==virtualB)return Number(virtualA)-Number(virtualB);
      return (b.audience||0)-(a.audience||0)||a.id-b.id;
    },
    id:(a,b)=>a.id-b.id,
    recent:(a,b)=>(state.seen[b.id]||0)-(state.seen[a.id]||0),
    rarity:(a,b)=>currentRank(b)-currentRank(a),
    copies:(a,b)=>(state.copies[b.id]||0)-(state.copies[a.id]||0)
  };
  matching.sort(sorting[sort]||sorting.audience);
  q('#gallery-count').textContent = `显示 ${matching.length} 张 · 最爱 ${Object.keys(state.favorites).length} 张`;
  const gallery=q('#gallery');
  const pager=q('#gallery-pagination');
  const pageCount=Math.max(1,Math.ceil(matching.length/galleryPageSize));
  galleryPage=Math.min(galleryPage,pageCount-1);
  const offset=galleryPage*galleryPageSize;
  galleryPortraits.disconnect();
  const fragment=document.createDocumentFragment();
  for(const item of matching.slice(offset,offset+galleryPageSize)){
    const count=state.copies[item.id]||0;
    const rank=currentRank(item);
    const tile=button('','',()=>showDetail(item));
    tile.setAttribute('aria-label',`${tiers[rank]} ${item.name} ${item.chapter||''} 持有 ${count} 张`);
    tile.append(cardFace({item,rank,layout:'gallery'},item.name,`${item.chapter||item.group||item.platform} · ${count} 张`));
    if(state.favorites[item.id])tile.append(make('span','favorite-mark','♥'));
    fragment.append(tile);
  }
  if(!matching.length)fragment.append(make('p','gallery-empty',library.length?'没有匹配的已收录卡牌':'开包获得的卡会出现在这里'));
  gallery.querySelectorAll('.rainbow-card').forEach(card=>rainbowViewport.unobserve(card));
  gallery.replaceChildren(fragment);
  pager.hidden=pageCount<=1;
  pager.replaceChildren();
  if(pageCount<=1)return;
  function changePage(page){
    galleryPage=page;
    renderGallery();
    pager.scrollIntoView({block:'start'});
  }
  const previous=button('secondary','上一页',()=>changePage(galleryPage-1));
  const next=button('secondary','下一页',()=>changePage(galleryPage+1));
  previous.disabled=galleryPage===0;
  next.disabled=galleryPage>=pageCount-1;
  const info=make('span','',`${galleryPage+1} / ${pageCount} 页`);
  info.setAttribute('role','status');
  pager.append(previous,info,next);
}
q('#search').addEventListener('input',()=>{saveGalleryPreferences();renderGallery();});
for(const field of galleryFields)q('#gallery-'+field).addEventListener('change',()=>{saveGalleryPreferences();renderGallery();});

function trophyValues() {
  const owned = collectedCards();
  const fictional = owned.filter(card=>card.creator);
  const chapters = new Map();
  fictional.forEach(card=>chapters.set(card.creator,(chapters.get(card.creator)||0)+1));
  return {
    cards:owned.length,bili:owned.filter(card=>card.platform==='B站').length,
    yt:owned.filter(card=>card.platform==='YouTube').length,
    build:owned.filter(card=>card.category==='建筑').length,
    redstone:owned.filter(card=>card.category==='红石').length,
    fiction:chapters.size,traits:new Set(fictional.flatMap(card=>card.traits)).size,
    chapters:[...chapters.values()].filter(count=>count===chapterNames.length).length,
    packs:state.opened,rare:state.rareDraws,kinds:Object.keys(state.openedKinds).length,
    level:levelFor(state.xp),chests:state.chestClaims,claims:state.marketClaims,
    favorites:Object.keys(state.favorites).length
  };
}
function saveWithTrophies(deferred = false) {
  const values = trophyValues();
  const crossed = [];
  trophyDefinitions.forEach(([,id,title,,steps])=>{
    const prior = state.peaks[id] || 0;
    if (steps.some(step=>step>prior && values[id]>=step)) crossed.push(title);
    state.peaks[id] = Math.max(prior,values[id]);
  });
  save();
  if (crossed.length) {
    const message = '获得奖杯 · '+crossed.join('、');
    if (deferred) trophyNotice = message;
    else showToast(message);
  }
}
function trophySegments(steps,value) {
  const bar = make('div','trophy-segments');
  steps.forEach((step,index)=>{
    const start = steps[index-1] || 0;
    const length = Math.max(0,Math.min(1,(value-start)/(step-start)));
    const barPart = make('span');
    barPart.style.setProperty('--segment-color',trophyColors[index]);
    barPart.style.setProperty('--segment-fill',length*100+'%');
    bar.append(barPart);
  });
  return bar;
}
function renderTrophies() {
  const totals = trophyTiers.map(()=>0);
  const groups = new Map();
  const values = trophyValues();
  trophyDefinitions.forEach(([group,id,title,description,steps])=>{
    const value = Math.max(state.peaks[id] || 0, values[id]);
    const unlocked = steps.filter(step=>value>=step).length;
    for(let i=0;i<unlocked;i++) totals[i]++;
    const next = steps[unlocked];
    const tile = button('trophy-tile','',()=>{
      showModal(title);
      dialogBody.append(make('p','',description),trophySegments(steps,value),
        make('p','', next ? `当前 ${value} · 距${trophyTiers[unlocked]}奖杯还差 ${next-value}` : '全部档位已达成'));
      steps.forEach((step,index)=>{
        const row = make('div','odds-row');
        row.append(make('span','',trophyTiers[index]),make('span','',step+(value>=step?' · 已达成':'')));
        dialogBody.append(row);
      });
    });
    tile.style.setProperty('--award-color',unlocked?trophyColors[unlocked-1]:'#81909a');
    const body = make('div','trophy-tile-body');
    body.append(make('strong','',title),trophySegments(steps,value));
    tile.append(make('span','trophy-emblem',unlocked?trophyTiers[unlocked-1]:'◇'),body,make('small','',next?`${value} / ${next}`:'全部达成'));
    if (!groups.has(group)) groups.set(group,[]);
    groups.get(group).push(tile);
  });
  const overall = q('#trophy-stats');
  const complete = totals.reduce((sum,count)=>sum+count,0);
  const possible = trophyDefinitions.reduce((sum,definition)=>sum+definition[4].length,0);
  const badges = make('div','trophy-badges');
  totals.forEach((total,index)=>{
    const badge=make('span','',`${trophyTiers[index]} ${total}`);
    badge.style.setProperty('--award-color',trophyColors[index]);
    badges.append(badge);
  });
  overall.replaceChildren(make('h2','',`已获 ${complete} / ${possible} 个奖杯档位`),badges);
  const list = q('#trophy-list');
  list.replaceChildren();
  groups.forEach((tiles,group)=>{
    const section = make('section');
    section.append(make('h2','',group),...tiles);
    list.append(section);
  });
}

function countdown(ms) {
  const seconds = Math.max(0,Math.ceil(ms/1000));
  return `${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`;
}
function renderMarket(){
  const now=Date.now();
  const round=Math.floor(now/marketWindow);
  const level=levelFor(state.xp);
  if(state.marketRound!==round){
    state.marketRound=round;
    state.shelfClaims={};
  }
  seenMarketRound=round;
  q('#market-reset').textContent='货架更新 '+countdown(marketWindow-now%marketWindow);
  const market=q('#market-list');
  market.replaceChildren();
  function offer(id){
    const type=packById[id],basic=id==='basic',gold=id==='gold';
    const entitlement=gold?goldMilestones(level,state.goldClaimed):1;
    const nextGold=(state.goldClaimed+1)*10;
    const claimed=basic?now-state.basicLast<basicCooldown:gold?entitlement===0:!!state.shelfClaims[id];
    const amount=basic?5:gold?entitlement:1;
    const tile=make('article','market-card');
    tile.dataset.offer=id;
    tile.style.setProperty('--tile-color',type.color);
    const illustration=make('div','market-art');
    illustration.append(packImage(type));
    const caption=make('div','market-caption');
    caption.append(make('h2','',type.name+(basic?' ×5':'')),make('p','',gold?'每升 10 级可领 1 包 · 每包 1 张':type.description));
    const action=gold?(claimed?`等级 ${nextGold} 可领取`:`免费领取 ×${amount}`):claimed?(basic?'等待补货':'本轮已领取'):'免费领取';
    const claim=button('primary',action,()=>{
      const current=Date.now();
      let delivery=amount;
      if(basic){
        if(current-state.basicLast<basicCooldown)return;
        state.basicLast=current;
      }else if(gold){
        delivery=goldMilestones(levelFor(state.xp),state.goldClaimed);
        if(!delivery)return;
        state.goldClaimed+=delivery;
      }else{
        if(Math.floor(current/marketWindow)!==round||state.shelfClaims[id]){renderMarket();return;}
        state.shelfClaims[id]=true;
      }
      state.stock[id]=(state.stock[id]||0)+delivery;
      state.marketClaims++;
      wakeAudio();
      soundCue('market',gold?4:0);
      saveWithTrophies();
      syncPack();
      renderMarket();
      showToast(type.name+' ×'+delivery+' 已入库');
    });
    claim.disabled=claimed;
    if(basic)claim.id='basic-claim';
    caption.append(claim);
    tile.append(illustration,caption);
    return tile;
  }
  const rotations=make('div','market-shelf');
  rotations.append(...marketItems(round,level).map(offer));
  const standing=make('div','market-shelf market-standing');
  standing.append(offer('basic'),offer('gold'));
  market.append(make('h2','market-section','本轮补给'),rotations,make('h2','market-section','常驻补给'),standing);
}
setInterval(()=>{
  if (q('#market-view').hidden) return;
  const now = Date.now();
  if (seenMarketRound!==Math.floor(now/marketWindow)) { renderMarket(); return; }
  q('#market-reset').textContent = '货架更新 '+countdown(marketWindow-now%marketWindow);
  const basic = q('#basic-claim');
  const left = basicCooldown-(now-state.basicLast);
  basic.disabled = left>0;
  basic.textContent = left>0 ? countdown(left)+' 后可领' : '免费领取';
},1000);

function renderNews() {
  const panel = q('#news-list');
  panel.replaceChildren(make('h2','','变动记录'));
  if (!state.changes.length) panel.append(make('p','','暂无稀有度变动。'));
  state.changes.forEach(({id,previous,next,time})=>{
    const item = cardById(id);
    if (!item) return;
    const entry = make('div','entry');
    const bump = make('strong','',`${tiers[previous]} 升至 ${tiers[next]}`);
    bump.style.color = colors[next];
    entry.append(make('span','',item.name),bump,make('small','',new Date(time).toLocaleDateString('zh-CN')));
    panel.append(entry);
  });
}
q('#simulate').addEventListener('click',()=>{
  const candidates = realRoster.filter(item=>currentRank(item)<4);
  if (!candidates.length) {
    q('#simulate').disabled = true;
    q('#simulate').textContent = '本轮模拟已结束';
    return;
  }
  const item = candidates[Math.floor(Math.random()*candidates.length)];
  const previous = currentRank(item);
  const next = previous+1;
  state.overrides[item.id] = next;
  state.changes.unshift({id:item.id,previous,next,time:Date.now()});
  save();
  renderNews();
});
const modalMotion=driveSpring(createSpring(0),value=>{
  dialog.style.transform=`translateY(${(1-value)*16}px) scale(${.965+value*.035})`;
  dialog.style.opacity=String(Math.max(0,Math.min(1,value)));
});
dialog.addEventListener('close',()=>{if(!dialog.open)modalMotion(0,true);});

q('#settings').addEventListener('click',()=>{
  showModal('设置');
  const list=make('div','settings-list');
  function setting(text,checked,action){
    const row=make('label','setting-row');
    const input=make('input');
    input.type='checkbox';input.checked=checked;
    input.addEventListener('change',()=>action(input.checked));
    row.append(make('span','',text),input);list.append(row);
  }
  setting('开包与奖励音效',state.sound,on=>{
    state.sound=on;syncSound();save();
    if(on){wakeAudio();soundCue('toggle');}
  });
  const row=make('label','setting-row volume-setting');
  const slider=make('input');slider.type='range';slider.min='0';slider.max='100';slider.value=String(state.volume);
  const volume=make('output','',slider.value+'%');
  row.append(make('span','','音量'),slider,volume);
  slider.addEventListener('input',()=>{
    state.volume=Number(slider.value);volume.textContent=slider.value+'%';syncSound();save();
  });
  slider.addEventListener('change',()=>{wakeAudio();soundCue('toggle');});
  list.append(row);
  setting('减少动态效果',state.reduceMotion,on=>{state.reduceMotion=on;syncRainbowMotion();save();});
  const preview=button('secondary','试听稀有卡音效',()=>{
    wakeAudio();
    if(!state.sound||!state.volume){showToast('请先开启音效并调高音量');return;}
    soundCue('toggle');
    setTimeout(()=>soundCue('charge',3),115);
    setTimeout(()=>soundCue('reveal',4),385);
  });
  list.append(preview,button('secondary','安装到桌面',()=>installArchive()));
  if(state.fastTier){
    list.append(button('secondary','关闭连开模式',()=>{
      state.fastTier=0;
      save();
      syncPack();
      dialog.close();
      showToast('连开已关闭。可用原兑换码重新开启。');
    }));
  }
  list.append(button('secondary danger','清空本机游戏数据',()=>{
    showModal('确认清空本机游戏数据');
    const description=make('p','', '将删除此浏览器里的图鉴、库存、等级、奖杯、兑换记录和偏好。此操作无法撤销。');
    dialogBody.append(description,button('secondary danger','确认清空',()=>{
      try{
        localStorage.removeItem(key);
        localStorage.removeItem(galleryKey);
      }catch{
        showToast('浏览器拒绝修改存档');
        return;
      }
      location.replace(location.pathname);
    }));
    dialog.querySelector('form[method=dialog] button').textContent='取消';
  }));
  list.append(make('p','muted','方块档案 · 第 13 版。收藏与设置保存在此浏览器。'));

  dialogBody.append(list);
});

const panels=['pack','collection','trophies','market','news','detail'];
const panelMotion=Object.fromEntries(panels.map(name=>{
  const panel=q('#'+name+'-view');
  const spring=createSpring(name==='pack'?1:0);
  panel.style.setProperty('--view-motion',spring.position);
  return [name,driveSpring(spring,value=>{
    panel.style.setProperty('--view-motion',value);
    if(value===0&&panel.inert)panel.hidden=true;
  })];
}));
const nav=q('nav');
const highlight=make('span','nav-highlight');
highlight.setAttribute('aria-hidden','true');
nav.append(highlight);
const slideHighlight=driveSpring(createSpring(0,{epsilon:.08}),value=>{highlight.style.transform=`translateX(${value}px)`;});
const resizeHighlight=driveSpring(createSpring(0,{epsilon:.08}),value=>{highlight.style.width=Math.max(0,value)+'px';});
function moveHighlight(immediate=false){
  const active=nav.querySelector('[aria-current]');
  if(!active)return;
  slideHighlight(active.offsetLeft+active.offsetWidth*.21,immediate||motionQuery.matches);
  resizeHighlight(active.offsetWidth*.58,immediate||motionQuery.matches);
}
moveHighlight(true);
new ResizeObserver(()=>moveHighlight(true)).observe(nav);

function setView(view) {
  for(const name of panels){
    const panel=q('#'+name+'-view');
    if(name===view){
      panel.hidden=false;
      panel.inert=false;
      panelMotion[name](1,motionQuery.matches);
    }else{
      panel.inert=true;
      panelMotion[name](0,motionQuery.matches||panel.hidden);
    }
  }
  all('nav button').forEach(node=>{
    if (node.dataset.view===(view==='detail'?detailOrigin:view)) node.setAttribute('aria-current','page');
    else node.removeAttribute('aria-current');
  });
  moveHighlight();
  if (view==='collection') renderGallery();
  if (view==='trophies') renderTrophies();
  if (view==='market') renderMarket();
  if (view==='news') renderNews();
  if (view==='pack') {resizeEffects();startFoil();}
  window.scrollTo(0,0);
}
all('[data-view]').forEach(node=>node.addEventListener('click',()=>{
  if(detailRoute){detailRoute=false;history.replaceState({},'',location.pathname+location.search);}
  setView(node.dataset.view);
}));
hideFiction.addEventListener('click',()=>{
  state.hideFiction=!state.hideFiction;
  hideFiction.setAttribute('aria-pressed',String(state.hideFiction));
  if(state.hideFiction && q('#gallery-platform').value==='虚构'){
    q('#gallery-platform').value='';
    q('#gallery-platform').dispatchEvent(new Event('change'));
    return;
  }
  saveGalleryPreferences();
  renderGallery();
});
function inlineFilter(select) {
  const panel=make('details','inline-filter');
  const toggle=make('summary');
  const menu=make('div','inline-options');
  const search=make('input','inline-search');
  search.type='search';
  search.placeholder='搜索选项';
  search.setAttribute('aria-label','搜索'+select.getAttribute('aria-label'));
  const list=make('div','inline-list');
  menu.append(search,list);
  panel.append(toggle,menu);
  select.before(panel);
  select.hidden=true;
  function update() {
    toggle.textContent=select.selectedOptions[0]?.textContent||select.getAttribute('aria-label');
    list.replaceChildren();
    const term=search.value.trim().toLowerCase();
    for(const option of select.options) {
      if(!option.textContent.toLowerCase().includes(term))continue;
      const choice=button('inline-choice',option.textContent,()=>{
        select.value=option.value;
        select.dispatchEvent(new Event('change'));
        panel.open=false;
        toggle.focus({preventScroll:true});
      });
      choice.setAttribute('aria-pressed',String(option.selected));
      list.append(choice);
    }
    if(!list.children.length)list.append(make('p','muted','无匹配项'));
  }
  panel.addEventListener('toggle',()=>{
    if(!panel.open)return;
    all('.inline-filter[open]').filter(other=>other!==panel).forEach(other=>{other.open=false;});
    search.value='';
    update();
  });
  panel.addEventListener('keydown',event=>{
    if(event.key==='Escape'){panel.open=false;toggle.focus();}
  });
  search.addEventListener('input',update);
  select.addEventListener('change',update);
  update();
}
['#gallery-group','#gallery-platform','#gallery-category','#gallery-owned','#gallery-sort'].forEach(selector=>inlineFilter(q(selector)));
document.addEventListener('pointerdown',event=>{
  all('.inline-filter[open]').filter(panel=>!panel.contains(event.target)).forEach(panel=>{panel.open=false;});
});
syncPack();
startFoil();
const deepLink=/^#card-(\d+)$/.exec(location.hash);
if(deepLink){
  const item=cardById(deepLink[1]);
  history.replaceState({},'',location.pathname+location.search);
  if(item&&isOwned(item))showDetail(item);
}
