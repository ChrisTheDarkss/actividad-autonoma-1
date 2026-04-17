// Esperamos a que el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", function() {
    
    // Uso de document.getElementById para capturar el formulario
    const formulario = document.getElementById("registroForm");
    
    // Uso de document.querySelector para capturar el botón (como ejemplo de uso)
    const botonEnvio = document.querySelector("#btnEnviar");

    // Captura del evento de envío
    formulario.addEventListener("submit", function(event) {
        
        // Evitar el comportamiento por defecto (que la página se recargue)
        event.preventDefault();

        // Si el formulario pasa las validaciones de HTML5
        alert("Los datos fueron enviados correctamente");

        //  Limpiar el formulario después del envío
        formulario.reset();
    });
});