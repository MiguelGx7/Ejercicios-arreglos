function totalPaginas(biblioteca){

    let total = 0;
    biblioteca.libros.forEach(function(libro){
        total = total + libro.paginas;
    });
    return total;
}

let biblioteca = {
nombre:"Biblioteca",
libros:[
{titulo:"JavaScript", paginas:300},
{titulo:"Python", paginas:250}
]
};
console.log(totalPaginas(biblioteca));