// Ejercicio 1


function calcularAreaRectangulo(long, ancho){
    return long * ancho;
}

console.log(calcularAreaRectangulo(3, 5));


// Ejercicio 2

const contarPalabras = cadena => {
    let count = 0;
    if(cadena){
        const newCadena = cadena.trim().split(' ');
        count = newCadena.length;
    }
    return count;
}

console.log(contarPalabras("Humahuaca es un lugar copado"));


// Ejercicio 3

const contarVocales = cadena => {
    let count = 0;
    if(cadena){
        for(const letra of cadena.toLowerCase()){
            if(letra === 'a' || letra === 'e' || letra === 'i' || letra === 'o' || letra === 'u'){
                count++;
            }
        }
    }
    return count;
}

console.log(contarVocales("JavaScript"));


// Ejercicio 4 


function esPalindromo(cadena){
    let reverso = '';
    for(let i = cadena.length - 1; i >= 0; i--){
        reverso += cadena[i];
    }
    console.log(reverso);
    
    return cadena === reverso;
}

console.log(esPalindromo("neuquen"));



// Ejercicio 5

function edadCanina() {
    let edad;
    do {
        edad = prompt('¿Cuál es tu edad?');
        edad = parseInt(edad);
        if (isNaN(edad) || edad <= 0) {
            console.log("Por favor, ingresa una edad válida.");
        }
    } while (isNaN(edad) || edad <= 0);

    const edadCanina = edad * 7;  
    console.log(`La edad canina es: ${edadCanina}`);
    
}

edadCanina();


// Ejercicio 6


function capitalizarPalabras(cadena){
    cadena = cadena.trim().split(' ');
    const cadenaConMayus = cadena.map(p => p.charAt(0)
        .toUpperCase()
        .concat(p.slice(1)))
        .join(' ');

    return cadenaConMayus;
}

console.log(capitalizarPalabras("hola mundo desde javascript"));


// Ejercicio 7

function fibonacci(n) {

    let fib = [0, 1];

    for (let i = 2; i < n; i++) {
        fib[i] = fib[i - 2] + fib[i - 1];
    }
    return fib;
}

console.log(fibonacci(5));


// Ejercicio 8

const productos = [
{ id: 1, nombre: 'Laptop', precio: 1200, stock: 15, categoria: 'electrónica' },
{ id: 2, nombre: 'Mouse', precio: 25, stock: 50, categoria: 'electrónica' },
{ id: 3, nombre: 'Teclado', precio: 45, stock: 30, categoria: 'electrónica' },
{ id: 4, nombre: 'Monitor', precio: 300, stock: 20, categoria: 'electrónica' },
{ id: 5, nombre: 'Libro', precio: 15, stock: 100, categoria: 'libros' }
];

// Usando forEach: Mostrar en consola cada producto con su nombre y precio
productos.forEach(p => console.log(`Producto: ${p.nombre}, precio: $ ${p.precio}`));

// Usando map: Crear un array con solo los nombres de los productos
const productName = productos.map(p => p.nombre);
console.log(productName);

// Usando filter: Obtener productos electrónicos con stock mayor a 20
const productsFilter = productos.filter(p => p.stock > 20);
console.log(productsFilter);

// Usando find: Encontrar el producto con id 3
const productFound = productos.find(p => p.id === 3);
console.log(productFound);

//Usando reduce: Calcular el valor total del inventario (precio * stock)
const productReduce = productos.reduce((acum, prod) =>{
    return acum + (prod.precio * prod.stock);
},0);
console.log(productReduce);


// Ejercicio 9

const estudiantes = [
{ id: 1, nombre: 'Ana', edad: 20, calificaciones: [8, 9, 7, 8] },
{ id: 2, nombre: 'Carlos', edad: 22, calificaciones: [6, 7, 8, 7] },
{ id: 3, nombre: 'María', edad: 21, calificaciones: [9, 9, 8, 10] },
{ id: 4, nombre: 'Juan', edad: 19, calificaciones: [7, 6, 5, 8] }
];
// 1. Usando forEach: Mostrar nombre y edad de cada estudiante
estudiantes.forEach(e => console.log(`Estudiante:  ${e.nombre}  y su edad es: ${e.edad}`))

// 2. Usando map: Crear array de objetos con nombre y promedio de calificaciones
const promedios = estudiantes.map(e => {
    const sumaNotas = e.calificaciones.reduce((acum, nota)=>{
        return acum += nota;
    },0);
    const promedio = sumaNotas / e.calificaciones.length;
    return { nombre: e.nombre, promedio:  promedio};
});
console.log(promedios);


// 3. Usando filter: Obtener estudiantes con promedio mayor a 7.5
const filterEstudiante = promedios.filter(e => e.promedio > 7.5);
console.log(filterEstudiante);


// 4. Usando find: Encontrar estudiante llamado 'María'
const findEstudiante = promedios.find(e => e.nombre === 'María');
console.log(findEstudiante);


// 5. Usando reduce: Calcular la edad promedio de los estudiantes
const sumaPromedio = estudiantes.reduce((acum, e)=> {
    return acum += e.edad; 
}, 0);
const edadPromedio = sumaPromedio / estudiantes.length;

console.log(edadPromedio);



// Ejercicio 10

const peliculas = [
{ id: 1, titulo: 'El Padrino', año: 1972, duracion: 175, genero: 'drama', rating: 9.2 },
{ id: 2, titulo: 'Pulp Fiction', año: 1994, duracion: 154, genero: 'crimen', rating: 8.9 },
{ id: 3, titulo: 'El Señor de los Anillos', año: 2001, duracion: 178, genero: 'fantasía', rating: 8.8 },
{ id: 4, titulo: 'Interestelar', año: 2014, duracion: 169, genero: 'ciencia ficción', rating: 8.6 },
{ id: 5, titulo: 'Parásitos', año: 2019, duracion: 132, genero: 'drama', rating: 8.6 }
];

// 1. Usando forEach: Mostrar título y año de cada película
peliculas.forEach(p => console.log(`título: ${p.titulo}, Año: ${p.año}`));


// 2. Usando map: Crear array de títulos en mayúsculas
const tituloMayus = peliculas.map(p => p.titulo.toUpperCase());
console.log(tituloMayus);


// 3. Usando filter: Obtener películas de drama con rating mayor a 8.5
const pelisFilter = peliculas.filter(p => p.genero === 'drama' && p.rating > 8.5);
console.log(pelisFilter);


// 4. Usando find: Encontrar película estrenada en 2014
const pelisFound = peliculas.find( p => p.año === 2014);
console.log(pelisFound);


// 5. Usando reduce: Calcular la duración total de todas las películas
const duracionTotal = peliculas.reduce((acum, p) => {
    return acum += p.duracion;
}, 0);

console.log(duracionTotal);
