/* tier12 solution builders — solve_x2 (T68) + dec_root_add (T69) — 2 templates in one file */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,RT=SB.RT,PM=SB.PM,POW=SB.POW,step=SB.step,S=SB.S;
  function rootOf(n){ return Math.round(Math.sqrt(n)); }
  function d1(x){ return x.toFixed(1); }

  /* ===== 68. Solve x^2 = n ===== */
  window.buildSolveX2AllSolution=function(n){
    var r=rootOf(n);
    function gen(L){
      return {steps:[
        step(L.t1, L.u1+K(POW('x',2)+' = '+n)+'. '+L.u2),
        step(L.t2, L.calc+': '+K(RT(POW('x',2))+' = '+RT(n))+L.so+K('x = '+PM+r)+'<br>'+L.whyt),
        step(L.t3, K('x = '+PM+r))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Understand the equation',u1:'We have ',u2:'So x is a number which, multiplied by itself, gives '+n+'.',calc:'Calculation',t2:'Take the square root of both sides',so:' so ',whyt:'A square root gives two answers, + and −, because a negative times a negative is also positive.',t3:'Answer',sc:'x² = n means x = ±√n. If n is a perfect square, just write ± of its root.',h:'Square-root both sides and keep the ± sign.'});
    var hing=gen({t1:'Equation samjho',u1:'Humare paas hai ',u2:'To x ek aisa number hai jo khud se multiply karne par '+n+' deta hai.',calc:'Calculation',t2:'Dono taraf square root lo',so:' to ',whyt:'Square root ke do answer hote hain, + aur −, kyunki negative × negative bhi positive hota hai.',t3:'Answer',sc:'x² = n ka matlab x = ±√n. Agar n perfect square hai to seedha ± uska root likho.',h:'Dono taraf root lo aur ± lagana mat bhulo.'});
    var hi=gen({t1:'समीकरण समझो',u1:'हमारे पास है ',u2:'तो x एक ऐसी संख्या है जिसे खुद से गुणा करने पर '+n+' आता है।',calc:'गणना',t2:'दोनों तरफ वर्गमूल लो',so:' तो ',whyt:'वर्गमूल के दो उत्तर होते हैं, + और −, क्योंकि ऋणात्मक × ऋणात्मक भी धनात्मक होता है।',t3:'उत्तर',sc:'x² = n का मतलब x = ±√n। अगर n पूर्ण वर्ग है तो सीधे ± उसका मूल लिखो।',h:'दोनों तरफ मूल लो और ± चिह्न लगाना मत भूलो।'});
    return S(en,hing,hi);
  };

  window.buildSolveX2PosSolution=function(n){
    var r=rootOf(n);
    function gen(L){
      return {steps:[
        step(L.t1, L.u1+K(POW('x',2)+' = '+n)+'. '+L.u2),
        step(L.t2, L.calc+': '+K('x = '+RT(n)+' = '+r)+'<br>'+L.note),
        step(L.t3, K('x = '+r))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Understand the equation',u1:'We have ',u2:'and we are told x is positive.',calc:'Calculation',t2:'Take the positive square root',note:'The question asks only for the positive value, so we ignore the negative root.',t3:'Answer',sc:'x² = n with x > 0 gives x = +√n only.',h:'Take √n and keep only the positive value.'});
    var hing=gen({t1:'Equation samjho',u1:'Humare paas hai ',u2:'aur bataya gaya hai ki x positive hai.',calc:'Calculation',t2:'Positive square root lo',note:'Question sirf positive value maang raha hai, isliye negative root chhod dete hain.',t3:'Answer',sc:'x² = n aur x > 0 ho to x = +√n hi hota hai.',h:'√n lo aur sirf positive value rakho.'});
    var hi=gen({t1:'समीकरण समझो',u1:'हमारे पास है ',u2:'और बताया गया है कि x धनात्मक है।',calc:'गणना',t2:'धनात्मक वर्गमूल लो',note:'प्रश्न केवल धनात्मक मान पूछ रहा है, इसलिए ऋणात्मक मूल छोड़ देते हैं।',t3:'उत्तर',sc:'x² = n और x > 0 हो तो x = +√n ही होता है।',h:'√n लो और केवल धनात्मक मान रखो।'});
    return S(en,hing,hi);
  };

  window.buildSolveX2AreaSolution=function(n){
    var r=rootOf(n);
    function gen(L){
      return {steps:[
        step(L.t1, L.formula+': '+L.feq+'<br>'+K(POW('s',2)+' = '+n)),
        step(L.t2, L.calc+': '+K('s = '+RT(n)+' = '+r)+'<br>'+L.note),
        step(L.t3, K('s = '+r)+' '+L.unit)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Set up the formula',formula:'Formula',feq:'Area of a square = side × side = side². Let the side be s.',calc:'Calculation',t2:'Solve for the side',note:'A length is always positive, so we take only the positive root.',t3:'Answer',unit:'m',sc:'Side of a square = √(area).',h:'Area = side², so side = √(area).'});
    var hing=gen({t1:'Formula banao',formula:'Formula',feq:'Varg ka area = side × side = side². Maan lo side s hai.',calc:'Calculation',t2:'Side nikaalo',note:'Lambai hamesha positive hoti hai, isliye sirf positive root lete hain.',t3:'Answer',unit:'m',sc:'Varg ki side = √(area).',h:'Area = side², to side = √(area).'});
    var hi=gen({t1:'सूत्र बनाओ',formula:'सूत्र',feq:'वर्ग का क्षेत्रफल = भुजा × भुजा = भुजा²। मान लो भुजा s है।',calc:'गणना',t2:'भुजा ज्ञात करो',note:'लंबाई हमेशा धनात्मक होती है, इसलिए केवल धनात्मक मूल लेते हैं।',t3:'उत्तर',unit:'m',sc:'वर्ग की भुजा = √(क्षेत्रफल)।',h:'क्षेत्रफल = भुजा², तो भुजा = √(क्षेत्रफल)।'});
    return S(en,hing,hi);
  };

  window.buildSolveX2ZeroSolution=function(n){
    var r=rootOf(n);
    function gen(L){
      return {steps:[
        step(L.t1, L.m1+K(POW('x',2)+' - '+n+' = 0')+L.m2+K(POW('x',2)+' = '+n)),
        step(L.t2, L.calc+': '+K(RT(POW('x',2))+' = '+RT(n))+L.so+K('x = '+PM+r)),
        step(L.t3, K('x = '+PM+r))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Move the constant to the right',m1:'Start with ',m2:'. Add '+n+' to both sides: ',calc:'Calculation',t2:'Take the square root of both sides',so:' so ',t3:'Answer',sc:'Send n to the other side, then x = ±√n.',h:'First make it x² = n, then square-root both sides with ±.'});
    var hing=gen({t1:'Constant ko right side bhejo',m1:'Shuru karo ',m2:' se. Dono taraf '+n+' add karo: ',calc:'Calculation',t2:'Dono taraf square root lo',so:' to ',t3:'Answer',sc:'n ko doosri taraf bhejo, fir x = ±√n.',h:'Pehle x² = n banao, fir dono taraf root lo ± ke saath.'});
    var hi=gen({t1:'अचर को दाईं ओर ले जाओ',m1:'शुरू करो ',m2:' से। दोनों तरफ '+n+' जोड़ो: ',calc:'गणना',t2:'दोनों तरफ वर्गमूल लो',so:' तो ',t3:'उत्तर',sc:'n को दूसरी तरफ भेजो, फिर x = ±√n।',h:'पहले x² = n बनाओ, फिर दोनों तरफ ± के साथ मूल लो।'});
    return S(en,hing,hi);
  };

  window.buildSolveX2CoeffSolution=function(k,n){
    var q=n/k, r=rootOf(q);
    function gen(L){
      return {steps:[
        step(L.t1, L.d1a+k+L.d1b+'<br>'+L.calc+': '+K(k+POW('x',2)+' = '+n)+L.so+K(POW('x',2)+' = '+q)),
        step(L.t2, L.calc+': '+K(RT(POW('x',2))+' = '+RT(q))+L.so+K('x = '+PM+r)),
        step(L.t3, K('x = '+PM+r))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Divide both sides by the coefficient',d1a:'The number in front of x² is '+k+'. Divide both sides by ',d1b:' to get x² alone.',calc:'Calculation',so:' so ',t2:'Take the square root of both sides',t3:'Answer',sc:'First divide by the coefficient, then x = ±√(n/k).',h:'Make x² alone by dividing, then square-root with ±.'});
    var hing=gen({t1:'Dono taraf coefficient se divide karo',d1a:'x² ke aage wala number '+k+' hai. Dono taraf ',d1b:' se divide karo taaki x² akela bache.',calc:'Calculation',so:' to ',t2:'Dono taraf square root lo',t3:'Answer',sc:'Pehle coefficient se divide karo, fir x = ±√(n/k).',h:'Divide karke x² akela banao, fir ± ke saath root lo.'});
    var hi=gen({t1:'दोनों तरफ गुणांक से भाग दो',d1a:'x² के आगे वाला नंबर '+k+' है। दोनों तरफ ',d1b:' से भाग दो ताकि x² अकेला बचे।',calc:'गणना',so:' तो ',t2:'दोनों तरफ वर्गमूल लो',t3:'उत्तर',sc:'पहले गुणांक से भाग दो, फिर x = ±√(n/k)।',h:'भाग देकर x² अकेला बनाओ, फिर ± के साथ मूल लो।'});
    return S(en,hing,hi);
  };

  window.buildSolveX2SurdSolution=function(n){
    function gen(L){
      return {steps:[
        step(L.t1, L.u1+K(POW('x',2)+' = '+n)+'. '+L.u2),
        step(L.t2, L.calc+': '+K(RT(POW('x',2))+' = '+RT(n))+L.so+K('x = '+PM+RT(n))+'<br>'+L.note),
        step(L.t3, K('x = '+PM+RT(n)))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Understand the equation',u1:'We have ',u2:'Here '+n+' is not a perfect square.',calc:'Calculation',t2:'Take the square root of both sides',so:' so ',note:'Since '+n+' is not a perfect square, leave the answer as ±√'+n+' (do not round it off).',t3:'Answer',sc:'If n is not a perfect square, the exact answer is ±√n — keep the root as is.',h:'Square-root both sides; if n is not a perfect square, keep √n.'});
    var hing=gen({t1:'Equation samjho',u1:'Humare paas hai ',u2:'Yahan '+n+' perfect square nahi hai.',calc:'Calculation',t2:'Dono taraf square root lo',so:' to ',note:'Kyunki '+n+' perfect square nahi hai, answer ko ±√'+n+' hi rakho (round mat karo).',t3:'Answer',sc:'Agar n perfect square nahi hai to exact answer ±√n hota hai — root ko waisa hi rakho.',h:'Dono taraf root lo; agar n perfect square nahi hai to √n rakho.'});
    var hi=gen({t1:'समीकरण समझो',u1:'हमारे पास है ',u2:'यहाँ '+n+' पूर्ण वर्ग नहीं है।',calc:'गणना',t2:'दोनों तरफ वर्गमूल लो',so:' तो ',note:'चूँकि '+n+' पूर्ण वर्ग नहीं है, उत्तर को ±√'+n+' ही रखो (round मत करो)।',t3:'उत्तर',sc:'अगर n पूर्ण वर्ग नहीं है तो सटीक उत्तर ±√n होता है — मूल को वैसा ही रखो।',h:'दोनों तरफ मूल लो; अगर n पूर्ण वर्ग नहीं है तो √n रखो।'});
    return S(en,hing,hi);
  };

  /* ===== 69. Decimal Root Addition ===== */
  window.buildDecRootAddSolution=function(a,b){
    var decA=(a*a/100).toFixed(2), decB=(b*b/100).toFixed(2);
    var rA=d1(a/10), rB=d1(b/10), sum=d1((a+b)/10);
    function gen(L){
      return {steps:[
        step(L.t1, L.calc+': '+K(RT(decA)+' = '+rA)+', '+K(RT(decB)+' = '+rB)+'<br>'+L.tip),
        step(L.t2, L.calc+': '+K(rA+' + '+rB+' = '+sum)),
        step(L.t3, K(sum))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Find each square root first',calc:'Calculation',tip:'Tip: to root a decimal, find the number whose square gives it, e.g. '+rA+' × '+rA+' = '+decA+'.',t2:'Add the two results',t3:'Answer',sc:'Root each decimal to one decimal place, then add.',h:'Take √ of each decimal, then add the two values.'});
    var hing=gen({t1:'Pehle har square root nikaalo',calc:'Calculation',tip:'Tip: decimal ka root lene ke liye wo number dhoondo jiska square wahi de, jaise '+rA+' × '+rA+' = '+decA+'.',t2:'Dono results ko jodo',t3:'Answer',sc:'Har decimal ka root ek decimal tak nikaalo, fir jodo.',h:'Har decimal ka √ lo, fir dono values ko jodo.'});
    var hi=gen({t1:'पहले हर वर्गमूल ज्ञात करो',calc:'गणना',tip:'सुझाव: दशमलव का मूल लेने के लिए वह संख्या ढूँढो जिसका वर्ग वही दे, जैसे '+rA+' × '+rA+' = '+decA+'।',t2:'दोनों परिणामों को जोड़ो',t3:'उत्तर',sc:'हर दशमलव का मूल एक दशमलव तक निकालो, फिर जोड़ो।',h:'हर दशमलव का √ लो, फिर दोनों मानों को जोड़ो।'});
    return S(en,hing,hi);
  };

  window.buildDecRootSingleSolution=function(a){
    var dec=(a*a/100).toFixed(2), r=d1(a/10);
    function gen(L){
      return {steps:[
        step(L.t1, L.calc+': '+K(RT(dec)+' = '+r)+'<br>'+L.tip),
        step(L.t2, K(r))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Find the square root',calc:'Calculation',tip:'Find the number whose square equals '+dec+': here '+r+' × '+r+' = '+dec+'.',t2:'Answer',sc:'√(decimal) = the number whose square equals it.',h:'Which number times itself gives '+dec+'?'});
    var hing=gen({t1:'Square root nikaalo',calc:'Calculation',tip:'Wo number dhoondo jiska square '+dec+' de: yahan '+r+' × '+r+' = '+dec+'.',t2:'Answer',sc:'√(decimal) = wo number jiska square wahi ho.',h:'Kaunsa number khud se multiply karke '+dec+' deta hai?'});
    var hi=gen({t1:'वर्गमूल ज्ञात करो',calc:'गणना',tip:'वह संख्या ढूँढो जिसका वर्ग '+dec+' दे: यहाँ '+r+' × '+r+' = '+dec+'।',t2:'उत्तर',sc:'√(दशमलव) = वह संख्या जिसका वर्ग वही हो।',h:'कौन सी संख्या खुद से गुणा करके '+dec+' देती है?'});
    return S(en,hing,hi);
  };

  window.buildDecRootSubSolution=function(a,b){
    var decA=(a*a/100).toFixed(2), decB=(b*b/100).toFixed(2);
    var rA=d1(a/10), rB=d1(b/10), diff=d1((a-b)/10);
    function gen(L){
      return {steps:[
        step(L.t1, L.calc+': '+K(RT(decA)+' = '+rA)+', '+K(RT(decB)+' = '+rB)),
        step(L.t2, L.calc+': '+K(rA+' - '+rB+' = '+diff)),
        step(L.t3, K(diff))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Find each square root first',calc:'Calculation',t2:'Subtract the second from the first',t3:'Answer',sc:'Root each decimal, then subtract.',h:'Take √ of each decimal, then subtract.'});
    var hing=gen({t1:'Pehle har square root nikaalo',calc:'Calculation',t2:'Pehle me se doosra ghatao',t3:'Answer',sc:'Har decimal ka root lo, fir ghatao.',h:'Har decimal ka √ lo, fir ghatao.'});
    var hi=gen({t1:'पहले हर वर्गमूल ज्ञात करो',calc:'गणना',t2:'पहले में से दूसरा घटाओ',t3:'उत्तर',sc:'हर दशमलव का मूल लो, फिर घटाओ।',h:'हर दशमलव का √ लो, फिर घटाओ।'});
    return S(en,hing,hi);
  };

  window.buildDecRootAreaSolution=function(a){
    var area=(a*a/100).toFixed(2), side=d1(a/10);
    function gen(L){
      return {steps:[
        step(L.t1, L.formula+': '+L.feq+'<br>'+K('s = '+RT(area))),
        step(L.t2, L.calc+': '+K('s = '+RT(area)+' = '+side)),
        step(L.t3, K('s = '+side)+' '+L.unit)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Set up the formula',formula:'Formula',feq:'Side of a square = √(area). Let the side be s.',calc:'Calculation',t2:'Compute the side',t3:'Answer',unit:'m',sc:'Side = √(area).',h:'Take the square root of the area.'});
    var hing=gen({t1:'Formula banao',formula:'Formula',feq:'Varg ki side = √(area). Maan lo side s hai.',calc:'Calculation',t2:'Side nikaalo',t3:'Answer',unit:'m',sc:'Side = √(area).',h:'Area ka square root lo.'});
    var hi=gen({t1:'सूत्र बनाओ',formula:'सूत्र',feq:'वर्ग की भुजा = √(क्षेत्रफल)। मान लो भुजा s है।',calc:'गणना',t2:'भुजा ज्ञात करो',t3:'उत्तर',unit:'m',sc:'भुजा = √(क्षेत्रफल)।',h:'क्षेत्रफल का वर्गमूल लो।'});
    return S(en,hing,hi);
  };
})();
