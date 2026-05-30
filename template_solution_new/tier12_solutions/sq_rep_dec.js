/* tier12 - Template 49: sq_rep_dec (Decimal / Repeating-Decimal Square Roots)
   buildDecRootSolution(a,decStr,sq,denom,denomRoot,ansStr) buildRepDecRootSolution(a,sq)
   buildDecFindXSolution(a,decStr) buildDecSumSolution(a,b,ansStr) */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,RT=SB.RT,FR=SB.FR,B=SB.B,step=SB.step,S=SB.S;

  window.buildDecRootSolution=function(a,decStr,sq,denom,denomRoot,ansStr){
    return S(
      { steps:[
        step('Step 1 - Write the decimal as a fraction','<br>'+decStr+' '+K('= '+FR(sq,denom))+'.'),
        step('Step 2 - Split the square root','<br>'+K(RT(FR(sq,denom))+' = '+FR(RT(sq),RT(denom)))+'.'),
        step('Step 3 - Simplify top and bottom','<br>'+K(FR(RT(sq),RT(denom))+' = '+FR(a,denomRoot)+' = '+ansStr)+'.')
      ], shortcut:'Make the decimal a perfect-square fraction, then root the top and bottom: '+K(ansStr)+'.', hint:'Write the decimal over its place value (like /100), then take the square root of the numerator and denominator separately.' },
      { steps:[
        step('Step 1 - Decimal ko fraction banao','<br>'+decStr+' '+K('= '+FR(sq,denom))+'.'),
        step('Step 2 - Square root alag karo','<br>'+K(RT(FR(sq,denom))+' = '+FR(RT(sq),RT(denom)))+'.'),
        step('Step 3 - Upar-neeche simplify karo','<br>'+K(FR(RT(sq),RT(denom))+' = '+FR(a,denomRoot)+' = '+ansStr)+'.')
      ], shortcut:'Decimal ko perfect-square fraction banao, fir upar-neeche ka root lo: '+K(ansStr)+'.', hint:'Decimal ko uske place value (jaise /100) par likho, fir numerator aur denominator ka alag root lo.' },
      { steps:[
        step('चरण 1 - दशमलव को भिन्न बनाओ','<br>'+decStr+' '+K('= '+FR(sq,denom))+'।'),
        step('चरण 2 - वर्गमूल अलग करो','<br>'+K(RT(FR(sq,denom))+' = '+FR(RT(sq),RT(denom)))+'।'),
        step('चरण 3 - ऊपर-नीचे सरल करो','<br>'+K(FR(RT(sq),RT(denom))+' = '+FR(a,denomRoot)+' = '+ansStr)+'।')
      ], shortcut:'दशमलव को पूर्ण-वर्ग भिन्न बनाओ, फिर ऊपर-नीचे का मूल लो: '+K(ansStr)+'।', hint:'दशमलव को उसके स्थानमान (जैसे /100) पर लिखो, फिर अंश और हर का अलग-अलग वर्गमूल लो।' }
    );
  };

  window.buildRepDecRootSolution=function(a,sq){
    var rep='0.'+B+'overline{'+sq+'}';
    return S(
      { steps:[
        step('Step 1 - Convert the repeating decimal','<br>A single repeating digit means '+K(rep+' = '+FR(sq,9))+'.'),
        step('Step 2 - Split the square root','<br>'+K(RT(FR(sq,9))+' = '+FR(RT(sq),RT(9)))+'.'),
        step('Step 3 - Simplify','<br>'+K(FR(RT(sq),RT(9))+' = '+FR(a,3))+'.')
      ], shortcut:'A single repeating digit n gives '+K('0.'+B+'overline{n} = '+FR('n',9))+', then take the square root.', hint:'A single repeating digit equals that digit over 9; here it is a perfect square over 9.' },
      { steps:[
        step('Step 1 - Repeating decimal ko convert karo','<br>Ek repeating digit ka matlab '+K(rep+' = '+FR(sq,9))+'.'),
        step('Step 2 - Square root alag karo','<br>'+K(RT(FR(sq,9))+' = '+FR(RT(sq),RT(9)))+'.'),
        step('Step 3 - Simplify karo','<br>'+K(FR(RT(sq),RT(9))+' = '+FR(a,3))+'.')
      ], shortcut:'Ek repeating digit n deta hai '+K('0.'+B+'overline{n} = '+FR('n',9))+', fir square root lo.', hint:'Ek repeating digit us digit ka /9 hota hai; yahaan wo 9 par perfect square hai.' },
      { steps:[
        step('चरण 1 - आवर्ती दशमलव बदलो','<br>एक दोहराने वाला अंक मतलब '+K(rep+' = '+FR(sq,9))+'।'),
        step('चरण 2 - वर्गमूल अलग करो','<br>'+K(RT(FR(sq,9))+' = '+FR(RT(sq),RT(9)))+'।'),
        step('चरण 3 - सरल करो','<br>'+K(FR(RT(sq),RT(9))+' = '+FR(a,3))+'।')
      ], shortcut:'एक दोहराने वाला अंक n देता है '+K('0.'+B+'overline{n} = '+FR('n',9))+', फिर वर्गमूल लो।', hint:'एक दोहराने वाला अंक उस अंक का /9 होता है; यहाँ वह 9 पर पूर्ण वर्ग है।' }
    );
  };

  window.buildDecFindXSolution=function(a,decStr){
    var sq=a*a;
    return S(
      { steps:[
        step('Step 1 - Work backwards from the root','<br>If '+K(RT('x')+' = '+FR(a,10))+', square both sides to find x.'),
        step('Step 2 - Square the fraction','<br>'+K('x = ('+FR(a,10)+')^{2} = '+FR(sq,100))+'.'),
        step('Step 3 - Write as a decimal','<br>'+K(FR(sq,100)+' = '+decStr)+'.')
      ], shortcut:'Square the given root value: '+K(decStr)+'.', hint:'To undo a square root, square it; squaring a/10 gives a-squared over 100.' },
      { steps:[
        step('Step 1 - Root se ulta chalo','<br>Agar '+K(RT('x')+' = '+FR(a,10))+', dono taraf square karke x nikalo.'),
        step('Step 2 - Fraction ko square karo','<br>'+K('x = ('+FR(a,10)+')^{2} = '+FR(sq,100))+'.'),
        step('Step 3 - Decimal mein likho','<br>'+K(FR(sq,100)+' = '+decStr)+'.')
      ], shortcut:'Diye gaye root value ko square karo: '+K(decStr)+'.', hint:'Square root hatane ke liye square karo; a/10 ka square a-square bata 100 hota hai.' },
      { steps:[
        step('चरण 1 - मूल से उल्टा चलो','<br>यदि '+K(RT('x')+' = '+FR(a,10))+', दोनों ओर वर्ग करके x निकालो।'),
        step('चरण 2 - भिन्न का वर्ग करो','<br>'+K('x = ('+FR(a,10)+')^{2} = '+FR(sq,100))+'।'),
        step('चरण 3 - दशमलव में लिखो','<br>'+K(FR(sq,100)+' = '+decStr)+'।')
      ], shortcut:'दिए गए मूल मान का वर्ग करो: '+K(decStr)+'।', hint:'वर्गमूल हटाने के लिए वर्ग करो; a/10 का वर्ग a-वर्ग बटा 100 होता है।' }
    );
  };

  window.buildDecSumSolution=function(a,b,ansStr){
    return S(
      { steps:[
        step('Step 1 - Find each square root','<br>'+K(RT(FR(a*a,100))+' = '+FR(a,10))+' and '+K(RT(FR(b*b,100))+' = '+FR(b,10))+'.'),
        step('Step 2 - Add them','<br>'+K(FR(a,10)+' + '+FR(b,10)+' = '+FR(a+b,10))+'.'),
        step('Step 3 - Write as a decimal','<br>'+K(FR(a+b,10)+' = '+ansStr)+'.')
      ], shortcut:'Root each part to '+K(FR(a,10))+' and '+K(FR(b,10))+', then add: '+K(ansStr)+'.', hint:'Each decimal is a perfect square over 100, so its root is one digit over 10.' },
      { steps:[
        step('Step 1 - Har square root nikalo','<br>'+K(RT(FR(a*a,100))+' = '+FR(a,10))+' aur '+K(RT(FR(b*b,100))+' = '+FR(b,10))+'.'),
        step('Step 2 - Jodo','<br>'+K(FR(a,10)+' + '+FR(b,10)+' = '+FR(a+b,10))+'.'),
        step('Step 3 - Decimal mein likho','<br>'+K(FR(a+b,10)+' = '+ansStr)+'.')
      ], shortcut:'Har part ka root '+K(FR(a,10))+' aur '+K(FR(b,10))+', fir jodo: '+K(ansStr)+'.', hint:'Har decimal 100 par perfect square hai, toh uska root ek digit bata 10 hai.' },
      { steps:[
        step('चरण 1 - हर वर्गमूल निकालो','<br>'+K(RT(FR(a*a,100))+' = '+FR(a,10))+' और '+K(RT(FR(b*b,100))+' = '+FR(b,10))+'।'),
        step('चरण 2 - जोड़ो','<br>'+K(FR(a,10)+' + '+FR(b,10)+' = '+FR(a+b,10))+'।'),
        step('चरण 3 - दशमलव में लिखो','<br>'+K(FR(a+b,10)+' = '+ansStr)+'।')
      ], shortcut:'हर भाग का मूल '+K(FR(a,10))+' और '+K(FR(b,10))+', फिर जोड़ो: '+K(ansStr)+'।', hint:'हर दशमलव 100 पर पूर्ण वर्ग है, तो उसका मूल एक अंक बटा 10 है।' }
    );
  };
})();
