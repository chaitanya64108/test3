/* tier12 - Template 50: cb_unit_digit (Unit Digit of Cubes & Cube Roots)
   buildCubeUnitDigitSolution(n,ansDigit) buildCubeRootUnitDigitSolution(cube,ansDigit)
   buildCubeEndsInDigitSolution(d,ansDigit) buildCubeSquareSameSolution(n,sqD,cbD,ans)
   buildCubeSumUnitDigitSolution(a,b,ansDigit) */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,CRT=SB.CRT,POW=SB.POW,step=SB.step,S=SB.S;

  window.buildCubeUnitDigitSolution=function(n,ansDigit){
    var u=n%10; var cu=u*u*u;
    return S(
      { steps:[
        step('Step 1 - Look only at the last digit','<br>The unit digit of '+K(POW(n,3))+' depends only on the last digit of '+K(n)+', which is '+K(u)+'.'),
        step('Step 2 - Cube that digit','<br>'+K(POW(u,3)+' = '+cu)+', and its last digit is '+K(ansDigit)+'.')
      ], shortcut:'Cube the last digit, keep its last digit: '+K(ansDigit)+'.', hint:'A cube unit digit comes only from the number last digit.' },
      { steps:[
        step('Step 1 - Sirf last digit dekho','<br>'+K(POW(n,3))+' ka unit digit sirf '+K(n)+' ke last digit '+K(u)+' par depend karta hai.'),
        step('Step 2 - Us digit ka cube karo','<br>'+K(POW(u,3)+' = '+cu)+', iska last digit '+K(ansDigit)+' hai.')
      ], shortcut:'Last digit ka cube karo, uska last digit lo: '+K(ansDigit)+'.', hint:'Cube ka unit digit sirf number ke unit digit se aata hai.' },
      { steps:[
        step('चरण 1 - केवल अंतिम अंक देखो','<br>'+K(POW(n,3))+' का इकाई अंक केवल '+K(n)+' के अंतिम अंक '+K(u)+' पर निर्भर करता है।'),
        step('चरण 2 - उस अंक का घन करो','<br>'+K(POW(u,3)+' = '+cu)+', इसका अंतिम अंक '+K(ansDigit)+' है।')
      ], shortcut:'अंतिम अंक का घन करो, उसका अंतिम अंक लो: '+K(ansDigit)+'।', hint:'घन का इकाई अंक केवल संख्या के इकाई अंक से आता है।' }
    );
  };

  window.buildCubeRootUnitDigitSolution=function(cube,ansDigit){
    var u=cube%10;
    return S(
      { steps:[
        step('Step 1 - Last digit of the cube','<br>For '+K(CRT(cube))+', look at the last digit of '+K(cube)+', which is '+K(u)+'.'),
        step('Step 2 - Reverse the cube pattern','<br>2 and 8 swap, 3 and 7 swap, others stay same. A cube ending in '+K(u)+' has a cube root ending in '+K(ansDigit)+'.')
      ], shortcut:'Map the cube last digit to the root digit (2-8, 3-7 swap): '+K(ansDigit)+'.', hint:'A perfect cube last digit fixes its cube root last digit.' },
      { steps:[
        step('Step 1 - Cube ka last digit','<br>'+K(CRT(cube))+' ke liye '+K(cube)+' ka last digit '+K(u)+' dekho.'),
        step('Step 2 - Cube pattern ulta karo','<br>2-8 swap, 3-7 swap, baaki same. '+K(u)+' par khatam cube ka root '+K(ansDigit)+' par khatam hota hai.')
      ], shortcut:'Cube ke last digit ko root digit se map karo (2-8, 3-7 swap): '+K(ansDigit)+'.', hint:'Perfect cube ka last digit uske cube root ka last digit fix karta hai.' },
      { steps:[
        step('चरण 1 - घन का अंतिम अंक','<br>'+K(CRT(cube))+' के लिए '+K(cube)+' का अंतिम अंक '+K(u)+' देखो।'),
        step('चरण 2 - घन पैटर्न उल्टा करो','<br>2-8 बदलते, 3-7 बदलते, बाकी समान। '+K(u)+' पर समाप्त घन का मूल '+K(ansDigit)+' पर समाप्त होता है।')
      ], shortcut:'घन के अंतिम अंक को मूल अंक से मिलाओ (2-8, 3-7 swap): '+K(ansDigit)+'।', hint:'पूर्ण घन का अंतिम अंक उसके घनमूल का अंतिम अंक तय करता है।' }
    );
  };

  window.buildCubeEndsInDigitSolution=function(d,ansDigit){
    var chk=ansDigit*ansDigit*ansDigit;
    return S(
      { steps:[
        step('Step 1 - What we want','<br>A number whose cube ends in '+K(d)+'.'),
        step('Step 2 - Reverse the pattern','<br>2-8 swap, 3-7 swap, others same, so the number is '+K(ansDigit)+'.'),
        step('Step 3 - Check','<br>'+K(POW(ansDigit,3)+' = '+chk)+' ends in '+K(d)+'. Correct.')
      ], shortcut:'Reverse the cube pattern (2-8, 3-7 swap): '+K(ansDigit)+'.', hint:'Which single digit cubed leaves this last digit?' },
      { steps:[
        step('Step 1 - Kya chahiye','<br>Aisa number jiska cube '+K(d)+' par khatam ho.'),
        step('Step 2 - Pattern ulta karo','<br>2-8 swap, 3-7 swap, baaki same, toh number '+K(ansDigit)+' hai.'),
        step('Step 3 - Check','<br>'+K(POW(ansDigit,3)+' = '+chk)+' '+K(d)+' par khatam hota hai. Sahi.')
      ], shortcut:'Cube pattern ulta karo (2-8, 3-7 swap): '+K(ansDigit)+'.', hint:'Kaunsa single digit cube karne par yeh last digit deta hai?' },
      { steps:[
        step('चरण 1 - क्या चाहिए','<br>ऐसी संख्या जिसका घन '+K(d)+' पर समाप्त हो।'),
        step('चरण 2 - पैटर्न उल्टा करो','<br>2-8 बदलते, 3-7 बदलते, बाकी समान, तो संख्या '+K(ansDigit)+' है।'),
        step('चरण 3 - जाँचो','<br>'+K(POW(ansDigit,3)+' = '+chk)+' '+K(d)+' पर समाप्त होता है। सही।')
      ], shortcut:'घन पैटर्न उल्टा करो (2-8, 3-7 swap): '+K(ansDigit)+'।', hint:'कौन-सा एक अंक घन करने पर यह अंतिम अंक देता है?' }
    );
  };

  window.buildCubeSquareSameSolution=function(n,sqD,cbD,ans){
    var u=n%10;
    return S(
      { steps:[
        step('Step 1 - Last digit of the square','<br>'+K(POW(u,2)+' = '+(u*u))+', so '+K(POW(n,2))+' ends in '+K(sqD)+'.'),
        step('Step 2 - Last digit of the cube','<br>'+K(POW(u,3)+' = '+(u*u*u))+', so '+K(POW(n,3))+' ends in '+K(cbD)+'.'),
        step('Step 3 - Compare','<br>The square ends in '+K(sqD)+', the cube ends in '+K(cbD)+'; the answer is '+ans+'.')
      ], shortcut:'Compare last digits of '+K(POW(u,2))+' and '+K(POW(u,3))+': '+ans+'.', hint:'Only the last digit of n decides both unit digits.' },
      { steps:[
        step('Step 1 - Square ka last digit','<br>'+K(POW(u,2)+' = '+(u*u))+', toh '+K(POW(n,2))+' '+K(sqD)+' par khatam.'),
        step('Step 2 - Cube ka last digit','<br>'+K(POW(u,3)+' = '+(u*u*u))+', toh '+K(POW(n,3))+' '+K(cbD)+' par khatam.'),
        step('Step 3 - Compare','<br>Square '+K(sqD)+', cube '+K(cbD)+' par; answer '+ans+'.')
      ], shortcut:''+K(POW(u,2))+' aur '+K(POW(u,3))+' ke last digit compare karo: '+ans+'.', hint:'Sirf n ka last digit dono unit digit decide karta hai.' },
      { steps:[
        step('चरण 1 - वर्ग का अंतिम अंक','<br>'+K(POW(u,2)+' = '+(u*u))+', तो '+K(POW(n,2))+' '+K(sqD)+' पर समाप्त।'),
        step('चरण 2 - घन का अंतिम अंक','<br>'+K(POW(u,3)+' = '+(u*u*u))+', तो '+K(POW(n,3))+' '+K(cbD)+' पर समाप्त।'),
        step('चरण 3 - तुलना','<br>वर्ग '+K(sqD)+', घन '+K(cbD)+' पर; उत्तर '+ans+'।')
      ], shortcut:''+K(POW(u,2))+' और '+K(POW(u,3))+' के अंतिम अंक की तुलना: '+ans+'।', hint:'केवल n का अंतिम अंक दोनों इकाई अंक तय करता है।' }
    );
  };

  window.buildCubeSumUnitDigitSolution=function(a,b,ansDigit){
    var ua=a%10,ub=b%10; var da=(ua*ua*ua)%10,db=(ub*ub*ub)%10; var s=da+db;
    return S(
      { steps:[
        step('Step 1 - Unit digit of each cube','<br>'+K(POW(a,3))+' ends in '+K(da)+' and '+K(POW(b,3))+' ends in '+K(db)+'.'),
        step('Step 2 - Add and keep the last digit','<br>'+K(da+' + '+db+' = '+s)+', last digit '+K(ansDigit)+'.')
      ], shortcut:'Add the two cube unit digits, keep the last digit: '+K(ansDigit)+'.', hint:'Find each cube unit digit, then add and take the last digit.' },
      { steps:[
        step('Step 1 - Har cube ka unit digit','<br>'+K(POW(a,3))+' '+K(da)+' par aur '+K(POW(b,3))+' '+K(db)+' par khatam.'),
        step('Step 2 - Jodo aur last digit lo','<br>'+K(da+' + '+db+' = '+s)+', last digit '+K(ansDigit)+'.')
      ], shortcut:'Dono cube ke unit digit jodo, last digit lo: '+K(ansDigit)+'.', hint:'Har cube ka unit digit nikalo, fir jodo aur last digit lo.' },
      { steps:[
        step('चरण 1 - हर घन का इकाई अंक','<br>'+K(POW(a,3))+' '+K(da)+' पर और '+K(POW(b,3))+' '+K(db)+' पर समाप्त।'),
        step('चरण 2 - जोड़ो और अंतिम अंक लो','<br>'+K(da+' + '+db+' = '+s)+', अंतिम अंक '+K(ansDigit)+'।')
      ], shortcut:'दोनों घन के इकाई अंक जोड़ो, अंतिम अंक लो: '+K(ansDigit)+'।', hint:'हर घन का इकाई अंक निकालो, फिर जोड़ो और अंतिम अंक लो।' }
    );
  };
})();
