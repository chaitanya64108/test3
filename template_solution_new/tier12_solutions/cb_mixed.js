/* tier12 - Template 53: cb_mixed (Mixed Cube Root of Fractions) */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,CRT=SB.CRT,FR=SB.FR,POW=SB.POW,T=SB.T,step=SB.step,S=SB.S;

  window.buildCubeMixedFracSolution=function(ps,qs){
    var num=ps*ps*ps,den=qs*qs*qs;
    return S(
      { steps:[
        step('Step 1 - Split the cube root over the fraction','<br>'+K(CRT(FR(num,den))+' = '+FR(CRT(num),CRT(den)))+'.'),
        step('Step 2 - Cube root top and bottom','<br>'+K(CRT(num)+' = '+ps)+' and '+K(CRT(den)+' = '+qs)+', so the answer is '+K(FR(ps,qs))+'.')
      ], shortcut:'Cube-root the numerator and denominator separately: '+K(FR(ps,qs))+'.', hint:'Cube root of a fraction = cube root of top over cube root of bottom.' },
      { steps:[
        step('Step 1 - Cube root ko fraction par split karo','<br>'+K(CRT(FR(num,den))+' = '+FR(CRT(num),CRT(den)))+'.'),
        step('Step 2 - Upar aur neeche ka cube root','<br>'+K(CRT(num)+' = '+ps)+' aur '+K(CRT(den)+' = '+qs)+', toh answer '+K(FR(ps,qs))+'.')
      ], shortcut:'Upar-neeche ka cube root alag-alag lo: '+K(FR(ps,qs))+'.', hint:'Fraction ka cube root = upar ka root bata neeche ka root.' },
      { steps:[
        step('चरण 1 - घनमूल को भिन्न पर अलग करो','<br>'+K(CRT(FR(num,den))+' = '+FR(CRT(num),CRT(den)))+'।'),
        step('चरण 2 - ऊपर और नीचे का घनमूल','<br>'+K(CRT(num)+' = '+ps)+' और '+K(CRT(den)+' = '+qs)+', तो उत्तर '+K(FR(ps,qs))+'।')
      ], shortcut:'ऊपर-नीचे का घनमूल अलग-अलग लो: '+K(FR(ps,qs))+'।', hint:'भिन्न का घनमूल = ऊपर का मूल बटा नीचे का मूल।' }
    );
  };

  window.buildCubeMixedDecimalSolution=function(ps,qs){
    var num=ps*ps*ps,den=qs*qs*qs; var dec=(ps/qs).toFixed(2);
    return S(
      { steps:[
        step('Step 1 - Simplify the cube root','<br>'+K(CRT(FR(num,den))+' = '+FR(CRT(num),CRT(den))+' = '+FR(ps,qs))+'.'),
        step('Step 2 - Convert to a decimal','<br>'+K(FR(ps,qs)+' = '+dec)+' (divide '+ps+' by '+qs+').')
      ], shortcut:'Cube-root to get '+K(FR(ps,qs))+', then divide: '+dec+'.', hint:'First simplify the cube root, then divide top by bottom.' },
      { steps:[
        step('Step 1 - Cube root simplify karo','<br>'+K(CRT(FR(num,den))+' = '+FR(CRT(num),CRT(den))+' = '+FR(ps,qs))+'.'),
        step('Step 2 - Decimal mein badlo','<br>'+K(FR(ps,qs)+' = '+dec)+' ('+ps+' ko '+qs+' se divide karo).')
      ], shortcut:'Cube-root se '+K(FR(ps,qs))+', fir divide: '+dec+'.', hint:'Pehle cube root simplify karo, fir upar ko neeche se divide.' },
      { steps:[
        step('चरण 1 - घनमूल सरल करो','<br>'+K(CRT(FR(num,den))+' = '+FR(CRT(num),CRT(den))+' = '+FR(ps,qs))+'।'),
        step('चरण 2 - दशमलव में बदलो','<br>'+K(FR(ps,qs)+' = '+dec)+' ('+ps+' को '+qs+' से भाग दो)।')
      ], shortcut:'घनमूल से '+K(FR(ps,qs))+', फिर भाग: '+dec+'।', hint:'पहले घनमूल सरल करो, फिर ऊपर को नीचे से भाग दो।' }
    );
  };

  window.buildCubeMixedFindXSolution=function(r,qs){
    var num=r*r*r,den=qs*qs*qs;
    return S(
      { steps:[
        step('Step 1 - Cube both sides to remove the cube root','<br>'+K(CRT('x')+' = '+FR(r,qs))+' becomes '+K('x = ('+FR(r,qs)+')^{3}')+'.'),
        step('Step 2 - Cube the top and bottom','<br>'+K('x = '+FR(POW(r,3),POW(qs,3))+' = '+FR(num,den))+'.')
      ], shortcut:'Cube both sides: x = (top/bottom) cubed = '+K(FR(num,den))+'.', hint:'To undo a cube root, cube both sides.' },
      { steps:[
        step('Step 1 - Dono taraf cube karke cube root hatao','<br>'+K(CRT('x')+' = '+FR(r,qs))+' ban jaata hai '+K('x = ('+FR(r,qs)+')^{3}')+'.'),
        step('Step 2 - Upar aur neeche ko cube karo','<br>'+K('x = '+FR(POW(r,3),POW(qs,3))+' = '+FR(num,den))+'.')
      ], shortcut:'Dono taraf cube karo: x = (upar/neeche) ka cube = '+K(FR(num,den))+'.', hint:'Cube root hatane ke liye dono taraf cube karo.' },
      { steps:[
        step('चरण 1 - दोनों ओर घन करके घनमूल हटाओ','<br>'+K(CRT('x')+' = '+FR(r,qs))+' बन जाता है '+K('x = ('+FR(r,qs)+')^{3}')+'।'),
        step('चरण 2 - ऊपर और नीचे को घन करो','<br>'+K('x = '+FR(POW(r,3),POW(qs,3))+' = '+FR(num,den))+'।')
      ], shortcut:'दोनों ओर घन करो: x = (ऊपर/नीचे) का घन = '+K(FR(num,den))+'।', hint:'घनमूल हटाने के लिए दोनों ओर घन करो।' }
    );
  };

  window.buildCubeMixedSumSolution=function(a,b){
    var na=a*a*a,nb=b*b*b;
    return S(
      { steps:[
        step('Step 1 - Cube root of each fraction','<br>'+K(CRT(FR(na,27))+' = '+FR(a,3))+' and '+K(CRT(FR(nb,27))+' = '+FR(b,3))+' (since '+K(CRT(27)+' = 3')+').'),
        step('Step 2 - Add the like fractions','<br>'+K(FR(a,3)+' + '+FR(b,3)+' = '+FR(a+'+'+b,3)+' = '+FR(a+b,3))+'.')
      ], shortcut:'Cube-root each (bottom 27 = 3 cubed), then add: '+K(FR(a+b,3))+'.', hint:'Same denominators add directly: keep the bottom, add the tops.' },
      { steps:[
        step('Step 1 - Har fraction ka cube root','<br>'+K(CRT(FR(na,27))+' = '+FR(a,3))+' aur '+K(CRT(FR(nb,27))+' = '+FR(b,3))+' ('+K(CRT(27)+' = 3')+').'),
        step('Step 2 - Same denominator wale jodo','<br>'+K(FR(a,3)+' + '+FR(b,3)+' = '+FR(a+'+'+b,3)+' = '+FR(a+b,3))+'.')
      ], shortcut:'Har ka cube root (neeche 27 = 3 cube), fir jodo: '+K(FR(a+b,3))+'.', hint:'Same denominator seedhe jud jaate hain: neeche same, upar jodo.' },
      { steps:[
        step('चरण 1 - हर भिन्न का घनमूल','<br>'+K(CRT(FR(na,27))+' = '+FR(a,3))+' और '+K(CRT(FR(nb,27))+' = '+FR(b,3))+' ('+K(CRT(27)+' = 3')+')।'),
        step('चरण 2 - समान हर वाले जोड़ो','<br>'+K(FR(a,3)+' + '+FR(b,3)+' = '+FR(a+'+'+b,3)+' = '+FR(a+b,3))+'।')
      ], shortcut:'हर का घनमूल (नीचे 27 = 3 का घन), फिर जोड़ो: '+K(FR(a+b,3))+'।', hint:'समान हर सीधे जुड़ते हैं: नीचे समान, ऊपर जोड़ो।' }
    );
  };

  window.buildCubeMixedCompareSolution=function(p1,p2){
    var n1=p1*p1*p1,n2=p2*p2*p2; var big=p1>p2?FR(p1,2):FR(p2,2);
    return S(
      { steps:[
        step('Step 1 - Simplify each cube root','<br>'+K(CRT(FR(n1,8))+' = '+FR(p1,2))+' and '+K(CRT(FR(n2,8))+' = '+FR(p2,2))+' (since '+K(CRT(8)+' = 2')+').'),
        step('Step 2 - Compare the fractions','<br>Both have bottom 2, so compare the tops: '+K(p1)+' vs '+K(p2)+'. So '+K(big)+' is greater.')
      ], shortcut:'Same bottom (2), so the bigger top wins: '+K(big)+'.', hint:'When denominators match, the larger numerator is the larger value.' },
      { steps:[
        step('Step 1 - Har cube root simplify karo','<br>'+K(CRT(FR(n1,8))+' = '+FR(p1,2))+' aur '+K(CRT(FR(n2,8))+' = '+FR(p2,2))+' ('+K(CRT(8)+' = 2')+').'),
        step('Step 2 - Fractions compare karo','<br>Dono ka neeche 2 hai, toh upar compare karo: '+K(p1)+' vs '+K(p2)+'. Toh '+K(big)+' bada hai.')
      ], shortcut:'Same neeche (2), toh bada upar jeetega: '+K(big)+'.', hint:'Jab denominator same ho, bada numerator hi badi value hoti hai.' },
      { steps:[
        step('चरण 1 - हर घनमूल सरल करो','<br>'+K(CRT(FR(n1,8))+' = '+FR(p1,2))+' और '+K(CRT(FR(n2,8))+' = '+FR(p2,2))+' ('+K(CRT(8)+' = 2')+')।'),
        step('चरण 2 - भिन्नों की तुलना करो','<br>दोनों का नीचे 2 है, तो ऊपर की तुलना करो: '+K(p1)+' vs '+K(p2)+'। तो '+K(big)+' बड़ा है।')
      ], shortcut:'समान नीचे (2), तो बड़ा ऊपर जीतेगा: '+K(big)+'।', hint:'जब हर समान हो, बड़ा अंश ही बड़ा मान होता है।' }
    );
  };
})();
