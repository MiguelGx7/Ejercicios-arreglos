function valorInventario(productos){

    let total = 0;
    productos.forEach(function(producto){
        total = total + (producto.precio * producto.stock);
    });
    return total;
}

let productos = [
{nombre:"Laptop", precio:2000, stock:5},
{nombre:"Mouse", precio:50, stock:10}
];
console.log(valorInventario(productos));