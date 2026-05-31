/* tier_grad batch4B — alg_identity (T84) — x = √a + √(a-1) */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,RT=SB.RT,FR=SB.FR,step=SB.step,S=SB.S;

  /* base: x = √a + √(a-1)  =>  x + 1/x = 2√a */
  window.buildAlgIdentitySolution=function(a){
    var b=a-1;
    return S(
      {steps:[
        step('Rationalize 1/x','Formula: multiply top and bottom of '+K(FR(1,'x'))+' by '+K(RT(a)+' - '+RT(b))+'.<br>Calculation: the bottom becomes '+K('('+RT(a)+')^{2} - ('+RT(b)+')^{2} = '+a+' - '+b+' = 1')+'.<br>Kyun? '+K('(p+q)(p-q) = p^{2} - q^{2}')+' clears the roots from the denominator.'),
        step('Write 1/x cleanly','Calculation: since the bottom is 1, '+K(FR(1,'x')+' = '+RT(a)+' - '+RT(b))+'.'),
        step('Add x and 1/x','Formula: '+K('x + '+FR(1,'x'))+'.<br>Calculation: '+K('('+RT(a)+' + '+RT(b)+') + ('+RT(a)+' - '+RT(b)+') = 2'+RT(a))+'.<br>Kyun? The '+K(RT(b))+' parts cancel, leaving twice '+K(RT(a))+'.')
      ],shortcut:'If '+K('x = '+RT('a')+' + '+RT('a-1'))+', then '+K(FR(1,'x')+' = '+RT('a')+' - '+RT('a-1'))+', and they add to '+K('2'+RT('a'))+'.',hint:'Conjugate trick: '+K('('+RT('a')+' + '+RT('a-1')+')('+RT('a')+' - '+RT('a-1')+') = 1')+'.'},
      {steps:[
        step('1/x ko rationalize karo','Formula: '+K(FR(1,'x'))+' ke upar aur neeche '+K(RT(a)+' - '+RT(b))+' se multiply karo.<br>Calculation: neeche ban jata hai '+K('('+RT(a)+')^{2} - ('+RT(b)+')^{2} = '+a+' - '+b+' = 1')+'.<br>Kyun? '+K('(p+q)(p-q) = p^{2} - q^{2}')+' se denominator ke roots saaf ho jate hain.'),
        step('1/x saaf likho','Calculation: neeche 1 hai, isliye '+K(FR(1,'x')+' = '+RT(a)+' - '+RT(b))+'.'),
        step('x aur 1/x jodo','Formula: '+K('x + '+FR(1,'x'))+'.<br>Calculation: '+K('('+RT(a)+' + '+RT(b)+') + ('+RT(a)+' - '+RT(b)+') = 2'+RT(a))+'.<br>Kyun? '+K(RT(b))+' wale parts cancel ho jate hain, '+K(RT(a))+' ka do guna bachta hai.')
      ],shortcut:'Agar '+K('x = '+RT('a')+' + '+RT('a-1'))+', to '+K(FR(1,'x')+' = '+RT('a')+' - '+RT('a-1'))+', aur sum '+K('2'+RT('a'))+' hota hai.',hint:'Conjugate trick: '+K('('+RT('a')+' + '+RT('a-1')+')('+RT('a')+' - '+RT('a-1')+') = 1')+'.'},
      {steps:[
        step('1/x को रेशनलाइज़ करो','सूत्र: '+K(FR(1,'x'))+' के ऊपर और नीचे '+K(RT(a)+' - '+RT(b))+' से गुणा करो।<br>गणना: नीचे बन जाता है '+K('('+RT(a)+')^{2} - ('+RT(b)+')^{2} = '+a+' - '+b+' = 1')+'।<br>क्यों? '+K('(p+q)(p-q) = p^{2} - q^{2}')+' से हर (denominator) के मूल साफ़ हो जाते हैं।'),
        step('1/x साफ़ लिखो','गणना: नीचे 1 है, इसलिए '+K(FR(1,'x')+' = '+RT(a)+' - '+RT(b))+'।'),
        step('x और 1/x जोड़ो','सूत्र: '+K('x + '+FR(1,'x'))+'।<br>गणना: '+K('('+RT(a)+' + '+RT(b)+') + ('+RT(a)+' - '+RT(b)+') = 2'+RT(a))+'।<br>क्यों? '+K(RT(b))+' वाले भाग कट जाते हैं, '+K(RT(a))+' का दोगुना बचता है।')
      ],shortcut:'यदि '+K('x = '+RT('a')+' + '+RT('a-1'))+', तो '+K(FR(1,'x')+' = '+RT('a')+' - '+RT('a-1'))+', और योग '+K('2'+RT('a'))+' होता है।',hint:'संयुग्मी (conjugate) तरकीब: '+K('('+RT('a')+' + '+RT('a-1')+')('+RT('a')+' - '+RT('a-1')+') = 1')+'।'}
    );
  };

  /* var0: x = √a + √(a-1)  =>  1/x = √a - √(a-1) */
  window.buildAlgIdentityInvSolution=function(a){
    var b=a-1;
    return S(
      {steps:[
        step('Multiply by the conjugate','Formula: multiply top and bottom of '+K(FR(1,'x'))+' by '+K(RT(a)+' - '+RT(b))+'.<br>Kyun? This pairs '+K(RT(a)+' + '+RT(b))+' with its conjugate to remove the roots from the bottom.'),
        step('Simplify the bottom','Calculation: '+K('('+RT(a)+')^{2} - ('+RT(b)+')^{2} = '+a+' - '+b+' = 1')+'.'),
        step('Read off 1/x','Calculation: dividing by 1 leaves '+K(FR(1,'x')+' = '+RT(a)+' - '+RT(b))+'.')
      ],shortcut:K(FR(1,RT('a')+' + '+RT('a-1'))+' = '+RT('a')+' - '+RT('a-1'))+' because the denominator becomes 1.',hint:'Multiply top and bottom by '+K(RT('a')+' - '+RT('a-1'))+'; the bottom collapses to 1.'},
      {steps:[
        step('Conjugate se multiply karo','Formula: '+K(FR(1,'x'))+' ke upar-neeche '+K(RT(a)+' - '+RT(b))+' se multiply karo.<br>Kyun? Isse '+K(RT(a)+' + '+RT(b))+' apne conjugate se mil jata hai aur neeche ke roots hat jate hain.'),
        step('Neeche simplify karo','Calculation: '+K('('+RT(a)+')^{2} - ('+RT(b)+')^{2} = '+a+' - '+b+' = 1')+'.'),
        step('1/x padho','Calculation: 1 se divide karne par '+K(FR(1,'x')+' = '+RT(a)+' - '+RT(b))+'.')
      ],shortcut:K(FR(1,RT('a')+' + '+RT('a-1'))+' = '+RT('a')+' - '+RT('a-1'))+' kyunki denominator 1 ban jata hai.',hint:'Upar-neeche '+K(RT('a')+' - '+RT('a-1'))+' se multiply karo; neeche 1 reh jata hai.'},
      {steps:[
        step('संयुग्मी से गुणा करो','सूत्र: '+K(FR(1,'x'))+' के ऊपर-नीचे '+K(RT(a)+' - '+RT(b))+' से गुणा करो।<br>क्यों? इससे '+K(RT(a)+' + '+RT(b))+' अपने संयुग्मी से मिलकर नीचे के मूल हटा देता है।'),
        step('नीचे सरल करो','गणना: '+K('('+RT(a)+')^{2} - ('+RT(b)+')^{2} = '+a+' - '+b+' = 1')+'।'),
        step('1/x पढ़ो','गणना: 1 से भाग करने पर '+K(FR(1,'x')+' = '+RT(a)+' - '+RT(b))+'।')
      ],shortcut:K(FR(1,RT('a')+' + '+RT('a-1'))+' = '+RT('a')+' - '+RT('a-1'))+' क्योंकि हर 1 बन जाता है।',hint:'ऊपर-नीचे '+K(RT('a')+' - '+RT('a-1'))+' से गुणा करो; नीचे 1 रह जाता है।'}
    );
  };
})();
