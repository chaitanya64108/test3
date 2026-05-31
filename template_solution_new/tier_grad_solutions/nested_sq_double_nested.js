/* tier_grad solution builders — nested_sq (T73) + double_nested (T74) — 2 templates in one file */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,RT=SB.RT,T=SB.T,step=SB.step,S=SB.S;

  /* ===== 73. Nested Square Root ===== */
  window.buildNestedSqAddSolution=function(m,n){
    var Sum=m+n, P=m*n;
    function gen(L){
      return {steps:[
        step(L.t1, L.b1),
        step(L.t2, L.b2+'<br>'+L.calc+': '+K(m+' + '+n+' = '+Sum)+', '+K(m+T+n+' = '+P)),
        step(L.t3, L.calc+': '+K(RT(Sum+' + 2'+RT(P))+' = '+RT('('+RT(m)+' + '+RT(n)+')^{2}')+' = '+RT(m)+' + '+RT(n)))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Recognize the perfect-square form',b1:'Inside the root, '+Sum+' + 2√'+P+' matches the pattern m + n + 2√(mn), which equals (√m + √n)².',calc:'Calculation',t2:'Find the two numbers',b2:'Find two numbers that ADD to '+Sum+' and MULTIPLY to '+P+'.',t3:'Rewrite as a perfect square and take the root',sc:'√(m + n + 2√(mn)) = √m + √n.',h:'Make the inside (√m + √n)²; match m+n and m·n.'});
    var hing=gen({t1:'Perfect-square form pehchaano',b1:'Root ke andar, '+Sum+' + 2√'+P+' pattern m + n + 2√(mn) se match karta hai, jo (√m + √n)² ke barabar hai.',calc:'Calculation',t2:'Do numbers dhoondo',b2:'Aise do numbers dhoondo jinka JOD '+Sum+' aur GUNAN '+P+' ho.',t3:'Perfect square ki tarah likho aur root lo',sc:'√(m + n + 2√(mn)) = √m + √n.',h:'Andar wale ko (√m + √n)² banao; m+n aur m·n match karo.'});
    var hi=gen({t1:'पूर्ण-वर्ग रूप पहचानो',b1:'रूट के अंदर, '+Sum+' + 2√'+P+' पैटर्न m + n + 2√(mn) से मेल खाता है, जो (√m + √n)² के बराबर है।',calc:'गणना',t2:'दो संख्याएँ ढूँढो',b2:'ऐसी दो संख्याएँ ढूँढो जिनका योग '+Sum+' और गुणनफल '+P+' हो।',t3:'पूर्ण वर्ग की तरह लिखो और रूट लो',sc:'√(m + n + 2√(mn)) = √m + √n।',h:'अंदर वाले को (√m + √n)² बनाओ; m+n और m·n मिलाओ।'});
    return S(en,hing,hi);
  };

  window.buildNestedSqSubSolution=function(m,n){
    var Sum=m+n, P=m*n;
    function gen(L){
      return {steps:[
        step(L.t1, L.b1),
        step(L.t2, L.b2+'<br>'+L.calc+': '+K(m+' + '+n+' = '+Sum)+', '+K(m+T+n+' = '+P)),
        step(L.t3, L.calc+': '+K(RT(Sum+' - 2'+RT(P))+' = '+RT('('+RT(m)+' - '+RT(n)+')^{2}')+' = '+RT(m)+' - '+RT(n))+'<br>'+L.note)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Recognize the perfect-square form',b1:'Here '+Sum+' − 2√'+P+' matches m + n − 2√(mn) = (√m − √n)².',calc:'Calculation',t2:'Find the two numbers',b2:'Find two numbers that ADD to '+Sum+' and MULTIPLY to '+P+' (take the larger as √m).',t3:'Rewrite and take the root',note:'Since '+m+' > '+n+', the result √'+m+' − √'+n+' is positive.',sc:'√(m + n − 2√(mn)) = √m − √n (m > n).',h:'Inside is (√m − √n)²; keep the bigger root first.'});
    var hing=gen({t1:'Perfect-square form pehchaano',b1:'Yahan '+Sum+' − 2√'+P+' pattern m + n − 2√(mn) = (√m − √n)² se match karta hai.',calc:'Calculation',t2:'Do numbers dhoondo',b2:'Aise do numbers dhoondo jinka JOD '+Sum+' aur GUNAN '+P+' ho (bada wala √m).',t3:'Likho aur root lo',note:'Kyunki '+m+' > '+n+', result √'+m+' − √'+n+' positive hai.',sc:'√(m + n − 2√(mn)) = √m − √n (m > n).',h:'Andar (√m − √n)² hai; bada root pehle rakho.'});
    var hi=gen({t1:'पूर्ण-वर्ग रूप पहचानो',b1:'यहाँ '+Sum+' − 2√'+P+' पैटर्न m + n − 2√(mn) = (√m − √n)² से मेल खाता है।',calc:'गणना',t2:'दो संख्याएँ ढूँढो',b2:'ऐसी दो संख्याएँ ढूँढो जिनका योग '+Sum+' और गुणनफल '+P+' हो (बड़ी = √m)।',t3:'लिखो और रूट लो',note:'चूँकि '+m+' > '+n+', परिणाम √'+m+' − √'+n+' धनात्मक है।',sc:'√(m + n − 2√(mn)) = √m − √n (m > n)।',h:'अंदर (√m − √n)² है; बड़ा रूट पहले रखो।'});
    return S(en,hing,hi);
  };

  window.buildNestedSqPerfectSolution=function(sq,ns){
    var rm=Math.sqrt(sq), Sum=sq+ns, P=sq*ns;
    function gen(L){
      return {steps:[
        step(L.t1, L.b1),
        step(L.t2, L.b2+'<br>'+L.calc+': '+K(sq+' + '+ns+' = '+Sum)+', '+K(sq+T+ns+' = '+P)),
        step(L.t3, L.calc+': '+K(RT(Sum+' + 2'+RT(P))+' = '+RT(sq)+' + '+RT(ns)+' = '+rm+' + '+RT(ns))+'<br>'+L.note)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Recognize the perfect-square form',b1:''+Sum+' + 2√'+P+' equals (√'+sq+' + √'+ns+')².',calc:'Calculation',t2:'Find two numbers that add to '+Sum+' and multiply to '+P+':',b2:'Find two numbers that ADD to '+Sum+' and MULTIPLY to '+P+'.',t3:'Take the root and simplify',note:'Since '+sq+' is a perfect square, √'+sq+' = '+rm+' (a whole number).',sc:'√('+Sum+' + 2√'+P+') = '+rm+' + √'+ns+'.',h:'One of the two numbers is a perfect square, so its root is whole.'});
    var hing=gen({t1:'Perfect-square form pehchaano',b1:''+Sum+' + 2√'+P+' = (√'+sq+' + √'+ns+')².',calc:'Calculation',t2:'Do numbers dhoondo',b2:'Aise do numbers dhoondo jinka JOD '+Sum+' aur GUNAN '+P+' ho.',t3:'Root lo aur simplify karo',note:'Kyunki '+sq+' perfect square hai, √'+sq+' = '+rm+' (whole number).',sc:'√('+Sum+' + 2√'+P+') = '+rm+' + √'+ns+'.',h:'Do numbers me se ek perfect square hai, iska root whole hota hai.'});
    var hi=gen({t1:'पूर्ण-वर्ग रूप पहचानो',b1:''+Sum+' + 2√'+P+' = (√'+sq+' + √'+ns+')²।',calc:'गणना',t2:'दो संख्याएँ ढूँढो',b2:'ऐसी दो संख्याएँ ढूँढो जिनका योग '+Sum+' और गुणनफल '+P+' हो।',t3:'रूट लो और सरल करो',note:'चूँकि '+sq+' पूर्ण वर्ग है, √'+sq+' = '+rm+' (पूर्ण संख्या)।',sc:'√('+Sum+' + 2√'+P+') = '+rm+' + √'+ns+'।',h:'दो संख्याओं में से एक पूर्ण वर्ग है, इसका रूट पूर्ण होता है।'});
    return S(en,hing,hi);
  };

  window.buildNestedSqExpandSolution=function(a,b){
    var sum=a+b, prod=a*b;
    function gen(L){
      return {steps:[
        step(L.t1, L.b1),
        step(L.t2, L.calc+': '+K('('+RT(a)+')^{2} + 2'+T+RT(a)+T+RT(b)+' + ('+RT(b)+')^{2} = '+a+' + 2'+RT(prod)+' + '+b)),
        step(L.t3, L.calc+': '+K(a+' + '+b+' + 2'+RT(prod)+' = '+sum+' + 2'+RT(prod)))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Apply (x + y)² = x² + 2xy + y²',b1:'Take x = √'+a+' and y = √'+b+'. Then (√'+a+' + √'+b+')² expands term by term.',calc:'Calculation',t2:'Expand each term',t3:'Collect the whole numbers',sc:'(√a + √b)² = a + b + 2√(ab).',h:'Square the first, double the product, square the second.'});
    var hing=gen({t1:'(x + y)² = x² + 2xy + y² lagao',b1:'x = √'+a+' aur y = √'+b+' lo. Phir (√'+a+' + √'+b+')² term-by-term khulta hai.',calc:'Calculation',t2:'Har term expand karo',t3:'Whole numbers jodo',sc:'(√a + √b)² = a + b + 2√(ab).',h:'Pehle ka square, product ka double, doosre ka square.'});
    var hi=gen({t1:'(x + y)² = x² + 2xy + y² लगाओ',b1:'x = √'+a+' और y = √'+b+' लो। फिर (√'+a+' + √'+b+')² पद-दर-पद खुलता है।',calc:'गणना',t2:'हर पद विस्तारित करो',t3:'पूर्ण संख्याएँ जोड़ो',sc:'(√a + √b)² = a + b + 2√(ab)।',h:'पहले का वर्ग, गुणनफल का दुगुना, दूसरे का वर्ग।'});
    return S(en,hing,hi);
  };

  /* ===== 74. Double Nested Root ===== */
  window.buildDoubleNestedAddSolution=function(m,n){
    var a=m+n, b=m*n;
    function gen(L){
      return {steps:[
        step(L.t1, L.b1),
        step(L.t2, L.calc+': '+K(RT(a+' + 2'+RT(b))+' = '+RT(m)+' + '+RT(n))+'<br>'+L.calc+': '+K(RT(a+' - 2'+RT(b))+' = '+RT(m)+' - '+RT(n))),
        step(L.t3, L.calc+': '+K('('+RT(m)+' + '+RT(n)+') + ('+RT(m)+' - '+RT(n)+') = 2'+RT(m))+'<br>'+L.note)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Open each nested radical',b1:'Each part is a perfect-square surd: '+a+' + 2√'+b+' = (√'+m+' + √'+n+')² and '+a+' − 2√'+b+' = (√'+m+' − √'+n+')².',calc:'Calculation',t2:'Take the root of each part',t3:'Add the two results',note:'The √'+n+' terms cancel, leaving 2√'+m+'.',sc:'√(a+2√b) + √(a−2√b) = 2√m.',h:'Open both as √m ± √n, then add; √n cancels.'});
    var hing=gen({t1:'Har nested radical kholo',b1:'Dono part perfect-square surd hain: '+a+' + 2√'+b+' = (√'+m+' + √'+n+')² aur '+a+' − 2√'+b+' = (√'+m+' − √'+n+')².',calc:'Calculation',t2:'Har part ka root lo',t3:'Dono results jodo',note:'√'+n+' wale terms cancel ho jaate hain, bachta hai 2√'+m+'.',sc:'√(a+2√b) + √(a−2√b) = 2√m.',h:'Dono ko √m ± √n ki tarah kholo, fir jodo; √n cancel.'});
    var hi=gen({t1:'हर नेस्टेड रेडिकल खोलो',b1:'दोनों भाग पूर्ण-वर्ग करणी हैं: '+a+' + 2√'+b+' = (√'+m+' + √'+n+')² और '+a+' − 2√'+b+' = (√'+m+' − √'+n+')²।',calc:'गणना',t2:'हर भाग का रूट लो',t3:'दोनों परिणाम जोड़ो',note:'√'+n+' वाले पद कट जाते हैं, बचता है 2√'+m+'।',sc:'√(a+2√b) + √(a−2√b) = 2√m।',h:'दोनों को √m ± √n की तरह खोलो, फिर जोड़ो; √n कट जाता है।'});
    return S(en,hing,hi);
  };

  window.buildDoubleNestedSubSolution=function(m,n){
    var a=m+n, b=m*n;
    function gen(L){
      return {steps:[
        step(L.t1, L.b1),
        step(L.t2, L.calc+': '+K(RT(a+' + 2'+RT(b))+' = '+RT(m)+' + '+RT(n))+'<br>'+L.calc+': '+K(RT(a+' - 2'+RT(b))+' = '+RT(m)+' - '+RT(n))),
        step(L.t3, L.calc+': '+K('('+RT(m)+' + '+RT(n)+') - ('+RT(m)+' - '+RT(n)+') = 2'+RT(n))+'<br>'+L.note)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Open each nested radical',b1:'Each part is a perfect-square surd: '+a+' + 2√'+b+' = (√'+m+' + √'+n+')² and '+a+' − 2√'+b+' = (√'+m+' − √'+n+')².',calc:'Calculation',t2:'Take the root of each part',t3:'Subtract the two results',note:'The √'+m+' terms cancel, leaving 2√'+n+'.',sc:'√(a+2√b) − √(a−2√b) = 2√n.',h:'Open both as √m ± √n, then subtract; √m cancels.'});
    var hing=gen({t1:'Har nested radical kholo',b1:'Dono part perfect-square surd hain: '+a+' + 2√'+b+' = (√'+m+' + √'+n+')² aur '+a+' − 2√'+b+' = (√'+m+' − √'+n+')².',calc:'Calculation',t2:'Har part ka root lo',t3:'Dono results ghatao',note:'√'+m+' wale terms cancel ho jaate hain, bachta hai 2√'+n+'.',sc:'√(a+2√b) − √(a−2√b) = 2√n.',h:'Dono ko √m ± √n ki tarah kholo, fir ghatao; √m cancel.'});
    var hi=gen({t1:'हर नेस्टेड रेडिकल खोलो',b1:'दोनों भाग पूर्ण-वर्ग करणी हैं: '+a+' + 2√'+b+' = (√'+m+' + √'+n+')² और '+a+' − 2√'+b+' = (√'+m+' − √'+n+')²।',calc:'गणना',t2:'हर भाग का रूट लो',t3:'दोनों परिणाम घटाओ',note:'√'+m+' वाले पद कट जाते हैं, बचता है 2√'+n+'।',sc:'√(a+2√b) − √(a−2√b) = 2√n।',h:'दोनों को √m ± √n की तरह खोलो, फिर घटाओ; √m कट जाता है।'});
    return S(en,hing,hi);
  };

  window.buildDoubleNestedSingleSolution=function(m,n){
    var a=m+n, b=m*n;
    function gen(L){
      return {steps:[
        step(L.t1, L.b1),
        step(L.t2, L.b2+'<br>'+L.calc+': '+K(m+' + '+n+' = '+a)+', '+K(m+T+n+' = '+b)),
        step(L.t3, L.calc+': '+K(RT(a+' + 2'+RT(b))+' = '+RT('('+RT(m)+' + '+RT(n)+')^{2}')+' = '+RT(m)+' + '+RT(n)))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Recognize the perfect-square form',b1:''+a+' + 2√'+b+' matches m + n + 2√(mn) = (√m + √n)².',calc:'Calculation',t2:'Find the two numbers',b2:'Find two numbers that ADD to '+a+' and MULTIPLY to '+b+'.',t3:'Rewrite as a perfect square and take the root',sc:'√(a + 2√b) = √m + √n, where m+n=a and mn=b.',h:'Make the inside (√m + √n)²; match m+n and m·n.'});
    var hing=gen({t1:'Perfect-square form pehchaano',b1:''+a+' + 2√'+b+' pattern m + n + 2√(mn) = (√m + √n)² se match karta hai.',calc:'Calculation',t2:'Do numbers dhoondo',b2:'Aise do numbers dhoondo jinka JOD '+a+' aur GUNAN '+b+' ho.',t3:'Perfect square ki tarah likho aur root lo',sc:'√(a + 2√b) = √m + √n, jahan m+n=a aur mn=b.',h:'Andar wale ko (√m + √n)² banao; m+n aur m·n match karo.'});
    var hi=gen({t1:'पूर्ण-वर्ग रूप पहचानो',b1:''+a+' + 2√'+b+' पैटर्न m + n + 2√(mn) = (√m + √n)² से मेल खाता है।',calc:'गणना',t2:'दो संख्याएँ ढूँढो',b2:'ऐसी दो संख्याएँ ढूँढो जिनका योग '+a+' और गुणनफल '+b+' हो।',t3:'पूर्ण वर्ग की तरह लिखो और रूट लो',sc:'√(a + 2√b) = √m + √n, जहाँ m+n=a और mn=b।',h:'अंदर वाले को (√m + √n)² बनाओ; m+n और m·n मिलाओ।'});
    return S(en,hing,hi);
  };
})();
