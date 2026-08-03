let button = document.querySelector(".botao");
console.log();


let imagens = document.querySelectorAll('img');
let numerojaSorteado = 7;

   //-------- jeito 1 ------------------------------------------
button.addEventListener('click', () =>{

   /*
  for(let i = 0; i <1; i ++){
   let numeroSorteado = Math.floor(Math.random() * 6) + 1;
    console.log(numeroSorteado);
    let trespontos = document.querySelector(".tresPontos");
    console.log("Clicou!");

    //console.log(button);
    // imagens.src = "lado1.png";
    
   if (numeroSorteado === numerojaSorteado) {
        console.log("Repetido!");
      i--;
    }
   

      if(numeroSorteado === 1){
        imagens[0].src = "lado1.png";
        trespontos.textContent = "numero sorteado foi: " +1;
       // numerojaSorteado = numerojaSorteado;
        
    }
     if(numeroSorteado === 2){
        imagens[0].src = "lado2.png";
         trespontos.textContent = "numero sorteado foi: " +2;
       // numerojaSorteado = numerojaSorteado;
    }
     if(numeroSorteado === 3){
        imagens[0].src = "lado3.png";
         trespontos.textContent = "numero sorteado foi: " +3;
        //numerojaSorteado = numerojaSorteado;

    }
     if(numeroSorteado === 4){
        imagens[0].src = "lado4.png";
         trespontos.textContent = "numero sorteado foi: " +4;
      //   numerojaSorteado = numerojaSorteado;

    }
     if(numeroSorteado === 5){
        imagens[0].src = "lado5.png";
         trespontos.textContent = "numero sorteado foi: " +5;
      //   numerojaSorteado = numerojaSorteado;

    }
     if(numeroSorteado === 6){
        imagens[0].src = "lado6.png";
         trespontos.textContent = "numero sorteado foi: " +6;
       //  numerojaSorteado = numerojaSorteado;

    }
   
     
    
    
        
    numerojaSorteado = numeroSorteado;

  } */

   //-------- jeito 2 ------------------------------------------
    
      for(let i = 0; i <1; i ++){
   let numeroSorteado = Math.floor(Math.random() * 6) + 1;
    console.log(numeroSorteado);
    let trespontos = document.querySelector(".tresPontos");
    console.log("Clicou!");

    //console.log(button);
    // imagens.src = "lado1.png";
    
   if(numeroSorteado === numerojaSorteado) {
        console.log("Repetido!");
      i--;
    }else{
      imagens[0].src = `lado${numeroSorteado}.png`;
         trespontos.textContent = "numero sorteado foi: "+numeroSorteado;
    }
      
       

    
   
     
    
    
        
    numerojaSorteado = numeroSorteado;
      }
   

    
    });


