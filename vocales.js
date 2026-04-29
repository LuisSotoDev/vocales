const prompt = require('prompt-sync')();
let palabra = prompt("Ingresa una palabra: ");

function contarVocales(palabra) {
    let contador = 0;
    let i = 0;

    palabra = palabra.toLowerCase();

    while (i < palabra.length) {
        let letra = palabra[i];
        console.log(`Valor de letra: ${letra}`);

        if (
            letra === 'a' ||
            letra === 'e' ||
            letra === 'i' ||
            letra === 'o' ||
            letra === 'u'
        ) {
            contador++;
        }

        i++;
        console.log(`El valor de i es:  ${i}`);
    }

    return contador + " vocales";
}
console.log("tu palabre tiene: "+contarVocales(palabra));