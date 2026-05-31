/* tier_grad solution builders — cb_identity (T79) + system_roots (T80) — 2 templates */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,RT=SB.RT,CRT=SB.CRT,FR=SB.FR,T=SB.T,step=SB.step,S=SB.S;

  /* ===== 79. Cube Root Identity ===== */
  window.buildCbIdentitySolution=function(a,b,t){
    var prod=a*a-b, cb=Math.round(Math.cbrt(prod)), coef=3*cb;
    var rhs=2*a+coef*t;
    function gen(L){
      return {steps:[
        step(L.t1,L.b1+'<br>'+K('x = '+CRT(a+' + '+RT(b))+' + '+CRT(a+' - '+RT(b)))),
        step(L.t2,L.b2+'<br>'+K('p^{3} + q^{3} = ('+a+' + '+RT(b)+') + ('+a+' - '+RT(b)+') = '+(2*a))+'<br>'+K('pq = '+CRT('('+a+')^{2} - '+b)+' = '+CRT(prod)+' = '+cb)+'<br>'+L.so+' '+K('x^{3} = '+(2*a)+' + ('+coef+')x')),
        step(L.t3,L.b3+'<br>'+L.calc+': '+K(t+'^{3} = '+(t*t*t))+', '+K((2*a)+' + ('+coef+')'+T+t+' = '+rhs)+'<br>'+L.eq+' '+t+'.')
      ],shortcut:L.sc,hint:L.h};
    }
    var en=gen({t1:'Let x be the whole expression',b1:'Give the answer a name so we can cube it:',t2:'Cube both sides using (p+q)³ = p³ + q³ + 3pq(p+q)',b2:'Here p³ + q³ adds the two insides, and pq is the cube root of their product:',so:'so',t3:'Test small whole numbers',b3:'Try x = '+t+' in x³ = '+(2*a)+' + ('+coef+')x:',calc:'Calculation',eq:'Both sides match, so x =',sc:'Cube the sum: x³ = (sum of insides) + 3·∛(product)·x, then test small integers.',h:'Name the sum x and cube both sides; the two cube roots combine neatly.'});
    var hing=gen({t1:'x ko poora expression maano',b1:'Answer ko ek naam do taaki use cube kar sakein:',t2:'(p+q)³ = p³ + q³ + 3pq(p+q) se dono taraf cube karo',b2:'Yahan p³ + q³ dono andar wale jod deta hai, aur pq unke product ka cube root hai:',so:'toh',t3:'Chhote whole numbers test karo',b3:'x = '+t+' ko x³ = '+(2*a)+' + ('+coef+')x me daalo:',calc:'Calculation',eq:'Dono side match karte hain, toh x =',sc:'Sum ko cube karo: x³ = (insides ka sum) + 3·∛(product)·x, fir chhote integers test karo.',h:'Sum ko x maan ke dono taraf cube karo; dono cube roots aasaani se milte hain.'});
    var hi=gen({t1:'x को पूरा एक्सप्रेशन मानो',b1:'उत्तर को एक नाम दो ताकि उसे घन (cube) कर सकें:',t2:'(p+q)³ = p³ + q³ + 3pq(p+q) से दोनों ओर घन करो',b2:'यहाँ p³ + q³ दोनों अंदर वाले जोड़ देता है, और pq उनके गुणनफल का घनमूल है:',so:'अतः',t3:'छोटी पूर्ण संख्याएँ टेस्ट करो',b3:'x = '+t+' को x³ = '+(2*a)+' + ('+coef+')x में डालो:',calc:'गणना',eq:'दोनों ओर मेल खाती हैं, अतः x =',sc:'योग को घन करो: x³ = (अंदर वालों का योग) + 3·∛(गुणनफल)·x, फिर छोटे इंटीजर टेस्ट करो।',h:'योग को x मानकर दोनों ओर घन करो; दोनों घनमूल सरलता से मिल जाते हैं।'});
    return S(en,hing,hi);
  };

  window.buildCbIdentitySumZeroSolution=function(a,b,c){
    var ans=3*a*b*c;
    function gen(L){
      return {steps:[
        step(L.t1,L.b1),
        step(L.t2,L.calc+': '+K(a+' + '+b+' + ('+c+') = '+(a+b+c))),
        step(L.t3,L.calc+': '+K('a^{3} + b^{3} + c^{3} = 3abc = 3'+T+a+T+b+T+'('+c+') = '+ans))
      ],shortcut:L.sc,hint:L.h};
    }
    var en=gen({t1:'Use the zero-sum identity',b1:'When a + b + c = 0, there is a shortcut: a³ + b³ + c³ = 3abc.',calc:'Calculation',t2:'Confirm the three add to zero',t3:'Apply the identity',sc:'a + b + c = 0  ⇒  a³ + b³ + c³ = 3abc.',h:'Do not cube each term — check that the sum is 0 and use 3abc.'});
    var hing=gen({t1:'Zero-sum identity use karo',b1:'Jab a + b + c = 0 ho, ek shortcut hai: a³ + b³ + c³ = 3abc.',calc:'Calculation',t2:'Confirm karo ki teeno ka jod 0 hai',t3:'Identity lagao',sc:'a + b + c = 0  ⇒  a³ + b³ + c³ = 3abc.',h:'Har term cube mat karo — sum 0 hai check karo aur 3abc use karo.'});
    var hi=gen({t1:'जीरो-सम सर्वसमिका उपयोग करो',b1:'जब a + b + c = 0 हो, एक शॉर्टकट है: a³ + b³ + c³ = 3abc।',calc:'गणना',t2:'पुष्टि करो कि तीनों का योग 0 है',t3:'सर्वसमिका लगाओ',sc:'a + b + c = 0  ⇒  a³ + b³ + c³ = 3abc।',h:'हर पद को घन मत करो — योग 0 है जाँचो और 3abc उपयोग करो।'});
    return S(en,hing,hi);
  };

  /* ===== 80. System with Roots ===== */
  window.buildSystemRootsXSolution=function(a,b){
    var sx=(a+b)/2, x=sx*sx;
    function gen(L){
      return {steps:[
        step(L.t1,L.b1+'<br>'+L.calc+': '+K('2'+RT('x')+' = '+a+' + '+b+' = '+(a+b))),
        step(L.t2,L.calc+': '+K(RT('x')+' = '+FR(a+' + '+b,'2')+' = '+sx)),
        step(L.t3,L.calc+': '+K('x = '+sx+'^{2} = '+x))
      ],shortcut:L.sc,hint:L.h};
    }
    var en=gen({t1:'Add the two equations',b1:'Adding lines up the √x terms and cancels the √y terms:',calc:'Calculation',t2:'Find √x',t3:'Square to get x',sc:'Add the equations → 2√x = a + b, then square.',h:'Adding cancels √y and leaves 2√x.'});
    var hing=gen({t1:'Dono equations jodo',b1:'Jodne par √x terms add hote hain aur √y terms cancel ho jaate hain:',calc:'Calculation',t2:'√x nikaalo',t3:'Square karke x nikaalo',sc:'Equations jodo → 2√x = a + b, fir square karo.',h:'Jodne se √y cancel hota hai aur 2√x bachta hai.'});
    var hi=gen({t1:'दोनों समीकरण जोड़ो',b1:'जोड़ने पर √x पद जुड़ते हैं और √y पद कट जाते हैं:',calc:'गणना',t2:'√x ज्ञात करो',t3:'वर्ग करके x ज्ञात करो',sc:'समीकरण जोड़ो → 2√x = a + b, फिर वर्ग करो।',h:'जोड़ने से √y कटता है और 2√x बचता है।'});
    return S(en,hing,hi);
  };

  window.buildSystemRootsSumSolution=function(a,g){
    var ans=a*a-2*g;
    function gen(L){
      return {steps:[
        step(L.t1,L.b1+'<br>'+L.calc+': '+K('('+RT('x')+' + '+RT('y')+')^{2} = '+a+'^{2}')+'<br>'+K('x + y + 2'+RT('xy')+' = '+(a*a))),
        step(L.t2,L.b2+'<br>'+L.calc+': '+K('x + y + '+(2*g)+' = '+(a*a))),
        step(L.t3,L.calc+': '+K('x + y = '+(a*a)+' - '+(2*g)+' = '+ans))
      ],shortcut:L.sc,hint:L.h};
    }
    var en=gen({t1:'Square the sum equation',b1:'Use (√x + √y)² = x + y + 2√(xy):',calc:'Calculation',t2:'Substitute √(xy) = '+g,b2:'Since √(xy) = '+g+', the cross term 2√(xy) = '+(2*g)+':',t3:'Solve for x + y',sc:'(√x + √y)² = x + y + 2√(xy)  ⇒  x + y = a² − 2√(xy).',h:'Square the first equation; the middle term is 2√(xy).'});
    var hing=gen({t1:'Sum equation ko square karo',b1:'(√x + √y)² = x + y + 2√(xy) use karo:',calc:'Calculation',t2:'√(xy) = '+g+' substitute karo',b2:'Kyunki √(xy) = '+g+', cross term 2√(xy) = '+(2*g)+':',t3:'x + y solve karo',sc:'(√x + √y)² = x + y + 2√(xy)  ⇒  x + y = a² − 2√(xy).',h:'Pehli equation ko square karo; beech ka term 2√(xy) hai.'});
    var hi=gen({t1:'योग समीकरण को वर्ग करो',b1:'(√x + √y)² = x + y + 2√(xy) उपयोग करो:',calc:'गणना',t2:'√(xy) = '+g+' प्रतिस्थापित करो',b2:'चूँकि √(xy) = '+g+', क्रॉस पद 2√(xy) = '+(2*g)+':',t3:'x + y हल करो',sc:'(√x + √y)² = x + y + 2√(xy)  ⇒  x + y = a² − 2√(xy)।',h:'पहली समीकरण को वर्ग करो; बीच का पद 2√(xy) है।'});
    return S(en,hing,hi);
  };
})();
