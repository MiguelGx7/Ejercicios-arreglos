function calcularIVA(precios){

    let preciosConIVA = precios.map(function(precio){
        return precio * 1.19;
    });
    return preciosConIVA;
}

let precios = [100,200,300];
console.log(calcularIVA(precios));