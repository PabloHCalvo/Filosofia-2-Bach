// practica1.js - Código JavaScript en archivo independiente
alert("Esto es JavaScript")

//practica2.js - Escritura directa y formatos de salto de línea
alert("Esto va en la 1ª línea, \n y esto en la 2ª línea");

// practica5.js - Captura de datos del usuario mediante prompt
var nombreUsuario = prompt("Por favor, introduce tu nombre:");
var mensajeBienvenida = "Bienvenido/a a nuestra web, " + nombreUsuario;

document.write(mensajeBienvenida + "<br>");
// practica4. js - Operaciones aritmeticas y concatenación de cadenas
var precioProducto = 15;
var cantidadComprada = parseInt(prompt("Número de libros deseados:"));
var costeTotal = precioProducto * cantidadComprada;

var resumen = "El coste total de su compra es: " + costeTotal + " euros.";
document.write(resumen + "<br>");

// practica7.js - Estructura condicional if / else
var edadUsuario = parseInt(prompt("Dime tu edad:"));

if (edadUsuario >= 18) {
document.write("Acceso concedido: Eres mayor de edad. Haz una transferencia al siguiente número de cuenta: ES34 2824 1409 2074 7990 2459. Cuando recibamos la transferencia nos pondremos en contacto contigo para el envío del producto. " + "<br>");
} else {
document.write("Acceso restringido: Eres menor de edad. Deben ponerse en contacto con nosotros tus padres para comprar (telf: 657 87 65 42/ email: pablohernandezfilosofiaTIC@gmail.com)." + "<br>");
}

// practical0. js - Lectura de campos de texto de formularios HIML
function escribe() {
var textoIngresado = document.getElementsByName('cuadro1') [0].value;
document.getElementById('resultados').innerHTML="Gracias por su atención, trataremos de mejorar: " + textoIngresado
}