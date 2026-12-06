'use strict';

function createSpring(position, {duration=.5,bounce=.16,epsilon=.001}={}) {
  const omega=2*Math.PI/duration;
  const damping=2*(1-bounce)*omega;
  const maxStep=Math.min(1/120,1/(omega*5));
  return {
    position, velocity:0, target:position,
    setTarget(value){this.target=value;},
    drag(value,dt){
      if(dt>0)this.velocity=(value-this.position)/Math.max(.008,dt);
      this.position=value;
    },
    advance(dt){
      const steps=Math.ceil(Math.min(dt,.12)/maxStep);
      if(!steps)return false;
      const step=Math.min(dt,.12)/steps;
      for(let i=0;i<steps;i++){
        this.velocity+=(-damping*this.velocity-omega*omega*(this.position-this.target))*step;
        this.position+=this.velocity*step;
      }
      if(Math.abs(this.position-this.target)>epsilon || Math.abs(this.velocity)>epsilon*omega)return true;
      this.position=this.target;
      this.velocity=0;
      return false;
    }
  };
}

function advanceInertia(channel,dt,friction=6.5){
  const decay=Math.exp(-friction*dt);
  channel.position+=channel.velocity*(1-decay)/friction;
  channel.velocity*=decay;
  if(Math.abs(channel.velocity)<.015)channel.velocity=0;
}

function driveSpring(spring,draw){
  let frame=0, last=0;
  function tick(now){
    frame=0;
    const moving=spring.advance(last?(now-last)/1000:1/60);
    last=now;
    draw(spring.position);
    if(moving)frame=requestAnimationFrame(tick);
  }
  return (target,immediate=false)=>{
    spring.setTarget(target);
    if(immediate){
      cancelAnimationFrame(frame);
      frame=0;
      spring.position=target;
      spring.velocity=0;
      draw(target);
    }else if(!frame){
      last=0;
      frame=requestAnimationFrame(tick);
    }
  };
}
