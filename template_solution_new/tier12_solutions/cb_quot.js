/* tier12 - Template 51: cb_quot (Quotient / Product under Cube Root)
   buildCubeQuotSolution(a,b,ans) buildCubeQuotFracSolution(ps,qs)
   buildCubeProductSolution(a,b,ans) buildCubeQuotFindXSolution(b,q,ans)
   buildCubeQuotCombinedSolution(a,b,ans) */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,CRT=SB.CRT,FR=SB.FR,POW=SB.POW,T=SB.T,step=SB.step,S=SB.S;

  window.buildCubeQuotSolution=function(a,b,ans){
    var nA=a*a*a,nB=b*b*b;
    return S(
      { steps:[
        step('Step 1 - Cube root of top and bottom','<br>'+K(CRT(nA)+' = '+a)+' and '+K(CRT(nB)+' = '+b)+'.'),
        step('Step 2 - Divide','<br>'+K(FR(CRT(nA),CRT(nB))+' = '+FR(a,b)+' = '+ans)+'.')
      ], shortcut:'Cube-root top and bottom, then divide: '+K(ans)+'.', hint:'The cube root of a perfect cube is its base.' },
      { steps:[
        step('Step 1 - Upar aur neeche ka cube root','<br>'+K(CRT(nA)+' = '+a)+' aur '+K(CRT(nB)+' = '+b)+'.'),
        step('Step 2 - Divide karo','<br>'+K(FR(CRT(nA),CRT(nB))+' = '+FR(a,b)+' = '+ans)+'.')
      ], shortcut:'Upar-neeche ka cube root lo, fir divide karo: '+K(ans)+'.', hint:'Perfect cube ka cube root uska base hota hai.' },
      { steps:[
        step('चरण 1 - ऊपर और नीचे का घनमूल','<br>'+K(CRT(nA)+' = '+a)+' और '+K(CRT(nB)+' = '+b)+'।'),
        step('चरण 2 - भाग दो','<br>'+K(FR(CRT(nA),CRT(nB))+' = '+FR(a,b)+' = '+ans)+'।')
      ], shortcut:'ऊपर-नीचे का घनमूल लो, फिर भाग दो: '+K(ans)+'।', hint:'पूर्ण घन का घनमूल उसका आधार होता है।' }
    );
  };

  window.buildCubeQuotFracSolution=function(ps,qs){
    var nn=ps*ps*ps,dd=qs*qs*qs;
    return S(
      { steps:[
        step('Step 1 - Split the cube root','<br>'+K(CRT(FR(nn,dd))+' = '+FR(CRT(nn),CRT(dd)))+'.'),
        step('Step 2 - Root top and bottom','<br>'+K(CRT(nn)+' = '+ps)+' and '+K(CRT(dd)+' = '+qs)+', giving '+K(FR(ps,qs))+'.')
      ], shortcut:'Cube-root numerator and denominator: '+K(FR(ps,qs))+'.', hint:'Cube root of a fraction = cube root of top over cube root of bottom.' },
      { steps:[
        step('Step 1 - Cube root ko split karo','<br>'+K(CRT(FR(nn,dd))+' = '+FR(CRT(nn),CRT(dd)))+'.'),
        step('Step 2 - Upar aur neeche ka root','<br>'+K(CRT(nn)+' = '+ps)+' aur '+K(CRT(dd)+' = '+qs)+', toh '+K(FR(ps,qs))+'.')
      ], shortcut:'Upar-neeche ka cube root alag lo: '+K(FR(ps,qs))+'.', hint:'Fraction ka cube root = upar ka root bata neeche ka root.' },
      { steps:[
        step('चरण 1 - घनमूल को अलग करो','<br>'+K(CRT(FR(nn,dd))+' = '+FR(CRT(nn),CRT(dd)))+'।'),
        step('चरण 2 - ऊपर और नीचे का मूल','<br>'+K(CRT(nn)+' = '+ps)+' और '+K(CRT(dd)+' = '+qs)+', तो '+K(FR(ps,qs))+'।')
      ], shortcut:'ऊपर-नीचे का घनमूल अलग लो: '+K(FR(ps,qs))+'।', hint:'भिन्न का घनमूल = ऊपर का मूल बटा नीचे का मूल।' }
    );
  };

  window.buildCubeProductSolution=function(a,b,ans){
    var nA=a*a*a,nB=b*b*b;
    return S(
      { steps:[
        step('Step 1 - Cube root of each','<br>'+K(CRT(nA)+' = '+a)+' and '+K(CRT(nB)+' = '+b)+'.'),
        step('Step 2 - Multiply','<br>'+K(CRT(nA)+T+CRT(nB)+' = '+a+T+b+' = '+ans)+'.')
      ], shortcut:'Cube-root each, then multiply: '+K(ans)+'.', hint:'Cube root of a perfect cube gives the base; multiply the bases.' },
      { steps:[
        step('Step 1 - Har ka cube root','<br>'+K(CRT(nA)+' = '+a)+' aur '+K(CRT(nB)+' = '+b)+'.'),
        step('Step 2 - Multiply karo','<br>'+K(CRT(nA)+T+CRT(nB)+' = '+a+T+b+' = '+ans)+'.')
      ], shortcut:'Har ka cube root lo, fir multiply karo: '+K(ans)+'.', hint:'Perfect cube ka cube root base deta hai; dono base multiply karo.' },
      { steps:[
        step('चरण 1 - हर का घनमूल','<br>'+K(CRT(nA)+' = '+a)+' और '+K(CRT(nB)+' = '+b)+'।'),
        step('चरण 2 - गुणा करो','<br>'+K(CRT(nA)+T+CRT(nB)+' = '+a+T+b+' = '+ans)+'।')
      ], shortcut:'हर का घनमूल लो, फिर गुणा करो: '+K(ans)+'।', hint:'पूर्ण घन का घनमूल आधार देता है; दोनों आधार गुणा करो।' }
    );
  };

  window.buildCubeQuotFindXSolution=function(b,q,ans){
    var nB=b*b*b; var qb=q*b;
    return S(
      { steps:[
        step('Step 1 - Simplify the known root','<br>'+K(CRT(nB)+' = '+b)+', so '+K(FR(CRT('x'),CRT(nB))+' = '+q)+' becomes '+K(FR(CRT('x'),b)+' = '+q)+'.'),
        step('Step 2 - Solve for the cube root','<br>'+K(CRT('x')+' = '+q+T+b+' = '+qb)+'.'),
        step('Step 3 - Cube both sides','<br>'+K('x = '+POW(qb,3)+' = '+ans)+'.')
      ], shortcut:'Clear the denominator, then cube both sides: x = '+K(ans)+'.', hint:'To remove a cube root, cube both sides.' },
      { steps:[
        step('Step 1 - Known root simplify karo','<br>'+K(CRT(nB)+' = '+b)+', toh '+K(FR(CRT('x'),CRT(nB))+' = '+q)+' ban jaata hai '+K(FR(CRT('x'),b)+' = '+q)+'.'),
        step('Step 2 - Cube root ke liye solve karo','<br>'+K(CRT('x')+' = '+q+T+b+' = '+qb)+'.'),
        step('Step 3 - Dono taraf cube karo','<br>'+K('x = '+POW(qb,3)+' = '+ans)+'.')
      ], shortcut:'Denominator hatao, fir dono taraf cube karo: x = '+K(ans)+'.', hint:'Cube root hatane ke liye dono taraf cube karo.' },
      { steps:[
        step('चरण 1 - ज्ञात मूल सरल करो','<br>'+K(CRT(nB)+' = '+b)+', तो '+K(FR(CRT('x'),CRT(nB))+' = '+q)+' बन जाता है '+K(FR(CRT('x'),b)+' = '+q)+'।'),
        step('चरण 2 - घनमूल के लिए हल करो','<br>'+K(CRT('x')+' = '+q+T+b+' = '+qb)+'।'),
        step('चरण 3 - दोनों ओर घन करो','<br>'+K('x = '+POW(qb,3)+' = '+ans)+'।')
      ], shortcut:'हर हटाओ, फिर दोनों ओर घन करो: x = '+K(ans)+'।', hint:'घनमूल हटाने के लिए दोनों ओर घन करो।' }
    );
  };

  window.buildCubeQuotCombinedSolution=function(a,b,ans){
    var nA=a*a*a,nB=b*b*b;
    return S(
      { steps:[
        step('Step 1 - Split over the fraction','<br>'+K(CRT(FR(nA,nB))+' = '+FR(CRT(nA),CRT(nB)))+'.'),
        step('Step 2 - Root top and bottom','<br>'+K(CRT(nA)+' = '+a)+' and '+K(CRT(nB)+' = '+b)+'.'),
        step('Step 3 - Divide','<br>'+K(FR(a,b)+' = '+ans)+'.')
      ], shortcut:'Split the root over the fraction, then root each part: '+K(ans)+'.', hint:'Cube root of p/q = cube root of p over cube root of q.' },
      { steps:[
        step('Step 1 - Fraction par split karo','<br>'+K(CRT(FR(nA,nB))+' = '+FR(CRT(nA),CRT(nB)))+'.'),
        step('Step 2 - Upar-neeche ka root','<br>'+K(CRT(nA)+' = '+a)+' aur '+K(CRT(nB)+' = '+b)+'.'),
        step('Step 3 - Divide karo','<br>'+K(FR(a,b)+' = '+ans)+'.')
      ], shortcut:'Root ko fraction par split karo, fir har part ka root lo: '+K(ans)+'.', hint:'p/q ka cube root = p ka root bata q ka root.' },
      { steps:[
        step('चरण 1 - भिन्न पर अलग करो','<br>'+K(CRT(FR(nA,nB))+' = '+FR(CRT(nA),CRT(nB)))+'।'),
        step('चरण 2 - ऊपर-नीचे का मूल','<br>'+K(CRT(nA)+' = '+a)+' और '+K(CRT(nB)+' = '+b)+'।'),
        step('चरण 3 - भाग दो','<br>'+K(FR(a,b)+' = '+ans)+'।')
      ], shortcut:'मूल को भिन्न पर अलग करो, फिर हर भाग का मूल लो: '+K(ans)+'।', hint:'p/q का घनमूल = p का मूल बटा q का मूल।' }
    );
  };
})();
