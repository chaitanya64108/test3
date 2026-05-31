/* tier12 solution builders — root_div_simp (T67): simplify division of roots */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,RT=SB.RT,CRT=SB.CRT,FR=SB.FR,T=SB.T,step=SB.step,S=SB.S;

  // base: √a / √b = √(a/b) = √(s²) = s   (a = s²b)
  window.buildRootDivSolution=function(a,b,s){
    var q=a/b;
    function gen(L){
      return {steps:[
        step(L.tR,L.ra+K(FR(RT('a'),RT('b'))+' = '+RT(FR('a','b')))+L.rb),
        step(L.tA,'Formula: '+K(FR(RT(a),RT(b))+' = '+RT(FR(a,b)))+'<br>'+L.calc+': '+K(RT(FR(a,b))+' = '+RT(q)+' = '+RT(s+'^{2}')+' = '+s))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tR:'Use the divide rule',ra:'A root divided by a root is one root of the division: ',rb:'.',calc:'Calculation',sc:'√a ÷ √b = √(a÷b). Divide inside, then root the result.',h:'Divide the top inside number by the bottom one, then take the square root.'});
    var hing=gen({tR:'Divide rule lagao',ra:'Root bhag root = bhag ka ek root: ',rb:'.',calc:'Calculation',sc:'√a ÷ √b = √(a÷b). Andar divide karo, fir result ka root lo.',h:'Upar wale andar number ko neeche wale se divide karo, fir square root lo.'});
    var hi=gen({tR:'भाग नियम लगाओ',ra:'मूल भाग मूल = भाग का एक मूल: ',rb:'।',calc:'गणना',sc:'√a ÷ √b = √(a÷b)। अंदर भाग करो, फिर परिणाम का मूल लो।',h:'ऊपर वाले अंदर नंबर को नीचे वाले से भाग दो, फिर वर्गमूल लो।'});
    return S(en,hing,hi);
  };

  // idx0: √a / √b = √(a/b) = √q   (a = q·b, q not perfect square)
  window.buildRootDivSingleSolution=function(a,b,q){
    function gen(L){
      return {steps:[
        step(L.tR,L.ra+K(FR(RT('a'),RT('b'))+' = '+RT(FR('a','b')))+L.rb),
        step(L.tA,'Formula: '+K(FR(RT(a),RT(b))+' = '+RT(FR(a,b)))+'<br>'+L.calc+': '+K(RT(FR(a,b))+' = '+RT(q))+'<br>'+L.note)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tR:'Combine into one root',ra:'Bring the two roots together: ',rb:'.',calc:'Calculation',note:K(q)+' is not a perfect square, so the answer stays as '+K(RT(q))+'.',sc:'√a ÷ √b = √(a÷b). Divide the inside numbers and keep one root.',h:'Divide the inside numbers; leave the result under a single root.'});
    var hing=gen({tR:'Ek root me combine karo',ra:'Dono roots ko saath laao: ',rb:'.',calc:'Calculation',note:K(q)+' perfect square nahi hai, isliye answer '+K(RT(q))+' hi rehta hai.',sc:'√a ÷ √b = √(a÷b). Andar ke numbers divide karo aur ek root rakho.',h:'Andar ke numbers divide karo; result ko ek hi root ke andar rakho.'});
    var hi=gen({tR:'एक मूल में जोड़ो',ra:'दोनों मूलों को साथ लाओ: ',rb:'।',calc:'गणना',note:K(q)+' पूर्ण वर्ग नहीं है, इसलिए उत्तर '+K(RT(q))+' ही रहता है।',sc:'√a ÷ √b = √(a÷b)। अंदर के नंबर भाग करो और एक मूल रखो।',h:'अंदर के नंबर भाग करो; परिणाम को एक ही मूल के अंदर रखो।'});
    return S(en,hing,hi);
  };

  // idx1: ∛a / ∛b = ∛(a/b) = ∛(s³) = s   (a = s³b)
  window.buildCbRootDivSolution=function(a,b,s){
    var q=a/b;
    function gen(L){
      return {steps:[
        step(L.tR,L.ra+K(FR(CRT('a'),CRT('b'))+' = '+CRT(FR('a','b')))+L.rb),
        step(L.tA,'Formula: '+K(FR(CRT(a),CRT(b))+' = '+CRT(FR(a,b)))+'<br>'+L.calc+': '+K(CRT(FR(a,b))+' = '+CRT(q)+' = '+CRT(s+'^{3}')+' = '+s))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tR:'Same divide rule, for cube roots',ra:'A cube root divided by a cube root is one cube root of the division: ',rb:'.',calc:'Calculation',sc:'∛a ÷ ∛b = ∛(a÷b). Divide inside, then take the cube root.',h:'Divide the inside numbers, then cube-root the result.'});
    var hing=gen({tR:'Wahi divide rule, cube roots ke liye',ra:'Cube root bhag cube root = bhag ka ek cube root: ',rb:'.',calc:'Calculation',sc:'∛a ÷ ∛b = ∛(a÷b). Andar divide karo, fir cube root lo.',h:'Andar ke numbers divide karo, fir result ka cube root lo.'});
    var hi=gen({tR:'वही भाग नियम, घनमूलों के लिए',ra:'घनमूल भाग घनमूल = भाग का एक घनमूल: ',rb:'।',calc:'गणना',sc:'∛a ÷ ∛b = ∛(a÷b)। अंदर भाग करो, फिर घनमूल लो।',h:'अंदर के नंबर भाग करो, फिर परिणाम का घनमूल लो।'});
    return S(en,hing,hi);
  };

  // idx2: a√n / √n = a
  window.buildRootDivCoeffSolution=function(a,n){
    function gen(L){
      return {steps:[
        step(L.tR,L.ra+K(RT('n')+' \u00f7 '+RT('n')+' = 1')+L.rb),
        step(L.tA,'Formula: '+K(FR(a+RT(n),RT(n))+' = '+a+T+FR(RT(n),RT(n))+' = '+a+T+'1 = '+a)+'<br>'+L.note)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tR:'The matching roots cancel',ra:'The same root on top and bottom cancels to 1: ',rb:'.',calc:'Calculation',note:'Only the coefficient '+K(a)+' is left.',sc:'a√n ÷ √n = a. The √n on top and bottom cancel, leaving the coefficient.',h:'√n ÷ √n = 1, so only the number in front remains.'});
    var hing=gen({tR:'Same roots cancel ho jate hai',ra:'Upar aur neeche same root cancel hokar 1 ban jata hai: ',rb:'.',calc:'Calculation',note:'Sirf coefficient '+K(a)+' bachta hai.',sc:'a√n ÷ √n = a. Upar-neeche ke √n cancel ho jate hai, coefficient bachta hai.',h:'√n ÷ √n = 1, to sirf aage wala number bachta hai.'});
    var hi=gen({tR:'समान मूल रद्द हो जाते हैं',ra:'ऊपर और नीचे समान मूल रद्द होकर 1 बन जाता है: ',rb:'।',calc:'गणना',note:'सिर्फ गुणांक '+K(a)+' बचता है।',sc:'a√n ÷ √n = a। ऊपर-नीचे के √n रद्द हो जाते हैं, गुणांक बचता है।',h:'√n ÷ √n = 1, तो सिर्फ आगे वाला नंबर बचता है।'});
    return S(en,hing,hi);
  };

  // idx3: √(a/b) = √(s²) = s   (a = s²b)
  window.buildRootDivInnerSolution=function(a,b,s){
    var q=a/b;
    function gen(L){
      return {steps:[
        step(L.tF,L.fa+K(RT(FR(a,b)))+'<br>'+L.calc+': '+K(FR(a,b)+' = '+q)),
        step(L.tA,'Formula: '+K(RT(FR(a,b))+' = '+RT(q)+' = '+RT(s+'^{2}')+' = '+s))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tF:'First simplify inside the root',fa:'Divide the fraction inside ',calc:'Calculation',tA:'Now take the square root',sc:'Simplify the fraction inside first, then square-root the whole number.',h:'Divide top by bottom inside the root, then take the square root of the result.'});
    var hing=gen({tF:'Pehle root ke andar simplify karo',fa:'Root ke andar fraction divide karo ',calc:'Calculation',tA:'Ab square root lo',sc:'Pehle andar ka fraction simplify karo, fir whole number ka square root lo.',h:'Root ke andar upar ko neeche se divide karo, fir result ka square root lo.'});
    var hi=gen({tF:'पहले मूल के अंदर सरल करो',fa:'मूल के अंदर भिन्न को भाग करो ',calc:'गणना',tA:'अब वर्गमूल लो',sc:'पहले अंदर का भिन्न सरल करो, फिर पूर्ण संख्या का वर्गमूल लो।',h:'मूल के अंदर ऊपर को नीचे से भाग करो, फिर परिणाम का वर्गमूल लो।'});
    return S(en,hing,hi);
  };

  // idx4: ∛(a/b) = ∛(s³) = s   (a = s³b)
  window.buildCbRootDivInnerSolution=function(a,b,s){
    var q=a/b;
    function gen(L){
      return {steps:[
        step(L.tF,L.fa+K(CRT(FR(a,b)))+'<br>'+L.calc+': '+K(FR(a,b)+' = '+q)),
        step(L.tA,'Formula: '+K(CRT(FR(a,b))+' = '+CRT(q)+' = '+CRT(s+'^{3}')+' = '+s))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tF:'First simplify inside the cube root',fa:'Divide the fraction inside ',calc:'Calculation',tA:'Now take the cube root',sc:'Simplify the fraction inside first, then cube-root the whole number.',h:'Divide top by bottom inside the root, then take the cube root of the result.'});
    var hing=gen({tF:'Pehle cube root ke andar simplify karo',fa:'Cube root ke andar fraction divide karo ',calc:'Calculation',tA:'Ab cube root lo',sc:'Pehle andar ka fraction simplify karo, fir whole number ka cube root lo.',h:'Cube root ke andar upar ko neeche se divide karo, fir result ka cube root lo.'});
    var hi=gen({tF:'पहले घनमूल के अंदर सरल करो',fa:'घनमूल के अंदर भिन्न को भाग करो ',calc:'गणना',tA:'अब घनमूल लो',sc:'पहले अंदर का भिन्न सरल करो, फिर पूर्ण संख्या का घनमूल लो।',h:'घनमूल के अंदर ऊपर को नीचे से भाग करो, फिर परिणाम का घनमूल लो।'});
    return S(en,hing,hi);
  };
})();
