/* tier_grad batch5B — adv_algebra (T87) */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,RT=SB.RT,FR=SB.FR,T=SB.T,step=SB.step,S=SB.S;

  /* base: √x + 1/√x = k  =>  x + 1/x = k² - 2 */
  window.buildAdvAlgebraSolution=function(k){
    var ans=k*k-2;
    return S(
      {steps:[
        step('Square both sides','Formula: square '+K(RT('x')+' + '+FR(1,RT('x'))+' = '+k)+'.<br>Calculation: '+K('x + 2 + '+FR(1,'x')+' = '+(k*k))+'.<br>Kyun? The cross term is '+K('2'+T+RT('x')+T+FR(1,RT('x'))+' = 2')+'.'),
        step('Move the 2 across','Formula: subtract 2 from both sides.<br>Calculation: '+K('x + '+FR(1,'x')+' = '+(k*k)+' - 2 = '+ans)+'.')
      ],shortcut:K('('+RT('x')+' + '+FR(1,RT('x'))+')^{2} = x + '+FR(1,'x')+' + 2')+', so '+K('x + '+FR(1,'x')+' = k^{2} - 2')+'.',hint:'Square the given equation; the middle term always equals 2.'},
      {steps:[
        step('Dono taraf square karo','Formula: '+K(RT('x')+' + '+FR(1,RT('x'))+' = '+k)+' ko square karo.<br>Calculation: '+K('x + 2 + '+FR(1,'x')+' = '+(k*k))+'.<br>Kyun? Cross term '+K('2'+T+RT('x')+T+FR(1,RT('x'))+' = 2')+' hota hai.'),
        step('2 ko paar bhejo','Formula: dono taraf se 2 ghatao.<br>Calculation: '+K('x + '+FR(1,'x')+' = '+(k*k)+' - 2 = '+ans)+'.')
      ],shortcut:K('('+RT('x')+' + '+FR(1,RT('x'))+')^{2} = x + '+FR(1,'x')+' + 2')+', toh '+K('x + '+FR(1,'x')+' = k^{2} - 2')+'.',hint:'Di gayi equation ko square karo; beech ka term hamesha 2 hota hai.'},
      {steps:[
        step('दोनों ओर वर्ग करो','सूत्र: '+K(RT('x')+' + '+FR(1,RT('x'))+' = '+k)+' का वर्ग करो।<br>गणना: '+K('x + 2 + '+FR(1,'x')+' = '+(k*k))+'।<br>क्यों? मध्य पद '+K('2'+T+RT('x')+T+FR(1,RT('x'))+' = 2')+' होता है।'),
        step('2 को दूसरी ओर ले जाओ','सूत्र: दोनों ओर से 2 घटाओ।<br>गणना: '+K('x + '+FR(1,'x')+' = '+(k*k)+' - 2 = '+ans)+'।')
      ],shortcut:K('('+RT('x')+' + '+FR(1,RT('x'))+')^{2} = x + '+FR(1,'x')+' + 2')+', इसलिए '+K('x + '+FR(1,'x')+' = k^{2} - 2')+'।',hint:'दी गई समीकरण का वर्ग करो; बीच का पद हमेशा 2 होता है।'}
    );
  };

  /* var0: x - 1/x = k  =>  x² + 1/x² = k² + 2 */
  window.buildAdvAlgebraSubSolution=function(k){
    var ans=k*k+2;
    return S(
      {steps:[
        step('Square both sides','Formula: square '+K('x - '+FR(1,'x')+' = '+k)+'.<br>Calculation: '+K('x^{2} - 2 + '+FR(1,'x^{2}')+' = '+(k*k))+'.<br>Kyun? The cross term is '+K('-2'+T+'x'+T+FR(1,'x')+' = -2')+'.'),
        step('Add 2 across','Formula: add 2 to both sides.<br>Calculation: '+K('x^{2} + '+FR(1,'x^{2}')+' = '+(k*k)+' + 2 = '+ans)+'.')
      ],shortcut:K('x^{2} + '+FR(1,'x^{2}')+' = (x - '+FR(1,'x')+')^{2} + 2')+'.',hint:'Square it; the cross term is '+K('-2')+', so add 2 back.'},
      {steps:[
        step('Dono taraf square karo','Formula: '+K('x - '+FR(1,'x')+' = '+k)+' ko square karo.<br>Calculation: '+K('x^{2} - 2 + '+FR(1,'x^{2}')+' = '+(k*k))+'.<br>Kyun? Cross term '+K('-2'+T+'x'+T+FR(1,'x')+' = -2')+' hota hai.'),
        step('2 jodo','Formula: dono taraf 2 jodo.<br>Calculation: '+K('x^{2} + '+FR(1,'x^{2}')+' = '+(k*k)+' + 2 = '+ans)+'.')
      ],shortcut:K('x^{2} + '+FR(1,'x^{2}')+' = (x - '+FR(1,'x')+')^{2} + 2')+'.',hint:'Square karo; cross term '+K('-2')+' hai, isliye 2 wapas jodo.'},
      {steps:[
        step('दोनों ओर वर्ग करो','सूत्र: '+K('x - '+FR(1,'x')+' = '+k)+' का वर्ग करो।<br>गणना: '+K('x^{2} - 2 + '+FR(1,'x^{2}')+' = '+(k*k))+'।<br>क्यों? मध्य पद '+K('-2'+T+'x'+T+FR(1,'x')+' = -2')+' होता है।'),
        step('2 जोड़ो','सूत्र: दोनों ओर 2 जोड़ो।<br>गणना: '+K('x^{2} + '+FR(1,'x^{2}')+' = '+(k*k)+' + 2 = '+ans)+'।')
      ],shortcut:K('x^{2} + '+FR(1,'x^{2}')+' = (x - '+FR(1,'x')+')^{2} + 2')+'।',hint:'वर्ग करो; मध्य पद '+K('-2')+' है, इसलिए 2 वापस जोड़ो।'}
    );
  };
})();
