/* tier_grad solution builders — complex_nested_diff (T76) + complex_surd_sum (T77) — 2 templates */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,RT=SB.RT,T=SB.T,step=SB.step,S=SB.S;

  /* ===== 76. Complex Nested Diff: √(N+2√M) − √(N−2√M) = 2√q ===== */
  window.buildComplexNestedDiffSolution=function(p,q){
    var N=p+q,M=p*q,r=Math.sqrt(q),perf=(r===Math.floor(r));
    function gen(L){
      var s3=perf?step(L.t3p,L.calc+': '+K(RT(q)+' = '+r)+', '+L.so+' '+K('2'+RT(q)+' = '+(2*r))):step(L.t3n,L.b3n+' '+K('2'+RT(q))+'.');
      return {steps:[
        step(L.t1,L.b1+'<br>'+K(RT(N+' + 2'+RT(M))+' = '+RT(p)+' + '+RT(q))+'<br>'+K(RT(N+' - 2'+RT(M))+' = '+RT(p)+' - '+RT(q))),
        step(L.t2,L.calc+': '+K('('+RT(p)+' + '+RT(q)+') - ('+RT(p)+' - '+RT(q)+') = 2'+RT(q))+'<br>'+L.note),
        s3
      ],shortcut:L.sc,hint:L.h};
    }
    var en=gen({t1:'Open each nested radical',b1:'Each part opens as √p ± √q, because '+N+' + 2√'+M+' = (√'+p+' + √'+q+')² and '+N+' − 2√'+M+' = (√'+p+' − √'+q+')²:',calc:'Calculation',t2:'Subtract the two parts',note:'The √'+p+' terms cancel out.',t3p:'Simplify the surd',so:'so',t3n:'Final answer',b3n:'This is already in simplest form:',sc:'√(N+2√M) − √(N−2√M) = 2√q.',h:'Open both as √p ± √q, then subtract; √p cancels.'});
    var hing=gen({t1:'Har nested radical kholo',b1:'Har part √p ± √q ki tarah khulta hai, kyunki '+N+' + 2√'+M+' = (√'+p+' + √'+q+')² aur '+N+' − 2√'+M+' = (√'+p+' − √'+q+')²:',calc:'Calculation',t2:'Dono parts ghatao',note:'√'+p+' wale terms cancel ho jaate hain.',t3p:'Surd simplify karo',so:'toh',t3n:'Final answer',b3n:'Yeh pehle se simplest form me hai:',sc:'√(N+2√M) − √(N−2√M) = 2√q.',h:'Dono ko √p ± √q ki tarah kholo, fir ghatao; √p cancel.'});
    var hi=gen({t1:'हर नेस्टेड रेडिकल खोलो',b1:'हर भाग √p ± √q की तरह खुलता है, क्योंकि '+N+' + 2√'+M+' = (√'+p+' + √'+q+')² और '+N+' − 2√'+M+' = (√'+p+' − √'+q+')²:',calc:'गणना',t2:'दोनों भाग घटाओ',note:'√'+p+' वाले पद कट जाते हैं।',t3p:'सर्ड सरल करो',so:'अतः',t3n:'अंतिम उत्तर',b3n:'यह पहले से सरलतम रूप में है:',sc:'√(N+2√M) − √(N−2√M) = 2√q।',h:'दोनों को √p ± √q की तरह खोलो, फिर घटाओ; √p कट जाता है।'});
    return S(en,hing,hi);
  };

  /* ===== 77. Complex Surd Sum: √(N+2√M) + √(N−2√M) = 2√p ===== */
  window.buildComplexSurdSumSolution=function(p,q){
    var N=p+q,M=p*q,r=Math.sqrt(p),perf=(r===Math.floor(r));
    function gen(L){
      var s3=perf?step(L.t3p,L.calc+': '+K(RT(p)+' = '+r)+', '+L.so+' '+K('2'+RT(p)+' = '+(2*r))):step(L.t3n,L.b3n+' '+K('2'+RT(p))+'.');
      return {steps:[
        step(L.t1,L.b1+'<br>'+K(RT(N+' + 2'+RT(M))+' = '+RT(p)+' + '+RT(q))+'<br>'+K(RT(N+' - 2'+RT(M))+' = '+RT(p)+' - '+RT(q))),
        step(L.t2,L.calc+': '+K('('+RT(p)+' + '+RT(q)+') + ('+RT(p)+' - '+RT(q)+') = 2'+RT(p))+'<br>'+L.note),
        s3
      ],shortcut:L.sc,hint:L.h};
    }
    var en=gen({t1:'Open each nested radical',b1:'Each part opens as √p ± √q, because '+N+' + 2√'+M+' = (√'+p+' + √'+q+')² and '+N+' − 2√'+M+' = (√'+p+' − √'+q+')²:',calc:'Calculation',t2:'Add the two parts',note:'The √'+q+' terms cancel out.',t3p:'Simplify the surd',so:'so',t3n:'Final answer',b3n:'This is already in simplest form:',sc:'√(N+2√M) + √(N−2√M) = 2√p.',h:'Open both as √p ± √q, then add; √q cancels.'});
    var hing=gen({t1:'Har nested radical kholo',b1:'Har part √p ± √q ki tarah khulta hai, kyunki '+N+' + 2√'+M+' = (√'+p+' + √'+q+')² aur '+N+' − 2√'+M+' = (√'+p+' − √'+q+')²:',calc:'Calculation',t2:'Dono parts jodo',note:'√'+q+' wale terms cancel ho jaate hain.',t3p:'Surd simplify karo',so:'toh',t3n:'Final answer',b3n:'Yeh pehle se simplest form me hai:',sc:'√(N+2√M) + √(N−2√M) = 2√p.',h:'Dono ko √p ± √q ki tarah kholo, fir jodo; √q cancel.'});
    var hi=gen({t1:'हर नेस्टेड रेडिकल खोलो',b1:'हर भाग √p ± √q की तरह खुलता है, क्योंकि '+N+' + 2√'+M+' = (√'+p+' + √'+q+')² और '+N+' − 2√'+M+' = (√'+p+' − √'+q+')²:',calc:'गणना',t2:'दोनों भाग जोड़ो',note:'√'+q+' वाले पद कट जाते हैं।',t3p:'सर्ड सरल करो',so:'अतः',t3n:'अंतिम उत्तर',b3n:'यह पहले से सरलतम रूप में है:',sc:'√(N+2√M) + √(N−2√M) = 2√p।',h:'दोनों को √p ± √q की तरह खोलो, फिर जोड़ो; √q कट जाता है।'});
    return S(en,hing,hi);
  };
})();
