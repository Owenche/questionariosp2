function averiguarNota(examen) {
    let resultado = 0;

    for (let i = 0; i < examen.elements.length; i++) {
        const elemento = examen.elements[i];
        if (
            elemento.type === "radio" &&
            elemento.value === "bien" &&
            elemento.checked
        ) {
            resultado++;
        }
    }

    alert(`Acertaste ${resultado} de 5 preguntas.`);
    return false; // evita que se recargue la página
}
