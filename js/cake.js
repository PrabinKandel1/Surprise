(()=>{
  'use strict';
  const candle=document.getElementById('looseCandle'),home=document.getElementById('candleHome'),flame=document.getElementById('flame');
  const modal=document.getElementById('candleModal'),title=document.getElementById('modalTitle'),copy=document.getElementById('modalCopy'),action=document.getElementById('modalAction');
  const instruction=document.getElementById('instruction'),tip=document.getElementById('gestureTip');
  if(!candle||!home||!flame||!modal||!action)return;
  let stage=0,dragging=false,startY=0,delta=0;
  const show=(t,c,b)=>{title.textContent=t;copy.textContent=c;action.textContent=b;modal.classList.add('show');modal.setAttribute('aria-hidden','false');action.focus();};
  const hide=()=>{modal.classList.remove('show');modal.setAttribute('aria-hidden','true');};
  function placeCandle(){if(stage!==0)return;stage=1;candle.style.opacity='0';candle.style.pointerEvents='none';home.classList.add('placed');instruction.textContent='There it is. Your candle is in place.';tip.textContent='A little light, just for you';show('I will light the candle for you.','Because today, every little light deserves to shine for you.','Light it for me ♡');}
  function down(e){if(stage!==0)return;dragging=true;startY=e.clientY;delta=0;try{candle.setPointerCapture(e.pointerId)}catch(_){}}
  function move(e){if(!dragging)return;delta=Math.min(0,e.clientY-startY);candle.style.transform=`translateY(${delta}px)`;}
  function up(){if(!dragging)return;dragging=false;if(delta < -45)placeCandle();else candle.style.transform='';}
  candle.addEventListener('pointerdown',down);candle.addEventListener('pointermove',move);candle.addEventListener('pointerup',up);candle.addEventListener('pointercancel',up);
  candle.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&stage===0){e.preventDefault();placeCandle();}});
  action.addEventListener('click',()=>{
    if(stage===1){stage=2;flame.classList.add('lit');instruction.textContent='Look at that little light. It is shining just for you.';show('Now, make a wish…','Close your eyes, make a wish in your heart, then tap the glowing candle to blow it out.','I am ready ♡');}
    else if(stage===2){hide();tip.textContent='Tap the flame to blow out your candle';home.style.cursor='pointer';home.setAttribute('role','button');home.setAttribute('tabindex','0');home.setAttribute('aria-label','Blow out the candle');home.addEventListener('click',blow,{once:true});home.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();blow();}},{once:true});}
    else if(stage===3)location.href='wish.html';
  });
  function blow(){if(stage!==2)return;stage=3;flame.classList.remove('lit');flame.classList.add('out');instruction.textContent='Your wish is on its way.';tip.textContent='A wish made with all your heart';setTimeout(()=>show('Happy birthday.','May every beautiful wish you made find its way to you. There is one more little moment waiting.','Continue ♡'),550);}
})();
