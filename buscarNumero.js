function buscarNumero(matriz, numero){

    for(let i = 0; i < matriz.length; i++){
        for(let j = 0; j < matriz[i].length; j++){
            if(matriz[i][j] === numero){
                console.log("Número encontrado en fila:", i, "columna:", j);
            }
        }
    }
}

let matriz = [
[1,2,3],
[4,5,6],
[7,8,9]
];
buscarNumero(matriz, 5);