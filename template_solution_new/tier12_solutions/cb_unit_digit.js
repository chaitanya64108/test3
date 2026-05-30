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
        step('Step 1 - Only the last digit matters','<br>To find the unit (last) digit of '+K(POW(n,3))+', we only need the last digit of '+K(n)+', which is '+K(u)+'. The rest of the number does not change the last digit of the cube.'),
        step('Step 2 - Cube that last digit','<br>'+K(POW(u,3)+' = '+cu)+'.'),
        step('Step 3 - Keep its last digit','<br>The last digit of '+K(cu)+' is '+K(ansDigit)+', so the unit digit of '+K(POW(n,3))+' is '+K(ansDigit)+'.')
      ], shortcut:'Cube only the last digit and keep its last digit: '+K(ansDigit)+'.', hint:'The unit digit of a cube depends only on the unit digit of the original number.' },
      { steps:[
        step('Step 1 - Sirf last digit important hai','<br>'+K(POW(n,3))+' ka unit (last) digit nikalne ke liye sirf '+K(n)+' ka last digit chahiye, jo '+K(u)+' hai. Baaki number last digit ko nahi badalta.'),
        step('Step 2 - Us last digit ka cube karo','<br>'+K(POW(u,3)+' = '+cu)+'.'),
        step('Step 3 - Uska last digit lo','<br>'+K(cu)+' ka last digit '+K(ansDigit)+' hai, isliye '+K(POW(n,3))+' ka unit digit '+K(ansDigit)+' hai.')
      ], shortcut:'Sirf last digit ka cube karo aur uska last digit lo: '+K(ansDigit)+'.', hint:'Cube ka unit digit sirf original number ke unit digit par depend karta hai.' },
      { steps:[
        step('चरण 1 - केवल अंतिम अंक मायने रखता है','<br>'+K(POW(n,3))+' का इकाई (अंतिम) अंक निकालने के लिए हमें केवल '+K(n)+' का अंतिम अंक चाहिए, जो '+K(u)+' है। बाकी संख्या घन के अंतिम अंक को नहीं बदलती।'),
        step('चरण 2 - उस अंतिम अंक का घन करो','<br>'+K(POW(u,3)+' = '+cu)+'।'),
        step('चरण 3 - उसका अंतिम अंक लो','<br>'+K(cu)+' का अंतिम अंक '+K(ansDigit)+' है, इसलिए '+K(POW(n,3))+' का इकाई अंक '+K(ansDigit)+' है।')
      ], shortcut:'केवल अंतिम अंक का घन करो और उसका अंतिम अंक लो: '+K(ansDigit)+'।', hint:'घन का इकाई अंक केवल मूल संख्या के इकाई अंक पर निर्भर करता है।' }
    );
  };

  window.buildCubeRootUnitDigitSolution=function(cube,ansDigit){
    var u=cube%10;
    return S(
      { steps:[
        step('Step 1 - Look at the last digit of the cube','<br>For '+K(CRT(cube))+', focus only on the last digit of '+K(cube)+', which is '+K(u)+'.'),
        step('Step 2 - Use the cube-ending pattern','<br>When you cube the digits 0-9, each gives a different last digit. The pairs 2 and 8 swap, 3 and 7 swap, and every other digit stays the same. A cube ending in '+K(u)+' must come from a root ending in '+K(ansDigit)+'.'),
        step('Step 3 - Write the answer','<br>So '+K(CRT(cube))+' ends in the digit '+K(ansDigit)+'.')
      ], shortcut:'Match the cube last digit back to its root digit (2 and 8 swap, 3 and 7 swap, rest same): '+K(ansDigit)+'.', hint:'The last digit of a perfect cube tells you the last digit of its cube root.' },
      { steps:[
        step('Step 1 - Cube ke last digit par dhyan do','<br>'+K(CRT(cube))+' ke liye sirf '+K(cube)+' ka last digit dekho, jo '+K(u)+' hai.'),
        step('Step 2 - Cube-ending pattern yaad karo','<br>0-9 tak har digit ka cube ek alag last digit deta hai. 2 aur 8 aapas mein swap, 3 aur 7 swap, baaki same rehte hain. '+K(u)+' par khatam hone wala cube '+K(ansDigit)+' par khatam hone wale root se aata hai.'),
        step('Step 3 - Answer likho','<br>Toh '+K(CRT(cube))+' '+K(ansDigit)+' digit par khatam hota hai.')
      ], shortcut:'Cube ke last digit ko root digit se match karo (2-8 swap, 3-7 swap, baaki same): '+K(ansDigit)+'.', hint:'Perfect cube ka last digit uske cube root ka last digit bata deta hai.' },
      { steps:[
        step('चरण 1 - घन के अंतिम अंक पर ध्यान दो','<br>'+K(CRT(cube))+' के लिए केवल '+K(cube)+' का अंतिम अंक देखो, जो '+K(u)+' है।'),
        step('चरण 2 - घन-अंत पैटर्न याद करो','<br>0-9 तक हर अंक का घन एक अलग अंतिम अंक देता है। 2 और 8 आपस में बदलते हैं, 3 और 7 बदलते हैं, बाकी समान रहते हैं। '+K(u)+' पर समाप्त होने वाला घन '+K(ansDigit)+' पर समाप्त होने वाले मूल से आता है।'),
        step('चरण 3 - उत्तर लिखो','<br>तो '+K(CRT(cube))+' अंक '+K(ansDigit)+' पर समाप्त होता है।')
      ], shortcut:'घन के अंतिम अंक को मूल अंक से मिलाओ (2-8, 3-7 बदलते, बाकी समान): '+K(ansDigit)+'।', hint:'पूर्ण घन का अंतिम अंक उसके घनमूल का अंतिम अंक बता देता है।' }
    );
  };

  window.buildCubeEndsInDigitSolution=function(d,ansDigit){
    var chk=ansDigit*ansDigit*ansDigit;
    return S(
      { steps:[
        step('Step 1 - Understand the question','<br>We want a number whose cube ends in the digit '+K(d)+'.'),
        step('Step 2 - Reverse the cube-ending pattern','<br>Each digit cubed gives a unique last digit (2 and 8 swap, 3 and 7 swap, the rest stay the same). A cube ending in '+K(d)+' comes from the number '+K(ansDigit)+'.'),
        step('Step 3 - Verify','<br>'+K(POW(ansDigit,3)+' = '+chk)+', which ends in '+K(d)+'. Correct.')
      ], shortcut:'Reverse the cube-ending pattern (2 and 8 swap, 3 and 7 swap, rest same): '+K(ansDigit)+'.', hint:'Ask which single digit, when cubed, leaves the given last digit.' },
      { steps:[
        step('Step 1 - Sawaal samjho','<br>Hume aisa number chahiye jiska cube digit '+K(d)+' par khatam ho.'),
        step('Step 2 - Cube-ending pattern ulta lagao','<br>Har digit ka cube ek unique last digit deta hai (2-8 swap, 3-7 swap, baaki same). '+K(d)+' par khatam hone wala cube number '+K(ansDigit)+' se aata hai.'),
        step('Step 3 - Check karo','<br>'+K(POW(ansDigit,3)+' = '+chk)+', jo '+K(d)+' par khatam hota hai. Sahi.')
      ], shortcut:'Cube-ending pattern ulta karo (2-8, 3-7 swap, baaki same): '+K(ansDigit)+'.', hint:'Socho kaunsa single digit cube karne par diya gaya last digit deta hai.' },
      { steps:[
        step('चरण 1 - प्रश्न समझो','<br>हमें ऐसी संख्या चाहिए जिसका घन अंक '+K(d)+' पर समाप्त हो।'),
        step('चरण 2 - घन-अंत पैटर्न उल्टा लगाओ','<br>हर अंक का घन एक अद्वितीय अंतिम अंक देता है (2-8 बदलते, 3-7 बदलते, बाकी समान)। '+K(d)+' पर समाप्त होने वाला घन संख्या '+K(ansDigit)+' से आता है।'),
        step('चरण 3 - जाँचो','<br>'+K(POW(ansDigit,3)+' = '+chk)+', जो '+K(d)+' पर समाप्त होता है। सही।')
      ], shortcut:'घन-अंत पैटर्न उल्टा करो (2-8, 3-7 बदलते, बाकी समान): '+K(ansDigit)+'।', hint:'सोचो कौन-सा एक अंक घन करने पर दिया गया अंतिम अंक देता है।' }
    );
  };

  window.buildCubeSquareSameSolution=function(n,sqD,cbD,ans){
    var u=n%10;
    return S(
      { steps:[
        step('Step 1 - Last digit of the square','<br>'+K(POW(n,2))+' has the same last digit as '+K(POW(u,2)+' = '+(u*u))+', which is '+K(sqD)+'.'),
        step('Step 2 - Last digit of the cube','<br>'+K(POW(n,3))+' has the same last digit as '+K(POW(u,3)+' = '+(u*u*u))+', which is '+K(cbD)+'.'),
        step('Step 3 - Compare the two','<br>The square ends in '+K(sqD)+' and the cube ends in '+K(cbD)+', so the answer is '+ans+'.')
      ], shortcut:'Compare the last digit of '+K(POW(u,2))+' and '+K(POW(u,3))+': '+ans+'.', hint:'Only the unit digit of n decides the unit digits of both its square and its cube.' },
      { steps:[
        step('Step 1 - Square ka last digit','<br>'+K(POW(n,2))+' ka last digit '+K(POW(u,2)+' = '+(u*u))+' jaisa hi hai, yaani '+K(sqD)+'.'),
        step('Step 2 - Cube ka last digit','<br>'+K(POW(n,3))+' ka last digit '+K(POW(u,3)+' = '+(u*u*u))+' jaisa hi hai, yaani '+K(cbD)+'.'),
        step('Step 3 - Compare karo','<br>Square '+K(sqD)+' par aur cube '+K(cbD)+' par khatam hota hai, isliye answer '+ans+' hai.')
      ], shortcut:'Sirf '+K(POW(u,2))+' aur '+K(POW(u,3))+' ke last digit compare karo: '+ans+'.', hint:'n ka sirf unit digit hi uske square aur cube dono ke unit digit decide karta hai.' },
      { steps:[
        step('चरण 1 - वर्ग का अंतिम अंक','<br>'+K(POW(n,2))+' का अंतिम अंक '+K(POW(u,2)+' = '+(u*u))+' जैसा ही है, यान