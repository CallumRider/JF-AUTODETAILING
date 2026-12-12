/* Specialist price/time estimates for the JF booking form. Loads after booking.js. */
(() => {
  const form = document.querySelector('#booking-form');
  if (!form) return;
  const $ = id => form.querySelector(`#${id}`);
  const service = $('booking-service'), priceOut = form.querySelector('[data-estimate-price]'), timeOut = form.querySelector('[data-estimate-time]');
  const priceNote = form.querySelector('[data-estimate-price-note]'), timeNote = form.querySelector('[data-estimate-time-note]'), breakdown = form.querySelector('[data-estimate-breakdown]');
  const paint = {'1-step':{Small:[130,'3–4 hours'],Medium:[150,'4–5 hours'],Large:[170,'5–6 hours']},'2-step':{Small:[230,'6–8 hours'],Medium:[260,'8–10 hours'],Large:[290,'10–12 hours']}};
  const coat = {'2-year':{Small:110,Medium:120,Large:130},'3-year':{Small:160,Medium:170,Large:180},'4-year':{Small:200,Medium:210,Large:220}};
  const money = n => `£${n}`;
  function refresh(){
    const kind=service.value;
    let amount=null, duration='', label='';
    if(kind==='paint-correction'){
      const stage=$('paint-step').value, size=$('vehicle-size').value, entry=paint[stage]?.[size];
      if(entry){amount=entry[0];duration=entry[1];label=stage==='1-step'?'1-Step Paint Correction':'Multi-Stage Paint Correction';}
    } else if(kind==='ceramic-coating'){
      const term=$('coating-term').value,size=$('vehicle-size-coating').value;
      if(coat[term]?.[size]!==undefined){amount=coat[term][size];duration='Approx. 1 hour 30 minutes';label=`${term} Ceramic Coating`;}
    } else return;
    if(amount===null){priceOut.textContent='Choose package options';timeOut.textContent='Choose package options';priceNote.textContent='Select the correction type or coating length and vehicle size.';timeNote.textContent='';breakdown.innerHTML='';return;}
    const medium=kind==='ceramic-coating' && (($('vehicle-size-coating').value)==='Medium');
    priceOut.textContent=`${money(amount)}${medium?' est.':''}`;
    timeOut.textContent=duration;
    priceNote.textContent=medium?'Medium vehicle price is an estimated midpoint between the supplied small and large prices.':'Estimate based on the selected package and vehicle size.';
    timeNote.textContent=kind==='ceramic-coating'?'Indicative working time.':'Estimated working time supplied by JF.';
    breakdown.innerHTML='';
    const li=document.createElement('li'), left=document.createElement('span'), right=document.createElement('strong');
    left.textContent=`${label} · ${kind==='paint-correction'?$('vehicle-size').value:$('vehicle-size-coating').value} vehicle`;right.textContent=`${money(amount)}${medium?' est.':''}`;li.append(left,right);breakdown.append(li);
  }
  form.addEventListener('change',refresh);
  const params=new URLSearchParams(window.location.search);
  if(params.get('service')==='paint-correction'){
    service.value='paint-correction';$('paint-step').value=params.get('stage')||'';$('vehicle-size').value=params.get('size')||'';
  } else if(params.get('service')==='ceramic-coating'){
    service.value='ceramic-coating';$('coating-term').value=params.get('term')||'';$('vehicle-size-coating').value=params.get('size')||'';
  }
  if(params.has('service')){
    service.dispatchEvent(new Event('change',{bubbles:true}));
    [$('paint-step'),$('vehicle-size'),$('coating-term'),$('vehicle-size-coating')].forEach(el=>el.dispatchEvent(new Event('change',{bubbles:true})));
  }
  refresh();
})();
