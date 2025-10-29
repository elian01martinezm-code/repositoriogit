  const prompt = require("prompt-sync")(); 


let cantidad = parseInt(prompt("¿Cuántos números desea ingresar?: "));

for (let i = 1; i <= cantidad; i++) {
  let numero = parseFloat(prompt(`Ingrese el número ${i}: `));

  if (isNaN(numero)) {
    console.log("Por favor, ingrese un valor numérico válido.");
  } else if (numero % 2 === 0) {
    console.log(`El número ${numero} es par `);
  } else {
    console.log(`El número ${numero} es impar`);
  }
}

console.log(" Todos los números fueron evaluados.");