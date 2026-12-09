/* English calendar for the booking form (native date pickers follow the visitor's device language). */
(function(){
  if(typeof flatpickr==='undefined') return;
  var pairs=[['arrival','departure'],['check-in','check-out'],['home-checkin','home-checkout']];
  var nativeValue=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value');
  var nativeMin=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'min');
  function setup(el){
    var fp=flatpickr(el,{
      dateFormat:'Y-m-d', altInput:true, altFormat:'D j M Y', altInputClass:el.className||'',
      allowInput:false, disableMobile:true, static:true, monthSelectorType:'static', locale:{firstDayOfWeek:1},
      minDate:el.getAttribute('min')||null,
      defaultDate:el.value||null,
      onReady:function(s,d,inst){ inst.altInput.placeholder='Select a date'; inst.altInput.setAttribute('aria-label',/arrival|check-in|home-checkin/.test(el.id)?'Arrival date':'Departure date'); inst.altInput.id=''; }
    });
    var busy=false;
    function cur(){ return fp.selectedDates[0]?fp.formatDate(fp.selectedDates[0],'Y-m-d'):''; }
    Object.defineProperty(el,'value',{configurable:true,
      get:function(){ return nativeValue.get.call(el); },
      set:function(v){ nativeValue.set.call(el,v); v=v||''; if(busy) return; if(v!==cur()){ busy=true; try{ if(v) fp.setDate(v,false,'Y-m-d'); else fp.clear(false); } finally{ busy=false; } } }});
    Object.defineProperty(el,'min',{configurable:true,
      get:function(){ return nativeMin.get.call(el); },
      set:function(v){ nativeMin.set.call(el,v); fp.set('minDate',v||null); }});
    return fp;
  }
  pairs.forEach(function(p){
    var a=document.getElementById(p[0]), d=document.getElementById(p[1]);
    if(!a||!d) return;
    setup(a); setup(d);
  });
})();
