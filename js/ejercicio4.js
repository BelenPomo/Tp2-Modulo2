/*
4- Realiza un script que pida números hasta que se pulse “cancelar”. 
Si no es un número deberá indicarse con un «alert» y seguir pidiendo 
números. Al salir con “cancelar” deberá indicarse la suma total de 
los números introducidos.
 */

let suma = 0;
let continuar = true;

while (continuar == true) {
  const numero = prompt("Ingrese un número");

  if (numero.trim() === "" || isNaN(Number(numero))) {
    alert("Solo debe ingresar números");
  } else {
    suma += Number(numero);
  }

  continuar = confirm("¿Desea ingresar otro número?");
}

alert("La suma total es: " + suma);
