/* tier12 solution builders — compare_sq (T61): compare square-root values */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,RT=SB.RT,T=SB.T,step=SB.step,S=SB.S;
  var B=SB.B, GT=B+'gt', LT=B+'lt';

  window.buildCompareSqSolution=function(a,b){
    var hi=a>b?a:b, lo=a>b?b:a;
    function gen(L){
      return {steps:[
        step(L.tConcept, L.con),
        step(L.tDo, L.doa+K(RT(a))+L.doMid+K(RT(b))+L.dob+'<br>'+L.calc+': '+K(hi+' '+GT+' '+lo)+L.so+K(RT(hi))+L.big)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tConcept:'How to compare square roots',con:'For positive numbers, a bigger number inside the root gives a bigger root. So we just compare the numbers sitting under the roots.',tDo:'Compare the numbers inside',doa:'Compare ',doMid:' and ',dob:'. Look only at what is under each root.',calc:'Calculation',so:', so ',big:' is greater.',sc:'Bigger number inside = bigger root. No need to find decimals — just compare the radicands.',h:'Forget the root sign for a moment and compare the two numbers inside.'});
    var hing=gen({tConcept:'Square root kaise compare kare',con:'Positive numbers ke liye, root ke andar bada number to root bhi bada. To bas root ke neeche wale numbers compare karo.',tDo:'Andar wale numbers compare karo',doa:'Compare karo ',doMid:' aur ',dob:'. Sirf har root ke neeche dekho.',calc:'Calculation',so:', isliye ',big:' bada hai.',sc:'Andar bada number = bada root. Decimal nikalne ki zaroorat nahi — bas radicands compare karo.',h:'Thodi der ke liye root bhool jao aur do andar wale numbers compare karo.'});
    var hi=gen({tConcept:'वर्गमूल कैसे तुलना करें',con:'धनात्मक संख्याओं के लिए, मूल के अंदर बड़ा नंबर तो मूल भी बड़ा। तो बस मूल के नीचे वाले नंबर की तुलना करो।',tDo:'अंदर वाले नंबर की तुलना करो',doa:'तुलना करो ',doMid:' और ',dob:'। सिर्फ हर मूल के नीचे देखो।',calc:'गणना',so:', इसलिए ',big:' बड़ा है।',sc:'अंदर बड़ा नंबर = बड़ा मूल। दशमलव निकालने की जरूरत नहीं — बस अंदर के नंबर compare करो।',h:'थोड़ी देर के लिए मूल का चिन्ह भूल जाओ और दो अंदर वाले नंबर की तुलना करो।'});
    return S(en,hing,hi);
  };

  window.buildCompareSqGreatestSolution=function(arr){
    var mx=Math.max.apply(null,arr);
    var inside=arr.join(', ');
    var roots=arr.map(function(n){return K(RT(n));}).join(', ');
    function gen(L){
      return {steps:[
        step(L.tConcept, L.con),
        step(L.tDo, L.doa+roots+L.dob+'<br>'+L.calc+': '+L.numa+inside+L.numb+K(''+mx)+L.so+K(RT(mx))+L.big)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tConcept:'Compare by the number inside',con:'All of these are square roots, so the one with the largest number inside is the largest root.',tDo:'Look at the roots',doa:'The roots are ',dob:'. Compare only the numbers under them.',calc:'Calculation',numa:'Numbers inside: ',numb:'. The largest is ',so:', so ',big:' is the greatest.',sc:'Largest number inside wins — no decimals needed.',h:'Which root has the biggest number underneath it?'});
    var hing=gen({tConcept:'Andar wale number se compare karo',con:'Ye sab square root hai, to jiske andar sabse bada number hai wahi sabse bada root hai.',tDo:'Roots dekho',doa:'Roots hai ',dob:'. Sirf unke andar wale numbers compare karo.',calc:'Calculation',numa:'Andar ke numbers: ',numb:'. Sabse bada hai ',so:', isliye ',big:' sabse bada hai.',sc:'Andar sabse bada number jeetta hai — decimal ki zaroorat nahi.',h:'Kis root ke neeche sabse bada number hai?'});
    var hi=gen({tConcept:'अंदर वाले नंबर से तुलना करो',con:'ये सभी वर्गमूल हैं, तो जिसके अंदर सबसे बड़ा नंबर है वही सबसे बड़ा मूल है।',tDo:'मूल देखो',doa:'मूल हैं ',dob:'। सिर्फ उनके अंदर वाले नंबर की तुलना करो।',calc:'गणना',numa:'अंदर के नंबर: ',numb:'। सबसे बड़ा है ',so:', इसलिए ',big:' सबसे बड़ा है।',sc:'अंदर सबसे बड़ा नंबर जीतता है — दशमलव की जरूरत नहीं।',h:'किस मूल के नीचे सबसे बड़ा नंबर है?'});
    return S(en,hing,hi);
  };

  window.buildCompareSqSmallestSolution=function(arr){
    var mn=Math.min.apply(null,arr);
    var inside=arr.join(', ');
    var roots=arr.map(function(n){return K(RT(n));}).join(', ');
    function gen(L){
      return {steps:[
        step(L.tConcept, L.con),
        step(L.tDo, L.doa+roots+L.dob+'<br>'+L.calc+': '+L.numa+inside+L.numb+K(''+mn)+L.so+K(RT(mn))+L.small)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tConcept:'Compare by the number inside',con:'These are all square roots, so the one with the smallest number inside is the smallest root.',tDo:'Look at the roots',doa:'The roots are ',dob:'. Compare only the numbers under them.',calc:'Calculation',numa:'Numbers inside: ',numb:'. The smallest is ',so:', so ',small:' is the smallest.',sc:'Smallest number inside = smallest root.',h:'Which root has the smallest number underneath it?'});
    var hing=gen({tConcept:'Andar wale number se compare karo',con:'Ye sab square root hai, to jiske andar sabse chhota number hai wahi sabse chhota root hai.',tDo:'Roots dekho',doa:'Roots hai ',dob:'. Sirf unke andar wale numbers compare karo.',calc:'Calculation',numa:'Andar ke numbers: ',numb:'. Sabse chhota hai ',so:', isliye ',small:' sabse chhota hai.',sc:'Andar sabse chhota number = sabse chhota root.',h:'Kis root ke neeche sabse chhota number hai?'});
    var hi=gen({tConcept:'अंदर वाले नंबर से तुलना करो',con:'ये सभी वर्गमूल हैं, तो जिसके अंदर सबसे छोटा नंबर है वही सबसे छोटा मूल है।',tDo:'मूल देखो',doa:'मूल हैं ',dob:'। सिर्फ उनके अंदर वाले नंबर की तुलना करो।',calc:'गणना',numa:'अंदर के नंबर: ',numb:'। सबसे छोटा है ',so:', इसलिए ',small:' सबसे छोटा है।',sc:'अंदर सबसे छोटा नंबर = सबसे छोटा मूल।',h:'किस मूल के नीचे सबसे छोटा नंबर है?'});
    return S(en,hing,hi);
  };

  window.buildCompareSqSymbolSolution=function(a,k,sym){
    var sk = sym==='>'?GT:(sym==='<'?LT:'=');
    var sq=k*k;
    function gen(L){
      return {steps:[
        step(L.tWrite, L.wa+K(''+k)+L.wb+K(k+' = '+RT(sq))),
        step(L.tCmp, L.ca+K(RT(a))+L.cmid+K(RT(sq))+L.cb+'<br>'+L.calc+': '+K(a+' '+sk+' '+sq)+L.so+K(RT(a)+' '+sk+' '+k))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tWrite:'Turn the whole number into a root',wa:'Write ',wb:' as a square root: ',tCmp:'Compare the two roots',ca:'Now compare ',cmid:' and ',cb:'. Just compare the numbers inside.',calc:'Calculation',so:', so ',sc:'To compare √a with a whole number k, compare a with k×k.',h:'Rewrite k as √(k×k), then compare the numbers under the roots.'});
    var hing=gen({tWrite:'Whole number ko root banao',wa:'Likho ',wb:' ko square root jaise: ',tCmp:'Dono roots compare karo',ca:'Ab compare karo ',cmid:' aur ',cb:'. Bas andar wale numbers compare karo.',calc:'Calculation',so:', isliye ',sc:'√a ko whole number k se compare karne ke liye a ko k×k se compare karo.',h:'k ko √(k×k) likho, fir root ke andar wale numbers compare karo.'});
    var hi=gen({tWrite:'पूर्ण संख्या को मूल बनाओ',wa:'लिखो ',wb:' को वर्गमूल जैसे: ',tCmp:'दोनों मूल की तुलना करो',ca:'अब तुलना करो ',cmid:' और ',cb:'। बस अंदर वाले नंबर की तुलना करो।',calc:'गणना',so:', इसलिए ',sc:'√a को पूर्ण संख्या k से तुलना करने के लिए a को k×k से तुलना करो।',h:'k को √(k×k) लिखो, फिर मूल के अंदर वाले नंबर की तुलना करो।'});
    return S(en,hing,hi);
  };

  window.buildCompareSqCoeffSolution=function(c,a,b,valA){
    var hiExpr=valA>b?K(c+RT(a)):K(RT(b)); var cmp=valA>b?GT:LT;
    function gen(L){
      return {steps:[
        step(L.tInside, L.ia+K(c+RT(a))+L.ib+'<br>'+L.calc+': '+K(c+RT(a)+' = '+RT(c+'^{2}'+T+a)+' = '+RT(valA))),
        step(L.tCmp, L.ca+K(RT(valA))+L.cmid+K(RT(b))+L.cb+'<br>'+L.calc+': '+K(valA+' '+cmp+' '+b)+L.so+hiExpr+L.big)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tInside:'Bring the coefficient inside the root',ia:'Turn ',ib:' into one square root by squaring the front number and multiplying it inside.',calc:'Calculation',tCmp:'Compare the two roots',ca:'Now compare ',cmid:' and ',cb:'. Compare the numbers inside.',so:', so ',big:' is greater.',sc:'c√a = √(c²×a). Pull the coefficient inside, then just compare radicands.',h:'Square the number in front and multiply it under the root, then compare.'});
    var hing=gen({tInside:'Coefficient ko root ke andar lao',ia:'Badlo ',ib:' ko ek hi square root me — aage wale number ko square karke andar multiply karo.',calc:'Calculation',tCmp:'Dono roots compare karo',ca:'Ab compare karo ',cmid:' aur ',cb:'. Andar wale numbers compare karo.',so:', isliye ',big:' bada hai.',sc:'c√a = √(c²×a). Coefficient ko andar le jao, fir radicands compare karo.',h:'Aage wale number ko square karke root ke andar multiply karo, fir compare karo.'});
    var hi=gen({tInside:'गुणांक को मूल के अंदर लाओ',ia:'बदलो ',ib:' को एक ही वर्गमूल में — आगे वाले नंबर को वर्ग करके अंदर गुणा करो।',calc:'गणना',tCmp:'दोनों मूल की तुलना करो',ca:'अब तुलना करो ',cmid:' और ',cb:'। अंदर वाले नंबर की तुलना करो।',so:', इसलिए ',big:' बड़ा है।',sc:'c√a = √(c²×a)। गुणांक को अंदर ले जाओ, फिर radicands की तुलना करो।',h:'आगे वाले नंबर को वर्ग करके मूल के अंदर गुणा करो, फिर तुलना करो।'});
    return S(en,hing,hi);
  };

  window.buildCompareSqTwoCoeffSolution=function(c1,a1,c2,a2,v1,v2){
    var hiExpr=v1>v2?K(c1+RT(a1)):K(c2+RT(a2)); var cmp=v1>v2?GT:LT;
    function gen(L){
      return {steps:[
        step(L.tInside, L.ia+'<br>'+L.calc+': '+K(c1+RT(a1)+' = '+RT(c1+'^{2}'+T+a1)+' = '+RT(v1))+'<br>'+L.calc+': '+K(c2+RT(a2)+' = '+RT(c2+'^{2}'+T+a2)+' = '+RT(v2))),
        step(L.tCmp, L.ca+K(RT(v1))+L.cmid+K(RT(v2))+L.cb+'<br>'+L.calc+': '+K(v1+' '+cmp+' '+v2)+L.so+hiExpr+L.big)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tInside:'Bring both coefficients inside their roots',ia:'Square each front number and multiply it inside its own root, so both become single square roots.',calc:'Calculation',tCmp:'Compare the two roots',ca:'Now compare ',cmid:' and ',cb:'. Compare the numbers inside.',so:', so ',big:' is greater.',sc:'c√a = √(c²×a). Convert both to plain roots, then compare radicands.',h:'Make both look like √(something), then compare the numbers inside.'});
    var hing=gen({tInside:'Dono coefficients ko apne root ke andar lao',ia:'Har aage wale number ko square karke apne hi root ke andar multiply karo, taaki dono ek single square root ban jaye.',calc:'Calculation',tCmp:'Dono roots compare karo',ca:'Ab compare karo ',cmid:' aur ',cb:'. Andar wale numbers compare karo.',so:', isliye ',big:' bada hai.',sc:'c√a = √(c²×a). Dono ko plain root banao, fir radicands compare karo.',h:'Dono ko √(kuch) jaisa banao, fir andar wale numbers compare karo.'});
    var hi=gen({tInside:'दोनों गुणांकों को अपने मूल के अंदर लाओ',ia:'हर आगे वाले नंबर को वर्ग करके अपने ही मूल के अंदर गुणा करो, ताकि दोनों एक single वर्गमूल बन जाएं।',calc:'गणना',tCmp:'दोनों मूल की तुलना करो',ca:'अब तुलना करो ',cmid:' और ',cb:'। अंदर वाले नंबर की तुलना करो।',so:', इसलिए ',big:' बड़ा है।',sc:'c√a = √(c²×a)। दोनों को plain root बनाओ, फिर radicands की तुलना करो।',h:'दोनों को √(कुछ) जैसा बनाओ, फिर अंदर वाले नंबर की तुलना करो।'});
    return S(en,hing,hi);
  };
})();
