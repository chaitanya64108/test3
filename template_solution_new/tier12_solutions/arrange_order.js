/* tier12 solution builders — arrange_order (T65): arrange roots in ascending/descending order */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,RT=SB.RT,CRT=SB.CRT,T=SB.T,step=SB.step,S=SB.S;

  function sqVal(n){return Math.sqrt(n);}
  function cbVal(n){return Math.pow(n,1/3);}

  // arr = array of numbers under square root, arrange ascending
  window.buildArrangeAscSolution=function(arr){
    var pairs=arr.map(function(n){return {n:n,v:sqVal(n)};});
    var sorted=pairs.slice().sort(function(a,b){return a.v-b.v;});
    function line(p){return K(RT(p.n))+' \u2248 '+p.v.toFixed(2);}
    function gen(L){
      var calc=pairs.map(line).join('<br>');
      var ord=sorted.map(function(p){return K(RT(p.n));}).join(' , ');
      return {steps:[
        step(L.tE,L.con+'<br>'+L.calc+':<br>'+calc),
        step(L.tO,L.oa+'<br>'+ord)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tE:'Estimate each square root',con:'To compare roots, turn each one into an approximate decimal value. The bigger the number inside, the bigger the root.',calc:'Calculation',tO:'Order from smallest to largest',oa:'Now arrange the roots from the smallest decimal to the largest:',sc:'A bigger number inside a square root gives a bigger value. Just order by the inside numbers.',h:'Find a rough decimal for each root, then line them up smallest first.'});
    var hing=gen({tE:'Har square root ko estimate karo',con:'Roots compare karne ke liye, har ek ko approximate decimal value me badlo. Andar number jitna bada, root utna bada.',calc:'Calculation',tO:'Chhote se bade order me lagao',oa:'Ab roots ko sabse chhote decimal se bade decimal tak arrange karo:',sc:'Square root ke andar bada number = badi value. Bas andar ke numbers se order karo.',h:'Har root ka rough decimal nikaalo, fir chhote se bade order me lagao.'});
    var hi=gen({tE:'हर वर्गमूल का अनुमान लगाओ',con:'मूलों की तुलना के लिए, हर एक को अनुमानित दशमलव मान में बदलो। अंदर का नंबर जितना बड़ा, मूल उतना बड़ा।',calc:'गणना',tO:'छोटे से बड़े क्रम में लगाओ',oa:'अब मूलों को सबसे छोटे दशमलव से बड़े दशमलव तक व्यवस्थित करो:',sc:'वर्गमूल के अंदर बड़ा नंबर = बड़ी वैल्यू। बस अंदर के नंबरों से क्रम लगाओ।',h:'हर मूल का मोटा दशमलव निकालो, फिर छोटे से बड़े क्रम में लगाओ।'});
    return S(en,hing,hi);
  };

  window.buildArrangeDescSolution=function(arr){
    var pairs=arr.map(function(n){return {n:n,v:sqVal(n)};});
    var sorted=pairs.slice().sort(function(a,b){return b.v-a.v;});
    function line(p){return K(RT(p.n))+' \u2248 '+p.v.toFixed(2);}
    function gen(L){
      var calc=pairs.map(line).join('<br>');
      var ord=sorted.map(function(p){return K(RT(p.n));}).join(' , ');
      return {steps:[
        step(L.tE,L.con+'<br>'+L.calc+':<br>'+calc),
        step(L.tO,L.oa+'<br>'+ord)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tE:'Estimate each square root',con:'Turn each root into an approximate decimal. The bigger the inside number, the bigger the root.',calc:'Calculation',tO:'Order from largest to smallest',oa:'Now arrange the roots from the largest decimal down to the smallest:',sc:'Bigger inside number = bigger root. Order by the inside numbers, largest first.',h:'Find a rough decimal for each root, then line them up largest first.'});
    var hing=gen({tE:'Har square root ko estimate karo',con:'Har root ko approximate decimal me badlo. Andar number jitna bada, root utna bada.',calc:'Calculation',tO:'Bade se chhote order me lagao',oa:'Ab roots ko sabse bade decimal se chhote decimal tak arrange karo:',sc:'Andar bada number = bada root. Andar ke numbers se order karo, bada pehle.',h:'Har root ka rough decimal nikaalo, fir bade se chhote order me lagao.'});
    var hi=gen({tE:'हर वर्गमूल का अनुमान लगाओ',con:'हर मूल को अनुमानित दशमलव में बदलो। अंदर का नंबर जितना बड़ा, मूल उतना बड़ा।',calc:'गणना',tO:'बड़े से छोटे क्रम में लगाओ',oa:'अब मूलों को सबसे बड़े दशमलव से छोटे दशमलव तक व्यवस्थित करो:',sc:'अंदर बड़ा नंबर = बड़ा मूल। अंदर के नंबरों से क्रम लगाओ, बड़ा पहले।',h:'हर मूल का मोटा दशमलव निकालो, फिर बड़े से छोटे क्रम में लगाओ।'});
    return S(en,hing,hi);
  };

  window.buildArrangeCbAscSolution=function(arr){
    var pairs=arr.map(function(n){return {n:n,v:cbVal(n)};});
    var sorted=pairs.slice().sort(function(a,b){return a.v-b.v;});
    function line(p){return K(CRT(p.n))+' \u2248 '+p.v.toFixed(2);}
    function gen(L){
      var calc=pairs.map(line).join('<br>');
      var ord=sorted.map(function(p){return K(CRT(p.n));}).join(' , ');
      return {steps:[
        step(L.tE,L.con+'<br>'+L.calc+':<br>'+calc),
        step(L.tO,L.oa+'<br>'+ord)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tE:'Estimate each cube root',con:'Turn each cube root into an approximate decimal. The bigger the inside number, the bigger the cube root.',calc:'Calculation',tO:'Order from smallest to largest',oa:'Now arrange the cube roots from smallest decimal to largest:',sc:'Bigger inside number = bigger cube root. Order by the inside numbers.',h:'Find a rough decimal for each cube root, then line them up smallest first.'});
    var hing=gen({tE:'Har cube root ko estimate karo',con:'Har cube root ko approximate decimal me badlo. Andar number jitna bada, cube root utna bada.',calc:'Calculation',tO:'Chhote se bade order me lagao',oa:'Ab cube roots ko sabse chhote decimal se bade tak arrange karo:',sc:'Andar bada number = bada cube root. Andar ke numbers se order karo.',h:'Har cube root ka rough decimal nikaalo, fir chhote se bade order me lagao.'});
    var hi=gen({tE:'हर घनमूल का अनुमान लगाओ',con:'हर घनमूल को अनुमानित दशमलव में बदलो। अंदर का नंबर जितना बड़ा, घनमूल उतना बड़ा।',calc:'गणना',tO:'छोटे से बड़े क्रम में लगाओ',oa:'अब घनमूलों को सबसे छोटे दशमलव से बड़े तक व्यवस्थित करो:',sc:'अंदर बड़ा नंबर = बड़ा घनमूल। अंदर के नंबरों से क्रम लगाओ।',h:'हर घनमूल का मोटा दशमलव निकालो, फिर छोटे से बड़े क्रम में लगाओ।'});
    return S(en,hing,hi);
  };

  window.buildArrangeCbDescSolution=function(arr){
    var pairs=arr.map(function(n){return {n:n,v:cbVal(n)};});
    var sorted=pairs.slice().sort(function(a,b){return b.v-a.v;});
    function line(p){return K(CRT(p.n))+' \u2248 '+p.v.toFixed(2);}
    function gen(L){
      var calc=pairs.map(line).join('<br>');
      var ord=sorted.map(function(p){return K(CRT(p.n));}).join(' , ');
      return {steps:[
        step(L.tE,L.con+'<br>'+L.calc+':<br>'+calc),
        step(L.tO,L.oa+'<br>'+ord)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tE:'Estimate each cube root',con:'Turn each cube root into an approximate decimal. The bigger the inside number, the bigger the cube root.',calc:'Calculation',tO:'Order from largest to smallest',oa:'Now arrange the cube roots from largest decimal down to smallest:',sc:'Bigger inside number = bigger cube root. Order by inside numbers, largest first.',h:'Find a rough decimal for each cube root, then line them up largest first.'});
    var hing=gen({tE:'Har cube root ko estimate karo',con:'Har cube root ko approximate decimal me badlo. Andar number jitna bada, cube root utna bada.',calc:'Calculation',tO:'Bade se chhote order me lagao',oa:'Ab cube roots ko sabse bade decimal se chhote tak arrange karo:',sc:'Andar bada number = bada cube root. Andar ke numbers se order karo, bada pehle.',h:'Har cube root ka rough decimal nikaalo, fir bade se chhote order me lagao.'});
    var hi=gen({tE:'हर घनमूल का अनुमान लगाओ',con:'हर घनमूल को अनुमानित दशमलव में बदलो। अंदर का नंबर जितना बड़ा, घनमूल उतना बड़ा।',calc:'गणना',tO:'बड़े से छोटे क्रम में लगाओ',oa:'अब घनमूलों को सबसे बड़े दशमलव से छोटे तक व्यवस्थित करो:',sc:'अंदर बड़ा नंबर = बड़ा घनमूल। अंदर के नंबरों से क्रम लगाओ, बड़ा पहले।',h:'हर घनमूल का मोटा दशमलव निकालो, फिर बड़े से छोटे क्रम में लगाओ।'});
    return S(en,hing,hi);
  };

  // mixed: a under sqrt, b under cube root, k whole number
  window.buildArrangeMixedSolution=function(a,b,k){
    var va=sqVal(a), vb=cbVal(b), vk=k;
    var items=[{lbl:RT(a),v:va},{lbl:CRT(b),v:vb},{lbl:String(k),v:vk}];
    var sorted=items.slice().sort(function(x,y){return x.v-y.v;});
    function gen(L){
      var calc=K(RT(a))+' \u2248 '+va.toFixed(2)+'<br>'+K(CRT(b))+' \u2248 '+vb.toFixed(2)+'<br>'+K(String(k))+' = '+vk.toFixed(2);
      var ord=sorted.map(function(p){return K(p.lbl);}).join(' , ');
      return {steps:[
        step(L.tE,L.con+'<br>'+L.calc+':<br>'+calc),
        step(L.tO,L.oa+'<br>'+ord)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tE:'Put everything in the same form',con:'These are different kinds of numbers (a square root, a cube root, and a whole number). Convert each into a decimal so they can be compared fairly.',calc:'Calculation',tO:'Order from smallest to largest',oa:'Now arrange them from the smallest decimal to the largest:',sc:'Convert every term to a decimal, then compare — that is the only safe way to mix roots and whole numbers.',h:'Change each one into a decimal value, then order those decimals.'});
    var hing=gen({tE:'Sabko ek hi form me laao',con:'Ye alag-alag tarah ke numbers hai (ek square root, ek cube root, ek whole number). Har ek ko decimal me badlo taaki sahi compare ho sake.',calc:'Calculation',tO:'Chhote se bade order me lagao',oa:'Ab inhe sabse chhote decimal se bade tak arrange karo:',sc:'Har term ko decimal me badlo, fir compare karo — roots aur whole numbers ko mix karne ka yahi safe tarika hai.',h:'Har ek ko decimal value me badlo, fir un decimals ko order karo.'});
    var hi=gen({tE:'सबको एक ही रूप में लाओ',con:'ये अलग-अलग तरह के नंबर हैं (एक वर्गमूल, एक घनमूल, एक पूर्ण संख्या)। हर एक को दशमलव में बदलो ताकि सही तुलना हो सके।',calc:'गणना',tO:'छोटे से बड़े क्रम में लगाओ',oa:'अब इन्हें सबसे छोटे दशमलव से बड़े तक व्यवस्थित करो:',sc:'हर पद को दशमलव में बदलो, फिर तुलना करो — मूल और पूर्ण संख्याओं को मिलाने का यही सुरक्षित तरीका है।',h:'हर एक को दशमलव मान में बदलो, फिर उन दशमलवों को क्रम में लगाओ।'});
    return S(en,hing,hi);
  };

  // items = [{v:number, l:katex-label-string}] coefficient roots c√n compared by c²n
  window.buildArrangeCoeffSolution=function(items){
    var pairs=items.map(function(it){return {l:it.l,v:it.v,inside:it.v*it.v};});
    var sorted=pairs.slice().sort(function(a,b){return a.inside-b.inside;});
    function line(p){return K(p.l)+' \u2192 '+p.inside;}
    function gen(L){
      var calc=pairs.map(line).join('<br>');
      var ord=sorted.map(function(p){return K(p.l);}).join(' , ');
      return {steps:[
        step(L.tB,L.con+'<br>'+L.calc+':<br>'+calc),
        step(L.tO,L.oa+'<br>'+ord)
      ], shortcut:L.sc, hint:L.h};
    }
    var en=gen({tB:'Bring the coefficient inside the root',con:'A number outside a root, like c\u221an, equals \u221a(c\u00b2\u00d7n). Move each coefficient inside by squaring it, so all terms are pure square roots and easy to compare.',calc:'Calculation',tO:'Order from smallest to largest',oa:'Now the bigger the inside number, the bigger the value. Arrange from smallest inside to largest:',sc:'c√n = √(c²n). Square the outside number, multiply in, then compare the inside numbers.',h:'Turn each c√n into √(c²n), then just compare the numbers inside.'});
    var hing=gen({tB:'Coefficient ko root ke andar laao',con:'Root ke bahar wala number, jaise c\u221an, barabar hai \u221a(c\u00b2\u00d7n) ke. Har coefficient ko square karke andar le jao, taaki sab pure square root ban jaaye aur compare karna aasaan ho.',calc:'Calculation',tO:'Chhote se bade order me lagao',oa:'Ab andar number jitna bada, value utni badi. Sabse chhote andar se bade tak lagao:',sc:'c√n = √(c²n). Bahar wale ko square karo, andar multiply karo, fir andar ke numbers compare karo.',h:'Har c√n ko √(c²n) banao, fir bas andar ke numbers compare karo.'});
    var hi=gen({tB:'गुणांक को मूल के अंदर लाओ',con:'मूल के बाहर वाला नंबर, जैसे c\u221an, \u221a(c\u00b2\u00d7n) के बराबर है। हर गुणांक को वर्ग करके अंदर ले जाओ, ताकि सब शुद्ध वर्गमूल बन जाएं और तुलना आसान हो।',calc:'गणना',tO:'छोटे से बड़े क्रम में लगाओ',oa:'अब अंदर नंबर जितना बड़ा, वैल्यू उतनी बड़ी। सबसे छोटे अंदर से बड़े तक लगाओ:',sc:'c√n = √(c²n)। बाहर वाले को वर्ग करो, अंदर गुणा करो, फिर अंदर के नंबर तुलना करो।',h:'हर c√n को √(c²n) बनाओ, फिर बस अंदर के नंबर तुलना करो।'});
    return S(en,hing,hi);
  };
})();
