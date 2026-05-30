/* tier12 - Template 54: mixed_simp (Mixed Square Root + Cube Root) */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,RT=SB.RT,CRT=SB.CRT,POW=SB.POW,T=SB.T,step=SB.step,S=SB.S;

  window.buildMixedSimpBaseSolution=function(a,b,c,variant,ans){
    var sgn=variant===0?(a+' + '+b+' - '+c):(variant===1?(a+' - '+b+' + '+c):(a+' + '+b+' + '+c));
    return S(
      { steps:[
        step('Step 1 - Simplify each root','<br>'+K(RT(a*a)+' = '+a)+', '+K(CRT(b*b*b)+' = '+b)+', and '+K(RT(c*c)+' = '+c)+'.'),
        step('Step 2 - Substitute and combine','<br>'+K(sgn+' = '+ans)+'.')
      ], shortcut:'A square root undoes a square and a cube root undoes a cube; then combine: '+ans+'.', hint:'Each root just gives back its base, then do the +/- in order.' },
      { steps:[
        step('Step 1 - Har root simplify karo','<br>'+K(RT(a*a)+' = '+a)+', '+K(CRT(b*b*b)+' = '+b)+', aur '+K(RT(c*c)+' = '+c)+'.'),
        step('Step 2 - Rakh kar combine karo','<br>'+K(sgn+' = '+ans)+'.')
      ], shortcut:'Square root square ko aur cube root cube ko hata deta hai; fir combine karo: '+ans+'.', hint:'Har root apna base wapas deta hai, fir +/- karo order mein.' },
      { steps:[
        step('चरण 1 - हर मूल सरल करो','<br>'+K(RT(a*a)+' = '+a)+', '+K(CRT(b*b*b)+' = '+b)+', और '+K(RT(c*c)+' = '+c)+'।'),
        step('चरण 2 - रखकर जोड़ो-घटाओ','<br>'+K(sgn+' = '+ans)+'।')
      ], shortcut:'वर्गमूल वर्ग को और घनमूल घन को हटाता है; फिर combine करो: '+ans+'।', hint:'हर मूल अपना आधार वापस देता है, फिर +/- क्रम में करो।' }
    );
  };

  window.buildMixedSimpSubSolution=function(a,b,c,ans){
    return S(
      { steps:[
        step('Step 1 - Simplify each root','<br>'+K(RT(a*a)+' = '+a)+', '+K(CRT(b*b*b)+' = '+b)+', and '+K(RT(c*c)+' = '+c)+'.'),
        step('Step 2 - Add and subtract','<br>'+K(a+' + '+b+' - '+c+' = '+ans)+'.')
      ], shortcut:'Each root gives its base; then '+a+' + '+b+' - '+c+' = '+ans+'.', hint:'Cancel each root first, then do the arithmetic left to right.' },
      { steps:[
        step('Step 1 - Har root simplify karo','<br>'+K(RT(a*a)+' = '+a)+', '+K(CRT(b*b*b)+' = '+b)+', aur '+K(RT(c*c)+' = '+c)+'.'),
        step('Step 2 - Jodo aur ghatao','<br>'+K(a+' + '+b+' - '+c+' = '+ans)+'.')
      ], shortcut:'Har root apna base deta hai; fir '+a+' + '+b+' - '+c+' = '+ans+'.', hint:'Pehle har root hatao, fir left-to-right arithmetic karo.' },
      { steps:[
        step('चरण 1 - हर मूल सरल करो','<br>'+K(RT(a*a)+' = '+a)+', '+K(CRT(b*b*b)+' = '+b)+', और '+K(RT(c*c)+' = '+c)+'।'),
        step('चरण 2 - जोड़ो और घटाओ','<br>'+K(a+' + '+b+' - '+c+' = '+ans)+'।')
      ], shortcut:'हर मूल अपना आधार देता है; फिर '+a+' + '+b+' - '+c+' = '+ans+'।', hint:'पहले हर मूल हटाओ, फिर बाएं से दाएं गणना करो।' }
    );
  };

  window.buildMixedSimpMulSolution=function(a,b,ans){
    return S(
      { steps:[
        step('Step 1 - Simplify each root','<br>'+K(RT(a*a)+' = '+a)+' and '+K(CRT(b*b*b)+' = '+b)+'.'),
        step('Step 2 - Multiply','<br>'+K(a+T+b+' = '+ans)+'.')
      ], shortcut:'Roots give the bases; multiply: '+a+' x '+b+' = '+ans+'.', hint:'Simplify each root, then multiply the results.' },
      { steps:[
        step('Step 1 - Har root simplify karo','<br>'+K(RT(a*a)+' = '+a)+' aur '+K(CRT(b*b*b)+' = '+b)+'.'),
        step('Step 2 - Multiply karo','<br>'+K(a+T+b+' = '+ans)+'.')
      ], shortcut:'Root se base milte hain; multiply: '+a+' x '+b+' = '+ans+'.', hint:'Har root simplify karo, fir results ko multiply karo.' },
      { steps:[
        step('चरण 1 - हर मूल सरल करो','<br>'+K(RT(a*a)+' = '+a)+' और '+K(CRT(b*b*b)+' = '+b)+'।'),
        step('चरण 2 - गुणा करो','<br>'+K(a+T+b+' = '+ans)+'।')
      ], shortcut:'मूल से आधार मिलते हैं; गुणा: '+a+' x '+b+' = '+ans+'।', hint:'हर मूल सरल करो, फिर नतीजों को गुणा करो।' }
    );
  };

  window.buildMixedCubeCombineSolution=function(a,b,c,ans){
    return S(
      { steps:[
        step('Step 1 - Cube root of each cube','<br>'+K(CRT(a*a*a)+' = '+a)+', '+K(CRT(b*b*b)+' = '+b)+', and '+K(CRT(c*c*c)+' = '+c)+'.'),
        step('Step 2 - Add and subtract','<br>'+K(a+' + '+b+' - '+c+' = '+ans)+'.')
      ], shortcut:'Each cube root gives its base; then '+a+' + '+b+' - '+c+' = '+ans+'.', hint:'The cube root of a perfect cube is just its base.' },
      { steps:[
        step('Step 1 - Har cube ka cube root','<br>'+K(CRT(a*a*a)+' = '+a)+', '+K(CRT(b*b*b)+' = '+b)+', aur '+K(CRT(c*c*c)+' = '+c)+'.'),
        step('Step 2 - Jodo aur ghatao','<br>'+K(a+' + '+b+' - '+c+' = '+ans)+'.')
      ], shortcut:'Har cube root apna base deta hai; fir '+a+' + '+b+' - '+c+' = '+ans+'.', hint:'Perfect cube ka cube root sirf uska base hota hai.' },
      { steps:[
        step('चरण 1 - हर घन का घनमूल','<br>'+K(CRT(a*a*a)+' = '+a)+', '+K(CRT(b*b*b)+' = '+b)+', और '+K(CRT(c*c*c)+' = '+c)+'।'),
        step('चरण 2 - जोड़ो और घटाओ','<br>'+K(a+' + '+b+' - '+c+' = '+ans)+'।')
      ], shortcut:'हर घनमूल अपना आधार देता है; फिर '+a+' + '+b+' - '+c+' = '+ans+'।', hint:'पूर्ण घन का घनमूल सिर्फ उसका आधार होता है।' }
    );
  };

  window.buildMixedCubeSquaredSolution=function(a,ans){
    return S(
      { steps:[
        step('Step 1 - Simplify the cube root','<br>'+K(CRT(a*a*a)+' = '+a)+'.'),
        step('Step 2 - Square the result','<br>'+K('('+a+')^{2} = '+ans)+'.')
      ], shortcut:'Cube root gives '+a+', then square: '+ans+'.', hint:'Work inside-out: simplify the cube root first, then square.' },
      { steps:[
        step('Step 1 - Cube root simplify karo','<br>'+K(CRT(a*a*a)+' = '+a)+'.'),
        step('Step 2 - Result ko square karo','<br>'+K('('+a+')^{2} = '+ans)+'.')
      ], shortcut:'Cube root se '+a+', fir square: '+ans+'.', hint:'Andar se bahar: pehle cube root simplify, fir square.' },
      { steps:[
        step('चरण 1 - घनमूल सरल करो','<br>'+K(CRT(a*a*a)+' = '+a)+'।'),
        step('चरण 2 - नतीजे का वर्ग करो','<br>'+K('('+a+')^{2} = '+ans)+'।')
      ], shortcut:'घनमूल से '+a+', फिर वर्ग: '+ans+'।', hint:'अंदर से बाहर: पहले घनमूल सरल, फिर वर्ग।' }
    );
  };

  window.buildMixedSqrtCubedSolution=function(a,ans){
    return S(
      { steps:[
        step('Step 1 - Simplify the square root','<br>'+K(RT(a*a)+' = '+a)+'.'),
        step('Step 2 - Cube the result','<br>'+K('('+a+')^{3} = '+ans)+'.')
      ], shortcut:'Square root gives '+a+', then cube: '+ans+'.', hint:'Work inside-out: simplify the square root first, then cube.' },
      { steps:[
        step('Step 1 - Square root simplify karo','<br>'+K(RT(a*a)+' = '+a)+'.'),
        step('Step 2 - Result ko cube karo','<br>'+K('('+a+')^{3} = '+ans)+'.')
      ], shortcut:'Square root se '+a+', fir cube: '+ans+'.', hint:'Andar se bahar: pehle square root simplify, fir cube.' },
      { steps:[
        step('चरण 1 - वर्गमूल सरल करो','<br>'+K(RT(a*a)+' = '+a)+'।'),
        step('चरण 2 - नतीजे का घन करो','<br>'+K('('+a+')^{3} = '+ans)+'।')
      ], shortcut:'वर्गमूल से '+a+', फिर घन: '+ans+'।', hint:'अंदर से बाहर: पहले वर्गमूल सरल, फिर घन।' }
    );
  };
})();
