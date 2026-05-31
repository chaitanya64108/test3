/* tier12 solution builders — solve_sq_eq (T59): solve square equations */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,RT=SB.RT,FR=SB.FR,T=SB.T,PM=SB.PM,step=SB.step,S=SB.S;

  window.buildSolveSqEqBaseSolution=function(variant,r,n,add,sub){
    var total=n+add, val=n-sub;
    function gen(L){
      var st=[];
      if(variant===0){
        st.push(step(L.tRead, L.read0a+K('x^{2} = '+n)+L.read0b));
        st.push(step(L.tRoot,'Formula: '+K('x = '+RT('x^{2}')+' = '+RT(n))+'<br>'+L.calc+': '+K('x = '+RT(n)+' = '+r)+'<br>'+L.check+': '+K(r+'^{2} = '+r+T+r+' = '+n)+' ✓'));
      } else if(variant===1){
        st.push(step(L.tIso, L.startA+K('x^{2} + '+add+' = '+total)+L.subA+K(''+add)+L.subB+'<br>'+L.calc+': '+K('x^{2} = '+total+' - '+add+' = '+n)));
        st.push(step(L.tRoot,'Formula: '+K('x = '+RT(n))+'<br>'+L.calc+': '+K('x = '+RT(n)+' = '+r)+'<br>'+L.check+': '+K(r+'^{2} + '+add+' = '+n+' + '+add+' = '+total)+' ✓'));
      } else {
        st.push(step(L.tIso, L.startA+K('x^{2} - '+sub+' = '+val)+L.addA+K(''+sub)+L.addB+'<br>'+L.calc+': '+K('x^{2} = '+val+' + '+sub+' = '+n)));
        st.push(step(L.tRoot,'Formula: '+K('x = '+RT(n))+'<br>'+L.calc+': '+K('x = '+RT(n)+' = '+r)+'<br>'+L.check+': '+K(r+'^{2} - '+sub+' = '+n+' - '+sub+' = '+val)+' ✓'));
      }
      return {steps:st, shortcut:L.sc, hint:L.h};
    }
    var en=gen({tRead:'Read the equation',read0a:'The equation is ',read0b:'. We want the positive value of x, so we look for a number whose square equals the right side.',tIso:'Get x² by itself',startA:'Start with ',subA:'. Subtract ',subB:' from both sides so only x² is left.',addA:'. Add ',addB:' to both sides so only x² is left.',tRoot:'Take the square root',calc:'Calculation',check:'Check',sc:'Move any added or subtracted number to the other side first, then square-root. The root of a perfect square is exact.',h:'First rewrite it as x² = (a single number), then take the square root of that number.'});
    var hing=gen({tRead:'Equation padho',read0a:'Equation hai ',read0b:'. Positive x chahiye, to aisa number dhoondho jiska square right side ke barabar ho.',tIso:'x² ko akela karo',startA:'Shuru karo ',subA:' se. Dono taraf se ',subB:' ghatao taaki sirf x² bache.',addA:' se. Dono taraf ',addB:' jodo taaki sirf x² bache.',tRoot:'Square root lo',calc:'Calculation',check:'Check',sc:'Jo number add/subtract ho use pehle doosri taraf le jao, fir square root lo. Perfect square ka root exact aata hai.',h:'Pehle x² = (ek number) likho, fir us number ka square root lo.'});
    var hi=gen({tRead:'समीकरण पढ़ो',read0a:'समीकरण है ',read0b:'। हमें x का धनात्मक मान चाहिए, तो ऐसा नंबर ढूँढो जिसका वर्ग दाईं ओर के बराबर हो।',tIso:'x² को अकेला करो',startA:'शुरू करो ',subA:' से। दोनों ओर से ',subB:' घटाओ ताकि सिर्फ x² बचे।',addA:' से। दोनों ओर ',addB:' जोड़ो ताकि सिर्फ x² बचे।',tRoot:'वर्गमूल लो',calc:'गणना',check:'जाँच',sc:'जो संख्या जोड़ी/घटाई गई हो उसे पहले दूसरी ओर ले जाओ, फिर वर्गमूल लो। पूर्ण वर्ग का मूल सटीक आता है।',h:'पहले x² = (एक संख्या) लिखो, फिर उस संख्या का वर्गमूल लो।'});
    return S(en,hing,hi);
  };

  window.buildSolveSqEqCoeffSolution=function(k,r,n){
    var sq=r*r;
    function gen(L){
      return {steps:[
        step(L.tDiv, L.divA+K(k+'x^{2} = '+n)+L.divB+K(''+k)+L.divC+'<br>'+L.calc+': '+K('x^{2} = '+FR(n,k)+' = '+sq)),
        step(L.tRoot,'Formula: '+K('x = '+RT(sq))+'<br>'+L.calc+': '+K('x = '+r)+'<br>'+L.check+': '+K(k+T+r+'^{2} = '+k+T+sq+' = '+n)+' ✓')
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tDiv:'Divide out the number in front',divA:'We have ',divB:'. Divide both sides by ',divC:' so that x² is alone.',tRoot:'Take the square root',calc:'Calculation',check:'Check',sc:'First divide by the number in front of x², then square-root the result.',h:'Get x² alone by dividing, then take the square root.'});
    var hing=gen({tDiv:'Aage wala number hatao',divA:'Humare paas hai ',divB:'. Dono taraf ',divC:' se divide karo taaki x² akela ho.',tRoot:'Square root lo',calc:'Calculation',check:'Check',sc:'Pehle x² ke aage wale number se divide karo, fir result ka square root lo.',h:'Divide karke x² akela karo, fir square root lo.'});
    var hi=gen({tDiv:'आगे वाला गुणांक हटाओ',divA:'हमारे पास है ',divB:'। दोनों ओर ',divC:' से भाग दो ताकि x² अकेला हो।',tRoot:'वर्गमूल लो',calc:'गणना',check:'जाँच',sc:'पहले x² के आगे वाले नंबर से भाग दो, फिर परिणाम का वर्गमूल लो।',h:'भाग देकर x² अकेला करो, फिर वर्गमूल लो।'});
    return S(en,hing,hi);
  };

  window.buildSolveSqEqSimpleSolution=function(r,n){
    function gen(L){
      return {steps:[
        step(L.tRead, L.reada+K('x^{2} = '+n)+L.readb),
        step(L.tRoot,'Formula: '+K('x = '+RT(n))+'<br>'+L.calc+': '+K('x = '+RT(n)+' = '+r)+'<br>'+L.check+': '+K(r+T+r+' = '+n)+' ✓')
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tRead:'Understand',reada:'We need x where ',readb:'. So x is the number that, times itself, gives the right side.',tRoot:'Square-root both sides',calc:'Calculation',check:'Check',sc:'x² = n means x = √n. Memorize squares up to 25² to spot the answer instantly.',h:'Which number multiplied by itself gives that value?'});
    var hing=gen({tRead:'Samjho',reada:'x chahiye jaha ',readb:'. To x wo number hai jo apne aap se multiply karne par right side deta hai.',tRoot:'Dono taraf square root lo',calc:'Calculation',check:'Check',sc:'x² = n matlab x = √n. 25² tak ke squares yaad rakho to answer turant dikh jayega.',h:'Kaunsa number khud se multiply karne par wo value deta hai?'});
    var hi=gen({tRead:'समझो',reada:'x चाहिए जहाँ ',readb:'। तो x वह संख्या है जो खुद से गुणा करने पर दाईं ओर देती है।',tRoot:'दोनों ओर वर्गमूल लो',calc:'गणना',check:'जाँच',sc:'x² = n यानी x = √n। 25² तक के वर्ग याद रखो तो उत्तर तुरंत दिखेगा।',h:'कौन सी संख्या खुद से गुणा करने पर वह मान देती है?'});
    return S(en,hing,hi);
  };

  window.buildSolveSqEqFracSolution=function(k,r,m){
    var n=r*r;
    function gen(L){
      return {steps:[
        step(L.tMul, L.mula+K(FR('x^{2}',k)+' = '+m)+L.mulb+K(''+k)+L.mulc+'<br>'+L.calc+': '+K('x^{2} = '+m+T+k+' = '+n)),
        step(L.tRoot,'Formula: '+K('x = '+RT(n))+'<br>'+L.calc+': '+K('x = '+r)+'<br>'+L.check+': '+K(FR(r+'^{2}',k)+' = '+FR(n,k)+' = '+m)+' ✓')
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tMul:'Clear the fraction',mula:'We have ',mulb:'. Multiply both sides by ',mulc:' to remove the denominator.',tRoot:'Take the square root',calc:'Calculation',check:'Check',sc:'Multiply away the bottom number first, then square-root.',h:'Multiply both sides by the denominator, then take the square root.'});
    var hing=gen({tMul:'Fraction hatao',mula:'Humare paas hai ',mulb:'. Dono taraf ',mulc:' se multiply karo taaki denominator hat jaye.',tRoot:'Square root lo',calc:'Calculation',check:'Check',sc:'Pehle neeche wale number se multiply karo, fir square root lo.',h:'Dono taraf denominator se multiply karo, fir square root lo.'});
    var hi=gen({tMul:'भिन्न हटाओ',mula:'हमारे पास है ',mulb:'। दोनों ओर ',mulc:' से गुणा करो ताकि हर हट जाए।',tRoot:'वर्गमूल लो',calc:'गणना',check:'जाँच',sc:'पहले नीचे वाले नंबर से गुणा करो, फिर वर्गमूल लो।',h:'दोनों ओर हर से गुणा करो, फिर वर्गमूल लो।'});
    return S(en,hing,hi);
  };

  window.buildSolveSqEqSubSolution=function(a,b,r){
    var n=r*r;
    function gen(L){
      return {steps:[
        step(L.tIso, L.isoa+K('x^{2} - '+a+' = '+b)+L.isob+K(''+a)+L.isoc+'<br>'+L.calc+': '+K('x^{2} = '+b+' + '+a+' = '+n)),
        step(L.tRoot,'Formula: '+K('x = '+RT(n))+'<br>'+L.calc+': '+K('x = '+RT(n)+' = '+r)+'<br>'+L.check+': '+K(r+'^{2} - '+a+' = '+n+' - '+a+' = '+b)+' ✓')
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tIso:'Get x² by itself',isoa:'We have ',isob:'. Add ',isoc:' to both sides.',tRoot:'Take the square root',calc:'Calculation',check:'Check',sc:'Move the subtracted number across (it becomes +), then square-root.',h:'Add the number back to both sides to free x², then square-root.'});
    var hing=gen({tIso:'x² ko akela karo',isoa:'Humare paas hai ',isob:'. Dono taraf ',isoc:' jodo.',tRoot:'Square root lo',calc:'Calculation',check:'Check',sc:'Ghataya hua number doosri taraf le jao (wo + ho jata hai), fir square root lo.',h:'Number ko dono taraf wapas jodo taaki x² free ho, fir square root lo.'});
    var hi=gen({tIso:'x² को अकेला करो',isoa:'हमारे पास है ',isob:'। दोनों ओर ',isoc:' जोड़ो।',tRoot:'वर्गमूल लो',calc:'गणना',check:'जाँच',sc:'घटाई गई संख्या दूसरी ओर ले जाओ (वह + हो जाती है), फिर वर्गमूल लो।',h:'संख्या को दोनों ओर वापस जोड़ो ताकि x² मुक्त हो, फिर वर्गमूल लो।'});
    return S(en,hing,hi);
  };

  window.buildSolveSqEqAllRootsSolution=function(r,n){
    function gen(L){
      return {steps:[
        step(L.tRead, L.reada+K('x^{2} = '+n)+L.readb),
        step(L.tBoth,'Formula: '+K('x = '+PM+RT(n))+'<br>'+L.calc+': '+K('x = '+PM+r)+'<br>'+L.note+': '+K('('+r+')^{2} = '+n)+', '+K('(-'+r+')^{2} = '+n))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tRead:'Understand "all real roots"',reada:'We solve ',readb:'. A squared number is positive whether the base is positive or negative, so there are two answers.',tBoth:'Write both roots',calc:'Calculation',note:'Why both',sc:'Every positive number has two square roots: +√n and −√n. Write ± whenever all roots are asked.',h:'A negative times a negative is positive, so −r works too.'});
    var hing=gen({tRead:'"Sabhi real roots" samjho',reada:'Hum solve karte hai ',readb:'. Square hamesha positive hota hai chahe base positive ho ya negative, isliye do answer hote hai.',tBoth:'Dono roots likho',calc:'Calculation',note:'Dono kyun',sc:'Har positive number ke do square root hote hai: +√n aur −√n. Jab sabhi roots pooche jaye to ± likho.',h:'Negative × negative = positive, isliye −r bhi chalta hai.'});
    var hi=gen({tRead:'"सभी वास्तविक मूल" समझो',reada:'हम हल करते हैं ',readb:'। वर्ग हमेशा धनात्मक होता है चाहे आधार धनात्मक हो या ऋणात्मक, इसलिए दो उत्तर होते हैं।',tBoth:'दोनों मूल लिखो',calc:'गणना',note:'दोनों क्यों',sc:'हर धनात्मक संख्या के दो वर्गमूल होते हैं: +√n और −√n। जब सभी मूल पूछे जाएं तो ± लिखो।',h:'ऋणात्मक × ऋणात्मक = धनात्मक, इसलिए −r भी चलता है।'});
    return S(en,hing,hi);
  };
})();
