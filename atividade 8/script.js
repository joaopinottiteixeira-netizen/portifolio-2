let contasorte;
let contaazar;



function sorte(){
     let min = 1;
    let max  = 100 ;
    let dif = max - min;
    let aleatorio = Math.random();
    let num = min + Math.trunc(dif * aleatorio);

    let mostrar = document.getElementById('resultado');

    if(num > 50){
        contasorte++;

        mostrar.innerHTML = `<p>Sorte: ${contasorte}<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgjznmowNvDo4RAB0nte6zRzpuFa3Nvp6JB7NBI_mKkCL0emAvYmFUzUo&s=10">`
    }else{
        contaazar++;
       mostrar.innerHTML = `<p>azar: ${contaazar}<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5I_9l0C7sgHmJ74oMcQGwZ5XOdrmXH08b-34ztzdkI-VtrvJkh9lV0S_C&s=10">`
    }

}

