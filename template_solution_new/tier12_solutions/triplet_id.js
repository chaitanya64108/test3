/* tier12 solution builders — triplet_id (T72) */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,RT=SB.RT,POW=SB.POW,T=SB.T,step=SB.step,S=SB.S;

  window.buildTripletNotSolution=function(arr){
    var s=arr.slice().sort(function(x,y){return x-y;});
    var a=s[0],b=s[1],c=s[2]; var lhs=a*a+b*b, rhs=c*c;
    function gen(L){
      return {steps:[
        step(L.t1, L.b1),
        step(L.t2, L.calc+': '+K(POW(a,2)+' + '+POW(b,2)+' = '+(a*a)+' + '+(b*b)+' = '+lhs)+'<br>'+L.calc+': '+K(POW(c,2)+' = '+rhs)),
        step(L.t3, L.b3a+lhs+L.neq+rhs+L.b3b)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Rule for a Pythagorean triplet',b1:'Three numbers (a, b, c) form a Pythagorean triplet only if a² + b² = c², where c is the largest number.',calc:'Calculation',t2:'Check the two smaller numbers against the largest',t3:'Conclusion',b3a:'Since ',neq:' ≠ ',b3b:', these numbers do NOT form a Pythagorean triplet.',sc:'Square the two smaller numbers and add; if the total ≠ (largest)², it is not a triplet.',h:'Does a² + b² equal c² (c = largest)?'});
    var hing=gen({t1:'Pythagorean triplet ka rule',b1:'Teen numbers (a, b, c) tabhi Pythagorean triplet hote hain jab a² + b² = c², jahan c sabse bada ho.',calc:'Calculation',t2:'Do chote numbers ko sabse bade se check karo',t3:'Nishkarsh',b3a:'Kyunki ',neq:' ≠ ',b3b:', ye numbers Pythagorean triplet NAHI bante.',sc:'Do chote numbers ko square karke jodo; agar total ≠ (sabse bada)², to triplet nahi.',h:'Kya a² + b² = c² (c = sabse bada)?'});
    var hi=gen({t1:'पाइथागोरस त्रिक का नियम',b1:'तीन संख्याएँ (a, b, c) तभी पाइथागोरस त्रिक बनती हैं जब a² + b² = c² हो, जहाँ c सबसे बड़ी हो।',calc:'गणना',t2:'दो छोटी संख्याओं को सबसे बड़ी से जाँचो',t3:'निष्कर्ष',b3a:'चूँकि ',neq:' ≠ ',b3b:', ये संख्याएँ पाइथागोरस त्रिक नहीं बनतीं।',sc:'दो छोटी संख्याओं को वर्ग करके जोड़ो; यदि योग ≠ (सबसे बड़ी)², तो त्रिक नहीं।',h:'क्या a² + b² = c² (c = सबसे बड़ी)?'});
    return S(en,hing,hi);
  };

  window.buildTripletIsSolution=function(arr){
    var s=arr.slice().sort(function(x,y){return x-y;});
    var a=s[0],b=s[1],c=s[2]; var lhs=a*a+b*b, rhs=c*c;
    function gen(L){
      return {steps:[
        step(L.t1, L.b1),
        step(L.t2, L.calc+': '+K(POW(a,2)+' + '+POW(b,2)+' = '+(a*a)+' + '+(b*b)+' = '+lhs)+'<br>'+L.calc+': '+K(POW(c,2)+' = '+rhs)),
        step(L.t3, L.b3a+lhs+L.eq+rhs+L.b3b)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Rule for a Pythagorean triplet',b1:'Three numbers (a, b, c) form a Pythagorean triplet if a² + b² = c², where c is the largest number.',calc:'Calculation',t2:'Verify the condition',t3:'Conclusion',b3a:'Since ',eq:' = ',b3b:', these numbers DO form a Pythagorean triplet.',sc:'If (smaller)² + (smaller)² = (largest)², it is a triplet.',h:'Check whether a² + b² = c².'});
    var hing=gen({t1:'Pythagorean triplet ka rule',b1:'Teen numbers (a, b, c) Pythagorean triplet hote hain jab a² + b² = c², jahan c sabse bada ho.',calc:'Calculation',t2:'Condition verify karo',t3:'Nishkarsh',b3a:'Kyunki ',eq:' = ',b3b:', ye numbers Pythagorean triplet BANTE hain.',sc:'Agar (chota)² + (chota)² = (sabse bada)², to triplet hai.',h:'Check karo ki a² + b² = c².'});
    var hi=gen({t1:'पाइथागोरस त्रिक का नियम',b1:'तीन संख्याएँ (a, b, c) पाइथागोरस त्रिक बनती हैं जब a² + b² = c² हो, जहाँ c सबसे बड़ी हो।',calc:'गणना',t2:'शर्त की जाँच करो',t3:'निष्कर्ष',b3a:'चूँकि ',eq:' = ',b3b:', ये संख्याएँ पाइथागोरस त्रिक बनती हैं।',sc:'यदि (छोटी)² + (छोटी)² = (सबसे बड़ी)², तो त्रिक है।',h:'जाँचो कि a² + b² = c²।'});
    return S(en,hing,hi);
  };

  window.buildTripletHypSolution=function(lo,hi,c){
    var sum=lo*lo+hi*hi;
    function gen(L){
      return {steps:[
        step(L.t1, L.b1),
        step(L.t2, L.calc+': '+K('c^{2} = '+POW(lo,2)+' + '+POW(hi,2)+' = '+(lo*lo)+' + '+(hi*hi)+' = '+sum)),
        step(L.t3, L.calc+': '+K('c = '+RT(sum)+' = '+c))
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'Use the Pythagoras theorem',b1:'In a right triangle, (hypotenuse)² = (leg)² + (leg)².',calc:'Calculation',t2:'Add the squares of the two legs',t3:'Take the square root',sc:'Hypotenuse = √(leg² + leg²).',h:'Add the squares of the two legs, then take √.'});
    var hing=gen({t1:'Pythagoras theorem use karo',b1:'Samkon tribhuj mein, (karna)² = (bhuja)² + (bhuja)².',calc:'Calculation',t2:'Dono bhujaon ke square jodo',t3:'Square root lo',sc:'Karna = √(bhuja² + bhuja²).',h:'Dono bhujaon ke square jodo, fir √ lo.'});
    var hi=gen({t1:'पाइथागोरस प्रमेय का उपयोग करो',b1:'समकोण त्रिभुज में, (कर्ण)² = (भुजा)² + (भुजा)²।',calc:'गणना',t2:'दोनों भुजाओं के वर्ग जोड़ो',t3:'वर्गमूल लो',sc:'कर्ण = √(भुजा² + भुजा²)।',h:'दोनों भुजाओं के वर्ग जोड़ो, फिर √ लो।'});
    return S(en,hing,hi);
  };

  window.buildTripletMultipleSolution=function(base, k){
    var a=base[0]*k,b=base[1]*k,c=base[2]*k; var lhs=a*a+b*b;
    function gen(L){
      return {steps:[
        step(L.t1, L.b1),
        step(L.t2, L.calc+': '+K(base[0]+T+k+' = '+a)+', '+K(base[1]+T+k+' = '+b)+', '+K(base[2]+T+k+' = '+c)),
        step(L.t3, L.calc+': '+K(POW(a,2)+' + '+POW(b,2)+' = '+lhs+' = '+POW(c,2))+'<br>'+L.b3)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({t1:'A multiple of a triplet is also a triplet',b1:'('+base.join(', ')+') is a known Pythagorean triplet. Multiplying every term by the same number keeps it a triplet.',calc:'Calculation',t2:'Multiply each term by '+k,t3:'Verify',b3:'The condition a² + b² = c² holds, so this is a valid Pythagorean triplet.',sc:'Any whole-number multiple of a known triplet is also a triplet.',h:'Is it a known triplet multiplied by a common factor?'});
    var hing=gen({t1:'Triplet ka multiple bhi triplet hota hai',b1:'('+base.join(', ')+') ek known Pythagorean triplet hai. Har term ko same number se multiply karne par bhi triplet rehta hai.',calc:'Calculation',t2:'Har term ko '+k+' se multiply karo',t3:'Verify karo',b3:'Shart a² + b² = c² sahi hai, isliye ye valid Pythagorean triplet hai.',sc:'Kisi known triplet ka whole-number multiple bhi triplet hota hai.',h:'Kya ye kisi known triplet ka common factor se multiple hai?'});
    var hi=gen({t1:'त्रिक का गुणज भी त्रिक होता है',b1:'('+base.join(', ')+') एक ज्ञात पाइथागोरस त्रिक है। हर पद को समान संख्या से गुणा करने पर भी त्रिक बना रहता है।',calc:'गणना',t2:'हर पद को '+k+' से गुणा करो',t3:'सत्यापित करो',b3:'शर्त a² + b² = c² सही है, इसलिए यह वैध पाइथागोरस त्रिक है।',sc:'किसी ज्ञात त्रिक का पूर्ण-संख्या गुणज भी त्रिक होता है।',h:'क्या यह किसी ज्ञात त्रिक का साझा गुणक से गुणज है?'});
    return S(en,hing,hi);
  };
})();
