//variable
let numeroMaximoPosible = 100;
let numeroSecreto = Math.floor(Math.random()*numeroMaximoPosible)+1;
let numeroUsuario = 0;
let intentos = 1;
//let palabraVeces = "vez";
let maximosIntentos = 6;


while (numeroUsuario != numeroSecreto) {
    numeroUsuario = parseInt(prompt(`Me indicas un numero entre 1 y ${numeroMaximoPosible} por favor:`));

    console.log(typeof(numeroUsuario));
    if (numeroUsuario == numeroSecreto) {
        //Acertamos, fue verdadera la condicion
        alert(`Acertaste, el número es: ${numeroUsuario}. Lo hciciste en ${intentos} ${intentos == 1 ? "vez" : "veces"}`);
    } else {
        if (numeroUsuario > numeroSecreto){
            alert("El numero secreto es menor");
        } else {
            alert("El numero secreto es mayor");
        }
        //Incrementamos el contador cuando no acierta
        //intentos = intentos + 1;
        //intentos += 1;
        intentos++;

        //palabraVeces = "veces";
        if (intentos > maximosIntentos){
            alert(`Llegaste al numero maximo de ${maximosIntentos} intentos`);
            break;
        }
        //La condicion no se cumplio
        //alert("Lo siento no hacertaste el número");
    }   
}

/* desafio 2
1:
let diaDeLaSemana = prompt("¿Que dia de la semana es?");
if (diaDeLaSemana === "Sabado" || diaDeLaSemana === "Domingo") {
    alert("Buen fin de semana");
} else {
    alert("Buena semana")
}

2:
let numero = prompt("Escribe un numero positio o negativo");
if (numero > 0) {
    alert("Numero positivo");
} else if (numero < 0) {
    alert("Numero negativo");
} else {
    alert("El numero es cero");
}
3:
let puntuacion = ("Ingresa tu puntuacion");
if (puntuacion >= 100){
    alert("felicidades has ganado");
} else{
    alert("intentalo nuevamente para ganar");
}
4:
let saldo = 2000;
let sms = (Tu saldo actual es de ${saldo}.);
alert(sms);
5:
let usuarioName = prompt('Ingrese su nombre: ');
alert (Bienvenido/a ${usuarioName})
*/
/* desafio 3:

//Crea un programa que utilice console.log para mostrar un mensaje de bienvenida.
console.log("Bienvenido al Programa de Juan Pablo");

//Crea una variable llamada "nombre" y asígnale tu nombre. Luego, utiliza console.
// log para mostrar el mensaje "¡Hola, [tu nombre]!" en la consola del navegador.
nombre="Bryan Vicente Gonzalez"
console.log(¡Hola ${nombre}!)

//Crea una variable llamada "nombre" y asígnale tu nombre. Luego, utiliza alert
// para mostrar el mensaje "¡Hola, [tu nombre]!".
nombre="Bryan Vicente Gonzalez";
alert(¡Hola ${nombre}!);

//Utiliza prompt y haz la siguiente pregunta: ¿Cuál es el lenguaje de programación
// que más te gusta?. Luego, almacena la respuesta en una variable y muestra la
// respuesta en la consola del navegador.
let lenguaje = prompt("¿Cúal es el lenguaje de programación que más te gusta?");
console.log("Lenguaje Favorito: ",lenguaje);

//Crea una variable llamada "valor1" y otra llamada "valor2", asignándoles valores
// numéricos de tu elección. Luego, realiza la suma de estos dos valores y almacena
// el resultado en una tercera variable llamada "resultado". Utiliza console.
// log para mostrar el mensaje "La suma de [valor1] y [valor2] es igual a [resultado]." en la consola.
let valor1 =4;
let valor2 = 5;
let resultado = valor1 + valor2;
console.log(La suma de ${valor1} y ${valor2} es igual a ${resultado}.)

//Crea una variable llamada "valor1" y otra llamada "valor2", asignándoles valores
// numéricos de tu elección. Luego, realiza la resta de estos dos valores y almacena
// el resultado en una tercera variable llamada "resultado". Utiliza console.log para
// mostrar el mensaje "La diferencia entre [valor1] y [valor2] es igual a [resultado]." en la consola.
let valor1 =10;
let valor2 = 3;
let resultado = valor1 - valor2;
console.log(La diferencia entre ${valor1} y ${valor2} es igual a ${resultado}.);

//Pide al usuario que ingrese su edad con prompt. Con base en la edad ingresada,
// utiliza un if para verificar si la persona es mayor o menor de edad y muestra
// un mensaje apropiado en la consola.
let edad = prompt("Ingrese su edad");
if(edad>=18){
console.log("La edad ingresada indica que es mayor de edad");
}else{
console.log("La edad ingresada indica que no es mayor de edad");
}

//Crea una variable "numero" y solicita un valor con prompt. Luego, verifica si es
// positivo, negativo o cero utilizando un if-else y muestra el mensaje correspondiente.
let numero = parseInt(prompt("Ingrese un número."));
if (numero<0) {
alert("El número ingresado es negativo.");
}else if(numero>0) {
alert("El número ingresado es positivo.");
}else{
alert("El número ingresado es 0.");
}

//Utiliza un bucle while para mostrar los números del 1 al 10 en la consola.
let numero=1;
while( numero<=10){
console.log(numero);
numero++;
}

//Crea una variable "nota" y asígnale un valor numérico. Utiliza un if-else para
// determinar si la nota es mayor o igual a 7 y muestra "Aprobado" o "Reprobado" en la consola.
let nota=90
if(nota>=70){
console.log("Aprobado")
}else{
console.log("Reprobado")
}

//Utiliza Math.random para generar cualquier número aleatorio y muestra ese número en la consola.
let aleatorio=Math.random()*100;
console.log("Número Aleatorio (0-100): "+aleatorio)

//Utiliza Math.random para generar un número entero entre 1 y 10 y muestra ese número en la consola.
let aleatorio=Math.floor(Math.random()*10+1);
console.log("Número Aleatorio entre (1-10): "+aleatorio)

//Utiliza Math.random para generar un número entero entre 1 y 1000 y muestra ese número en la consola.
let aleatorio=Math.floor(Math.random()*1000+1);
console.log("Número Aleatorio entre (1-1000): "+aleatorio)
*/