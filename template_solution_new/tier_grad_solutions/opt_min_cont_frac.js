/* tier_grad batch4A — opt_min (T82) + cont_frac (T83) */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,RT=SB.RT,FR=SB.FR,T=SB.T,step=SB.step,S=SB.S;

  /* 82 base: min of x + n/x = 2√n */
  window.buildOptMinSolution=function(n){
    return S(
      {steps:[
        step('Use the AM-GM rule','Formula: '+K('x + '+FR(n,'x'))+' is smallest when its two parts are equal.<br>Calculation: their product is '+K('x'+T+FR(n,'x')+' = '+n)+', so the smallest the sum can be is '+K('2'+RT(n))+'.<br>Kyun? AM-GM says any two positive numbers add up to at least twice the square root of their product.'),
        step('See where it bottoms out','Formula: the two parts are equal when '+K('x = '+FR(n,'x'))+'.<br>Calculation: that gives '+K('x^{2} = '+n)+', so '+K('x = '+RT(n))+'.<br>Kyun? At this x both parts match, so the sum reaches its minimum '+K('2'+RT(n))+'.')
      ],shortcut:K('x + '+FR('k','x'))+' always has minimum '+K('2'+RT('k'))+' (reached at '+K('x = '+RT('k'))+').',hint:'AM-GM: the sum '+K('a + b')+' is at least '+K('2'+RT('ab'))+'. Here '+K('a = x')+' and '+K('b = '+FR('n','x'))+', so '+K('ab = '+n)+'.'},
      {steps:[
        step('AM-GM rule lagao','Formula: '+K('x + '+FR(n,'x'))+' tab sabse chhota hota hai jab dono parts barabar hon.<br>Calculation: inka product '+K('x'+T+FR(n,'x')+' = '+n)+' hai, toh sum ka minimum '+K('2'+RT(n))+' hoga.<br>Kyun? AM-GM kehta hai do positive numbers ka sum unke product ke square root ke kam se kam do guna hota hai.'),
        step('Minimum kahan aata hai','Formula: dono parts barabar tab jab '+K('x = '+FR(n,'x'))+'.<br>Calculation: isse '+K('x^{2} = '+n)+', yaani '+K('x = '+RT(n))+'.<br>Kyun? Is x par dono parts barabar ho jaate hain, toh sum apne minimum '+K('2'+RT(n))+' par pahunchta hai.')
      ],shortcut:K('x + '+FR('k','x'))+' ka minimum hamesha '+K('2'+RT('k'))+' hota hai ('+K('x = '+RT('k'))+' par).',hint:'AM-GM: '+K('a + b')+' kam se kam '+K('2'+RT('ab'))+' hota hai. Yahan '+K('a = x')+' aur '+K('b = '+FR('n','x'))+', toh '+K('ab = '+n)+'.'},
      {steps:[
        step('AM-GM नियम लगाओ','सूत्र: '+K('x + '+FR(n,'x'))+' तब सबसे छोटा होता है जब इसके दोनों भाग बराबर हों।<br>गणना: इनका गुणनफल '+K('x'+T+FR(n,'x')+' = '+n)+' है, इसलिए योग का न्यूनतम मान '+K('2'+RT(n))+' होगा।<br>क्यों? AM-GM कहता है कि दो धनात्मक संख्याओं का योग उनके गुणनफल के वर्गमूल के कम से कम दोगुना होता है।'),
        step('न्यूनतम कहाँ आता है','सूत्र: दोनों भाग बराबर तब होते हैं जब '+K('x = '+FR(n,'x'))+'।<br>गणना: इससे '+K('x^{2} = '+n)+', यानी '+K('x = '+RT(n))+'।<br>क्यों? इस x पर दोनों भाग बराबर हो जाते हैं, तो योग अपने न्यूनतम मान '+K('2'+RT(n))+' पर पहुँचता है।')
      ],shortcut:K('x + '+FR('k','x'))+' का न्यूनतम मान हमेशा '+K('2'+RT('k'))+' होता है ('+K('x = '+RT('k'))+' पर)।',hint:'AM-GM: '+K('a + b')+' कम से कम '+K('2'+RT('ab'))+' होता है। यहाँ '+K('a = x')+' और '+K('b = '+FR('n','x'))+', तो '+K('ab = '+n)+'।'}
    );
  };

  /* 82 var0: min of ax + b/x = 2√(ab) */
  window.buildOptMinCoefSolution=function(a,b){
    var prod=a*b, r=Math.sqrt(prod), t=2*r;
    return S(
      {steps:[
        step('Use the AM-GM rule','Formula: '+K(a+'x + '+FR(b,'x'))+' is smallest when its two parts are equal.<br>Calculation: their product is '+K(a+'x'+T+FR(b,'x')+' = '+prod)+', and '+K(RT(prod)+' = '+r)+', so the minimum is '+K('2'+T+r+' = '+t)+'.<br>Kyun? AM-GM: a sum of two positive parts is at least twice the root of their product.'),
        step('Check where it happens','Formula: the parts are equal when '+K(a+'x = '+FR(b,'x'))+'.<br>Calculation: '+K('x^{2} = '+FR(b,a))+'.<br>Kyun? Putting this x back makes both parts equal, giving the minimum '+t+'.')
      ],shortcut:K(a+'x + '+FR('b','x'))+' has minimum '+K('2'+RT('ab'))+'.',hint:'Multiply the parts: '+K(a+'x'+T+FR(b,'x')+' = '+prod)+'. Minimum is '+K('2'+RT(prod))+' = '+t+'.'},
      {steps:[
        step('AM-GM rule lagao','Formula: '+K(a+'x + '+FR(b,'x'))+' tab chhota jab dono parts barabar.<br>Calculation: product '+K(a+'x'+T+FR(b,'x')+' = '+prod)+', aur '+K(RT(prod)+' = '+r)+', toh minimum '+K('2'+T+r+' = '+t)+'.<br>Kyun? AM-GM: do positive parts ka sum, product ke root ka kam se kam do guna.'),
        step('Kahan hota hai check karo','Formula: parts barabar jab '+K(a+'x = '+FR(b,'x'))+'.<br>Calculation: '+K('x^{2} = '+FR(b,a))+'.<br>Kyun? Yeh x wapas daalne par dono parts barabar, minimum '+t+' milta hai.')
      ],shortcut:K(a+'x + '+FR('b','x'))+' ka minimum '+K('2'+RT('ab'))+'.',hint:'Parts ko multiply karo: '+K(a+'x'+T+FR(b,'x')+' = '+prod)+'. Minimum '+K('2'+RT(prod))+' = '+t+'.'},
      {steps:[
        step('AM-GM नियम लगाओ','सूत्र: '+K(a+'x + '+FR(b,'x'))+' तब छोटा होता है जब दोनों भाग बराबर हों।<br>गणना: गुणनफल '+K(a+'x'+T+FR(b,'x')+' = '+prod)+', और '+K(RT(prod)+' = '+r)+', इसलिए न्यूनतम '+K('2'+T+r+' = '+t)+'।<br>क्यों? AM-GM: दो धनात्मक भागों का योग, गुणनफल के मूल का कम से कम दोगुना।'),
        step('कहाँ होता है जाँचो','सूत्र: भाग बराबर तब जब '+K(a+'x = '+FR(b,'x'))+'।<br>गणना: '+K('x^{2} = '+FR(b,a))+'।<br>क्यों? यह x वापस रखने पर दोनों भाग बराबर, न्यूनतम '+t+' मिलता है।')
      ],shortcut:K(a+'x + '+FR('b','x'))+' का न्यूनतम '+K('2'+RT('ab'))+'।',hint:'भागों को गुणा करो: '+K(a+'x'+T+FR(b,'x')+' = '+prod)+'। न्यूनतम '+K('2'+RT(prod))+' = '+t+'।'}
    );
  };

  /* 83 base: a + 1/(a + 1/(...)) = (a + √(a²+4))/2 */
  window.buildContFracPlusSolution=function(a){
    var D=a*a+4;
    return S(
      {steps:[
        step('Name the repeating value','Formula: let the whole fraction equal '+K('y')+'. Because the pattern repeats forever, the part inside is the same '+K('y')+': '+K('y = '+a+' + '+FR(1,'y'))+'.<br>Kyun? The tower never ends, so what sits under the first 1 is an exact copy of the whole thing.'),
        step('Turn it into a quadratic','Formula: multiply both sides by '+K('y')+'.<br>Calculation: '+K(a+'y + 1 = y^{2}')+', which rearranges to '+K('y^{2} - '+a+'y - 1 = 0')+'.'),
        step('Solve and keep the positive root','Formula: use the quadratic formula.<br>Calculation: '+K('y = '+FR(a+' + '+RT(D),2))+'.<br>Kyun? The value is clearly positive, so we drop the minus sign.')
      ],shortcut:'Set the repeat as '+K('y')+', reach '+K('y^{2} - ay - 1 = 0')+', then take '+K(FR('a + '+RT('a^{2}+4'),2))+'.',hint:'Replace the endless tail with the same '+K('y')+' to get a simple quadratic.'},
      {steps:[
        step('Repeat hone wali value ko naam do','Formula: pure fraction ko '+K('y')+' maan lo. Pattern hamesha repeat hota hai, toh andar wala hissa bhi wahi '+K('y')+' hai: '+K('y = '+a+' + '+FR(1,'y'))+'.<br>Kyun? Tower kabhi khatam nahi hota, toh pehle 1 ke neeche jo hai wo pure cheez ki exact copy hai.'),
        step('Quadratic me badlo','Formula: dono taraf '+K('y')+' se multiply karo.<br>Calculation: '+K(a+'y + 1 = y^{2}')+', jo banta hai '+K('y^{2} - '+a+'y - 1 = 0')+'.'),
        step('Solve karke positive root lo','Formula: quadratic formula use karo.<br>Calculation: '+K('y = '+FR(a+' + '+RT(D),2))+'.<br>Kyun? Value clearly positive hai, isliye minus wala drop kar dete hain.')
      ],shortcut:'Repeat ko '+K('y')+' maano, '+K('y^{2} - ay - 1 = 0')+' tak pahuncho, fir '+K(FR('a + '+RT('a^{2}+4'),2))+' lo.',hint:'Endless tail ko wahi '+K('y')+' se replace karo, simple quadratic ban jayega.'},
      {steps:[
        step('दोहराने वाले मान को नाम दो','सूत्र: पूरे भिन्न को '+K('y')+' मान लो। पैटर्न हमेशा दोहराता है, इसलिए अंदर वाला भाग भी वही '+K('y')+' है: '+K('y = '+a+' + '+FR(1,'y'))+'।<br>क्यों? यह सीढ़ी कभी खत्म नहीं होती, इसलिए पहले 1 के नीचे जो है वह पूरी चीज़ की हूबहू नकल है।'),
        step('द्विघात में बदलो','सूत्र: दोनों ओर '+K('y')+' से गुणा करो।<br>गणना: '+K(a+'y + 1 = y^{2}')+', जो बनता है '+K('y^{2} - '+a+'y - 1 = 0')+'।'),
        step('हल करके धनात्मक मूल लो','सूत्र: द्विघात सूत्र लगाओ।<br>गणना: '+K('y = '+FR(a+' + '+RT(D),2))+'।<br>क्यों? मान स्पष्ट रूप से धनात्मक है, इसलिए ऋण वाला छोड़ देते हैं।')
      ],shortcut:'दोहराव को '+K('y')+' मानो, '+K('y^{2} - ay - 1 = 0')+' तक पहुँचो, फिर '+K(FR('a + '+RT('a^{2}+4'),2))+' लो।',hint:'अनंत पूँछ को वही '+K('y')+' से बदलो, एक सरल द्विघात बन जाएगा।'}
    );
  };

  /* 83 var0: a - 1/(a - 1/(...)) smaller root = (a - √(a²-4))/2 */
  window.buildContFracMinusSolution=function(a){
    var D=a*a-4;
    return S(
      {steps:[
        step('Name the repeating value','Formula: let the whole fraction equal '+K('y')+', so '+K('y = '+a+' - '+FR(1,'y'))+'.<br>Kyun? The minus pattern repeats forever, so the inside equals the same '+K('y')+'.'),
        step('Form the quadratic','Formula: multiply by '+K('y')+'.<br>Calculation: '+K(a+'y - 1 = y^{2}')+', i.e. '+K('y^{2} - '+a+'y + 1 = 0')+'.'),
        step('Pick the smaller root','Formula: the quadratic formula gives two answers.<br>Calculation: the smaller one is '+K('y = '+FR(a+' - '+RT(D),2))+'.<br>Kyun? The question asks for the smaller value, so we keep the minus sign.')
      ],shortcut:'Same idea: '+K('y^{2} - ay + 1 = 0')+'; the smaller root is '+K(FR('a - '+RT('a^{2}-4'),2))+'.',hint:'Two roots add to a and multiply to 1; the smaller one uses the minus sign.'},
      {steps:[
        step('Repeat value ko naam do','Formula: pure fraction ko '+K('y')+' maano, toh '+K('y = '+a+' - '+FR(1,'y'))+'.<br>Kyun? Minus wala pattern hamesha repeat hota hai, toh andar wahi '+K('y')+' hai.'),
        step('Quadratic banao','Formula: '+K('y')+' se multiply karo.<br>Calculation: '+K(a+'y - 1 = y^{2}')+', yaani '+K('y^{2} - '+a+'y + 1 = 0')+'.'),
        step('Chhota root chuno','Formula: quadratic formula do answer deta hai.<br>Calculation: chhota wala '+K('y = '+FR(a+' - '+RT(D),2))+'.<br>Kyun? Question chhoti value maangta hai, isliye minus rakhte hain.')
      ],shortcut:'Wahi tarika: '+K('y^{2} - ay + 1 = 0')+'; chhota root '+K(FR('a - '+RT('a^{2}-4'),2))+'.',hint:'Dono roots ka sum a aur product 1 hota hai; chhota wala minus use karta hai.'},
      {steps:[
        step('दोहराव को नाम दो','सूत्र: पूरे भिन्न को '+K('y')+' मानो, तो '+K('y = '+a+' - '+FR(1,'y'))+'।<br>क्यों? ऋण वाला पैटर्न हमेशा दोहराता है, इसलिए अंदर वही '+K('y')+' है।'),
        step('द्विघात बनाओ','सूत्र: '+K('y')+' से गुणा करो।<br>गणना: '+K(a+'y - 1 = y^{2}')+', यानी '+K('y^{2} - '+a+'y + 1 = 0')+'।'),
        step('छोटा मूल चुनो','सूत्र: द्विघात सूत्र दो उत्तर देता है।<br>गणना: छोटा वाला '+K('y = '+FR(a+' - '+RT(D),2))+'।<br>क्यों? प्रश्न छोटा मान माँगता है, इसलिए ऋण चिह्न रखते हैं।')
      ],shortcut:'वही तरीका: '+K('y^{2} - ay + 1 = 0')+'; छोटा मूल '+K(FR('a - '+RT('a^{2}-4'),2))+'।',hint:'दोनों मूलों का योग a और गुणनफल 1 होता है; छोटा वाला ऋण चिह्न लेता है।'}
    );
  };
})();
