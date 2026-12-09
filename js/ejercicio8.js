/* Crea script para generar pirámide siguiente con los números 
del 1 al número que indique el usuario (no mayor de 50) 

1
12
123
1234
12345
123456
 */

const numero = Number(prompt("Ingrese un numero del 1 al 50"));

if ((numero >= 1) && (numero <= 50)) {

  for (let fila = 1; fila <= numero; fila++) {

    let linea = "";

    for (let columna = 1; columna <= fila; columna++) {
      linea += columna;
    }

    console.log(linea);
  }

} else {
  alert("Debe ingresar un numero del 1 al 50");
}
 

