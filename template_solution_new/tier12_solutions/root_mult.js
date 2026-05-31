/* tier12 solution builders — root_mult (T66): multiply roots into a single root */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,RT=SB.RT,CRT=SB.CRT,T=SB.T,step=SB.step,S=SB.S;

  // base: √a × √b = √(ab)  (ab not a perfect square)
  window.buildRootMulSolution=function(a,b){
    var prod=a*b;
    function gen(L){
      return {steps:[
        step(L.tR,L.ra+K(RT('a')+T+RT('b')+' = '+RT('a'+T+'b'))+L.rb),
        step(L.tA,'Formula: '+K(RT(a)+T+RT(b)+' = '+RT(a+T+b))+'<br>'+L.calc+': '+K(RT(a+T+b)+' = '+RT(prod))+'<br>'+L.note)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tR:'Use the multiply rule',ra:'Two square roots multiplied join into one root: ',rb:'.',calc:'Calculation',note:K(prod)+' is not a perfect square, so the answer stays as '+K(RT(prod))+'.',sc:'√a × √b = √(ab). Just multiply the numbers inside.',h:'Multiply the two inside numbers and keep them under one root.'});
    var hing=gen({tR:'Multiply rule lagao',ra:'Do square root multiply hokar ek root ban jate hai: ',rb:'.',calc:'Calculation',note:K(prod)+' perfect square nahi hai, isliye answer '+K(RT(prod))+' hi rehta hai.',sc:'√a × √b = √(ab). Bas andar ke numbers multiply karo.',h:'Dono andar wale numbers multiply karo aur ek hi root ke andar rakho.'});
    var hi=gen({tR:'गुणा नियम लगाओ',ra:'दो वर्गमूल गुणा होकर एक मूल बन जाते हैं: ',rb:'।',calc:'गणना',note:K(prod)+' पूर्ण वर्ग नहीं है, इसलिए उत्तर '+K(RT(prod))+' ही रहता है।',sc:'√a × √b = √(ab)। बस अंदर के नंबर गुणा करो।',h:'दोनों अंदर वाले नंबर गुणा करो और एक ही मूल के अंदर रखो।'});
    return S(en,hing,hi);
  };

  // idx0: √a × √b = √(ab) = √(s²) = s
  window.buildRootMulPerfectSolution=function(a,b,s){
    var prod=a*b;
    function gen(L){
      return {steps:[
        step(L.tR,L.ra+K(RT('a')+T+RT('b')+' = '+RT('a'+T+'b'))+L.rb),
        step(L.tA,'Formula: '+K(RT(a)+T+RT(b)+' = '+RT(a+T+b))+'<br>'+L.calc+': '+K(RT(a+T+b)+' = '+RT(prod)+' = '+RT(s+'^{2}')+' = '+s)+'<br>'+L.note)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tR:'Multiply the numbers inside',ra:'Combine the roots: ',rb:'.',calc:'Calculation',note:'This time '+K(prod)+' is a perfect square, so the root gives a whole number.',sc:'√a × √b = √(ab). If ab is a perfect square, take its root for a whole number.',h:'Multiply inside; the product is a perfect square, so root it.'});
    var hing=gen({tR:'Andar ke numbers multiply karo',ra:'Roots ko combine karo: ',rb:'.',calc:'Calculation',note:'Is baar '+K(prod)+' perfect square hai, isliye root whole number deta hai.',sc:'√a × √b = √(ab). Agar ab perfect square hai to root lo, whole number milega.',h:'Andar multiply karo; product perfect square hai, to uska root lo.'});
    var hi=gen({tR:'अंदर के नंबर गुणा करो',ra:'मूलों को जोड़ो: ',rb:'।',calc:'गणना',note:'इस बार '+K(prod)+' पूर्ण वर्ग है, इसलिए मूल पूर्ण संख्या देता है।',sc:'√a × √b = √(ab)। अगर ab पूर्ण वर्ग है तो मूल लो, पूर्ण संख्या मिलेगी।',h:'अंदर गुणा करो; गुणनफल पूर्ण वर्ग है, तो उसका मूल लो।'});
    return S(en,hing,hi);
  };

  // idx1: ∛a × ∛b = ∛(ab)
  window.buildCbRootMulSolution=function(a,b){
    var prod=a*b;
    function gen(L){
      return {steps:[
        step(L.tR,L.ra+K(CRT('a')+T+CRT('b')+' = '+CRT('a'+T+'b'))+L.rb),
        step(L.tA,'Formula: '+K(CRT(a)+T+CRT(b)+' = '+CRT(a+T+b))+'<br>'+L.calc+': '+K(CRT(a+T+b)+' = '+CRT(prod)))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tR:'Same rule, for cube roots',ra:'Two cube roots multiplied join into one cube root: ',rb:'.',calc:'Calculation',sc:'∛a × ∛b = ∛(ab). Multiply the inside numbers under one cube root.',h:'Multiply the two inside numbers and keep them under one cube root.'});
    var hing=gen({tR:'Wahi rule, cube roots ke liye',ra:'Do cube root multiply hokar ek cube root ban jate hai: ',rb:'.',calc:'Calculation',sc:'∛a × ∛b = ∛(ab). Andar ke numbers ek cube root ke andar multiply karo.',h:'Dono andar wale numbers multiply karo aur ek hi cube root me rakho.'});
    var hi=gen({tR:'वही नियम, घनमूलों के लिए',ra:'दो घनमूल गुणा होकर एक घनमूल बन जाते हैं: ',rb:'।',calc:'गणना',sc:'∛a × ∛b = ∛(ab)। अंदर के नंबर एक घनमूल के अंदर गुणा करो।',h:'दोनों अंदर वाले नंबर गुणा करो और एक ही घनमूल में रखो।'});
    return S(en,hing,hi);
  };

  // idx2: √a × √b × √c = √(abc)
  window.buildRootMulTripleSolution=function(a,b,c){
    var prod=a*b*c;
    function gen(L){
      return {steps:[
        step(L.tR,L.ra+K(RT('a')+T+RT('b')+T+RT('c')+' = '+RT('a'+T+'b'+T+'c'))+L.rb),
        step(L.tA,'Formula: '+K(RT(a)+T+RT(b)+T+RT(c)+' = '+RT(a+T+b+T+c))+'<br>'+L.calc+': '+K(RT(a+T+b+T+c)+' = '+RT(prod)))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tR:'The rule works for any count of roots',ra:'Three square roots multiplied join into one root: ',rb:'.',calc:'Calculation',sc:'√a × √b × √c = √(abc). Multiply all the inside numbers together.',h:'Multiply all three inside numbers and keep them under one root.'});
    var hing=gen({tR:'Rule kitne bhi roots ke liye chalta hai',ra:'Teen square root multiply hokar ek root ban jate hai: ',rb:'.',calc:'Calculation',sc:'√a × √b × √c = √(abc). Saare andar ke numbers aapas me multiply karo.',h:'Teeno andar wale numbers multiply karo aur ek hi root me rakho.'});
    var hi=gen({tR:'नियम कितने भी मूलों के लिए चलता है',ra:'तीन वर्गमूल गुणा होकर एक मूल बन जाते हैं: ',rb:'।',calc:'गणना',sc:'√a × √b × √c = √(abc)। सारे अंदर के नंबर आपस में गुणा करो।',h:'तीनों अंदर वाले नंबर गुणा करो और एक ही मूल में रखो।'});
    return S(en,hing,hi);
  };

  // idx3: c√n × √n = c·n
  window.buildRootMulCoeffSolution=function(c,n){
    var ans=c*n;
    function gen(L){
      return {steps:[
        step(L.tR,L.ra+K(RT('n')+T+RT('n')+' = n')+L.rb),
        step(L.tA,'Formula: '+K(c+RT(n)+T+RT(n)+' = '+c+T+'('+RT(n)+T+RT(n)+') = '+c+T+n)+'<br>'+L.calc+': '+K(c+T+n+' = '+ans))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tR:'A root times itself clears the root',ra:'When the same root multiplies itself, the root disappears: ',rb:'.',calc:'Calculation',sc:'c√n × √n = c×n. The two √n cancel into n, leaving the coefficient times n.',h:'√n × √n = n, so you are left with c × n.'});
    var hing=gen({tR:'Root khud se multiply hone par mit jata hai',ra:'Jab same root khud se multiply hota hai, root gayab ho jata hai: ',rb:'.',calc:'Calculation',sc:'c√n × √n = c×n. Dono √n milkar n ban jate hai, coefficient × n bach jata hai.',h:'√n × √n = n, to c × n bach jata hai.'});
    var hi=gen({tR:'मूल खुद से गुणा होने पर मिट जाता है',ra:'जब समान मूल खुद से गुणा होता है, मूल गायब हो जाता है: ',rb:'।',calc:'गणना',sc:'c√n × √n = c×n। दोनों √n मिलकर n बन जाते हैं, गुणांक × n बच जाता है।',h:'√n × √n = n, तो c × n बच जाता है।'});
    return S(en,hing,hi);
  };

  // idx4: ∛a × ∛b = ∛(ab) = ∛(s³) = s
  window.buildCbRootMulPerfectSolution=function(a,b,s){
    var prod=a*b;
    function gen(L){
      return {steps:[
        step(L.tR,L.ra+K(CRT('a')+T+CRT('b')+' = '+CRT('a'+T+'b'))+L.rb),
        step(L.tA,'Formula: '+K(CRT(a)+T+CRT(b)+' = '+CRT(a+T+b))+'<br>'+L.calc+': '+K(CRT(a+T+b)+' = '+CRT(prod)+' = '+CRT(s+'^{3}')+' = '+s)+'<br>'+L.note)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tR:'Combine the cube roots',ra:'Multiply under one cube root: ',rb:'.',calc:'Calculation',note:K(prod)+' is a perfect cube, so the cube root is a whole number.',sc:'∛a × ∛b = ∛(ab). If ab is a perfect cube, take its cube root.',h:'Multiply inside; the product is a perfect cube, so cube-root it.'});
    var hing=gen({tR:'Cube roots ko combine karo',ra:'Ek cube root ke andar multiply karo: ',rb:'.',calc:'Calculation',note:K(prod)+' perfect cube hai, isliye cube root whole number hai.',sc:'∛a × ∛b = ∛(ab). Agar ab perfect cube hai to uska cube root lo.',h:'Andar multiply karo; product perfect cube hai, to uska cube root lo.'});
    var hi=gen({tR:'घनमूलों को जोड़ो',ra:'एक घनमूल के अंदर गुणा करो: ',rb:'।',calc:'गणना',note:K(prod)+' पूर्ण घन है, इसलिए घनमूल पूर्ण संख्या है।',sc:'∛a × ∛b = ∛(ab)। अगर ab पूर्ण घन है तो उसका घनमूल लो।',h:'अंदर गुणा करो; गुणनफल पूर्ण घन है, तो उसका घनमूल लो।'});
    return S(en,hing,hi);
  };
})();
