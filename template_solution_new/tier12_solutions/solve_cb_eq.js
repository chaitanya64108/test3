/* tier12 solution builders — solve_cb_eq (T60): solve cube equations */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,CRT=SB.CRT,FR=SB.FR,T=SB.T,step=SB.step,S=SB.S;

  window.buildSolveCbEqBaseSolution=function(variant,r,n,add,sub){
    var total=n+add, val=n-sub;
    function gen(L){
      var st=[];
      if(variant===0){
        st.push(step(L.tRead, L.read0a+K('x^{3} = '+n)+L.read0b));
        st.push(step(L.tRoot,'Formula: '+K('x = '+CRT('x^{3}')+' = '+CRT(n))+'<br>'+L.calc+': '+K('x = '+CRT(n)+' = '+r)+'<br>'+L.check+': '+K(r+'^{3} = '+r+T+r+T+r+' = '+n)+' ✓'));
      } else if(variant===1){
        st.push(step(L.tIso, L.startA+K('x^{3} + '+add+' = '+total)+L.subA+K(''+add)+L.subB+'<br>'+L.calc+': '+K('x^{3} = '+total+' - '+add+' = '+n)));
        st.push(step(L.tRoot,'Formula: '+K('x = '+CRT(n))+'<br>'+L.calc+': '+K('x = '+CRT(n)+' = '+r)+'<br>'+L.check+': '+K(r+'^{3} + '+add+' = '+n+' + '+add+' = '+total)+' ✓'));
      } else {
        st.push(step(L.tIso, L.startA+K('x^{3} - '+sub+' = '+val)+L.addA+K(''+sub)+L.addB+'<br>'+L.calc+': '+K('x^{3} = '+val+' + '+sub+' = '+n)));
        st.push(step(L.tRoot,'Formula: '+K('x = '+CRT(n))+'<br>'+L.calc+': '+K('x = '+CRT(n)+' = '+r)+'<br>'+L.check+': '+K(r+'^{3} - '+sub+' = '+n+' - '+sub+' = '+val)+' ✓'));
      }
      return {steps:st, shortcut:L.sc, hint:L.h};
    }
    var en=gen({tRead:'Read the equation',read0a:'The equation is ',read0b:'. We need the number whose cube equals the right side.',tIso:'Get x³ by itself',startA:'Start with ',subA:'. Subtract ',subB:' from both sides so only x³ is left.',addA:'. Add ',addB:' to both sides so only x³ is left.',tRoot:'Take the cube root',calc:'Calculation',check:'Check',sc:'Move any added or subtracted number across first, then cube-root. A cube root gives just one real answer.',h:'First rewrite it as x³ = (a single number), then take the cube root.'});
    var hing=gen({tRead:'Equation padho',read0a:'Equation hai ',read0b:'. Aisa number chahiye jiska cube right side ke barabar ho.',tIso:'x³ ko akela karo',startA:'Shuru karo ',subA:' se. Dono taraf se ',subB:' ghatao taaki sirf x³ bache.',addA:' se. Dono taraf ',addB:' jodo taaki sirf x³ bache.',tRoot:'Cube root lo',calc:'Calculation',check:'Check',sc:'Jo add/subtract ho use pehle doosri taraf le jao, fir cube root lo. Cube root ka sirf ek real answer hota hai.',h:'Pehle x³ = (ek number) likho, fir cube root lo.'});
    var hi=gen({tRead:'समीकरण पढ़ो',read0a:'समीकरण है ',read0b:'। ऐसी संख्या चाहिए जिसका घन दाईं ओर के बराबर हो।',tIso:'x³ को अकेला करो',startA:'शुरू करो ',subA:' से। दोनों ओर से ',subB:' घटाओ ताकि सिर्फ x³ बचे।',addA:' से। दोनों ओर ',addB:' जोड़ो ताकि सिर्फ x³ बचे।',tRoot:'घनमूल लो',calc:'गणना',check:'जाँच',sc:'जो जोड़ा/घटाया गया हो उसे पहले दूसरी ओर ले जाओ, फिर घनमूल लो। घनमूल का केवल एक वास्तविक उत्तर होता है।',h:'पहले x³ = (एक संख्या) लिखो, फिर घनमूल लो।'});
    return S(en,hing,hi);
  };

  window.buildSolveCbEqCoeffSolution=function(k,r,n){
    var cb=r*r*r;
    function gen(L){
      return {steps:[
        step(L.tDiv, L.divA+K(k+'x^{3} = '+n)+L.divB+K(''+k)+L.divC+'<br>'+L.calc+': '+K('x^{3} = '+FR(n,k)+' = '+cb)),
        step(L.tRoot,'Formula: '+K('x = '+CRT(cb))+'<br>'+L.calc+': '+K('x = '+r)+'<br>'+L.check+': '+K(k+T+r+'^{3} = '+k+T+cb+' = '+n)+' ✓')
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tDiv:'Divide out the number in front',divA:'We have ',divB:'. Divide both sides by ',divC:' so that x³ is alone.',tRoot:'Take the cube root',calc:'Calculation',check:'Check',sc:'First divide by the number in front of x³, then cube-root the result.',h:'Get x³ alone by dividing, then take the cube root.'});
    var hing=gen({tDiv:'Aage wala number hatao',divA:'Humare paas hai ',divB:'. Dono taraf ',divC:' se divide karo taaki x³ akela ho.',tRoot:'Cube root lo',calc:'Calculation',check:'Check',sc:'Pehle x³ ke aage wale number se divide karo, fir result ka cube root lo.',h:'Divide karke x³ akela karo, fir cube root lo.'});
    var hi=gen({tDiv:'आगे वाला गुणांक हटाओ',divA:'हमारे पास है ',divB:'। दोनों ओर ',divC:' से भाग दो ताकि x³ अकेला हो।',tRoot:'घनमूल लो',calc:'गणना',check:'जाँच',sc:'पहले x³ के आगे वाले नंबर से भाग दो, फिर परिणाम का घनमूल लो।',h:'भाग देकर x³ अकेला करो, फिर घनमूल लो।'});
    return S(en,hing,hi);
  };

  window.buildSolveCbEqSimpleSolution=function(r,n){
    function gen(L){
      return {steps:[
        step(L.tRead, L.reada+K('x^{3} = '+n)+L.readb),
        step(L.tRoot,'Formula: '+K('x = '+CRT(n))+'<br>'+L.calc+': '+K('x = '+CRT(n)+' = '+r)+'<br>'+L.check+': '+K(r+T+r+T+r+' = '+n)+' ✓')
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tRead:'Understand',reada:'We need x where ',readb:'. So x is the number that, multiplied by itself three times, gives the right side.',tRoot:'Take the cube root',calc:'Calculation',check:'Check',sc:'x³ = n means x = ∛ n. Memorize cubes up to 12³ to spot the answer instantly.',h:'Which number times itself three times gives that value?'});
    var hing=gen({tRead:'Samjho',reada:'x chahiye jaha ',readb:'. To x wo number hai jo teen baar khud se multiply hone par right side deta hai.',tRoot:'Cube root lo',calc:'Calculation',check:'Check',sc:'x³ = n matlab x = ∛ n. 12³ tak ke cubes yaad rakho to answer turant dikh jayega.',h:'Kaunsa number teen baar khud se multiply hone par wo value deta hai?'});
    var hi=gen({tRead:'समझो',reada:'x चाहिए जहाँ ',readb:'। तो x वह संख्या है जो तीन बार खुद से गुणा होने पर दाईं ओर देती है।',tRoot:'घनमूल लो',calc:'गणना',check:'जाँच',sc:'x³ = n यानी x = ∛ n। 12³ तक के घन याद रखो तो उत्तर तुरंत दिखेगा।',h:'कौन सी संख्या तीन बार खुद से गुणा होने पर वह मान देती है?'});
    return S(en,hing,hi);
  };

  window.buildSolveCbEqFracSolution=function(k,r,m){
    var n=r*r*r;
    function gen(L){
      return {steps:[
        step(L.tMul, L.mula+K(FR('x^{3}',k)+' = '+m)+L.mulb+K(''+k)+L.mulc+'<br>'+L.calc+': '+K('x^{3} = '+m+T+k+' = '+n)),
        step(L.tRoot,'Formula: '+K('x = '+CRT(n))+'<br>'+L.calc+': '+K('x = '+r)+'<br>'+L.check+': '+K(FR(r+'^{3}',k)+' = '+FR(n,k)+' = '+m)+' ✓')
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tMul:'Clear the fraction',mula:'We have ',mulb:'. Multiply both sides by ',mulc:' to remove the denominator.',tRoot:'Take the cube root',calc:'Calculation',check:'Check',sc:'Multiply away the bottom number first, then cube-root.',h:'Multiply both sides by the denominator, then take the cube root.'});
    var hing=gen({tMul:'Fraction hatao',mula:'Humare paas hai ',mulb:'. Dono taraf ',mulc:' se multiply karo taaki denominator hat jaye.',tRoot:'Cube root lo',calc:'Calculation',check:'Check',sc:'Pehle neeche wale number se multiply karo, fir cube root lo.',h:'Dono taraf denominator se multiply karo, fir cube root lo.'});
    var hi=gen({tMul:'भिन्न हटाओ',mula:'हमारे पास है ',mulb:'। दोनों ओर ',mulc:' से गुणा करो ताकि हर हट जाए।',tRoot:'घनमूल लो',calc:'गणना',check:'जाँच',sc:'पहले नीचे वाले नंबर से गुणा करो, फिर घनमूल लो।',h:'दोनों ओर हर से गुणा करो, फिर घनमूल लो।'});
    return S(en,hing,hi);
  };

  window.buildSolveCbEqSubSolution=function(a,b,r){
    var n=r*r*r;
    function gen(L){
      return {steps:[
        step(L.tIso, L.isoa+K('x^{3} - '+a+' = '+b)+L.isob+K(''+a)+L.isoc+'<br>'+L.calc+': '+K('x^{3} = '+b+' + '+a+' = '+n)),
        step(L.tRoot,'Formula: '+K('x = '+CRT(n))+'<br>'+L.calc+': '+K('x = '+CRT(n)+' = '+r)+'<br>'+L.check+': '+K(r+'^{3} - '+a+' = '+n+' - '+a+' = '+b)+' ✓')
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tIso:'Get x³ by itself',isoa:'We have ',isob:'. Add ',isoc:' to both sides.',tRoot:'Take the cube root',calc:'Calculation',check:'Check',sc:'Move the subtracted number across (it becomes +), then cube-root.',h:'Add the number back to both sides to free x³, then cube-root.'});
    var hing=gen({tIso:'x³ ko akela karo',isoa:'Humare paas hai ',isob:'. Dono taraf ',isoc:' jodo.',tRoot:'Cube root lo',calc:'Calculation',check:'Check',sc:'Ghataya hua number doosri taraf le jao (wo + ho jata hai), fir cube root lo.',h:'Number ko dono taraf wapas jodo taaki x³ free ho, fir cube root lo.'});
    var hi=gen({tIso:'x³ को अकेला करो',isoa:'हमारे पास है ',isob:'। दोनों ओर ',isoc:' जोड़ो।',tRoot:'घनमूल लो',calc:'गणना',check:'जाँच',sc:'घटाई गई संख्या दूसरी ओर ले जाओ (वह + हो जाती है), फिर घनमूल लो।',h:'संख्या को दोनों ओर वापस जोड़ो ताकि x³ मुक्त हो, फिर घनमूल लो।'});
    return S(en,hing,hi);
  };

  window.buildSolveCbEqVolumeSolution=function(r,n){
    function gen(L){
      return {steps:[
        step(L.tSet, L.seta+K('a^{3} = '+n)+L.setb),
        step(L.tRoot,'Formula: '+K('a = '+CRT(n))+'<br>'+L.calc+': '+K('a = '+CRT(n)+' = '+r)+'<br>'+L.check+': '+K(r+'^{3} = '+r+T+r+T+r+' = '+n)+' ✓')
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tSet:'Set up the volume formula',seta:'A cube of edge a has volume a³. So ',setb:', where a is the edge length in cm.',tRoot:'Take the cube root',calc:'Calculation',check:'Check',sc:'Edge of a cube = cube root of its volume. ∛(volume) gives the side directly.',h:'Volume of a cube = side × side × side, so side = cube root of the volume.'});
    var hing=gen({tSet:'Volume formula lagao',seta:'Edge a wale cube ka volume a³ hota hai. To ',setb:', jaha a edge ki lambai cm me hai.',tRoot:'Cube root lo',calc:'Calculation',check:'Check',sc:'Cube ka edge = uske volume ka cube root. ∛(volume) seedha side deta hai.',h:'Cube ka volume = side × side × side, to side = volume ka cube root.'});
    var hi=gen({tSet:'आयतन सूत्र लगाओ',seta:'किनारा a वाले घन का आयतन a³ होता है। तो ',setb:', जहाँ a किनारे की लंबाई cm में है।',tRoot:'घनमूल लो',calc:'गणना',check:'जाँच',sc:'घन का किनारा = उसके आयतन का घनमूल। ∛(आयतन) सीधे भुजा देता है।',h:'घन का आयतन = भुजा × भुजा × भुजा, तो भुजा = आयतन का घनमूल।'});
    return S(en,hing,hi);
  };
})();
