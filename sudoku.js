function verificarFila(fila) {
    let repetido = false;

    fila.forEach(function(num, index) {
        for (let i = index + 1; i < fila.length; i++) {

            if (num === fila[i]) {
                repetido = true;
            }
        }
    });
    if (repetido) {
        return false;
    } else {
        return true;
    }
}

console.log(verificarFila([5,3,4,6,7,8,9,1,2]));