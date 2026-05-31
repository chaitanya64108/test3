/* tier_grad solution builders — inf_eq (T78) — infinite nested radical */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,RT=SB.RT,FR=SB.FR,B=SB.B,step=SB.step,S=SB.S;

  /* base: √(x+√(x+…)) = k  =>  x = k(k−1) */
  window.buildInfEqSolveXSolution=function(k){
    var x=k*(k-1);
    function gen(L){
      return {steps:[
        step(L.t1,L.b1+'<br>'+K(RT('x + '+RT('x + '+B+'cdots'))+' = '+k)+'<br>'+L.so+' '+K(RT('x + '+k)+' = '+k)),
        step(L.t2,L.b2+'<br>'+L.calc+': '+K('x + '+k+' = '+(k*k))),
        step(L.t3,L.calc+': '+K('x = '+(k*k)+' - '+k+' = '+x))
      ],shortcut:L.sc,hint:L.h};
    }
    var en=gen({t1:'Replace the repeating radical',b1:'The whole repeating radical equals '+k+'. The part under the first root is x + (the same radical), so it becomes x + '+k+':',so:'so',t2:'Square both sides to remove the root',calc:'Calculation',t3:'Solve for x',sc:'√(x+√(x+…)) = k  →  x = k² − k = k(k−1).',h:'Replace the endless radical with k: you get √(x+k) = k.'});
    var hing=gen({t1:'Repeating radical ko replace karo',b1:'Poora repeating radical '+k+' ke barabar hai. Pehle root ke andar x + (wahi radical) hai, toh wo x + '+k+' ban jaata hai:',so:'toh',t2:'Dono taraf square karke root hatao',calc:'Calculation',t3:'x ke liye solve karo',sc:'√(x+√(x+…)) = k  →  x = k² − k = k(k−1).',h:'Endless radical ko k se replace karo: √(x+k) = k milta hai.'});
    var hi=gen({t1:'दोहराते रेडिकल को बदलो',b1:'पूरा दोहराता रेडिकल '+k+' के बराबर है। पहले रूट के अंदर x + (वही रेडिकल) है, तो वह x + '+k+' बन जाता है:',so:'अतः',t2:'दोनों ओर वर्ग करके रूट हटाओ',calc:'गणना',t3:'x के लिए हल करो',sc:'√(x+√(x+…)) = k  →  x = k² − k = k(k−1)।',h:'अनंत रेडिकल को k से बदलो: √(x+k) = k मिलता है।'});
    return S(en,hing,hi);
  };

  /* var0: x = √(a+√(a+…))  =>  x²−x−a=0  =>  x = n */
  window.buildInfEqValueSolution=function(a,n){
    var disc=1+4*a, sq=Math.sqrt(disc);
    function gen(L){
      return {steps:[
        step(L.t1,L.b1+'<br>'+K('x = '+RT(a+' + '+RT(a+' + '+B+'cdots')))+'<br>'+L.so+' '+K('x = '+RT(a+' + x'))),
        step(L.t2,L.b2+'<br>'+L.calc+': '+K('x^{2} = '+a+' + x')+'<br>'+K('x^{2} - x - '+a+' = 0')),
        step(L.t3,L.calc+': '+K('x = '+FR('1 + '+RT(disc),'2')+' = '+FR('1 + '+sq,'2')+' = '+n)+'<br>'+L.note)
      ],shortcut:L.sc,hint:L.h};
    }
    var en=gen({t1:'Set x equal to the whole radical',b1:'Let x be the value of the infinite radical. The part under the root is a + (the same radical) = a + x:',so:'so',t2:'Square and form a quadratic',calc:'Calculation',t3:'Solve the quadratic (take the positive root)',note:'We keep the + sign because a length/value cannot be negative.',sc:'x = √(a+√(a+…))  →  x² − x − a = 0, take the positive root.',h:'Set x = the whole radical, then x² = a + x.'});
    var hing=gen({t1:'x ko poore radical ke barabar rakho',b1:'Maan lo x infinite radical ki value hai. Root ke andar a + (wahi radical) = a + x hai:',so:'toh',t2:'Square karke quadratic banao',calc:'Calculation',t3:'Quadratic solve karo (positive root lo)',note:'+ sign rakhte hain kyunki value negative nahi ho sakti.',sc:'x = √(a+√(a+…))  →  x² − x − a = 0, positive root lo.',h:'x = poora radical rakho, fir x² = a + x.'});
    var hi=gen({t1:'x को पूरे रेडिकल के बराबर रखो',b1:'मान लो x अनंत रेडिकल की वैल्यू है। रूट के अंदर a + (वही रेडिकल) = a + x है:',so:'अतः',t2:'वर्ग करके द्विघात बनाओ',calc:'गणना',t3:'द्विघात हल करो (धनात्मक मूल लो)',note:'+ चिह्न रखते हैं क्योंकि वैल्यू ऋणात्मक नहीं हो सकती।',sc:'x = √(a+√(a+…))  →  x² − x − a = 0, धनात्मक मूल लो।',h:'x = पूरा रेडिकल रखो, फिर x² = a + x।'});
    return S(en,hing,hi);
  };
})();
