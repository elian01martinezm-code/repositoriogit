let aprobado = 0;
let reprobado = 0;
let nota = 0;

for ( let i = 1; i <= 3; i++) {
    nota = parseFloat(prompt(`ingrese la nota del estudiante ${i}`))
     if (nota >= 3.5) {
        aprobado++
     } else {
        reprobado++
     }

}
    console.log(`El numero de estudiantes aprobados es: ${aprobado}`);
    console.log(`El numero de estudiantes reprobados es: ${reprobado}`);