/* tier12 - Template 52: cb_surface (Cube Surface Area / Volume) */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,CRT=SB.CRT,RT=SB.RT,FR=SB.FR,POW=SB.POW,T=SB.T,step=SB.step,S=SB.S;

  window.buildCubeVolToTSASolution=function(vol,s,tsa){
    var s2=s*s;
    return S(
      { steps:[
        step('Step 1 - Find the edge','Volume = edge³, so edge = '+K(CRT(vol)+' = '+s)+'.'),
        step('Step 2 - Surface area (square first, then multiply)','<br>'+K('TSA = 6'+POW('a',2)+' = 6'+T+POW(s,2)+' = 6'+T+s2+' = '+tsa)+'.')
      ], shortcut:'Cube-root the volume for the edge, then TSA = '+K('6'+POW('a',2))+' = '+tsa+'.', hint:'A cube has 6 equal square faces, so total surface area = 6 x (edge)².' },
      { steps:[
        step('Step 1 - Kinara nikalo','Volume = kinara³, toh kinara = '+K(CRT(vol)+' = '+s)+'.'),
        step('Step 2 - Surface area (pehle square, fir multiply)','<br>'+K('TSA = 6'+POW('a',2)+' = 6'+T+POW(s,2)+' = 6'+T+s2+' = '+tsa)+'.')
      ], shortcut:'Volume ka cube root lo for kinara, fir TSA = '+K('6'+POW('a',2))+' = '+tsa+'.', hint:'Cube ke 6 barabar square face hote hain, toh total surface area = 6 x (kinara)².' },
      { steps:[
        step('चरण 1 - किनारा ज्ञात करो','आयतन = किनारा³, तो किनारा = '+K(CRT(vol)+' = '+s)+'।'),
        step('चरण 2 - पृष्ठीय क्षेत्रफल (पहले वर्ग, फिर गुणा)','<br>'+K('TSA = 6'+POW('a',2)+' = 6'+T+POW(s,2)+' = 6'+T+s2+' = '+tsa)+'।')
      ], shortcut:'आयतन का घनमूल लेकर किनारा, फिर TSA = '+K('6'+POW('a',2))+' = '+tsa+'।', hint:'घन के 6 बराबर वर्ग फलक होते हैं, तो कुल पृष्ठीय क्षेत्रफल = 6 x (किनारा)²।' }
    );
  };

  window.buildCubeVolToLSASolution=function(vol,s,lsa){
    var s2=s*s;
    return S(
      { steps:[
        step('Step 1 - Find the edge','Volume = edge³, so edge = '+K(CRT(vol)+' = '+s)+'.'),
        step('Step 2 - Lateral surface (square first, then multiply)','<br>'+K('LSA = 4'+POW('a',2)+' = 4'+T+POW(s,2)+' = 4'+T+s2+' = '+lsa)+'.')
      ], shortcut:'Edge = '+K(CRT(vol))+', then LSA = '+K('4'+POW('a',2))+' = '+lsa+'.', hint:'The lateral surface (4 side faces) = 4 x (edge)².' },
      { steps:[
        step('Step 1 - Kinara nikalo','Volume = kinara³, toh kinara = '+K(CRT(vol)+' = '+s)+'.'),
        step('Step 2 - Lateral surface (pehle square, fir multiply)','<br>'+K('LSA = 4'+POW('a',2)+' = 4'+T+POW(s,2)+' = 4'+T+s2+' = '+lsa)+'.')
      ], shortcut:'Kinara = '+K(CRT(vol))+', fir LSA = '+K('4'+POW('a',2))+' = '+lsa+'.', hint:'Lateral surface (4 side face) = 4 x (kinara)².' },
      { steps:[
        step('चरण 1 - किनारा ज्ञात करो','आयतन = किनारा³, तो किनारा = '+K(CRT(vol)+' = '+s)+'।'),
        step('चरण 2 - पार्श्व पृष्ठ (पहले वर्ग, फिर गुणा)','<br>'+K('LSA = 4'+POW('a',2)+' = 4'+T+POW(s,2)+' = 4'+T+s2+' = '+lsa)+'।')
      ], shortcut:'किनारा = '+K(CRT(vol))+', फिर LSA = '+K('4'+POW('a',2))+' = '+lsa+'।', hint:'पार्श्व पृष्ठ (4 साइड फलक) = 4 x (किनारा)²।' }
    );
  };

  window.buildCubeTSALSARatioSolution=function(){
    return S(
      { steps:[
        step('Step 1 - Write both with edge a','TSA = '+K('6'+POW('a',2))+' and LSA = '+K('4'+POW('a',2))+'.'),
        step('Step 2 - Take the ratio (the a² cancels)','<br>'+K(FR('6'+POW('a',2),'4'+POW('a',2))+' = '+FR(6,4)+' = '+FR(3,2)+' = 1.5')+'.')
      ], shortcut:'TSA:LSA = 6:4 = 3:2 = 1.5.', hint:'Both areas have a², so it cancels, leaving 6:4.' },
      { steps:[
        step('Step 1 - Dono ko edge a se likho','TSA = '+K('6'+POW('a',2))+' aur LSA = '+K('4'+POW('a',2))+'.'),
        step('Step 2 - Ratio lo (a² cancel ho jaata hai)','<br>'+K(FR('6'+POW('a',2),'4'+POW('a',2))+' = '+FR(6,4)+' = '+FR(3,2)+' = 1.5')+'.')
      ], shortcut:'TSA:LSA = 6:4 = 3:2 = 1.5.', hint:'Dono area me a² hai, woh cancel ho jaata hai, 6:4 bachta hai.' },
      { steps:[
        step('चरण 1 - दोनों को किनारा a से लिखो','TSA = '+K('6'+POW('a',2))+' और LSA = '+K('4'+POW('a',2))+'।'),
        step('चरण 2 - अनुपात लो (a² कट जाता है)','<br>'+K(FR('6'+POW('a',2),'4'+POW('a',2))+' = '+FR(6,4)+' = '+FR(3,2)+' = 1.5')+'।')
      ], shortcut:'TSA:LSA = 6:4 = 3:2 = 1.5।', hint:'दोनों क्षेत्रफल में a² है, वह कट जाता है, 6:4 बचता है।' }
    );
  };

  window.buildCubeTSAToVolSolution=function(tsa,s,vol){
    var s2=s*s;
    return S(
      { steps:[
        step('Step 1 - Find the edge from TSA','a² = TSA ÷ 6 = '+K(FR(tsa,6)+' = '+s2)+', so a = '+K(RT(s2)+' = '+s)+'.'),
        step('Step 2 - Find the volume','<br>'+K('V = '+POW('a',3)+' = '+POW(s,3)+' = '+vol)+'.')
      ], shortcut:'a = sqrt(TSA/6), then V = a³ = '+vol+'.', hint:'From TSA = 6a² get the edge, then cube it for volume.' },
      { steps:[
        step('Step 1 - TSA se kinara nikalo','a² = TSA ÷ 6 = '+K(FR(tsa,6)+' = '+s2)+', toh a = '+K(RT(s2)+' = '+s)+'.'),
        step('Step 2 - Volume nikalo','<br>'+K('V = '+POW('a',3)+' = '+POW(s,3)+' = '+vol)+'.')
      ], shortcut:'a = sqrt(TSA/6), fir V = a³ = '+vol+'.', hint:'TSA = 6a² se kinara nikalo, fir cube karke volume.' },
      { steps:[
        step('चरण 1 - TSA से किनारा ज्ञात करो','a² = TSA ÷ 6 = '+K(FR(tsa,6)+' = '+s2)+', तो a = '+K(RT(s2)+' = '+s)+'।'),
        step('चरण 2 - आयतन ज्ञात करो','<br>'+K('V = '+POW('a',3)+' = '+POW(s,3)+' = '+vol)+'।')
      ], shortcut:'a = sqrt(TSA/6), फिर V = a³ = '+vol+'।', hint:'TSA = 6a² से किनारा निकालो, फिर घन करके आयतन।' }
    );
  };

  window.buildCubeTSAToEdgeSolution=function(tsa,s){
    var s2=s*s;
    return S(
      { steps:[
        step('Step 1 - Set up the equation','TSA = 6a², so '+K('6'+POW('a',2)+' = '+tsa)+'.'),
        step('Step 2 - Solve for a','<br>'+K(POW('a',2)+' = '+FR(tsa,6)+' = '+s2)+', '+K('a = '+RT(s2)+' = '+s)+'.')
      ], shortcut:'a = sqrt(TSA/6) = '+s+'.', hint:'Divide TSA by 6, then take the square root.' },
      { steps:[
        step('Step 1 - Equation banao','TSA = 6a², toh '+K('6'+POW('a',2)+' = '+tsa)+'.'),
        step('Step 2 - a ke liye solve karo','<br>'+K(POW('a',2)+' = '+FR(tsa,6)+' = '+s2)+', '+K('a = '+RT(s2)+' = '+s)+'.')
      ], shortcut:'a = sqrt(TSA/6) = '+s+'.', hint:'TSA ko 6 se divide karo, fir square root lo.' },
      { steps:[
        step('चरण 1 - समीकरण बनाओ','TSA = 6a², तो '+K('6'+POW('a',2)+' = '+tsa)+'।'),
        step('चरण 2 - a के लिए हल करो','<br>'+K(POW('a',2)+' = '+FR(tsa,6)+' = '+s2)+', '+K('a = '+RT(s2)+' = '+s)+'।')
      ], shortcut:'a = sqrt(TSA/6) = '+s+'।', hint:'TSA को 6 से भाग दो, फिर वर्गमूल लो।' }
    );
  };

  window.buildCubePaintCostSolution=function(s,tsa,rate,cost){
    var s2=s*s;
    return S(
      { steps:[
        step('Step 1 - Total surface area','<br>'+K('TSA = 6'+POW('a',2)+' = 6'+T+POW(s,2)+' = 6'+T+s2+' = '+tsa)+'.'),
        step('Step 2 - Multiply by the rate','<br>'+K('Cost = '+tsa+T+rate+' = '+cost)+'.')
      ], shortcut:'Cost = (6 x edge²) x rate = '+cost+'.', hint:'Paint covers the whole surface, so cost = total surface area x rate.' },
      { steps:[
        step('Step 1 - Total surface area','<br>'+K('TSA = 6'+POW('a',2)+' = 6'+T+POW(s,2)+' = 6'+T+s2+' = '+tsa)+'.'),
        step('Step 2 - Rate se multiply karo','<br>'+K('Cost = '+tsa+T+rate+' = '+cost)+'.')
      ], shortcut:'Cost = (6 x kinara²) x rate = '+cost+'.', hint:'Paint poori surface par lagta hai, toh cost = total surface area x rate.' },
      { steps:[
        step('चरण 1 - कुल पृष्ठीय क्षेत्रफल','<br>'+K('TSA = 6'+POW('a',2)+' = 6'+T+POW(s,2)+' = 6'+T+s2+' = '+tsa)+'।'),
        step('चरण 2 - दर से गुणा करो','<br>'+K('Cost = '+tsa+T+rate+' = '+cost)+'।')
      ], shortcut:'Cost = (6 x किनारा²) x दर = '+cost+'।', hint:'पेंट पूरी सतह पर लगता है, तो खर्च = कुल पृष्ठीय क्षेत्रफल x दर।' }
    );
  };

  window.buildCubeVolRatioSolution=function(s1,s2){
    var v1=s1*s1*s1,v2=s2*s2*s2;
    return S(
      { steps:[
        step('Step 1 - Volume uses the cube of the edge','V = a³, so the ratio uses each edge cubed.'),
        step('Step 2 - Form the ratio','<br>'+K(POW(s1,3)+' : '+POW(s2,3)+' = '+v1+' : '+v2)+'.')
      ], shortcut:'Volume ratio = (edge ratio)³ = '+v1+':'+v2+'.', hint:'If lengths scale, volume scales by the cube of that factor.' },
      { steps:[
        step('Step 1 - Volume me edge ka cube lagta hai','V = a³, toh ratio me har edge ka cube aata hai.'),
        step('Step 2 - Ratio banao','<br>'+K(POW(s1,3)+' : '+POW(s2,3)+' = '+v1+' : '+v2)+'.')
      ], shortcut:'Volume ratio = (edge ratio)³ = '+v1+':'+v2+'.', hint:'Length scale ho to volume us factor ke cube se scale hota hai.' },
      { steps:[
        step('चरण 1 - आयतन में किनारे का घन लगता है','V = a³, तो अनुपात में हर किनारे का घन आता है।'),
        step('चरण 2 - अनुपात बनाओ','<br>'+K(POW(s1,3)+' : '+POW(s2,3)+' = '+v1+' : '+v2)+'।')
      ], shortcut:'आयतन अनुपात = (किनारा अनुपात)³ = '+v1+':'+v2+'।', hint:'लम्बाई scale हो तो आयतन उस factor के घन से scale होता है।' }
    );
  };
})();
