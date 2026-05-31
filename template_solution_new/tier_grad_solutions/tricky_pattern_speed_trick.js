/* tier_grad batch6 — tricky_pattern (T88) + speed_trick (T89) */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,RT=SB.RT,T=SB.T,step=SB.step,S=SB.S;

  /* 88 base: √(n(n+1)(n+2)(n+3)+1) = n²+3n+1 */
  window.buildTrickyPatternSolution=function(n){
    var m=n*n+3*n, ans=m+1;
    return S(
      {steps:[
        step('Pair the outer and inner numbers','Formula: multiply the two ends and the two middles separately.<br>Calculation: '+K(n+T+(n+3)+' = '+m)+' and '+K((n+1)+T+(n+2)+' = '+(m+2))+'.<br>Kyun? Both products are built from the same '+K('m = '+m)+' (one is m, the other m + 2).'),
        step('Use m to simplify','Formula: the product plus 1 becomes '+K('m(m + 2) + 1 = m^{2} + 2m + 1')+'.<br>Calculation: that is a perfect square '+K('(m + 1)^{2}')+'.'),
        step('Take the square root','Calculation: '+K(RT('(m + 1)^{2}')+' = m + 1 = '+ans)+'.<br>Kyun? '+K('m + 1 = '+m+' + 1 = '+ans)+'.')
      ],shortcut:'Product of 4 consecutive numbers + 1 = '+K('(n^{2} + 3n + 1)^{2}')+'; its root is '+K('n^{2} + 3n + 1')+'.',hint:'Pair first'+T.replace(/\\times/,'x')+'last and the two middles; both relate to '+K('m = n^{2} + 3n')+'.'},
      {steps:[
        step('Bahar aur andar wale numbers ko pair karo','Formula: do sire aur do beech wale alag-alag multiply karo.<br>Calculation: '+K(n+T+(n+3)+' = '+m)+' aur '+K((n+1)+T+(n+2)+' = '+(m+2))+'.<br>Kyun? Dono products wahi '+K('m = '+m)+' se bante hain (ek m hai, dusra m + 2).'),
        step('m se simplify karo','Formula: product plus 1 banta hai '+K('m(m + 2) + 1 = m^{2} + 2m + 1')+'.<br>Calculation: yeh perfect square hai '+K('(m + 1)^{2}')+'.'),
        step('Square root lo','Calculation: '+K(RT('(m + 1)^{2}')+' = m + 1 = '+ans)+'.<br>Kyun? '+K('m + 1 = '+m+' + 1 = '+ans)+'.')
      ],shortcut:'4 lagataar numbers ka product + 1 = '+K('(n^{2} + 3n + 1)^{2}')+'; iska root '+K('n^{2} + 3n + 1')+'.',hint:'Pehla aur aakhri, aur do beech wale ko pair karo; dono '+K('m = n^{2} + 3n')+' se jude hain.'},
      {steps:[
        step('बाहर और अंदर वाली संख्याओं को जोड़ी बनाओ','सूत्र: दो सिरों और दो बीच वालों को अलग-अलग गुणा करो।<br>गणना: '+K(n+T+(n+3)+' = '+m)+' और '+K((n+1)+T+(n+2)+' = '+(m+2))+'।<br>क्यों? दोनों गुणनफल वही '+K('m = '+m)+' से बनते हैं (एक m है, दूसरा m + 2)।'),
        step('m से सरल करो','सूत्र: गुणनफल प्लस 1 बनता है '+K('m(m + 2) + 1 = m^{2} + 2m + 1')+'।<br>गणना: यह एक पूर्ण वर्ग है '+K('(m + 1)^{2}')+'।'),
        step('वर्गमूल लो','गणना: '+K(RT('(m + 1)^{2}')+' = m + 1 = '+ans)+'।<br>क्यों? '+K('m + 1 = '+m+' + 1 = '+ans)+'।')
      ],shortcut:'4 लगातार संख्याओं का गुणनफल + 1 = '+K('(n^{2} + 3n + 1)^{2}')+'; इसका मूल '+K('n^{2} + 3n + 1')+'।',hint:'पहली और आखिरी, और दो बीच वाली को जोड़ी बनाओ; दोनों '+K('m = n^{2} + 3n')+' से जुड़े हैं।'}
    );
  };

  /* 88 var0: √(1+3+5+…+(2n−1)) = n */
  window.buildTrickyPatternOddSolution=function(n){
    return S(
      {steps:[
        step('Add the odd numbers','Formula: the sum of the first n odd numbers is '+K('n^{2}')+'.<br>Calculation: here that sum is '+K(n+'^{2} = '+(n*n))+'.<br>Kyun? There are exactly n odd numbers up to '+(2*n-1)+'.'),
        step('Take the square root','Calculation: '+K(RT(n*n)+' = '+n)+'.<br>Kyun? '+K(RT('n^{2}')+' = n')+'.')
      ],shortcut:'Sum of the first n odd numbers = '+K('n^{2}')+', so its root is just n.',hint:'Count how many odd numbers there are — that count is the answer.'},
      {steps:[
        step('Vishm sankhyaon ko jodo','Formula: pehli n vishm sankhya ka sum '+K('n^{2}')+' hota hai.<br>Calculation: yahan sum '+K(n+'^{2} = '+(n*n))+'.<br>Kyun? '+(2*n-1)+' tak theek n vishm sankhya hain.'),
        step('Square root lo','Calculation: '+K(RT(n*n)+' = '+n)+'.<br>Kyun? '+K(RT('n^{2}')+' = n')+'.')
      ],shortcut:'Pehli n vishm sankhya ka sum = '+K('n^{2}')+', toh root bas n.',hint:'Gino kitni vishm sankhya hain — wahi count answer hai.'},
      {steps:[
        step('विषम संख्याओं को जोड़ो','सूत्र: पहली n विषम संख्याओं का योग '+K('n^{2}')+' होता है।<br>गणना: यहाँ योग '+K(n+'^{2} = '+(n*n))+'।<br>क्यों? '+(2*n-1)+' तक ठीक n विषम संख्याएँ हैं।'),
        step('वर्गमूल लो','गणना: '+K(RT(n*n)+' = '+n)+'।<br>क्यों? '+K(RT('n^{2}')+' = n')+'।')
      ],shortcut:'पहली n विषम संख्याओं का योग = '+K('n^{2}')+', इसलिए मूल बस n।',hint:'गिनो कितनी विषम संख्याएँ हैं — वही गिनती उत्तर है।'}
    );
  };

  /* 89 base: (10d+5)² = d(d+1) | 25 */
  window.buildSpeedTrickSolution=function(d){
    var N=10*d+5, sq=N*N, p=d*(d+1);
    return S(
      {steps:[
        step('Take the tens digit','Formula: for a number ending in 5, look at the part before the 5. Here that is '+d+'.'),
        step('Multiply d by (d + 1)','Calculation: '+K(d+T+'('+d+' + 1) = '+d+T+(d+1)+' = '+p)+'.'),
        step('Attach 25 at the end','Calculation: write '+p+' and then 25 to get '+sq+', so '+K(N+'^{2} = '+sq)+'.<br>Kyun? Any number ending in 5 squares to d(d + 1) with 25 stuck on the end.')
      ],shortcut:'Number ending in 5: answer is '+K('d(d + 1)')+' followed by 25.',hint:'Tens digit is '+d+'; compute '+K(d+T+(d+1))+' then place 25 after it.'},
      {steps:[
        step('Tens digit lo','Formula: 5 par khatam hone wali number me, 5 se pehle wala hissa dekho. Yahan wo '+d+' hai.'),
        step('d ko (d + 1) se multiply karo','Calculation: '+K(d+T+'('+d+' + 1) = '+d+T+(d+1)+' = '+p)+'.'),
        step('Aakhir me 25 lagao','Calculation: '+p+' likho phir 25, '+sq+' milta hai, toh '+K(N+'^{2} = '+sq)+'.<br>Kyun? 5 par khatam hone wali har number ka square d(d + 1) ke baad 25 hota hai.')
      ],shortcut:'5 par khatam number: answer '+K('d(d + 1)')+' ke baad 25.',hint:'Tens digit '+d+'; '+K(d+T+(d+1))+' karo phir 25 lagao.'},
      {steps:[
        step('दहाई का अंक लो','सूत्र: 5 पर खत्म होने वाली संख्या में, 5 से पहले वाला भाग देखो। यहाँ वह '+d+' है।'),
        step('d को (d + 1) से गुणा करो','गणना: '+K(d+T+'('+d+' + 1) = '+d+T+(d+1)+' = '+p)+'।'),
        step('अंत में 25 लगाओ','गणना: '+p+' लिखो फिर 25, '+sq+' मिलता है, तो '+K(N+'^{2} = '+sq)+'।<br>क्यों? 5 पर खत्म होने वाली हर संख्या का वर्ग d(d + 1) के बाद 25 होता है।')
      ],shortcut:'5 पर खत्म संख्या: उत्तर '+K('d(d + 1)')+' के बाद 25।',hint:'दहाई अंक '+d+'; '+K(d+T+(d+1))+' करो फिर 25 लगाओ।'}
    );
  };

  /* 89 var0: √(perfect square) by inspection */
  window.buildSpeedTrickSqrtSolution=function(t){
    var sq=t*t, front=Math.floor(sq/100), ta=Math.floor(Math.sqrt(front)), L=sq%10, uu=t%10;
    var cand=[]; for(var u=0;u<=9;u++){ if((u*u)%10===L) cand.push(u); }
    function blk(lang){
      var join = lang==='en' ? ' or ' : (lang==='hing' ? ' ya ' : ' या ');
      var candStr = cand.join(join);
      if(lang==='en') return {steps:[
        step('Find the tens digit','Formula: ignore the last two digits of '+sq+', leaving '+front+'. The biggest square not over '+front+' is '+K(ta+'^{2} = '+(ta*ta))+', so the tens digit is '+ta+'.'),
        step('Find the units digit','Formula: '+sq+' ends in '+L+'. A square ends in '+L+' only when its root ends in '+candStr+'.<br>Calculation: the one that squares back to '+sq+' is '+uu+'.'),
        step('Put them together','Calculation: '+K(RT(sq)+' = '+t)+'.')
      ],shortcut:'Tens digit from the front part, units digit from the last digit — combine them.',hint:'Bracket it: '+ta+'0 and '+(ta+1)+'0 square to '+(ta*ta*100)+' and '+((ta+1)*(ta+1)*100)+', so the answer is in the '+ta+'0s.'};
      if(lang==='hing') return {steps:[
        step('Tens digit nikaalo','Formula: '+sq+' ke aakhri do digit chhodo, '+front+' bachta hai. '+front+' se bada na ho aisa sabse bada square '+K(ta+'^{2} = '+(ta*ta))+' hai, toh tens digit '+ta+'.'),
        step('Units digit nikaalo','Formula: '+sq+' '+L+' par khatam hota hai. Square '+L+' par tabhi khatam hota hai jab root '+candStr+' par khatam ho.<br>Calculation: jo square karke '+sq+' deta hai wo '+uu+' hai.'),
        step('Dono ko jodo','Calculation: '+K(RT(sq)+' = '+t)+'.')
      ],shortcut:'Front part se tens, aakhri digit se units — dono ko jodo.',hint:'Bracket karo: '+ta+'0 aur '+(ta+1)+'0 ka square '+(ta*ta*100)+' aur '+((ta+1)*(ta+1)*100)+', toh answer '+ta+'0 ke aas-paas.'};
      return {steps:[
        step('दहाई अंक निकालो','सूत्र: '+sq+' के आखिरी दो अंक छोड़ो, '+front+' बचता है। '+front+' से बड़ा न हो ऐसा सबसे बड़ा वर्ग '+K(ta+'^{2} = '+(ta*ta))+' है, तो दहाई अंक '+ta+'।'),
        step('इकाई अंक निकालो','सूत्र: '+sq+' '+L+' पर खत्म होता है। वर्ग '+L+' पर तभी खत्म होता है जब मूल '+candStr+' पर खत्म हो।<br>गणना: जो वर्ग करके '+sq+' देता है वह '+uu+' है।'),
        step('दोनों को जोड़ो','गणना: '+K(RT(sq)+' = '+t)+'।')
      ],shortcut:'Front भाग से दहाई, आखिरी अंक से इकाई — दोनों को जोड़ो।',hint:'Bracket करो: '+ta+'0 और '+(ta+1)+'0 का वर्ग '+(ta*ta*100)+' और '+((ta+1)*(ta+1)*100)+', तो उत्तर '+ta+'0 के आस-पास।'};
    }
    return S(blk('en'),blk('hing'),blk('hi'));
  };
})();
