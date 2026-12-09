/*Haz un script que escriba una pirámide inversa de los números
 del 1 al número que indique el usuario (no mayor de 50)  
 de la siguiente forma : (suponiendo que indica 30).

303030303030303030303030303030303030303030303030303030303030
2929292929292929292929292929292929292929292929292929292929
28282828282828282828282828282828282828282828282828282828
…..
333
22
1
 */

const numero = Number(prompt("Ingrese un número del 1 al 50"));

if (numero >= 1 && numero <= 50) {

    for (let continuar = numero; continuar >= 1; continuar--) {
        let linea = "";

        for (let repeticion = 1; repeticion <= continuar; repeticion++) {
            linea += continuar;
        }

        console.log(linea);
    }

} else {
    alert("Debe ingresar un número entre 1 y 50");
}