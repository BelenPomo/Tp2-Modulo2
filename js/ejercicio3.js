/*
3- Realiza un script que pida cadenas de texto  hasta que se pulse
 “cancelar”. Al salir con “cancelar” deben mostrarse todas las cadenas
  concatenadas con un guión -.

Nota: usar confirm() https://www.w3schools.com/jsref/met_win_confirm.asp
 */


let cadena = "";
let continuar = true;

while (continuar == true) {

    const texto = prompt("Ingrese el texto que desee");

    if (cadena == "") {
        cadena = texto;
    } else {
        cadena += "-" + texto;
    }

    continuar = confirm("¿Quiere seguir escribiendo?");
}

alert(cadena);
