/* tier12 solution builders — sq_prop_app (T63): apply square-root product/quotient properties */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,RT=SB.RT,FR=SB.FR,T=SB.T,step=SB.step,S=SB.S;

  window.buildSqPropAppSolution=function(a,b,s){
    var ab=a*b;
    function gen(L){
      return {steps:[
        step(L.tR,L.ra+K(RT('a')+T+RT('b')+' = '+RT('a'+T+'b'))+L.rb),
        step(L.tA,'Formula: '+K(RT(a)+T+RT(b)+' = '+RT(a+T+b))+'<br>'+L.calc+': '+K(RT(a+T+b)+' = '+RT(ab)+' = '+RT(s+'^{2}')+' = '+s)+L.because)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tR:'Use the multiply rule',ra:'Two square roots multiplied become one root: ',rb:'. So multiply the numbers inside.',tA:'Apply it',calc:'Calculation',because:'  (the inside is a perfect square)',sc:'√a × √b = √(ab). Multiply inside, then take the root of the perfect square.',h:'Multiply the two numbers under the roots, then square-root the result.'});
    var hing=gen({tR:'Multiply rule lagao',ra:'Do square root multiply hokar ek root ban jate hai: ',rb:'. To andar ke numbers multiply karo.',tA:'Lagao',calc:'Calculation',because:'  (andar perfect square hai)',sc:'√a × √b = √(ab). Andar multiply karo, fir perfect square ka root lo.',h:'Dono root ke andar wale numbers multiply karo, fir result ka square root lo.'});
    var hi=gen({tR:'गुणा नियम लगाओ',ra:'दो वर्गमूल गुणा होकर एक मूल बन जाते हैं: ',rb:'। तो अंदर के नंबर गुणा करो।',tA:'लगाओ',calc:'गणना',because:'  (अंदर पूर्ण वर्ग है)',sc:'√a × √b = √(ab)। अंदर गुणा करो, फिर पूर्ण वर्ग का मूल लो।',h:'दोनों मूल के अंदर वाले नंबर गुणा करो, फिर परिणाम का वर्गमूल लो।'});
    return S(en,hing,hi);
  };

  window.buildSqPropAppDivSolution=function(a,b,s){
    var q=a/b;
    function gen(L){
      return {steps:[
        step(L.tR,L.ra+K(FR(RT('a'),RT('b'))+' = '+RT(FR('a','b')))+L.rb),
        step(L.tA,'Formula: '+K(FR(RT(a),RT(b))+' = '+RT(FR(a,b)))+'<br>'+L.calc+': '+K(RT(FR(a,b))+' = '+RT(q)+' = '+RT(s+'^{2}')+' = '+s)+L.because)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tR:'Use the divide rule',ra:'A root divided by a root is one root of the division: ',rb:'. So divide the numbers inside.',tA:'Apply it',calc:'Calculation',because:'  (the inside is a perfect square)',sc:'√a ÷ √b = √(a÷b). Divide inside, then root the perfect square.',h:'Divide the number on top by the one below, then square-root.'});
    var hing=gen({tR:'Divide rule lagao',ra:'Root bhag root = bhag ka ek root: ',rb:'. To andar ke numbers divide karo.',tA:'Lagao',calc:'Calculation',because:'  (andar perfect square hai)',sc:'√a ÷ √b = √(a÷b). Andar divide karo, fir perfect square ka root lo.',h:'Upar wale number ko neeche wale se divide karo, fir square root lo.'});
    var hi=gen({tR:'भाग नियम लगाओ',ra:'मूल भाग मूल = भाग का एक मूल: ',rb:'। तो अंदर के नंबर भाग करो।',tA:'लगाओ',calc:'गणना',because:'  (अंदर पूर्ण वर्ग है)',sc:'√a ÷ √b = √(a÷b)। अंदर भाग करो, फिर पूर्ण वर्ग का मूल लो।',h:'ऊपर वाले नंबर को नीचे वाले से भाग दो, फिर वर्गमूल लो।'});
    return S(en,hing,hi);
  };

  window.buildSqPropAppExtractSolution=function(a,b){
    var rad=a*a*b;
    function gen(L){
      return {steps:[
        step(L.tF,L.fa+K(RT(rad))+L.fb+'<br>'+L.calc+': '+K(rad+' = '+a+'^{2}'+T+b)),
        step(L.tP,'Formula: '+K(RT(a+'^{2}'+T+b)+' = '+RT(a+'^{2}')+T+RT(b)+' = '+a+RT(b))+'<br>'+L.so+K(a+RT(b)))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tF:'Split the inside into a square times the rest',fa:'In ',fb:', break the inside number into a perfect square multiplied by what is left.',calc:'Calculation',tP:'Pull the square out',so:'The square root of the square comes out as a whole number: ',sc:'√(a²b) = a√b. Take out the square part, leave the rest inside.',h:'Find the biggest perfect square that divides the inside number, then take its root outside.'});
    var hing=gen({tF:'Andar ko square × baaki me todo',fa:'',fb:' me andar wale number ko perfect square × bache hue me todo.',calc:'Calculation',tP:'Square bahar nikaalo',so:'Square ka square root whole number ban kar bahar aata hai: ',sc:'√(a²b) = a√b. Square part bahar nikaalo, baaki andar rehne do.',h:'Andar wale number ko divide karne wala sabse bada perfect square dhoondho, uska root bahar le aao.'});
    var hi=gen({tF:'अंदर को वर्ग × बाकी में तोड़ो',fa:'',fb:' में अंदर वाले नंबर को पूर्ण वर्ग × बचे हुए में तोड़ो।',calc:'गणना',tP:'वर्ग बाहर निकालो',so:'वर्ग का वर्गमूल पूर्ण संख्या बनकर बाहर आता है: ',sc:'√(a²b) = a√b। वर्ग वाला भाग बाहर निकालो, बाकी अंदर रहने दो।',h:'अंदर वाले नंबर को भाग करने वाला सबसे बड़ा पूर्ण वर्ग ढूँढो, उसका मूल बाहर ले आओ।'});
    return S(en,hing,hi);
  };

  window.buildSqPropAppSquareSolution=function(a){
    function gen(L){
      return {steps:[
        step(L.tC,L.con),
        step(L.tA,'Formula: '+K('('+RT('a')+')^{2} = a')+'<br>'+L.calc+': '+K('('+RT(a)+')^{2} = '+a))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tC:'Squaring undoes a square root',con:'Squaring and taking a square root are opposite operations, so doing both leaves the original number.',calc:'Calculation',tA:'Apply it',sc:'(√a)² = a. The square cancels the root.',h:'Square and square-root cancel each other — you are left with what is inside.'});
    var hing=gen({tC:'Square karna square root ko cancel karta hai',con:'Square karna aur square root lena ulte operations hai, to dono karne par original number bach jata hai.',calc:'Calculation',tA:'Lagao',sc:'(√a)² = a. Square root ko cancel kar deta hai.',h:'Square aur square root ek dusre ko cancel karte hai — andar wala number bach jata hai.'});
    var hi=gen({tC:'वर्ग करना वर्गमूल को रद्द करता है',con:'वर्ग करना और वर्गमूल लेना उलटे काम हैं, तो दोनों करने पर मूल संख्या बच जाती है।',calc:'गणना',tA:'लगाओ',sc:'(√a)² = a। वर्ग मूल को रद्द कर देता है।',h:'वर्ग और वर्गमूल एक दूसरे को रद्द करते हैं — अंदर वाला नंबर बच जाता है।'});
    return S(en,hing,hi);
  };

  window.buildSqPropAppSelfSolution=function(a){
    function gen(L){
      return {steps:[
        step(L.tC,L.con),
        step(L.tA,'Formula: '+K(RT('a')+T+RT('a')+' = ('+RT('a')+')^{2} = a')+'<br>'+L.calc+': '+K(RT(a)+T+RT(a)+' = '+a))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tC:'A root times itself',con:'Multiplying a square root by itself is the same as squaring it, which removes the root.',calc:'Calculation',tA:'Apply it',sc:'√a × √a = a. A root times itself gives the inside number.',h:'√a × √a is the same as (√a)².'});
    var hing=gen({tC:'Root khud se multiply',con:'Square root ko khud se multiply karna usko square karne jaisa hai, jo root hata deta hai.',calc:'Calculation',tA:'Lagao',sc:'√a × √a = a. Root khud se multiply karne par andar wala number milta hai.',h:'√a × √a wahi hai jo (√a)².'});
    var hi=gen({tC:'मूल खुद से गुणा',con:'वर्गमूल को खुद से गुणा करना उसको वर्ग करने जैसा है, जो मूल हटा देता है।',calc:'गणना',tA:'लगाओ',sc:'√a × √a = a। मूल खुद से गुणा करने पर अंदर वाला नंबर मिलता है।',h:'√a × √a वही है जो (√a)²।'});
    return S(en,hing,hi);
  };

  window.buildSqPropAppFracSolution=function(as,bs){
    function gen(L){
      return {steps:[
        step(L.tR,L.ra+K(RT(FR('a','b'))+' = '+FR(RT('a'),RT('b')))+L.rb),
        step(L.tA,'Formula: '+K(RT(FR(as+'^{2}',bs+'^{2}'))+' = '+FR(RT(as+'^{2}'),RT(bs+'^{2}'))+' = '+FR(as,bs))+'<br>'+L.so+K(FR(as,bs)))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tR:'Split the root over top and bottom',ra:'The square root of a fraction is the root of the top over the root of the bottom: ',rb:'.',calc:'Calculation',tA:'Apply it',so:'Both top and bottom are perfect squares, so: ',sc:'√(a/b) = √a / √b. Root the top and bottom separately.',h:'Take the square root of the numerator and denominator on their own.'});
    var hing=gen({tR:'Root ko upar-neeche par baanto',ra:'Fraction ka square root = upar ka root bata neeche ka root: ',rb:'.',calc:'Calculation',tA:'Lagao',so:'Upar aur neeche dono perfect square hai, to: ',sc:'√(a/b) = √a / √b. Upar aur neeche ka root alag-alag lo.',h:'Numerator aur denominator ka square root alag-alag nikaalo.'});
    var hi=gen({tR:'मूल को ऊपर-नीचे पर बांटो',ra:'भिन्न का वर्गमूल = ऊपर का मूल बटा नीचे का मूल: ',rb:'।',calc:'गणना',tA:'लगाओ',so:'ऊपर और नीचे दोनों पूर्ण वर्ग हैं, तो: ',sc:'√(a/b) = √a / √b। ऊपर और नीचे का मूल अलग-अलग लो।',h:'अंश और हर का वर्गमूल अलग-अलग निकालो।'});
    return S(en,hing,hi);
  };
})();
