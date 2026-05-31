/* tier_grad batch5A — complex_simp (T85) + ratio_roots (T86) */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,RT=SB.RT,FR=SB.FR,T=SB.T,step=SB.step,S=SB.S;

  /* 85 base: (a-b)/(√a + √b) = √a - √b */
  window.buildComplexSimpSolution=function(a,b){
    var num='('+RT(a)+' + '+RT(b)+')('+RT(a)+' - '+RT(b)+')';
    return S(
      {steps:[
        step('Factor the top','Formula: any difference factors as '+K('a - b = ('+RT('a')+' + '+RT('b')+')('+RT('a')+' - '+RT('b')+')')+'.<br>Calculation: here '+K(a+' - '+b+' = '+num)+'.'),
        step('Cancel the common factor','Formula: divide top and bottom by '+K(RT(a)+' + '+RT(b))+'.<br>Calculation: '+K(FR(num, RT(a)+' + '+RT(b))+' = '+RT(a)+' - '+RT(b))+'.<br>Kyun? The bracket on top and bottom is the same, so it cancels to 1.')
      ],shortcut:K(FR('a - b', RT('a')+' + '+RT('b'))+' = '+RT('a')+' - '+RT('b'))+'.',hint:'Write '+K('a - b = ('+RT('a')+')^{2} - ('+RT('b')+')^{2}')+', then split into conjugate factors.'},
      {steps:[
        step('Upar wale ko factor karo','Formula: koi bhi difference '+K('a - b = ('+RT('a')+' + '+RT('b')+')('+RT('a')+' - '+RT('b')+')')+' banta hai.<br>Calculation: yahan '+K(a+' - '+b+' = '+num)+'.'),
        step('Common factor cancel karo','Formula: upar-neeche '+K(RT(a)+' + '+RT(b))+' se divide karo.<br>Calculation: '+K(FR(num, RT(a)+' + '+RT(b))+' = '+RT(a)+' - '+RT(b))+'.<br>Kyun? Upar aur neeche ka bracket same hai, toh cancel ho jata hai.')
      ],shortcut:K(FR('a - b', RT('a')+' + '+RT('b'))+' = '+RT('a')+' - '+RT('b'))+'.',hint:K('a - b = ('+RT('a')+')^{2} - ('+RT('b')+')^{2}')+' likho, fir conjugate factors me todo.'},
      {steps:[
        step('अंश को गुणनखंड करो','सूत्र: कोई भी अंतर '+K('a - b = ('+RT('a')+' + '+RT('b')+')('+RT('a')+' - '+RT('b')+')')+' बनता है।<br>गणना: यहाँ '+K(a+' - '+b+' = '+num)+'।'),
        step('समान गुणनखंड रद्द करो','सूत्र: अंश और हर को '+K(RT(a)+' + '+RT(b))+' से भाग दो।<br>गणना: '+K(FR(num, RT(a)+' + '+RT(b))+' = '+RT(a)+' - '+RT(b))+'।<br>क्यों? ऊपर और नीचे का कोष्ठक समान है, इसलिए रद्द हो जाता है।')
      ],shortcut:K(FR('a - b', RT('a')+' + '+RT('b'))+' = '+RT('a')+' - '+RT('b'))+'।',hint:K('a - b = ('+RT('a')+')^{2} - ('+RT('b')+')^{2}')+' लिखो, फिर संयुग्मी गुणनखंडों में बाँटो।'}
    );
  };

  /* 85 var0: (√a + √b)^2 = (a+b) + 2√(ab) */
  window.buildComplexSimpSquareSolution=function(a,b){
    var ab=a*b;
    return S(
      {steps:[
        step('Use the square formula','Formula: '+K('(p + q)^{2} = p^{2} + 2pq + q^{2}')+'.'),
        step('Plug in the roots','Calculation: '+K('('+RT(a)+' + '+RT(b)+')^{2} = '+a+' + 2'+RT(ab)+' + '+b)+'.<br>Kyun? '+K('('+RT(a)+')^{2} = '+a)+', '+K('('+RT(b)+')^{2} = '+b)+', and '+K('2'+RT(a)+T+RT(b)+' = 2'+RT(ab))+'.'),
        step('Add the whole numbers','Calculation: '+K('= '+(a+b)+' + 2'+RT(ab))+'.')
      ],shortcut:K('('+RT('a')+' + '+RT('b')+')^{2} = (a + b) + 2'+RT('ab'))+'.',hint:'Square each root term and double the cross product '+K(RT('a')+T+RT('b'))+'.'},
      {steps:[
        step('Square formula use karo','Formula: '+K('(p + q)^{2} = p^{2} + 2pq + q^{2}')+'.'),
        step('Roots daalo','Calculation: '+K('('+RT(a)+' + '+RT(b)+')^{2} = '+a+' + 2'+RT(ab)+' + '+b)+'.<br>Kyun? '+K('('+RT(a)+')^{2} = '+a)+', '+K('('+RT(b)+')^{2} = '+b)+', aur '+K('2'+RT(a)+T+RT(b)+' = 2'+RT(ab))+'.'),
        step('Whole numbers jodo','Calculation: '+K('= '+(a+b)+' + 2'+RT(ab))+'.')
      ],shortcut:K('('+RT('a')+' + '+RT('b')+')^{2} = (a + b) + 2'+RT('ab'))+'.',hint:'Har root term ka square karo aur cross product '+K(RT('a')+T+RT('b'))+' ko double karo.'},
      {steps:[
        step('वर्ग सूत्र लगाओ','सूत्र: '+K('(p + q)^{2} = p^{2} + 2pq + q^{2}')+'।'),
        step('मूल रखो','गणना: '+K('('+RT(a)+' + '+RT(b)+')^{2} = '+a+' + 2'+RT(ab)+' + '+b)+'।<br>क्यों? '+K('('+RT(a)+')^{2} = '+a)+', '+K('('+RT(b)+')^{2} = '+b)+', और '+K('2'+RT(a)+T+RT(b)+' = 2'+RT(ab))+'।'),
        step('पूर्ण संख्याएँ जोड़ो','गणना: '+K('= '+(a+b)+' + 2'+RT(ab))+'।')
      ],shortcut:K('('+RT('a')+' + '+RT('b')+')^{2} = (a + b) + 2'+RT('ab'))+'।',hint:'हर मूल पद का वर्ग करो और क्रॉस गुणनफल '+K(RT('a')+T+RT('b'))+' को दुगुना करो।'}
    );
  };

  /* 86 base: √x : √y = m : n  =>  x : y = m² : n² */
  window.buildRatioRootsSolution=function(m,n){
    return S(
      {steps:[
        step('Square both parts of the ratio','Formula: squaring a ratio squares each side.<br>Calculation: '+K('('+RT('x')+' : '+RT('y')+')^{2} = '+m+'^{2} : '+n+'^{2}')+'.'),
        step('Simplify','Calculation: '+K('x : y = '+(m*m)+' : '+(n*n))+'.<br>Kyun? '+K('('+RT('x')+')^{2} = x')+' and '+K('('+RT('y')+')^{2} = y')+'.')
      ],shortcut:'Square both sides of '+K(RT('x')+' : '+RT('y')+' = m : n')+' to get '+K('x : y = m^{2} : n^{2}')+'.',hint:'Squaring removes the roots: just square m and n.'},
      {steps:[
        step('Ratio ke dono parts ko square karo','Formula: ratio ko square karne par har side square ho jati hai.<br>Calculation: '+K('('+RT('x')+' : '+RT('y')+')^{2} = '+m+'^{2} : '+n+'^{2}')+'.'),
        step('Simplify karo','Calculation: '+K('x : y = '+(m*m)+' : '+(n*n))+'.<br>Kyun? '+K('('+RT('x')+')^{2} = x')+' aur '+K('('+RT('y')+')^{2} = y')+'.')
      ],shortcut:K(RT('x')+' : '+RT('y')+' = m : n')+' ke dono side square karo, '+K('x : y = m^{2} : n^{2}')+' milta hai.',hint:'Square karne se roots hat jate hain: bas m aur n ko square karo.'},
      {steps:[
        step('अनुपात के दोनों भागों का वर्ग करो','सूत्र: अनुपात का वर्ग करने पर हर पक्ष का वर्ग हो जाता है।<br>गणना: '+K('('+RT('x')+' : '+RT('y')+')^{2} = '+m+'^{2} : '+n+'^{2}')+'।'),
        step('सरल करो','गणना: '+K('x : y = '+(m*m)+' : '+(n*n))+'।<br>क्यों? '+K('('+RT('x')+')^{2} = x')+' और '+K('('+RT('y')+')^{2} = y')+'।')
      ],shortcut:K(RT('x')+' : '+RT('y')+' = m : n')+' के दोनों पक्ष का वर्ग करो, '+K('x : y = m^{2} : n^{2}')+' मिलता है।',hint:'वर्ग करने से मूल हट जाते हैं: बस m और n का वर्ग करो।'}
    );
  };

  /* 86 var0: x : y = p² : q²  =>  √x : √y = p : q */
  window.buildRatioRootsInvSolution=function(p,q){
    return S(
      {steps:[
        step('Square-root each part','Formula: take the square root of both sides of the ratio.<br>Calculation: '+K(RT('x')+' : '+RT('y')+' = '+RT(p*p)+' : '+RT(q*q))+'.'),
        step('Simplify','Calculation: '+K(' = '+p+' : '+q)+'.<br>Kyun? '+K(RT(p*p)+' = '+p)+' and '+K(RT(q*q)+' = '+q)+'.')
      ],shortcut:'Square-root both sides of '+K('x : y = p^{2} : q^{2}')+' to get '+K(RT('x')+' : '+RT('y')+' = p : q')+'.',hint:'Take the square root of each squared number.'},
      {steps:[
        step('Har part ka square-root lo','Formula: ratio ke dono side ka square root lo.<br>Calculation: '+K(RT('x')+' : '+RT('y')+' = '+RT(p*p)+' : '+RT(q*q))+'.'),
        step('Simplify karo','Calculation: '+K(' = '+p+' : '+q)+'.<br>Kyun? '+K(RT(p*p)+' = '+p)+' aur '+K(RT(q*q)+' = '+q)+'.')
      ],shortcut:K('x : y = p^{2} : q^{2}')+' ke dono side ka square-root lo, '+K(RT('x')+' : '+RT('y')+' = p : q')+' milta hai.',hint:'Har square kiye hue number ka square root lo.'},
      {steps:[
        step('हर भाग का वर्गमूल लो','सूत्र: अनुपात के दोनों पक्ष का वर्गमूल लो।<br>गणना: '+K(RT('x')+' : '+RT('y')+' = '+RT(p*p)+' : '+RT(q*q))+'।'),
        step('सरल करो','गणना: '+K(' = '+p+' : '+q)+'।<br>क्यों? '+K(RT(p*p)+' = '+p)+' और '+K(RT(q*q)+' = '+q)+'।')
      ],shortcut:K('x : y = p^{2} : q^{2}')+' के दोनों पक्ष का वर्गमूल लो, '+K(RT('x')+' : '+RT('y')+' = p : q')+' मिलता है।',hint:'हर वर्ग किए हुए संख्या का वर्गमूल लो।'}
    );
  };
})();
