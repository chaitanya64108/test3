/* tier_grad solution builders — combined_geo (T81) — square diagonal + cube space diagonal */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,RT=SB.RT,T=SB.T,step=SB.step,S=SB.S;

  /* base: square with area A => diagonal = s√2 */
  window.buildCombinedGeoSquareSolution=function(s){
    var A=s*s;
    function gen(L){
      return {steps:[
        step(L.t1,L.b1+'<br>'+L.calc+': '+K(RT(A)+' = '+s)),
        step(L.t2,L.b2+'<br>'+L.calc+': '+K('d = '+s+T+RT(2)+' = '+s+RT(2)+' \\text{ cm}'))
      ],shortcut:L.sc,hint:L.h};
    }
    var en=gen({t1:'Find the side from the area',b1:'Side = √area, so take the square root of '+A+':',calc:'Calculation',t2:'Apply the diagonal formula',b2:'A square\u2019s diagonal = side × √2:',sc:'Square diagonal = side × √2 = √A × √2.',h:'First get the side (√area), then multiply by √2.'});
    var hing=gen({t1:'Area se side nikaalo',b1:'Side = √area, toh '+A+' ka square root lo:',calc:'Calculation',t2:'Diagonal formula lagao',b2:'Square ka diagonal = side × √2:',sc:'Square diagonal = side × √2 = √A × √2.',h:'Pehle side nikaalo (√area), fir √2 se multiply karo.'});
    var hi=gen({t1:'क्षेत्रफल से भुजा ज्ञात करो',b1:'भुजा = √क्षेत्रफल, तो '+A+' का वर्गमूल लो:',calc:'गणना',t2:'विकर्ण सूत्र लगाओ',b2:'वर्ग का विकर्ण = भुजा × √2:',sc:'वर्ग विकर्ण = भुजा × √2 = √A × √2।',h:'पहले भुजा निकालो (√क्षेत्रफल), फिर √2 से गुणा करो।'});
    return S(en,hing,hi);
  };

  /* var0: cube with side a => space diagonal = a√3 */
  window.buildCombinedGeoCubeSolution=function(a){
    function gen(L){
      return {steps:[
        step(L.t1,L.b1+'<br>'+L.calc+': '+K('d = '+RT(a+'^{2} + '+a+'^{2} + '+a+'^{2}')+' = '+RT('3'+T+a+'^{2}'))),
        step(L.t2,L.b2+'<br>'+L.calc+': '+K('d = '+a+RT(3)+' \\text{ cm}'))
      ],shortcut:L.sc,hint:L.h};
    }
    var en=gen({t1:'Set up the space-diagonal formula',b1:'A cube\u2019s longest diagonal joins opposite corners: d = √(side² + side² + side²):',calc:'Calculation',t2:'Simplify the surd',b2:'√(3·side²) = side × √3:',sc:'Cube space diagonal = side × √3.',h:'Add three equal squares under the root: √(3a²) = a√3.'});
    var hing=gen({t1:'Space-diagonal formula set karo',b1:'Cube ka sabse lamba diagonal opposite corners ko jodta hai: d = √(side² + side² + side²):',calc:'Calculation',t2:'Surd simplify karo',b2:'√(3·side²) = side × √3:',sc:'Cube space diagonal = side × √3.',h:'Root ke andar teen equal squares jodo: √(3a²) = a√3.'});
    var hi=gen({t1:'विकर्ण सूत्र सेट करो',b1:'घन का सबसे लंबा विकर्ण सामने के कोनों को जोड़ता है: d = √(भुजा² + भुजा² + भुजा²):',calc:'गणना',t2:'सर्ड सरल करो',b2:'√(3·भुजा²) = भुजा × √3:',sc:'घन का विकर्ण = भुजा × √3।',h:'रूट के अंदर तीन बराबर वर्ग जोड़ो: √(3a²) = a√3।'});
    return S(en,hing,hi);
  };
})();
