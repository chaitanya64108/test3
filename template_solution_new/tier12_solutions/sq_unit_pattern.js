/* tier12 solution builders — sq_unit_pattern (T64): unit-digit patterns of squares and cubes */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,POW=SB.POW,T=SB.T,step=SB.step,S=SB.S;

  window.buildSqUnitSolution=function(n){
    var d=n%10, dd=d*d, u=dd%10;
    function gen(L){
      return {steps:[
        step(L.tC,L.con),
        step(L.tD,L.da+d+L.db+'<br>'+L.calc+': '+K(d+T+d+' = '+dd)+'<br>'+L.so+L.ud+u)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tC:'Only the last digit matters',con:'When you square a number, the unit (last) digit of the answer depends ONLY on the last digit of the number. So ignore the rest.',calc:'Calculation',tD:'Square the last digit',da:'The last digit is ',db:'. Square just that digit.',so:'',ud:'The unit digit of the answer is '+'',sc:'Last digit of n² = last digit of (last digit of n)². Just square the final digit.',h:'Take only the last digit, square it, and look at its last digit.'});
    var hing=gen({tC:'Sirf last digit maayne rakhta hai',con:'Jab number ko square karte ho, answer ka unit (last) digit SIRF number ke last digit par depend karta hai. To baaki bhool jao.',calc:'Calculation',tD:'Last digit ko square karo',da:'Last digit hai ',db:'. Sirf us digit ko square karo.',so:'',ud:'Answer ka unit digit hai ',sc:'n² ka last digit = (n ke last digit)² ka last digit. Bas aakhri digit ko square karo.',h:'Sirf last digit lo, usko square karo, aur uska last digit dekho.'});
    var hi=gen({tC:'सिर्फ अंतिम अंक मायने रखता है',con:'जब संख्या को वर्ग करते हो, उत्तर का इकाई (अंतिम) अंक सिर्फ संख्या के अंतिम अंक पर निर्भर करता है। तो बाकी भूल जाओ।',calc:'गणना',tD:'अंतिम अंक को वर्ग करो',da:'अंतिम अंक है ',db:'। सिर्फ उस अंक को वर्ग करो।',so:'',ud:'उत्तर का इकाई अंक है ',sc:'n² का अंतिम अंक = (n का अंतिम अंक)² का अंतिम अंक। बस आखिरी अंक को वर्ग करो।',h:'सिर्फ अंतिम अंक लो, उसको वर्ग करो, और उसका अंतिम अंक देखो।'});
    return S(en,hing,hi);
  };

  window.buildSqUnitNeverSolution=function(ans){
    function gen(L){
      return {steps:[
        step(L.tC,L.con),
        step(L.tL,L.la+'<br>'+K('0^{2}=0,\\;1^{2}=1,\\;2^{2}=4,\\;3^{2}=9,\\;4^{2}=16')+'<br>'+K('5^{2}=25,\\;6^{2}=36,\\;7^{2}=49,\\;8^{2}=64,\\;9^{2}=81')+'<br>'+L.lb),
        step(L.tA,L.aa+ans+L.ab)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tC:'Check the possible last digits of a square',con:'The last digit of any square is the last digit of one of 0² to 9². So only those digits can ever appear.',tL:'List the squares 0 to 9',la:'Square each digit and look at the last digit:',lb:'Last digits seen: 0, 1, 4, 9, 6, 5. So a perfect square can only end in 0, 1, 4, 5, 6, or 9.',tA:'Pick the impossible one',aa:'The digit ',ab:' never appears, so it can never be the unit digit of a perfect square.',sc:'Perfect squares end only in 0,1,4,5,6,9. The digits 2, 3, 7, 8 are impossible.',h:'Square the digits 0–9 and note which last digits never show up.'});
    var hing=gen({tC:'Square ke possible last digits check karo',con:'Kisi bhi square ka last digit 0² se 9² me se kisi ek ka last digit hota hai. To sirf wahi digits aa sakte hai.',tL:'0 se 9 tak ke squares likho',la:'Har digit ko square karke last digit dekho:',lb:'Dikhe last digits: 0, 1, 4, 9, 6, 5. To perfect square sirf 0, 1, 4, 5, 6, ya 9 par khatam hota hai.',tA:'Impossible wala chuno',aa:'Digit ',ab:' kabhi nahi aata, isliye ye perfect square ka unit digit kabhi nahi ho sakta.',sc:'Perfect squares sirf 0,1,4,5,6,9 par khatam hote hai. 2, 3, 7, 8 impossible hai.',h:'0 se 9 tak digits ko square karo aur dekho kaunse last digits kabhi nahi aate.'});
    var hi=gen({tC:'वर्ग के संभावित अंतिम अंक जाँचो',con:'किसी भी वर्ग का अंतिम अंक 0² से 9² में से किसी एक का अंतिम अंक होता है। तो सिर्फ वही अंक आ सकते हैं।',tL:'0 से 9 तक के वर्ग लिखो',la:'हर अंक को वर्ग करके अंतिम अंक देखो:',lb:'दिखे अंतिम अंक: 0, 1, 4, 9, 6, 5। तो पूर्ण वर्ग सिर्फ 0, 1, 4, 5, 6, या 9 पर समाप्त होता है।',tA:'असंभव वाला चुनो',aa:'अंक ',ab:' कभी नहीं आता, इसलिए यह पूर्ण वर्ग का इकाई अंक कभी नहीं हो सकता।',sc:'पूर्ण वर्ग सिर्फ 0,1,4,5,6,9 पर समाप्त होते हैं। 2, 3, 7, 8 असंभव हैं।',h:'0 से 9 तक के अंकों को वर्ग करो और देखो कौन से अंतिम अंक कभी नहीं आते।'});
    return S(en,hing,hi);
  };

  window.buildSqUnitCubeSolution=function(n){
    var d=n%10, ddd=d*d*d, u=ddd%10;
    function gen(L){
      return {steps:[
        step(L.tC,L.con),
        step(L.tD,L.da+d+L.db+'<br>'+L.calc+': '+K(d+T+d+T+d+' = '+ddd)+'<br>'+L.ud+u)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tC:'Only the last digit matters',con:'For a cube too, the unit digit of the answer depends ONLY on the last digit of the number.',calc:'Calculation',tD:'Cube the last digit',da:'The last digit is ',db:'. Cube just that digit.',ud:'The unit digit of the answer is ',sc:'Last digit of n³ = last digit of (last digit)³. Cube only the final digit.',h:'Take only the last digit, cube it, and read its last digit.'});
    var hing=gen({tC:'Sirf last digit maayne rakhta hai',con:'Cube ke liye bhi, answer ka unit digit SIRF number ke last digit par depend karta hai.',calc:'Calculation',tD:'Last digit ko cube karo',da:'Last digit hai ',db:'. Sirf us digit ko cube karo.',ud:'Answer ka unit digit hai ',sc:'n³ ka last digit = (last digit)³ ka last digit. Sirf aakhri digit ko cube karo.',h:'Sirf last digit lo, usko cube karo, aur uska last digit padho.'});
    var hi=gen({tC:'सिर्फ अंतिम अंक मायने रखता है',con:'घन के लिए भी, उत्तर का इकाई अंक सिर्फ संख्या के अंतिम अंक पर निर्भर करता है।',calc:'गणना',tD:'अंतिम अंक को घन करो',da:'अंतिम अंक है ',db:'। सिर्य उस अंक को घन करो।',ud:'उत्तर का इकाई अंक है ',sc:'n³ का अंतिम अंक = (अंतिम अंक)³ का अंतिम अंक। सिर्फ आखिरी अंक को घन करो।',h:'सिर्फ अंतिम अंक लो, उसको घन करो, और उसका अंतिम अंक पढ़ो।'});
    return S(en,hing,hi);
  };

  window.buildSqUnitFromDigitSolution=function(d){
    var dd=d*d, u=dd%10;
    function gen(L){
      return {steps:[
        step(L.tC,L.con),
        step(L.tD,L.da+'<br>'+L.calc+': '+K(d+T+d+' = '+dd)+'<br>'+L.ud+u)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tC:'Square only the last digit',con:'The unit digit of a square depends only on the last digit of the number. The number ends in '+d+', so we square that.',calc:'Calculation',tD:'Square the last digit',da:'Square the last digit '+d+':',ud:'The unit digit of the square is ',sc:'Square the given last digit; its last digit is the answer.',h:'Just square the digit '+d+' and look at its last digit.'});
    var hing=gen({tC:'Sirf last digit ko square karo',con:'Square ka unit digit sirf number ke last digit par depend karta hai. Number '+d+' par khatam hota hai, to use square karo.',calc:'Calculation',tD:'Last digit ko square karo',da:'Last digit '+d+' ko square karo:',ud:'Square ka unit digit hai ',sc:'Diye gaye last digit ko square karo; uska last digit hi answer hai.',h:'Bas digit '+d+' ko square karo aur uska last digit dekho.'});
    var hi=gen({tC:'सिर्फ अंतिम अंक को वर्ग करो',con:'वर्ग का इकाई अंक सिर्फ संख्या के अंतिम अंक पर निर्भर करता है। संख्या '+d+' पर समाप्त होती है, तो उसे वर्ग करो।',calc:'गणना',tD:'अंतिम अंक को वर्ग करो',da:'अंतिम अंक '+d+' को वर्ग करो:',ud:'वर्ग का इकाई अंक है ',sc:'दिए गए अंतिम अंक को वर्ग करो; उसका अंतिम अंक ही उत्तर है।',h:'बस अंक '+d+' को वर्ग करो और उसका अंतिम अंक देखो।'});
    return S(en,hing,hi);
  };
})();
