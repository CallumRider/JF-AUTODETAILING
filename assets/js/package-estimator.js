/* JF Auto Detailing — paint correction & ceramic coating estimator */
(() => {
  const picker = document.querySelector('[data-package-picker]');
  if (!picker) return;
  const type = picker.querySelector('#package-type'), step = picker.querySelector('#package-step'), term = picker.querySelector('#package-term'), size = picker.querySelector('#package-size');
  const stepWrap = picker.querySelector('[data-package-step-wrap]'), termWrap = picker.querySelector('[data-package-term-wrap]'), sizeWrap = picker.querySelector('[data-package-size-wrap]');
  const title = picker.querySelector('[data-package-title]'), description = picker.querySelector('[data-package-description]'), price = picker.querySelector('[data-package-price]'), time = picker.querySelector('[data-package-time]'), next = picker.querySelector('[data-package-continue]');
  const correction = {'1-step':{Small:{price:130,time:'3–4 hours'},Medium:{price:150,time:'4–5 hours'},Large:{price:170,time:'5–6 hours'}},'2-step':{Small:{price:230,time:'6–8 hours'},Medium:{price:260,time:'8–10 hours'},Large:{price:290,time:'10–12 hours'}}};
  const coatings = {'2-year':{Small:110,Medium:120,Large:130},'3-year':{Small:160,Medium:170,Large:180},'4-year':{Small:200,Medium:210,Large:220}};
  const gbp = n => `£${n}`;
  function result(){
    if(type.value==='paint-correction' && step.value && correction[step.value][size.value]){const v=correction[step.value][size.value];return {title:step.value==='1-step'?'1-Step Paint Correction':'Multi-Stage Paint Correction',description:`${size.value} vehicle · ${v.time}.`,price:gbp(v.price),time:v.time,query:{service:'paint-correction',stage:step.value,size:size.value,estimate:v.price,estimateTime:v.time}};}
    if(type.value==='ceramic-coating' && term.value && coatings[term.value][size.value]){const n=coatings[term.value][size.value];return {title:`${term.value.replace('-',' ')} Ceramic Coating`,description:`${size.value} vehicle · approximate working time 1 hour 30 minutes.${size.value==='Medium'?' Medium price is an estimated midpoint between the supplied small and large prices.':''}`,price:`${gbp(n)}${size.value==='Medium'?' est.':''}`,time:'Approx. 1 hour 30 minutes',query:{service:'ceramic-coating',term:term.value,size:size.value,estimate:n,estimateTime:'Approx. 1 hour 30 minutes'}};}
    return null;
  }
  function update(){
    const paint=type.value==='paint-correction', coat=type.value==='ceramic-coating';stepWrap.hidden=!paint;termWrap.hidden=!coat;sizeWrap.hidden=!(paint||coat);
    const v=result();
    if(!type.value){title.textContent='Choose a service to build your package.';description.textContent='Select paint correction or ceramic coating, then choose the package and vehicle size.';price.textContent='—';time.textContent='—';}
    else if(!v){title.textContent=paint?'Choose your correction stage and vehicle size.':'Choose your coating length and vehicle size.';description.textContent='Your estimated price and working time will appear once all options are selected.';price.textContent='Select options';time.textContent='Select options';}
    else{title.textContent=v.title;description.textContent=v.description;price.textContent=v.price;time.textContent=v.time;}
    next.disabled=!v;next.textContent=v?'Continue to booking':'Choose all options to continue';next.dataset.bookingQuery=v?new URLSearchParams(v.query).toString():'';
  }
  [type,step,term,size].forEach(el=>el.addEventListener('change',update));
  next.addEventListener('click',()=>{if(!next.disabled)window.location.href=`booking.html?${next.dataset.bookingQuery}`;});
  update();
})();
