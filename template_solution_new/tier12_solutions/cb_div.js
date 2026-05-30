/* tier12 - Template 56: cb_div (Cube Root Division) */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,CRT=SB.CRT,FR=SB.FR,T=SB.T,step=SB.step,S=SB.S;

  window.buildCubeDivSolution=function(a,b){
    var n1=a*a*a*b*b*b,n2=b*b*b,ab=a*b;
    return S(
      { steps:[
        step('Step 1 - Cube root the top and bottom','<br>'+K(CRT(n1)+' = '+ab)+' and '+K(CRT(n2)+' = '+b)+'.'),
        step('Step 2 - Divide','<br>'+K(FR(ab,b)+' = '+a)+'.')
      ], shortcut:'Top is (ab) cubed and bottom is b cubed: '+K(FR(ab,b))+' = '+a+'.', hint:'Cube-root the top and the bottom separately, then divide.' },
      { steps:[
        step('Step 1 - Upar aur neeche ka cube root','<br>'+K(CRT(n1)+' = '+ab)+' aur '+K(CRT(n2)+' = '+b)+'.'),
        step('Step 2 - Divide karo','<br>'+K(FR(ab,b)+' = '+a)+'.')
      ], shortcut:'Upar (ab) cube, neeche b cube: '+K(FR(ab,b))+' = '+a+'.', hint:'Upar aur neeche ka cube root alag-alag lo, fir divide karo.' },
      { steps:[
        step('चरण 1 - ऊपर और नीचे का घनमूल','<br>'+K(CRT(n1)+' = '+ab)+' और '+K(CRT(n2)+' = '+b)+'।'),
        step('चरण 2 - भाग दो','<br>'+K(FR(ab,b)+' = '+a)+'।')
      ], shortcut:'ऊपर (ab) का घन, नीचे b का घन: '+K(FR(ab,b))+' = '+a+'।', hint:'ऊपर और नीचे का घनमूल अलग-अलग लो, फिर भाग दो।' }
    );
  };

  window.buildCubeDivProductSolution=function(a,b,c,ans){
    return S(
      { steps:[
        step('Step 1 - Cube root each part','<br>'+K(CRT(a*a*a)+' = '+a)+', '+K(CRT(b*b*b)+' = '+b)+', and '+K(CRT(c*c*c)+' = '+c)+'.'),
        step('Step 2 - Multiply on top, then divide','<br>'+K(FR(a+T+b,c)+' = '+FR(a*b,c)+' = '+ans)+'.')
      ], shortcut:'Cube-root each cube, then '+K(FR(a*b,c))+' = '+ans+'.', hint:'The cube root of a perfect cube is its base; do the top, then divide.' },
      { steps:[
        step('Step 1 - Har part ka cube root','<br>'+K(CRT(a*a*a)+' = '+a)+', '+K(CRT(b*b*b)+' = '+b)+', aur '+K(CRT(c*c*c)+' = '+c)+'.'),
        step('Step 2 - Upar multiply karo, fir divide','<br>'+K(FR(a+T+b,c)+' = '+FR(a*b,c)+' = '+ans)+'.')
      ], shortcut:'Har cube ka cube root, fir '+K(FR(a*b,c))+' = '+ans+'.', hint:'Perfect cube ka cube root uska base; pehle upar, fir divide.' },
      { steps:[
        step('चरण 1 - हर भाग का घनमूल','<br>'+K(CRT(a*a*a)+' = '+a)+', '+K(CRT(b*b*b)+' = '+b)+', और '+K(CRT(c*c*c)+' = '+c)+'।'),
        step('चरण 2 - ऊपर गुणा करो, फिर भाग','<br>'+K(FR(a+T+b,c)+' = '+FR(a*b,c)+' = '+ans)+'।')
      ], shortcut:'हर घन का घनमूल, फिर '+K(FR(a*b,c))+' = '+ans+'।', hint:'पूर्ण घन का घनमूल उसका आधार; पहले ऊपर, फिर भाग।' }
    );
  };

  window.buildCubeDivFindXSolution=function(a,b){
    var n1=a*a*a*b*b*b,ab=a*b,cube=b*b*b;
    return S(
      { steps:[
        step('Step 1 - Cube root the known part','<br>'+K(CRT(n1)+' = '+ab)+', so the equation is '+K(FR(ab,CRT('x'))+' = '+a)+'.'),
        step('Step 2 - Solve for the cube root of x','<br>'+K(CRT('x')+' = '+FR(ab,a)+' = '+b)+'.'),
        step('Step 3 - Cube both sides','<br>'+K('x = '+b+'^{3} = '+cube)+'.')
      ], shortcut:'Top is '+ab+'; dividing by '+a+' gives the cube root of x = '+b+', so x = '+b+' cubed = '+cube+'.', hint:'Simplify the known cube root first, then isolate the cube root of x and cube it.' },
      { steps:[
        step('Step 1 - Known part ka cube root','<br>'+K(CRT(n1)+' = '+ab)+', toh equation '+K(FR(ab,CRT('x'))+' = '+a)+'.'),
        step('Step 2 - x ke cube root ke liye solve karo','<br>'+K(CRT('x')+' = '+FR(ab,a)+' = '+b)+'.'),
        step('Step 3 - Dono taraf cube karo','<br>'+K('x = '+b+'^{3} = '+cube)+'.')
      ], shortcut:'Upar '+ab+'; '+a+' se divide karne par x ka cube root = '+b+', toh x = '+b+' cube = '+cube+'.', hint:'Pehle known cube root simplify karo, fir x ka cube root alag karke cube karo.' },
      { steps:[
        step('चरण 1 - ज्ञात भाग का घनमूल','<br>'+K(CRT(n1)+' = '+ab)+', तो समीकरण '+K(FR(ab,CRT('x'))+' = '+a)+'।'),
        step('चरण 2 - x के घनमूल के लिए हल करो','<br>'+K(CRT('x')+' = '+FR(ab,a)+' = '+b)+'।'),
        step('चरण 3 - दोनों ओर घन करो','<br>'+K('x = '+b+'^{3} = '+cube)+'।')
      ], shortcut:'ऊपर '+ab+'; '+a+' से भाग देने पर x का घनमूल = '+b+', तो x = '+b+' का घन = '+cube+'।', hint:'पहले ज्ञात घनमूल सरल करो, फिर x का घनमूल अलग करके घन करो।' }
    );
  };

  window.buildCubeDivFracSolution=function(a,b,ans){
    return S(
      { steps:[
        step('Step 1 - Split the cube root over the fraction','<br>'+K(CRT(FR(a*a*a,b*b*b))+' = '+FR(CRT(a*a*a),CRT(b*b*b)))+'.'),
        step('Step 2 - Cube root top and bottom','<br>'+K(FR(a,b)+' = '+ans)+' (since '+K(CRT(a*a*a)+' = '+a)+' and '+K(CRT(b*b*b)+' = '+b)+').')
      ], shortcut:'Cube-root top and bottom: '+K(FR(a,b))+' = '+ans+'.', hint:'Cube root of a fraction = cube root of top over cube root of bottom.' },
      { steps:[
        step('Step 1 - Cube root ko fraction par split karo','<br>'+K(CRT(FR(a*a*a,b*b*b))+' = '+FR(CRT(a*a*a),CRT(b*b*b)))+'.'),
        step('Step 2 - Upar aur neeche ka cube root','<br>'+K(FR(a,b)+' = '+ans)+' ('+K(CRT(a*a*a)+' = '+a)+' aur '+K(CRT(b*b*b)+' = '+b)+').')
      ], shortcut:'Upar-neeche ka cube root: '+K(FR(a,b))+' = '+ans+'.', hint:'Fraction ka cube root = upar ka root bata neeche ka root.' },
      { steps:[
        step('चरण 1 - घनमूल को भिन्न पर अलग करो','<br>'+K(CRT(FR(a*a*a,b*b*b))+' = '+FR(CRT(a*a*a),CRT(b*b*b)))+'।'),
        step('चरण 2 - ऊपर और नीचे का घनमूल','<br>'+K(FR(a,b)+' = '+ans)+' ('+K(CRT(a*a*a)+' = '+a)+' और '+K(CRT(b*b*b)+' = '+b)+')।')
      ], shortcut:'ऊपर-नीचे का घनमूल: '+K(FR(a,b))+' = '+ans+'।', hint:'भिन्न का घनमूल = ऊपर का मूल बटा नीचे का मूल।' }
    );
  };

  window.buildCubeDivFrac2Solution=function(a,b,ans){
    return S(
      { steps:[
        step('Step 1 - Cube root each cube','<br>'+K(CRT(a*a*a)+' = '+a)+' and '+K(CRT(b*b*b)+' = '+b)+'.'),
        step('Step 2 - Divide','<br>'+K(FR(a,b)+' = '+ans)+'.')
      ], shortcut:'Cube-root each, then '+K(FR(a,b))+' = '+ans+'.', hint:'Cube root of a perfect cube is its base; then divide.' },
      { steps:[
        step('Step 1 - Har cube ka cube root','<br>'+K(CRT(a*a*a)+' = '+a)+' aur '+K(CRT(b*b*b)+' = '+b)+'.'),
        step('Step 2 - Divide karo','<br>'+K(FR(a,b)+' = '+ans)+'.')
      ], shortcut:'Har ka cube root, fir '+K(FR(a,b))+' = '+ans+'.', hint:'Perfect cube ka cube root uska base; fir divide karo.' },
      { steps:[
        step('चरण 1 - हर घन का घनमूल','<br>'+K(CRT(a*a*a)+' = '+a)+' और '+K(CRT(b*b*b)+' = '+b)+'।'),
        step('चरण 2 - भाग दो','<br>'+K(FR(a,b)+' = '+ans)+'।')
      ], shortcut:'हर का घनमूल, फिर '+K(FR(a,b))+' = '+ans+'।', hint:'पूर्ण घन का घनमूल उसका आधार; फिर भाग दो।' }
    );
  };
})();
