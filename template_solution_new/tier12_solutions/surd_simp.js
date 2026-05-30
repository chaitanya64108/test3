/* tier12 - Template 55: surd_simp (Surd Simplification) */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,RT=SB.RT,POW=SB.POW,T=SB.T,step=SB.step,S=SB.S;
  function sc(c,n){ return c===1?RT(n):(c+RT(n)); }

  window.buildSurdSimpSolution=function(k1,k2,k3,n,rc){
    return S(
      { steps:[
        step('Step 1 - Simplify each square root','<br>'+K(RT(k1*k1*n)+' = '+sc(k1,n))+', '+K(RT(k2*k2*n)+' = '+sc(k2,n))+', and '+K(RT(k3*k3*n)+' = '+sc(k3,n))+'.'),
        step('Step 2 - Combine the like surds','<br>All have '+K(RT(n))+', so add the numbers: '+K(k1+' + '+k2+' - '+k3+' = '+rc)+', giving '+K(sc(rc,n))+'.')
      ], shortcut:'Pull out perfect squares, then add the coefficients of '+K(RT(n))+': '+K(sc(rc,n))+'.', hint:'Square root of (k squared times n) = k root n; only like surds combine.' },
      { steps:[
        step('Step 1 - Har square root simplify karo','<br>'+K(RT(k1*k1*n)+' = '+sc(k1,n))+', '+K(RT(k2*k2*n)+' = '+sc(k2,n))+', aur '+K(RT(k3*k3*n)+' = '+sc(k3,n))+'.'),
        step('Step 2 - Like surds combine karo','<br>Sabme '+K(RT(n))+' hai, toh numbers jodo: '+K(k1+' + '+k2+' - '+k3+' = '+rc)+', matlab '+K(sc(rc,n))+'.')
      ], shortcut:'Perfect square bahar nikaalo, fir '+K(RT(n))+' ke coefficient jodo: '+K(sc(rc,n))+'.', hint:'Root of (k squared times n) = k root n; sirf like surds combine hote hain.' },
      { steps:[
        step('चरण 1 - हर वर्गमूल सरल करो','<br>'+K(RT(k1*k1*n)+' = '+sc(k1,n))+', '+K(RT(k2*k2*n)+' = '+sc(k2,n))+', और '+K(RT(k3*k3*n)+' = '+sc(k3,n))+'।'),
        step('चरण 2 - समान करणी जोड़ो','<br>सभी में '+K(RT(n))+' है, तो संख्याएँ जोड़ो: '+K(k1+' + '+k2+' - '+k3+' = '+rc)+', यानी '+K(sc(rc,n))+'।')
      ], shortcut:'पूर्ण वर्ग बाहर निकालो, फिर '+K(RT(n))+' के गुणांक जोड़ो: '+K(sc(rc,n))+'।', hint:'(k का वर्ग गुणा n) का मूल = k मूल n; केवल समान करणी जुड़ती हैं।' }
    );
  };

  window.buildSurdSimp4Solution=function(k1,k2,k3,k4,n,rc){
    return S(
      { steps:[
        step('Step 1 - Simplify each square root','<br>'+K(RT(k1*k1*n)+' = '+sc(k1,n))+', '+K(RT(k2*k2*n)+' = '+sc(k2,n))+', '+K(RT(k3*k3*n)+' = '+sc(k3,n))+', and '+K(RT(k4*k4*n)+' = '+sc(k4,n))+'.'),
        step('Step 2 - Combine the coefficients','<br>'+K(k1+' + '+k2+' - '+k3+' - '+k4+' = '+rc)+', so the answer is '+K(sc(rc,n))+'.')
      ], shortcut:'Simplify each surd to k root n, then combine the numbers: '+K(sc(rc,n))+'.', hint:'Take out perfect-square factors, then add or subtract like surds.' },
      { steps:[
        step('Step 1 - Har square root simplify karo','<br>'+K(RT(k1*k1*n)+' = '+sc(k1,n))+', '+K(RT(k2*k2*n)+' = '+sc(k2,n))+', '+K(RT(k3*k3*n)+' = '+sc(k3,n))+', aur '+K(RT(k4*k4*n)+' = '+sc(k4,n))+'.'),
        step('Step 2 - Coefficients combine karo','<br>'+K(k1+' + '+k2+' - '+k3+' - '+k4+' = '+rc)+', toh answer '+K(sc(rc,n))+'.')
      ], shortcut:'Har surd ko k root n banao, fir numbers combine karo: '+K(sc(rc,n))+'.', hint:'Perfect-square factor bahar nikaalo, fir like surds jodo-ghatao.' },
      { steps:[
        step('चरण 1 - हर वर्गमूल सरल करो','<br>'+K(RT(k1*k1*n)+' = '+sc(k1,n))+', '+K(RT(k2*k2*n)+' = '+sc(k2,n))+', '+K(RT(k3*k3*n)+' = '+sc(k3,n))+', और '+K(RT(k4*k4*n)+' = '+sc(k4,n))+'।'),
        step('चरण 2 - गुणांक combine करो','<br>'+K(k1+' + '+k2+' - '+k3+' - '+k4+' = '+rc)+', तो उत्तर '+K(sc(rc,n))+'।')
      ], shortcut:'हर करणी को k मूल n बनाओ, फिर संख्याएँ combine करो: '+K(sc(rc,n))+'।', hint:'पूर्ण-वर्ग गुणनखंड बाहर निकालो, फिर समान करणी जोड़ो-घटाओ।' }
    );
  };

  window.buildSurdExpressSolution=function(k,n){
    var val=k*k*n;
    return S(
      { steps:[
        step('Step 1 - Find the perfect-square factor','<br>'+K(val+' = '+POW(k,2)+T+n)+', and '+K(POW(k,2))+' is a perfect square.'),
        step('Step 2 - Take its root outside','<br>'+K(RT(val)+' = '+sc(k,n))+', because '+K(RT(POW(k,2))+' = '+k)+'.')
      ], shortcut:'Split off the perfect square '+K(POW(k,2))+': '+K(sc(k,n))+'.', hint:'Find the biggest square dividing the number, then take its root outside.' },
      { steps:[
        step('Step 1 - Perfect-square factor dhoondo','<br>'+K(val+' = '+POW(k,2)+T+n)+', aur '+K(POW(k,2))+' perfect square hai.'),
        step('Step 2 - Uska root bahar nikaalo','<br>'+K(RT(val)+' = '+sc(k,n))+', kyunki '+K(RT(POW(k,2))+' = '+k)+'.')
      ], shortcut:'Perfect square '+K(POW(k,2))+' alag karo: '+K(sc(k,n))+'.', hint:'Number ko divide karne wala sabse bada square dhoondo, fir uska root bahar lo.' },
      { steps:[
        step('चरण 1 - पूर्ण-वर्ग गुणनखंड ढूंढो','<br>'+K(val+' = '+POW(k,2)+T+n)+', और '+K(POW(k,2))+' पूर्ण वर्ग है।'),
        step('चरण 2 - उसका मूल बाहर निकालो','<br>'+K(RT(val)+' = '+sc(k,n))+', क्योंकि '+K(RT(POW(k,2))+' = '+k)+'।')
      ], shortcut:'पूर्ण वर्ग '+K(POW(k,2))+' अलग करो: '+K(sc(k,n))+'।', hint:'संख्या को बांटने वाला सबसे बड़ा वर्ग ढूंढो, फिर उसका मूल बाहर लो।' }
    );
  };

  window.buildSurdCoeffSolution=function(a,b,c,n,rc){
    return S(
      { steps:[
        step('Step 1 - All terms share the same surd','<br>Every term has '+K(RT(n))+', so they are like terms.'),
        step('Step 2 - Combine the coefficients','<br>'+K(a+' + '+b+' - '+c+' = '+rc)+', so the answer is '+K(sc(rc,n))+'.')
      ], shortcut:'Add the coefficients of '+K(RT(n))+': '+a+' + '+b+' - '+c+' = '+rc+', i.e. '+K(sc(rc,n))+'.', hint:'Like surds add like terms: keep root n, add the numbers in front.' },
      { steps:[
        step('Step 1 - Sabhi terms mein same surd','<br>Har term mein '+K(RT(n))+' hai, toh ye like terms hain.'),
        step('Step 2 - Coefficients combine karo','<br>'+K(a+' + '+b+' - '+c+' = '+rc)+', toh answer '+K(sc(rc,n))+'.')
      ], shortcut:'​'+K(RT(n))+' ke coefficient jodo: '+a+' + '+b+' - '+c+' = '+rc+', matlab '+K(sc(rc,n))+'.', hint:'Like surds like terms ki tarah judte hain: root n rakho, aage ke numbers jodo.' },
      { steps:[
        step('चरण 1 - सभी पदों में समान करणी','<br>हर पद में '+K(RT(n))+' है, तो ये समान पद हैं।'),
        step('चरण 2 - गुणांक combine करो','<br>'+K(a+' + '+b+' - '+c+' = '+rc)+', तो उत्तर '+K(sc(rc,n))+'।')
      ], shortcut:'​'+K(RT(n))+' के गुणांक जोड़ो: '+a+' + '+b+' - '+c+' = '+rc+', यानी '+K(sc(rc,n))+'।', hint:'समान करणी समान पदों की तरह जुड़ती हैं: मूल n रखो, आगे के संख्या जोड़ो।' }
    );
  };

  window.buildSurdSimplifySolution=function(k,n){
    var val=k*k*n;
    return S(
      { steps:[
        step('Step 1 - Write as a perfect square times a number','<br>'+K(val+' = '+POW(k,2)+T+n)+'.'),
        step('Step 2 - Take the square root out','<br>'+K(RT(val)+' = '+sc(k,n))+', since '+K(RT(POW(k,2))+' = '+k)+'.')
      ], shortcut:'Pull out the perfect square '+K(POW(k,2))+': '+K(sc(k,n))+'.', hint:'Break the number into (perfect square) x (rest), then root the square.' },
      { steps:[
        step('Step 1 - Perfect square times number ke roop mein likho','<br>'+K(val+' = '+POW(k,2)+T+n)+'.'),
        step('Step 2 - Square root bahar nikaalo','<br>'+K(RT(val)+' = '+sc(k,n))+', kyunki '+K(RT(POW(k,2))+' = '+k)+'.')
      ], shortcut:'Perfect square '+K(POW(k,2))+' bahar nikaalo: '+K(sc(k,n))+'.', hint:'Number ko (perfect square) x (baaki) mein todo, fir square ka root lo.' },
      { steps:[
        step('चरण 1 - पूर्ण वर्ग गुणा संख्या के रूप में लिखो','<br>'+K(val+' = '+POW(k,2)+T+n)+'।'),
        step('चरण 2 - वर्गमूल बाहर निकालो','<br>'+K(RT(val)+' = '+sc(k,n))+', क्योंकि '+K(RT(POW(k,2))+' = '+k)+'।')
      ], shortcut:'पूर्ण वर्ग '+K(POW(k,2))+' बाहर निकालो: '+K(sc(k,n))+'।', hint:'संख्या को (पूर्ण वर्ग) x (बाकी) में तोड़ो, फिर वर्ग का मूल लो।' }
    );
  };

  window.buildSurdProductSolution=function(a,b,s){
    var prod=a*b;
    return S(
      { steps:[
        step('Step 1 - Multiply under one root','<br>'+K(RT(a)+T+RT(b)+' = '+RT(prod))+'.'),
        step('Step 2 - Simplify the perfect square','<br>'+K(prod+' = '+POW(s,2))+', so '+K(RT(prod)+' = '+s)+'.')
      ], shortcut:'Root a times root b = root (ab); here ab = '+prod+' = '+s+' squared, so the answer is '+s+'.', hint:'Root a times root b = root (ab); if ab is a perfect square, the root is exact.' },
      { steps:[
        step('Step 1 - Ek hi root ke andar multiply karo','<br>'+K(RT(a)+T+RT(b)+' = '+RT(prod))+'.'),
        step('Step 2 - Perfect square simplify karo','<br>'+K(prod+' = '+POW(s,2))+', toh '+K(RT(prod)+' = '+s)+'.')
      ], shortcut:'Root a x root b = root (ab); yahan ab = '+prod+' = '+s+' ka square, toh answer '+s+'.', hint:'Root a x root b = root (ab); agar ab perfect square ho to root exact aata hai.' },
      { steps:[
        step('चरण 1 - एक ही मूल के अंदर गुणा करो','<br>'+K(RT(a)+T+RT(b)+' = '+RT(prod))+'।'),
        step('चरण 2 - पूर्ण वर्ग सरल करो','<br>'+K(prod+' = '+POW(s,2))+', तो '+K(RT(prod)+' = '+s)+'।')
      ], shortcut:'मूल a x मूल b = मूल (ab); यहां ab = '+prod+' = '+s+' का वर्ग, तो उत्तर '+s+'।', hint:'मूल a x मूल b = मूल (ab); अगर ab पूर्ण वर्ग हो तो मूल exact आता है।' }
    );
  };
})();
