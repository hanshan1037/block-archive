'use strict';

function createPackSound(context) {
  const compressor=context.createDynamicsCompressor();
  compressor.threshold.value=-18;
  compressor.knee.value=16;
  compressor.ratio.value=4;
  const master=context.createGain();
  master.gain.value=.75;
  master.connect(compressor).connect(context.destination);

  const noiseBuffer=context.createBuffer(1,Math.ceil(context.sampleRate*.3),context.sampleRate);
  const samples=noiseBuffer.getChannelData(0);
  for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
  const space=context.createConvolver();
  const impulse=context.createBuffer(2,Math.ceil(context.sampleRate*.65),context.sampleRate);
  for(let channel=0;channel<2;channel++){
    const data=impulse.getChannelData(channel);
    for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*(1-i/data.length)**3.7*.32;
  }
  space.buffer=impulse;
  const wet=context.createGain();wet.gain.value=.13;
  space.connect(wet).connect(master);

  function envelope(at,length,volume,air,attack=.012){
    const gain=context.createGain();
    gain.gain.setValueAtTime(.0001,at);
    gain.gain.exponentialRampToValueAtTime(volume,at+Math.min(attack,length*.38));
    gain.gain.exponentialRampToValueAtTime(.0001,at+length);
    gain.connect(master);
    if(air)gain.connect(space);
    return gain;
  }
  function tone(at,frequency,length,volume,shape='sine',air=true,end=frequency){
    const oscillator=context.createOscillator();
    oscillator.type=shape;
    oscillator.frequency.setValueAtTime(frequency,at);
    if(end!==frequency)oscillator.frequency.exponentialRampToValueAtTime(end,at+length*.77);
    oscillator.connect(envelope(at,length,volume,air));
    oscillator.start(at);
    oscillator.stop(at+length+.025);
  }
  function crystal(at,hz,volume,tail=.56){
    tone(at,hz,tail,volume);
    tone(at,hz*2.015,tail*.56,volume*.28);
    tone(at,hz*2.99,tail*.27,volume*.12);
  }
  function foil(at,frequency,length,volume,sweep,q=.75){
    const source=context.createBufferSource();
    source.buffer=noiseBuffer;
    const filter=context.createBiquadFilter();
    filter.type='bandpass';filter.Q.value=q;
    filter.frequency.setValueAtTime(frequency,at);
    filter.frequency.exponentialRampToValueAtTime(sweep,at+length*.9);
    source.connect(filter).connect(envelope(at,length,volume,false,.003));
    source.start(at);
    source.stop(at+length);
  }
  function foilSeam(at){
    foil(at,1180,.18,.105,6200,1.15);
    for(let i=0;i<8;i++)foil(at+.019*i,1720+i*350,.026,.064+(i%3)*.02,3950+i*280,1.7);
    foil(at+.135,5600,.095,.17,2260,2.2);
    tone(at+.144,164,.081,.12,'triangle',false,74);
    tone(at+.153,101,.19,.2,'sine',false,46);
    tone(at+.162,526,.08,.042,'triangle',false,369);
  }
  function faceStrike(at,rich){
    tone(at,105,.22,rich?.23:.145,'sine',false,47);
    tone(at+.007,273,.12,.072,'triangle',false,141);
    foil(at+.004,2900,.055,.085,5100,2.3);
    foil(at+.025,1340,.1,.045,730,.95);
  }
  let lastArrival=-1;
  const brightArrival=[523.25,659.25,783.99,880,987.77,1046.5,1174.66,1318.51];
  return {
    setVolume(value){master.gain.setTargetAtTime(Math.max(0,Math.min(1,value)),context.currentTime,.022);},
    play(event,rank=0){
      const at=context.currentTime+.014;
      const roots=[261.63,293.66,349.23,392,466.16,523.25,622.25,698.46,783.99];
      if(event==='tear-start'){
        foil(at,1650,.07,.085,4150,1.6);
        return;
      }
      if(event==='tear-drag'){
        const strength=Math.max(0,Math.min(8,rank))/8;
        const center=1700+Math.random()*1450+strength*1100;
        foil(at,center,.047+strength*.025,.055+strength*.07,center*1.6,1.5);
        if(strength>.3)foil(at+.014,center*1.25,.033,.037+strength*.035,center*.72,2.1);
        return;
      }
      if(event==='tear'){foilSeam(at);return;}
      if(event==='tear-release'){
        foil(at,4200,.085,.09,1180,1.45);
        tone(at,209,.14,.085,'triangle',false,94);
        crystal(at+.052,roots[rank]*2,.048,.42);
        return;
      }
      if(event==='experience'){
        const note=rank===10?1046.5:brightArrival[(rank+5)%brightArrival.length];
        tone(at,note,.074,.055,'triangle',false);
        crystal(at+.018,note*1.5,.047,.24);
        if(rank===10)crystal(at+.079,1318.51,.054,.25);
        return;
      }
      if(event==='charge'){
        const hz=roots[rank];
        tone(at,hz*.5,.23,.055,'triangle',true,hz*.66);
        foil(at,820+rank*150,.115,.055,2360+rank*300,1.5);
        crystal(at+.021,hz*1.5,.086,.34);
        if(rank>=3)crystal(at+.053,hz*2,.054,.52);
        if(rank>=5)crystal(at+.095,hz*2.375,.038,.66);
        return;
      }
      if(event==='turn'){
        foil(at,1760,.145,.12,6190,1.5);
        tone(at+.018,188,.18,.10,'triangle',true,93);
        foil(at+.105,4100,.06,.085,1900,1.8);
        return;
      }
      if(event==='reveal'){
        faceStrike(at,rank>=2);
        if(rank===0){
          crystal(at+.046,523.25,.093,.31);
          crystal(at+.136,659.25,.047,.32);
          return;
        }
        const hz=rank>=4?261.63:293.66;
        const chord=rank>=6?[1,1.5,2,2.5,3,4,4.5]:rank>=3?[1,1.5,2,2.52,3,4]:[1.5,2,2.52];
        tone(at+.018,hz*.5,rank>=3?.54:.25,rank>=3?.14:.07,'triangle',true,hz*.435);
        if(rank>=3){
          foil(at+.014,1830,.21,.093,7310,1.35);
          crystal(at+.04,hz*3,.067,.54);
          [1,1.5,2].forEach(ratio=>tone(at+.055,hz*ratio,rank>=4?.89:.61,.034,'sine',true));
        }
        chord.forEach((ratio,index)=>crystal(at+.058+index*(rank>=3?.093:.079),hz*ratio,.108/(1+index*.30),.38+rank*.085));
        if(rank>=4)crystal(at+.49,hz*5,.040,.82);
        if(rank>=6)crystal(at+.62,1760,.061,1.12);
        return;
      }
      if(event==='chest-start'){
        tone(at,118,.22,.17,'triangle',false,73);
        foil(at+.026,1370,.065,.10,940,1.4);
        return;
      }
      if(event==='chest-open'){
        foil(at,1640,.14,.10,2090,1.45);
        tone(at+.04,294,.088,.14,'triangle',false,122);
        tone(at+.074,79,.34,.20,'sine',false,44);
        [392,523.25,659.25,783.99,1046.5].forEach((hz,i)=>crystal(at+.084+i*.058,hz,.10/(1+i*.2),.49));
        return;
      }
      if(event==='market'){
        tone(at,207,.12,.085,'triangle',false,112);
        crystal(at+.035,rank?659.25:523.25,.08,.27);
        crystal(at+.088,rank?1046.5:783.99,.07,.35);
        return;
      }
      if(event==='pack-arrive'){
        if(at-lastArrival<.055)return;
        lastArrival=at;
        foil(at,3200,.043,.076,1600,1.65);
        tone(at,233,.068,.075,'triangle',false,117);
        crystal(at+.018,brightArrival[rank%8],.067,.21);
        return;
      }
      if(event==='pack-land'){
        tone(at,194,.068,.054,'triangle',false,92);
        foil(at,1700,.04,.054,780,1.3);
        return;
      }
      if(event==='level'){
        [329.63,392,523.25,659.25].forEach((hz,index)=>crystal(at+index*.096,hz,.074,.72));
        return;
      }
      crystal(at,587.33,.062,.26);
    }
  };
}
