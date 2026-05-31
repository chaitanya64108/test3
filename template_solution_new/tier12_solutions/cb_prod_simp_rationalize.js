/* tier12 solution builders — cb_prod_simp (T70) + rationalize (T71) — 2 templates in one file */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,RT=SB.RT,CRT=SB.CRT,FR=SB.FR,POW=SB.POW,T=SB.T,step=SB.step,S=SB.S;

  /* ===== 70. Cube Product Simplification ===== */
  window.buildCbProdSimpSolution=function(a,b){
    var ca=a*a*a, cb=b*b*b, ab=a*b;
    function gen(L){
      return {steps:[
        step(L.t1, L.b1),
        step(L.t2, L.calc+': '+K(CRT(ca+T+cb)+' = '+CRT(ca)+T+CRT(cb)+' = '+a+T+b)),
        step(L.t3, L.calc+': '+K(a+T+b+' = '+ab))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Recognize the perfect cubes',b1:'Notice that '+ca+' = '+a+'³ and '+cb+' = '+b+'³ — both are perfect cubes. The cube root of a product equals the product of the cube roots.',calc:'Calculation',t2:'Split the cube root over the product',t3:'Multiply the results',sc:'∛(a³ × b³) = a × b. Cube-root each factor, then multiply.',h:'Find ∛ of each number, then multiply them.'});
    var hing=gen({t1:'Perfect cubes pehchaano',b1:''+ca+' = '+a+'³ aur '+cb+' = '+b+'³ — dono perfect cubes hain. Product ka cube root = har factor ke cube root ka product.',calc:'Calculation',t2:'Cube root ko product par split karo',t3:'Results ko multiply karo',sc:'∛(a³ × b³) = a × b. Har factor ka cube root lo, fir multiply.',h:'Har number ka ∛ lo, fir multiply karo.'});
    var hi=gen({t1:'पूर्ण घन पहचानो',b1:''+ca+' = '+a+'³ और '+cb+' = '+b+'³ — दोनों पूर्ण घन हैं। किसी गुणनफल का घनमूल = हर गुणनखंड के घनमूलों का गुणनफल।',calc:'गणना',t2:'घनमूल को गुणनफल पर बाँटो',t3:'परिणामों को गुणा करो',sc:'∛(a³ × b³) = a × b। हर गुणनखंड का घनमूल लो, फिर गुणा करो।',h:'हर संख्या का ∛ लो, फिर गुणा करो।'});
    return S(en,hing,hi);
  };

  window.buildCbProdSimpSeparateSolution=function(a,b){
    var ca=a*a*a, cb=b*b*b, ab=a*b;
    function gen(L){
      return {steps:[
        step(L.t1, L.b1),
        step(L.t2, L.calc+': '+K(CRT(ca)+' = '+a)+', '+K(CRT(cb)+' = '+b)),
        step(L.t3, L.calc+': '+K(a+T+b+' = '+ab))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Understand the expression',b1:'Each number under a cube root is a perfect cube, so each cube root becomes a whole number.',calc:'Calculation',t2:'Find each cube root',t3:'Multiply the results',sc:'∛a³ × ∛b³ = a × b.',h:'∛(a³) = a. Do this for each, then multiply.'});
    var hing=gen({t1:'Expression samjho',b1:'Har cube root ke andar perfect cube hai, isliye har cube root ek whole number ban jata hai.',calc:'Calculation',t2:'Har cube root nikaalo',t3:'Results ko multiply karo',sc:'∛a³ × ∛b³ = a × b.',h:'∛(a³) = a. Har ek ke liye karo, fir multiply.'});
    var hi=gen({t1:'अभिव्यक्ति समझो',b1:'हर घनमूल के अंदर पूर्ण घन है, इसलिए हर घनमूल एक पूर्ण संख्या बन जाता है।',calc:'गणना',t2:'हर घनमूल ज्ञात करो',t3:'परिणामों को गुणा करो',sc:'∛a³ × ∛b³ = a × b।',h:'∛(a³) = a। हर एक के लिए करो, फिर गुणा।'});
    return S(en,hing,hi);
  };

  window.buildCbProdSimpTripleSolution=function(a,b,c){
    var ca=a*a*a, cb=b*b*b, cc=c*c*c, abc=a*b*c;
    function gen(L){
      return {steps:[
        step(L.t1, L.b1),
        step(L.t2, L.calc+': '+K(CRT(ca+T+cb+T+cc)+' = '+CRT(ca)+T+CRT(cb)+T+CRT(cc)+' = '+a+T+b+T+c)),
        step(L.t3, L.calc+': '+K(a+T+b+T+c+' = '+abc))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Recognize the perfect cubes',b1:''+ca+' = '+a+'³, '+cb+' = '+b+'³, '+cc+' = '+c+'³ — all are perfect cubes. The cube root of a product is the product of the cube roots.',calc:'Calculation',t2:'Split the cube root and simplify each',t3:'Multiply the results',sc:'∛(a³ × b³ × c³) = a × b × c.',h:'Cube-root each factor, then multiply all three.'});
    var hing=gen({t1:'Perfect cubes pehchaano',b1:''+ca+' = '+a+'³, '+cb+' = '+b+'³, '+cc+' = '+c+'³ — sab perfect cubes hain. Product ka cube root = cube roots ka product.',calc:'Calculation',t2:'Cube root ko split karke har ek simplify karo',t3:'Results ko multiply karo',sc:'∛(a³ × b³ × c³) = a × b × c.',h:'Har factor ka cube root lo, fir teeno multiply karo.'});
    var hi=gen({t1:'पूर्ण घन पहचानो',b1:''+ca+' = '+a+'³, '+cb+' = '+b+'³, '+cc+' = '+c+'³ — सभी पूर्ण घन हैं। गुणनफल का घनमूल = घनमूलों का गुणनफल।',calc:'गणना',t2:'घनमूल को बाँटकर हर एक सरल करो',t3:'परिणामों को गुणा करो',sc:'∛(a³ × b³ × c³) = a × b × c।',h:'हर गुणनखंड का घनमूल लो, फिर तीनों को गुणा करो।'});
    return S(en,hing,hi);
  };

  window.buildCbProdSimpPowerSolution=function(a){
    var n=a*a*a*a*a*a, sq=a*a;
    function gen(L){
      return {steps:[
        step(L.t1, L.b1),
        step(L.t2, L.calc+': '+K(CRT(n)+' = '+sq)+'<br>'+L.why+sq+L.cube+n+'.'),
        step(L.t3, K(sq))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Find the number whose cube is '+n,b1:'A cube root asks: which number, multiplied by itself three times, gives '+n+'?',calc:'Calculation',why:'Check: ',cube:'³ = ',t3:'Answer',sc:'∛('+n+') = '+sq+', because '+sq+'³ = '+n+'.',h:'Which whole number cubed gives '+n+'?'});
    var hing=gen({t1:'Wo number dhoondo jiska cube '+n+' hai',b1:'Cube root poochta hai: kaunsa number teen baar khud se multiply karne par '+n+' deta hai?',calc:'Calculation',why:'Check: ',cube:'³ = ',t3:'Answer',sc:'∛('+n+') = '+sq+', kyunki '+sq+'³ = '+n+'.',h:'Kaunsa whole number cube karke '+n+' deta hai?'});
    var hi=gen({t1:'वह संख्या ढूँढो जिसका घन '+n+' है',b1:'घनमूल पूछता है: कौन सी संख्या तीन बार खुद से गुणा करने पर '+n+' देती है?',calc:'गणना',why:'जाँच: ',cube:'³ = ',t3:'उत्तर',sc:'∛('+n+') = '+sq+', क्योंकि '+sq+'³ = '+n+'।',h:'कौन सा पूर्ण संख्या घन करके '+n+' देती है?'});
    return S(en,hing,hi);
  };

  window.buildCbProdSimpFindXSolution=function(a,b){
    var cb=b*b*b, ab=a*b, cube=ab*ab*ab, x=a*a*a;
    function gen(L){
      return {steps:[
        step(L.t1, L.b1+K(CRT('x'+T+cb)+' = '+ab)),
        step(L.t2, L.calc+': '+K('x'+T+cb+' = '+POW(ab,3)+' = '+cube)),
        step(L.t3, L.calc+': '+K('x = '+FR(cube,cb)+' = '+x))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Cube both sides to remove the cube root',b1:'We are given ',calc:'Calculation',t2:'Cubing both sides cancels the cube root',t3:'Divide both sides by '+cb+' to find x',sc:'Cube both sides, then divide by the known factor.',h:'To undo ∛, cube both sides; then isolate x.'});
    var hing=gen({t1:'Cube root hatane ke liye dono taraf cube karo',b1:'Diya hai ',calc:'Calculation',t2:'Dono taraf cube karne se cube root cancel ho jata hai',t3:'x nikaalne ke liye dono taraf '+cb+' se divide karo',sc:'Dono taraf cube karo, fir known factor se divide karo.',h:'∛ hatane ke liye dono taraf cube karo; fir x alag karo.'});
    var hi=gen({t1:'घनमूल हटाने के लिए दोनों तरफ घन करो',b1:'दिया है ',calc:'गणना',t2:'दोनों तरफ घन करने से घनमूल कट जाता है',t3:'x ज्ञात करने के लिए दोनों तरफ '+cb+' से भाग दो',sc:'दोनों तरफ घन करो, फिर ज्ञात गुणनखंड से भाग दो।',h:'∛ हटाने के लिए दोनों तरफ घन करो; फिर x अलग करो।'});
    return S(en,hing,hi);
  };

  /* ===== 71. Rationalize Denominator ===== */
  function denomLine(a,bSq){ return '('+RT(a)+')^{2} - '+bSq; }

  window.buildRationalizePlusSolution=function(a,b){
    var denom=a-b*b, absD=Math.abs(denom), num=RT(a)+' - '+b;
    var finalK = denom===1 ? K(num) : (denom>0 ? K(FR(num,denom)) : K(FR(b+' - '+RT(a),absD)));
    function gen(L){
      var note = denom===1 ? L.nOne : (denom<0 ? L.nNeg : '');
      return {steps:[
        step(L.t1, L.b1a+K(RT(a)+' - '+b)+L.b1b),
        step(L.t2, L.calc+': '+K(FR(num,denomLine(a,b+'^{2}'))+' = '+FR(num,a+' - '+(b*b))+' = '+FR(num,denom))),
        step(L.t3, note+finalK)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Multiply by the conjugate',b1a:'To remove the root from the denominator, multiply the top and bottom by the conjugate ',b1b:' (same expression, middle sign flipped).',calc:'Calculation',t2:'Simplify using (x + y)(x − y) = x² − y²',t3:'Final answer',nOne:'The denominator is 1, so it disappears: ',nNeg:'The denominator is negative, so multiply top and bottom by −1 (this flips the signs): ',sc:'Multiply by the conjugate; the denominator becomes a − b² (no roots).',h:'Multiply top and bottom by the conjugate of the denominator.'});
    var hing=gen({t1:'Conjugate se multiply karo',b1a:'Denominator se root hatane ke liye top aur bottom ko conjugate se multiply karo ',b1b:' (wahi expression, beech ka sign flip).',calc:'Calculation',t2:'(x + y)(x − y) = x² − y² se simplify karo',t3:'Final answer',nOne:'Denominator 1 hai, isliye gayab ho jata hai: ',nNeg:'Denominator negative hai, isliye top-bottom ko −1 se multiply karo (sign flip ho jate hain): ',sc:'Conjugate se multiply karo; denominator a − b² ban jata hai (koi root nahi).',h:'Top aur bottom ko denominator ke conjugate se multiply karo.'});
    var hi=gen({t1:'संयुग्मी (conjugate) से गुणा करो',b1a:'हर से मूल हटाने के लिए अंश और हर को संयुग्मी से गुणा करो ',b1b:' (वही व्यंजक, बीच का चिह्न बदला हुआ)।',calc:'गणना',t2:'(x + y)(x − y) = x² − y² से सरल करो',t3:'अंतिम उत्तर',nOne:'हर 1 है, इसलिए गायब हो जाता है: ',nNeg:'हर ऋणात्मक है, इसलिए अंश-हर को −1 से गुणा करो (चिह्न बदल जाते हैं): ',sc:'संयुग्मी से गुणा करो; हर a − b² बन जाता है (कोई मूल नहीं)।',h:'अंश और हर को हर की संयुग्मी से गुणा करो।'});
    return S(en,hing,hi);
  };

  window.buildRationalizeMinusSolution=function(a,b){
    var denom=a-b*b, absD=Math.abs(denom), num=RT(a)+' + '+b;
    var finalK = denom===1 ? K(num) : (denom>0 ? K(FR(num,denom)) : K(FR('-('+RT(a)+' + '+b+')',absD)));
    function gen(L){
      var note = denom===1 ? L.nOne : (denom<0 ? L.nNeg : '');
      return {steps:[
        step(L.t1, L.b1a+K(RT(a)+' + '+b)+L.b1b),
        step(L.t2, L.calc+': '+K(FR(num,denomLine(a,b+'^{2}'))+' = '+FR(num,a+' - '+(b*b))+' = '+FR(num,denom))),
        step(L.t3, note+finalK)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Multiply by the conjugate',b1a:'Multiply the top and bottom by the conjugate ',b1b:' (same expression, middle sign flipped).',calc:'Calculation',t2:'Simplify using (x − y)(x + y) = x² − y²',t3:'Final answer',nOne:'The denominator is 1, so it disappears: ',nNeg:'The denominator is negative, so factor out −1: ',sc:'Multiply by the conjugate; the denominator becomes a − b² (no roots).',h:'Multiply top and bottom by the conjugate of the denominator.'});
    var hing=gen({t1:'Conjugate se multiply karo',b1a:'Top aur bottom ko conjugate se multiply karo ',b1b:' (wahi expression, beech ka sign flip).',calc:'Calculation',t2:'(x − y)(x + y) = x² − y² se simplify karo',t3:'Final answer',nOne:'Denominator 1 hai, isliye gayab ho jata hai: ',nNeg:'Denominator negative hai, isliye −1 bahar nikaalo: ',sc:'Conjugate se multiply karo; denominator a − b² ban jata hai (koi root nahi).',h:'Top aur bottom ko denominator ke conjugate se multiply karo.'});
    var hi=gen({t1:'संयुग्मी से गुणा करो',b1a:'अंश और हर को संयुग्मी से गुणा करो ',b1b:' (वही व्यंजक, बीच का चिह्न बदला हुआ)।',calc:'गणना',t2:'(x − y)(x + y) = x² − y² से सरल करो',t3:'अंतिम उत्तर',nOne:'हर 1 है, इसलिए गायब हो जाता है: ',nNeg:'हर ऋणात्मक है, इसलिए −1 बाहर निकालो: ',sc:'संयुग्मी से गुणा करो; हर a − b² बन जाता है (कोई मूल नहीं)।',h:'अंश और हर को हर की संयुग्मी से गुणा करो।'});
    return S(en,hing,hi);
  };

  window.buildRationalizeSimpleSolution=function(a){
    function gen(L){
      return {steps:[
        step(L.t1, L.b1+K(FR(RT(a),RT(a)))+L.b1b),
        step(L.t2, L.calc+': '+K(FR(1,RT(a))+T+FR(RT(a),RT(a))+' = '+FR(RT(a),'('+RT(a)+')^{2}')+' = '+FR(RT(a),a))),
        step(L.t3, K(FR(RT(a),a)))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Multiply top and bottom by the root',b1:'Multiply by ',b1b:' so the denominator loses its root.',calc:'Calculation',t2:'Simplify',t3:'Final answer',sc:'1/√a = √a/a.',h:'Multiply numerator and denominator by √a.'});
    var hing=gen({t1:'Top aur bottom ko root se multiply karo',b1:'Multiply karo ',b1b:' se taaki denominator ka root chala jaaye.',calc:'Calculation',t2:'Simplify karo',t3:'Final answer',sc:'1/√a = √a/a.',h:'Numerator aur denominator ko √a se multiply karo.'});
    var hi=gen({t1:'अंश और हर को मूल से गुणा करो',b1:'गुणा करो ',b1b:' से ताकि हर का मूल चला जाए।',calc:'गणना',t2:'सरल करो',t3:'अंतिम उत्तर',sc:'1/√a = √a/a।',h:'अंश और हर को √a से गुणा करो।'});
    return S(en,hing,hi);
  };

  window.buildRationalizeCoeffSolution=function(a,k){
    function gen(L){
      return {steps:[
        step(L.t1, L.b1+K(FR(RT(a),RT(a)))+L.b1b),
        step(L.t2, L.calc+': '+K(FR(k,RT(a))+T+FR(RT(a),RT(a))+' = '+FR(k+RT(a),'('+RT(a)+')^{2}')+' = '+FR(k+RT(a),a))),
        step(L.t3, K(FR(k+RT(a),a)))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Multiply top and bottom by the root',b1:'Multiply by ',b1b:' to clear the root from the denominator.',calc:'Calculation',t2:'Simplify',t3:'Final answer',sc:'k/√a = k√a/a.',h:'Multiply numerator and denominator by √a.'});
    var hing=gen({t1:'Top aur bottom ko root se multiply karo',b1:'Multiply karo ',b1b:' se taaki denominator ka root hat jaaye.',calc:'Calculation',t2:'Simplify karo',t3:'Final answer',sc:'k/√a = k√a/a.',h:'Numerator aur denominator ko √a se multiply karo.'});
    var hi=gen({t1:'अंश और हर को मूल से गुणा करो',b1:'गुणा करो ',b1b:' से ताकि हर का मूल हट जाए।',calc:'गणना',t2:'सरल करो',t3:'अंतिम उत्तर',sc:'k/√a = k√a/a।',h:'अंश और हर को √a से गुणा करो।'});
    return S(en,hing,hi);
  };

  window.buildRationalizeTwoSurdSolution=function(a,b){
    var denom=a-b, num=RT(a)+' - '+RT(b);
    var finalK = denom===1 ? K(num) : K(FR(num,denom));
    function gen(L){
      var note = denom===1 ? L.nOne : '';
      return {steps:[
        step(L.t1, L.b1a+K(RT(a)+' - '+RT(b))+L.b1b),
        step(L.t2, L.calc+': '+K(FR(num,'('+RT(a)+')^{2} - ('+RT(b)+')^{2}')+' = '+FR(num,a+' - '+b)+' = '+FR(num,denom))),
        step(L.t3, note+finalK)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Multiply by the conjugate',b1a:'Multiply the top and bottom by the conjugate ',b1b:' (same terms, middle sign flipped).',calc:'Calculation',t2:'Simplify using (x + y)(x − y) = x² − y²',t3:'Final answer',nOne:'The denominator is 1, so it disappears: ',sc:'Multiply by the conjugate; the denominator becomes a − b.',h:'Multiply top and bottom by √a − √b.'});
    var hing=gen({t1:'Conjugate se multiply karo',b1a:'Top aur bottom ko conjugate se multiply karo ',b1b:' (wahi terms, beech ka sign flip).',calc:'Calculation',t2:'(x + y)(x − y) = x² − y² se simplify karo',t3:'Final answer',nOne:'Denominator 1 hai, isliye gayab ho jata hai: ',sc:'Conjugate se multiply karo; denominator a − b ban jata hai.',h:'Top aur bottom ko √a − √b se multiply karo.'});
    var hi=gen({t1:'संयुग्मी से गुणा करो',b1a:'अंश और हर को संयुग्मी से गुणा करो ',b1b:' (वही पद, बीच का चिह्न बदला हुआ)।',calc:'गणना',t2:'(x + y)(x − y) = x² − y² से सरल करो',t3:'अंतिम उत्तर',nOne:'हर 1 है, इसलिए गायब हो जाता है: ',sc:'संयुग्मी से गुणा करो; हर a − b बन जाता है।',h:'अंश और हर को √a − √b से गुणा करो।'});
    return S(en,hing,hi);
  };
})();
