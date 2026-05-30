/* tier12 - Template 58: find_x_cb (Find y with Cube Root) */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,CRT=SB.CRT,FR=SB.FR,T=SB.T,step=SB.step,S=SB.S;

  window.buildFindXCbBaseSolution=function(variant,r,add,cube){
    var enS,hnS,hiS;
    if(variant===0){
      enS=[step('Step 1 - Subtract '+add+' from both sides','<br>'+K(CRT('y')+' + '+add+' = '+(r+add))+' gives '+K(CRT('y')+' = '+r)+'.'),step('Step 2 - Cube both sides','<br>'+K('y = '+r+'^{3} = '+cube)+'.')];
      hnS=[step('Step 1 - Dono taraf se '+add+' ghatao','<br>'+K(CRT('y')+' + '+add+' = '+(r+add))+' se '+K(CRT('y')+' = '+r)+'.'),step('Step 2 - Dono taraf cube karo','<br>'+K('y = '+r+'^{3} = '+cube)+'.')];
      hiS=[step('चरण 1 - दोनों ओर से '+add+' घटाओ','<br>'+K(CRT('y')+' + '+add+' = '+(r+add))+' से '+K(CRT('y')+' = '+r)+'।'),step('चरण 2 - दोनों ओर घन करो','<br>'+K('y = '+r+'^{3} = '+cube)+'।')];
    } else {
      enS=[step('Step 1 - Divide both sides by 2','<br>'+K('2'+CRT('y')+' = '+(2*r))+' gives '+K(CRT('y')+' = '+r)+'.'),step('Step 2 - Cube both sides','<br>'+K('y = '+r+'^{3} = '+cube)+'.')];
      hnS=[step('Step 1 - Dono taraf 2 se divide karo','<br>'+K('2'+CRT('y')+' = '+(2*r))+' se '+K(CRT('y')+' = '+r)+'.'),step('Step 2 - Dono taraf cube karo','<br>'+K('y = '+r+'^{3} = '+cube)+'.')];
      hiS=[step('चरण 1 - दोनों ओर 2 से भाग दो','<br>'+K('2'+CRT('y')+' = '+(2*r))+' से '+K(CRT('y')+' = '+r)+'।'),step('चरण 2 - दोनों ओर घन करो','<br>'+K('y = '+r+'^{3} = '+cube)+'।')];
    }
    return S(
      { steps:enS, shortcut:'Get the cube root of y = '+r+', then cube it: y = '+cube+'.', hint:'Isolate the cube root, then cube both sides.' },
      { steps:hnS, shortcut:'Cube root of y = '+r+', fir cube karo: y = '+cube+'.', hint:'Pehle cube root ko akela karo, fir dono taraf cube karo.' },
      { steps:hiS, shortcut:'y का घनमूल = '+r+', फिर घन करो: y = '+cube+'।', hint:'पहले घनमूल को अकेला करो, फिर दोनों ओर घन करो।' }
    );
  };

  window.buildFindXCbInnerSolution=function(add,n,y){
    var ncb=n*n*n;
    return S(
      { steps:[
        step('Step 1 - Cube both sides','<br>'+K(CRT('y + '+add)+' = '+n)+' becomes '+K('y + '+add+' = '+n+'^{3} = '+ncb)+'.'),
        step('Step 2 - Subtract '+add,'<br>'+K('y = '+ncb+' - '+add+' = '+y)+'.')
      ], shortcut:'Cube both sides ('+n+' cubed = '+ncb+'), then subtract '+add+': y = '+y+'.', hint:'Cube first to remove the root, then move the number across.' },
      { steps:[
        step('Step 1 - Dono taraf cube karo','<br>'+K(CRT('y + '+add)+' = '+n)+' ban jaata hai '+K('y + '+add+' = '+n+'^{3} = '+ncb)+'.'),
        step('Step 2 - '+add+' ghatao','<br>'+K('y = '+ncb+' - '+add+' = '+y)+'.')
      ], shortcut:'Dono taraf cube ('+n+' ka cube = '+ncb+'), fir '+add+' ghatao: y = '+y+'.', hint:'Pehle cube karke root hatao, fir number ko doosri taraf le jao.' },
      { steps:[
        step('चरण 1 - दोनों ओर घन करो','<br>'+K(CRT('y + '+add)+' = '+n)+' बन जाता है '+K('y + '+add+' = '+n+'^{3} = '+ncb)+'।'),
        step('चरण 2 - '+add+' घटाओ','<br>'+K('y = '+ncb+' - '+add+' = '+y)+'।')
      ], shortcut:'दोनों ओर घन ('+n+' का घन = '+ncb+'), फिर '+add+' घटाओ: y = '+y+'।', hint:'पहले घन करके मूल हटाओ, फिर संख्या को दूसरी ओर ले जाओ।' }
    );
  };

  window.buildFindXCbSubSolution=function(sub,n,y){
    return S(
      { steps:[
        step('Step 1 - Add '+sub+' to both sides','<br>'+K(CRT('y')+' - '+sub+' = '+(n-sub))+' gives '+K(CRT('y')+' = '+n)+'.'),
        step('Step 2 - Cube both sides','<br>'+K('y = '+n+'^{3} = '+y)+'.')
      ], shortcut:'Add '+sub+' to get the cube root of y = '+n+', then cube: y = '+y+'.', hint:'Isolate the cube root first, then cube both sides.' },
      { steps:[
        step('Step 1 - Dono taraf '+sub+' jodo','<br>'+K(CRT('y')+' - '+sub+' = '+(n-sub))+' se '+K(CRT('y')+' = '+n)+'.'),
        step('Step 2 - Dono taraf cube karo','<br>'+K('y = '+n+'^{3} = '+y)+'.')
      ], shortcut:''+sub+' jodo, cube root of y = '+n+', fir cube: y = '+y+'.', hint:'Pehle cube root ko akela karo, fir dono taraf cube karo.' },
      { steps:[
        step('चरण 1 - दोनों ओर '+sub+' जोड़ो','<br>'+K(CRT('y')+' - '+sub+' = '+(n-sub))+' से '+K(CRT('y')+' = '+n)+'।'),
        step('चरण 2 - दोनों ओर घन करो','<br>'+K('y = '+n+'^{3} = '+y)+'।')
      ], shortcut:''+sub+' जोड़ो, y का घनमूल = '+n+', फिर घन: y = '+y+'।', hint:'पहले घनमूल को अकेला करो, फिर दोनों ओर घन करो।' }
    );
  };

  window.buildFindXCbCoeffSolution=function(k,n,y){
    return S(
      { steps:[
        step('Step 1 - Divide both sides by '+k,'<br>'+K(k+CRT('y')+' = '+(k*n))+' gives '+K(CRT('y')+' = '+n)+'.'),
        step('Step 2 - Cube both sides','<br>'+K('y = '+n+'^{3} = '+y)+'.')
      ], shortcut:'Divide by '+k+' to get the cube root of y = '+n+', then cube: y = '+y+'.', hint:'Remove the multiplier first, then cube.' },
      { steps:[
        step('Step 1 - Dono taraf '+k+' se divide karo','<br>'+K(k+CRT('y')+' = '+(k*n))+' se '+K(CRT('y')+' = '+n)+'.'),
        step('Step 2 - Dono taraf cube karo','<br>'+K('y = '+n+'^{3} = '+y)+'.')
      ], shortcut:''+k+' se divide karke cube root of y = '+n+', fir cube: y = '+y+'.', hint:'Pehle multiplier hatao, fir cube karo.' },
      { steps:[
        step('चरण 1 - दोनों ओर '+k+' से भाग दो','<br>'+K(k+CRT('y')+' = '+(k*n))+' से '+K(CRT('y')+' = '+n)+'।'),
        step('चरण 2 - दोनों ओर घन करो','<br>'+K('y = '+n+'^{3} = '+y)+'।')
      ], shortcut:''+k+' से भाग देकर y का घनमूल = '+n+', फिर घन: y = '+y+'।', hint:'पहले गुणक हटाओ, फिर घन करो।' }
    );
  };

  window.buildFindXCbFracSolution=function(k,n,y){
    var ncb=n*n*n;
    return S(
      { steps:[
        step('Step 1 - Cube both sides','<br>'+K(CRT(FR('y',k))+' = '+n)+' becomes '+K(FR('y',k)+' = '+n+'^{3} = '+ncb)+'.'),
        step('Step 2 - Multiply both sides by '+k,'<br>'+K('y = '+ncb+T+k+' = '+y)+'.')
      ], shortcut:'Cube to get y over '+k+' = '+ncb+', then multiply by '+k+': y = '+y+'.', hint:'Cube first, then clear the denominator by multiplying.' },
      { steps:[
        step('Step 1 - Dono taraf cube karo','<br>'+K(CRT(FR('y',k))+' = '+n)+' ban jaata hai '+K(FR('y',k)+' = '+n+'^{3} = '+ncb)+'.'),
        step('Step 2 - Dono taraf '+k+' se multiply karo','<br>'+K('y = '+ncb+T+k+' = '+y)+'.')
      ], shortcut:'Cube karke y bata '+k+' = '+ncb+', fir '+k+' se multiply: y = '+y+'.', hint:'Pehle cube karo, fir denominator hatane ke liye multiply karo.' },
      { steps:[
        step('चरण 1 - दोनों ओर घन करो','<br>'+K(CRT(FR('y',k))+' = '+n)+' बन जाता है '+K(FR('y',k)+' = '+n+'^{3} = '+ncb)+'।'),
        step('चरण 2 - दोनों ओर '+k+' से गुणा करो','<br>'+K('y = '+ncb+T+k+' = '+y)+'।')
      ], shortcut:'घन करके y बटा '+k+' = '+ncb+', फिर '+k+' से गुणा: y = '+y+'।', hint:'पहले घन करो, फिर हर हटाने के लिए गुणा करो।' }
    );
  };

  window.buildFindXCbAddSolution=function(add,n,y){
    return S(
      { steps:[
        step('Step 1 - Subtract '+add+' from both sides','<br>'+K(CRT('y')+' + '+add+' = '+(n+add))+' gives '+K(CRT('y')+' = '+n)+'.'),
        step('Step 2 - Cube both sides','<br>'+K('y = '+n+'^{3} = '+y)+'.')
      ], shortcut:'Move '+add+' across to get the cube root of y = '+n+', then cube: y = '+y+'.', hint:'Isolate the cube root first, then cube both sides.' },
      { steps:[
        step('Step 1 - Dono taraf se '+add+' ghatao','<br>'+K(CRT('y')+' + '+add+' = '+(n+add))+' se '+K(CRT('y')+' = '+n)+'.'),
        step('Step 2 - Dono taraf cube karo','<br>'+K('y = '+n+'^{3} = '+y)+'.')
      ], shortcut:''+add+' ko hatao, cube root of y = '+n+', fir cube: y = '+y+'.', hint:'Pehle cube root ko akela karo, fir dono taraf cube karo.' },
      { steps:[
        step('चरण 1 - दोनों ओर से '+add+' घटाओ','<br>'+K(CRT('y')+' + '+add+' = '+(n+add))+' से '+K(CRT('y')+' = '+n)+'।'),
        step('चरण 2 - दोनों ओर घन करो','<br>'+K('y = '+n+'^{3} = '+y)+'।')
      ], shortcut:''+add+' को हटाओ, y का घनमूल = '+n+', फिर घन: y = '+y+'।', hint:'पहले घनमूल को अकेला करो, फिर दोनों ओर घन करो।' }
    );
  };
})();
