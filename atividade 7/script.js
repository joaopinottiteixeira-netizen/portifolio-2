

function aleatorio(){
    let min = 12;
    let max  = 20;
    let dif = max - min;
    let aleatorio = Math.random();
    let num = min + Math.trunc((dif + 1) * aleatorio);
    
    
    
        if(num == 13){
        let mostrar = document.getElementById('resultado');
        mostrar.innerHTML = `<p> ${num} a Update Aquatic 1.13 foi uma update que me animou muito quando eu era crinça sempre quis peixes no jogo quando era pequeno</p>`;
    }
    else if(num == 15){
        let mostrar = document.getElementById('resultado');
        mostrar.innerHTML = `<p> ${num} 1.15, Buzzy Bees foi uma update que considero uma das melhores ne epoca pena que foi esqueicda e nimguem mais usa mel </p>`;
    }
    else if(num == 16){
        let mostrar = document.getElementById('resultado');
        mostrar.innerHTML = `<p> ${num} 1.16, Nether Update para mim essa foi a melhor autolização não tem o que falar incrivel</p>`;
    }
    else if(num == 17){
        let mostrar = document.getElementById('resultado');
        mostrar.innerHTML = `<p> ${num} 1.17, Caves & Cliffs, essa autolização foi a pior na moral</p>`;
    }
    else if(num == 19){
        let mostrar = document.getElementById('resultado');
        mostrar.innerHTML = `<p> ${num} 1.19, The Wild Update. esse mod foi o grande apice de teoria de minecraft e historia com a chegada do wardem e cidade abandonada </p>`;
    }
    else if(num == 20){
        let mostrar = document.getElementById('resultado');
        mostrar.innerHTML = `<p> ${num} POR FAVOR ME DE 50 PONTOS SO PRECISO DISSO E NADA MAIS. </p>`;
    }
        else{
        let mostrar = document.getElementById('resultado');
        mostrar.innerHTML = `<p> numero ${num}</p>`;
    }

}
