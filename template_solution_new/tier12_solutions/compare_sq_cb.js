/* tier12 solution builders — compare_sq_cb (T62): compare square roots vs cube roots */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,RT=SB.RT,CRT=SB.CRT,T=SB.T,step=SB.step,S=SB.S;
  function cbrt(x){ return Math.pow(x,1/3); }

  window.buildCompareSqCbSolution=function(a,b){
    var va=Math.sqrt(a), vb=cbrt(b);
    var sl=Math.floor(va+1e-9), su=sl+1, sqExact=(sl*sl===a), da=va.toFixed(2);
    var cl=Math.floor(vb+1e-9), cu=cl+1, cbExact=(cl*cl*cl===b), db=vb.toFixed(2);
    var bigExpr=va>vb?K(RT(a)):K(CRT(b));
    var sval=sqExact?(''+sl):(da), cval=cbExact?(''+cl):(db);
    function gen(L){
      var sBody = sqExact
        ? (L.calc+': '+K(sl+'^{2} = '+a)+'<br>'+L.so+K(RT(a)+' = '+sl))
        : (L.calc+': '+K(sl+'^{2} = '+(sl*sl))+', '+K(su+'^{2} = '+(su*su))+'<br>'+L.since+a+L.betw+(sl*sl)+L.aand+(su*su)+', '+L.so+K(RT(a))+L.isb+sl+L.aand+su+L.approx+da);
      var cBody = cbExact
        ? (L.calc+': '+K(cl+'^{3} = '+b)+'<br>'+L.so+K(CRT(b)+' = '+cl))
        : (L.calc+': '+K(cl+'^{3} = '+(cl*cl*cl))+', '+K(cu+'^{3} = '+(cu*cu*cu))+'<br>'+L.since+b+L.betw+(cl*cl*cl)+L.aand+(cu*cu*cu)+', '+L.so+K(CRT(b))+L.isb+cl+L.aand+cu+L.approx+db);
      return {steps:[
        step(L.tC,L.con),
        step(L.tS,L.sa+K(RT(a))+L.sb+'<br>'+sBody),
        step(L.tB,L.ba+K(CRT(b))+L.bb+'<br>'+cBody),
        step(L.tCm,K(RT(a))+L.approx+sval+L.vs+K(CRT(b))+L.approx+cval+'. '+L.so2+bigExpr+L.big)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tC:'How to compare a square root and a cube root',con:'They are different types of roots, so we estimate each value. Trap a square root between two whole numbers using squares, and a cube root using cubes. Then compare the estimates.',tS:'Estimate the square root',sa:'Take ',sb:' and look at squares around the inside number:',calc:'Calculation',since:'Since ',betw:' is between ',aand:' and ',so:'so ',isb:' is between ',approx:' ≈ ',tB:'Estimate the cube root',ba:'Take ',bb:' and look at cubes around the inside number:',tCm:'Compare the estimates',vs:' vs ',so2:'So ',big:' is greater.',sc:'Trap each root between whole numbers (squares for √, cubes for ∛), then compare the estimates — no exact decimals needed.',h:'Find which two whole numbers each root lies between, then compare.'});
    var hing=gen({tC:'Square root aur cube root kaise compare kare',con:'Ye alag type ke roots hai, to dono ki value estimate karte hai. Square root ko squares se aur cube root ko cubes se do whole numbers ke beech trap karo. Fir estimates compare karo.',tS:'Square root estimate karo',sa:'Lo ',sb:' aur andar wale number ke aas-paas squares dekho:',calc:'Calculation',since:'Kyunki ',betw:' in ke beech hai ',aand:' aur ',so:'to ',isb:' in ke beech hai ',approx:' ≈ ',tB:'Cube root estimate karo',ba:'Lo ',bb:' aur andar wale number ke aas-paas cubes dekho:',tCm:'Estimates compare karo',vs:' vs ',so2:'To ',big:' bada hai.',sc:'Har root ko whole numbers ke beech trap karo (√ ke liye squares, ∛ ke liye cubes), fir estimates compare karo — exact decimal ki zaroorat nahi.',h:'Dekho har root kin do whole numbers ke beech hai, fir compare karo.'});
    var hi=gen({tC:'वर्गमूल और घनमूल की तुलना कैसे करें',con:'ये अलग प्रकार के मूल हैं, तो दोनों की वैल्यू का अनुमान लगाते हैं। वर्गमूल को वर्गों से और घनमूल को घनों से दो पूर्ण संख्याओं के बीच फँसाओ। फिर अनुमान की तुलना करो।',tS:'वर्गमूल का अनुमान लगाओ',sa:'लो ',sb:' और अंदर वाले नंबर के आस-पास वर्ग देखो:',calc:'गणना',since:'क्योंकि ',betw:' इनके बीच है ',aand:' और ',so:'तो ',isb:' इनके बीच है ',approx:' ≈ ',tB:'घनमूल का अनुमान लगाओ',ba:'लो ',bb:' और अंदर वाले नंबर के आस-पास घन देखो:',tCm:'अनुमान की तुलना करो',vs:' बनाम ',so2:'तो ',big:' बड़ा है।',sc:'हर मूल को पूर्ण संख्याओं के बीच फँसाओ (√ के लिए वर्ग, ∛ के लिए घन), फिर अनुमान की तुलना करो — सटीक दशमलव की जरूरत नहीं।',h:'देखो हर मूल किन दो पूर्ण संख्याओं के बीच है, फिर तुलना करो।'});
    return S(en,hing,hi);
  };

  window.buildCompareSqCbPerfectSolution=function(p,q){
    var pp=p*p, qqq=q*q*q;
    var bigExpr=p>q?K(RT(pp)):K(CRT(qqq));
    function gen(L){
      return {steps:[
        step(L.tS,L.sa+'<br>'+L.calc+': '+K(RT(pp)+' = '+RT(p+'^{2}')+' = '+p)+'  '+L.sb+'<br>'+L.calc+': '+K(CRT(qqq)+' = '+CRT(q+'^{3}')+' = '+q)+'  '+L.qb),
        step(L.tCm,L.ca+p+L.aand+q+'. '+L.so+bigExpr+L.big)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tS:'Simplify each root to a whole number',sa:'Both inside numbers are perfect powers, so each root becomes a whole number.',calc:'Calculation',sb:'(because '+p+' × '+p+' = '+pp+')',qb:'(because '+q+' × '+q+' × '+q+' = '+qqq+')',tCm:'Compare the whole numbers',ca:'Now just compare ',aand:' and ',so:'So ',big:' is greater.',sc:'A perfect square root and a perfect cube root simplify to whole numbers — then compare normally.',h:'√(a perfect square) and ∛(a perfect cube) are whole numbers. Find them first.'});
    var hing=gen({tS:'Har root ko whole number banao',sa:'Dono andar ke numbers perfect powers hai, to har root ek whole number ban jata hai.',calc:'Calculation',sb:'(kyunki '+p+' × '+p+' = '+pp+')',qb:'(kyunki '+q+' × '+q+' × '+q+' = '+qqq+')',tCm:'Whole numbers compare karo',ca:'Ab bas compare karo ',aand:' aur ',so:'To ',big:' bada hai.',sc:'Perfect square root aur perfect cube root whole number ban jate hai — fir normally compare karo.',h:'√(perfect square) aur ∛(perfect cube) whole numbers hote hai. Pehle unhe nikaalo.'});
    var hi=gen({tS:'हर मूल को पूर्ण संख्या बनाओ',sa:'दोनों अंदर के नंबर पूर्ण घात हैं, तो हर मूल एक पूर्ण संख्या बन जाता है।',calc:'गणना',sb:'(क्योंकि '+p+' × '+p+' = '+pp+')',qb:'(क्योंकि '+q+' × '+q+' × '+q+' = '+qqq+')',tCm:'पूर्ण संख्याओं की तुलना करो',ca:'अब बस तुलना करो ',aand:' और ',so:'तो ',big:' बड़ा है।',sc:'पूर्ण वर्गमूल और पूर्ण घनमूल पूर्ण संख्या बन जाते हैं — फिर सामान्य रूप से तुलना करो।',h:'√(पूर्ण वर्ग) और ∛(पूर्ण घन) पूर्ण संख्याएँ होती हैं। पहले उन्हें निकालो।'});
    return S(en,hing,hi);
  };

  window.buildCompareSqCbSmallestSolution=function(a,b,k){
    var va=Math.sqrt(a), vb=cbrt(b), vk=k;
    var da=va.toFixed(2), db=vb.toFixed(2);
    var smLabel=(va<=vb&&va<=vk)?K(RT(a)):((vb<=va&&vb<=vk)?K(CRT(b)):K(''+k));
    function gen(L){
      return {steps:[
        step(L.tE,L.ea+'<br>'+K(RT(a))+L.approx+da+', '+K(CRT(b))+L.approx+db+', '+K(''+k)+' = '+k),
        step(L.tCm,L.ca+smLabel+L.small)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tE:'Estimate each value',ea:'Find the approximate value of each by trapping the roots between whole numbers:',approx:' ≈ ',tCm:'Pick the smallest',ca:'The smallest value is ',small:'.',sc:'Estimate every value, then pick the smallest — a whole number can be smaller than a root.',h:'Get a rough value of each root, then choose the lowest.'});
    var hing=gen({tE:'Har value estimate karo',ea:'Roots ko whole numbers ke beech trap karke har ek ki approx value nikaalo:',approx:' ≈ ',tCm:'Sabse chhota chuno',ca:'Sabse chhoti value hai ',small:'.',sc:'Har value estimate karo, fir sabse chhoti chuno — whole number bhi root se chhota ho sakta hai.',h:'Har root ki rough value nikaalo, fir sabse kam chuno.'});
    var hi=gen({tE:'हर वैल्यू का अनुमान लगाओ',ea:'मूलों को पूर्ण संख्याओं के बीच फँसाकर हर एक की लगभग वैल्यू निकालो:',approx:' ≈ ',tCm:'सबसे छोटा चुनो',ca:'सबसे छोटी वैल्यू है ',small:'।',sc:'हर वैल्यू का अनुमान लगाओ, फिर सबसे छोटी चुनो — पूर्ण संख्या भी मूल से छोटी हो सकती है।',h:'हर मूल की रफ वैल्यू निकालो, फिर सबसे कम चुनो।'});
    return S(en,hing,hi);
  };

  window.buildCompareSqCbEqualSolution=function(k){
    function gen(L){
      return {steps:[
        step(L.tS,L.sa+'<br>'+L.calc+': '+K(RT(k+'^{2}')+' = '+k)+'<br>'+L.calc+': '+K(CRT(k+'^{3}')+' = '+k)),
        step(L.tCm,L.ca+k+L.eq)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tS:'Simplify both roots',sa:'The square root of a perfect square and the cube root of a perfect cube each give the base back.',calc:'Calculation',tCm:'Compare',ca:'Both equal ',eq:', so they are equal.',sc:'√(k²) = k and ∛(k³) = k, so both are exactly k — they are equal.',h:'√(k²) and ∛(k³) both simplify to the same number.'});
    var hing=gen({tS:'Dono roots simplify karo',sa:'Perfect square ka square root aur perfect cube ka cube root dono base wapas dete hai.',calc:'Calculation',tCm:'Compare karo',ca:'Dono barabar hai ',eq:', isliye ye equal hai.',sc:'√(k²) = k aur ∛(k³) = k, to dono exactly k hai — equal hai.',h:'√(k²) aur ∛(k³) dono same number ban jate hai.'});
    var hi=gen({tS:'दोनों मूल सरल करो',sa:'पूर्ण वर्ग का वर्गमूल और पूर्ण घन का घनमूल दोनों आधार वापस देते हैं।',calc:'गणना',tCm:'तुलना करो',ca:'दोनों बराबर हैं ',eq:', इसलिए ये समान हैं।',sc:'√(k²) = k और ∛(k³) = k, तो दोनों ठीक k हैं — समान हैं।',h:'√(k²) और ∛(k³) दोनों एक ही संख्या बन जाते हैं।'});
    return S(en,hing,hi);
  };
})();
