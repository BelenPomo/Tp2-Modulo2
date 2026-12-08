/*
1- Escribir un programa que solicite la edad y si es mayor de 18 años
 mostrar un mensaje que ya puede conducir, si la edad ingresada 
 no es un número válido indicarlo en un mensaje.
 */

 const edad= parseInt(prompt("Ingrese su edad"))

 if (edad>18){
    console.log("Puede conducir")
 }

 else{
    console.log("Su edad es menor para conducir")
 }