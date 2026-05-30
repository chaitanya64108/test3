/* tier12 - Template 57: find_x_sq (Find x with Square Root) */
(function(){
  var SB=window.SB; if(!SB) return;
  var K=SB.K,RT=SB.RT,FR=SB.FR,T=SB.T,step=SB.step,S=SB.S;

  window.buildFindXSqBaseSolution=function(variant,r,k,add,sq){
    var enS,hiS,hnS;
    if(variant===0){
      enS=[step('Step 1 - Square both sides to remove the root','<br>'+K(RT('x')+' = '+r)+' becomes '+K('x = '+r+'^{2}')+'.'),step('Step 2 - Compute','<br>'+K('x = '+sq)+'.')];
      hnS=[step('Step 1 - Dono taraf square karke root hatao','<br>'+K(RT('x')+' = '+r)+' ban jaata hai '+K('x = '+r+'^{2}')+'.'),step('Step 2 - Compute karo','<br>'+K('x = '+sq)+'.')];
      hiS=[step('चरण 1 - दोनों ओर वर्ग करके मूल हटाओ','<br>'+K(RT('x')+' = '+r)+' बन जाता है '+K('x = '+r+'^{2}')+'।'),step('चरण 2 - गणना करो','<br>'+K('x = '+sq)+'।')];
    } else if(variant===1){
      enS=[step('Step 1 - Divide both sides by '+k,'<br>'+K(k+RT('x')+' = '+(k*r))+' gives '+K(RT('x')+' = '+r)+'.'),step('Step 2 - Square both sides','<br>'+K('x = '+r+'^{2} = '+sq)+'.')];
      hnS=[step('Step 1 - Dono taraf '+k+' se divide karo','<br>'+K(k+RT('x')+' = '+(k*r))+' se '+K(RT('x')+' = '+r)+'.'),step('Step 2 - Dono taraf square karo','<br>'+K('x = '+r+'^{2} = '+sq)+'.')];
      hiS=[step('चरण 1 - दोनों ओर '+k+' से भाग दो','<br>'+K(k+RT('x')+' = '+(k*r))+' से '+K(RT('x')+' = '+r)+'।'),step('चरण 2 - दोनों ओर वर्ग करो','<br>'+K('x = '+r+'^{2} = '+sq)+'।')];
    } else {
      enS=[step('Step 1 - Move the number to the other side','<br>'+K(RT('x')+' + '+add+' = '+(r+add))+' gives '+K(RT('x')+' = '+r)+'.'),step('Step 2 - Square both sides','<br>'+K('x = '+r+'^{2} = '+sq)+'.')];
      hnS=[step('Step 1 - Number ko doosri taraf le jao','<br>'+K(RT('x')+' + '+add+' = '+(r+add))+' se '+K(RT('x')+' = '+r)+'.'),step('Step 2 - Dono taraf square karo','<br>'+K('x = '+r+'^{2} = '+sq)+'.')];
      hiS=[step('चरण 1 - संख्या को दूसरी ओर ले जाओ','<br>'+K(RT('x')+' + '+add+' = '+(r+add))+' से '+K(RT('x')+' = '+r)+'।'),step('चरण 2 - दोनों ओर वर्ग करो','<br>'+K('x = '+r+'^{2} = '+sq)+'।')];
    }
    return S(
      { steps:enS, shortcut:'Get the square root of x alone, then square it: x = '+sq+'.', hint:'Whatever equals the square root of x, square it to get x.' },
      { steps:hnS, shortcut:'Square root of x ko akela karo, fir square karo: x = '+sq+'.', hint:'Jo bhi square root of x ke barabar hai, use square karke x milta hai.' },
      { steps:hiS, shortcut:'x के वर्गमूल को अकेला करो, फिर वर्ग करो: x = '+sq+'।', hint:'जो भी x के वर्गमूल के बराबर है, उसे वर्ग करके x मिलता है।' }
    );
  };

  window.buildFindXSqInnerSolution=function(add,r,x){
    var rsq=r*r;
    return S(
      { steps:[
        step('Step 1 - Square both sides','<br>'+K(RT('x + '+add)+' = '+r)+' becomes '+K('x + '+add+' = '+r+'^{2} = '+rsq)+'.'),
        step('Step 2 - Subtract '+add,'<br>'+K('x = '+rsq+' - '+add+' = '+x)+'.')
      ], shortcut:'Square both sides ('+r+' squared = '+rsq+'), then subtract '+add+': x = '+x+'.', hint:'Square first to remove the root, then move the number across.' },
      { steps:[
        step('Step 1 - Dono taraf square karo','<br>'+K(RT('x + '+add)+' = '+r)+' ban jaata hai '+K('x + '+add+' = '+r+'^{2} = '+rsq)+'.'),
        step('Step 2 - '+add+' ghatao','<br>'+K('x = '+rsq+' - '+add+' = '+x)+'.')
      ], shortcut:'Dono taraf square ('+r+' ka square = '+rsq+'), fir '+add+' ghatao: x = '+x+'.', hint:'Pehle square karke root hatao, fir number ko doosri taraf le jao.' },
      { steps:[
        step('चरण 1 - दोनों ओर वर्ग करो','<br>'+K(RT('x + '+add)+' = '+r)+' बन जाता है '+K('x + '+add+' = '+r+'^{2} = '+rsq)+'।'),
        step('चरण 2 - '+add+' घटाओ','<br>'+K('x = '+rsq+' - '+add+' = '+x)+'।')
      ], shortcut:'दोनों ओर वर्ग ('+r+' का वर्ग = '+rsq+'), फिर '+add+' घटाओ: x = '+x+'।', hint:'पहले वर्ग करके मूल हटाओ, फिर संख्या को दूसरी ओर ले जाओ।' }
    );
  };

  window.buildFindXSqAddSolution=function(add,r,x){
    return S(
      { steps:[
        step('Step 1 - Subtract '+add+' from both sides','<br>'+K(RT('x')+' + '+add+' = '+(r+add))+' gives '+K(RT('x')+' = '+r)+'.'),
        step('Step 2 - Square both sides','<br>'+K('x = '+r+'^{2} = '+x)+'.')
      ], shortcut:'Move '+add+' across to get the square root of x = '+r+', then square: x = '+x+'.', hint:'Isolate the square root first, then square both sides.' },
      { steps:[
        step('Step 1 - Dono taraf se '+add+' ghatao','<br>'+K(RT('x')+' + '+add+' = '+(r+add))+' se '+K(RT('x')+' = '+r)+'.'),
        step('Step 2 - Dono taraf square karo','<br>'+K('x = '+r+'^{2} = '+x)+'.')
      ], shortcut:''+add+' ko hatao, square root of x = '+r+', fir square: x = '+x+'.', hint:'Pehle square root ko akela karo, fir dono taraf square karo.' },
      { steps:[
        step('चरण 1 - दोनों ओर से '+add+' घटाओ','<br>'+K(RT('x')+' + '+add+' = '+(r+add))+' से '+K(RT('x')+' = '+r)+'।'),
        step('चरण 2 - दोनों ओर वर्ग करो','<br>'+K('x = '+r+'^{2} = '+x)+'।')
      ], shortcut:''+add+' को हटाओ, x का वर्गमूल = '+r+', फिर वर्ग: x = '+x+'।', hint:'पहले वर्गमूल को अकेला करो, फिर दोनों ओर वर्ग करो।' }
    );
  };

  window.buildFindXSqCoeffSolution=function(k,r,x){
    return S(
      { steps:[
        step('Step 1 - Divide both sides by '+k,'<br>'+K(k+RT('x')+' = '+(k*r))+' gives '+K(RT('x')+' = '+r)+'.'),
        step('Step 2 - Square both sides','<br>'+K('x = '+r+'^{2} = '+x)+'.')
      ], shortcut:'Divide by '+k+' to get the square root of x = '+r+', then square: x = '+x+'.', hint:'Remove the multiplier first, then square.' },
      { steps:[
        step('Step 1 - Dono taraf '+k+' se divide karo','<br>'+K(k+RT('x')+' = '+(k*r))+' se '+K(RT('x')+' = '+r)+'.'),
        step('Step 2 - Dono taraf square karo','<br>'+K('x = '+r+'^{2} = '+x)+'.')
      ], shortcut:''+k+' se divide karke square root of x = '+r+', fir square: x = '+x+'.', hint:'Pehle multiplier hatao, fir square karo.' },
      { steps:[
        step('चरण 1 - दोनों ओर '+k+' से भाग दो','<br>'+K(k+RT('x')+' = '+(k*r))+' से '+K(RT('x')+' = '+r)+'।'),
        step('चरण 2 - दोनों ओर वर्ग करो','<br>'+K('x = '+r+'^{2} = '+x)+'।')
      ], shortcut:''+k+' से भाग देकर x का वर्गमूल = '+r+', फिर वर्ग: x = '+x+'।', hint:'पहले गुणक हटाओ, फिर वर्ग करो।' }
    );
  };

  window.buildFindXSqSubSolution=function(sub,r,x){
    return S(
      { steps:[
        step('Step 1 - Add '+sub+' to both sides','<br>'+K(RT('x')+' - '+sub+' = '+(r-sub))+' gives '+K(RT('x')+' = '+r)+'.'),
        step('Step 2 - Square both sides','<br>'+K('x = '+r+'^{2} = '+x)+'.')
      ], shortcut:'Add '+sub+' to get the square root of x = '+r+', then square: x = '+x+'.', hint:'Isolate the square root first, then square both sides.' },
      { steps:[
        step('Step 1 - Dono taraf '+sub+' jodo','<br>'+K(RT('x')+' - '+sub+' = '+(r-sub))+' se '+K(RT('x')+' = '+r)+'.'),
        step('Step 2 - Dono taraf square karo','<br>'+K('x = '+r+'^{2} = '+x)+'.')
      ], shortcut:''+sub+' jodo, square root of x = '+r+', fir square: x = '+x+'.', hint:'Pehle square root ko akela karo, fir dono taraf square karo.' },
      { steps:[
        step('चरण 1 - दोनों ओर '+sub+' जोड़ो','<br>'+K(RT('x')+' - '+sub+' = '+(r-sub))+' से '+K(RT('x')+' = '+r)+'।'),
        step('चरण 2 - दोनों ओर वर्ग करो','<br>'+K('x = '+r+'^{2} = '+x)+'।')
      ], shortcut:''+sub+' जोड़ो, x का वर्गमूल = '+r+', फिर वर्ग: x = '+x+'।', hint:'पहले वर्गमूल को अकेला करो, फिर दोनों ओर वर्ग करो।' }
    );
  };

  window.buildFindXSqFracSolution=function(k,n,x){
    var nsq=n*n;
    return S(
      { steps:[
        step('Step 1 - Square both sides','<br>'+K(RT(FR('x',k))+' = '+n)+' becomes '+K(FR('x',k)+' = '+n+'^{2} = '+nsq)+'.'),
        step('Step 2 - Multiply both sides by '+k,'<br>'+K('x = '+nsq+T+k+' = '+x)+'.')
      ], shortcut:'Square to get x over '+k+' = '+nsq+', then multiply by '+k+': x = '+x+'.', hint:'Square first, then clear the denominator by multiplying.' },
      { steps:[
        step('Step 1 - Dono taraf square karo','<br>'+K(RT(FR('x',k))+' = '+n)+' ban jaata hai '+K(FR('x',k)+' = '+n+'^{2} = '+nsq)+'.'),
        step('Step 2 - Dono taraf '+k+' se multiply karo','<br>'+K('x = '+nsq+T+k+' = '+x)+'.')
      ], shortcut:'Square karke x bata '+k+' = '+nsq+', fir '+k+' se multiply: x = '+x+'.', hint:'Pehle square karo, fir denominator hatane ke liye multiply karo.' },
      { steps:[
        step('चरण 1 - दोनों ओर वर्ग करो','<br>'+K(RT(FR('x',k))+' = '+n)+' बन जाता है '+K(FR('x',k)+' = '+n+'^{2} = '+nsq)+'।'),
        step('चरण 2 - दोनों ओर '+k+' से गुणा करो','<br>'+K('x = '+nsq+T+k+' = '+x)+'।')
      ], shortcut:'वर्ग करके x बटा '+k+' = '+nsq+', फिर '+k+' से गुणा: x = '+x+'।', hint:'पहले वर्ग करो, फिर हर हटाने के लिए गुणा करो।' }
    );
  };
})();
