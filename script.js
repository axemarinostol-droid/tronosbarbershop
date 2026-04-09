// Función para cambiar entre pestañas
function showSection(sectionId) {
    // Ocultar todas las secciones
    const sections = document.querySelectorAll('.tab-content');
    sections.forEach(sec => {
        sec.classList.remove('active');
    });

    // Mostrar la sección seleccionada
    const target = document.getElementById(sectionId);
    if (target) {
        target.classList.add('active');
        // Hacer scroll al inicio de la sección
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Lógica del Formulario de Reserva
document.getElementById('form-reserva').addEventListener('submit', function(e) {
    e.preventDefault();

    // Obtener valores
    const servicio = document.getElementById('reserva-servicio').value;
    const barbero = document.getElementById('reserva-barbero').value;
    const fecha = document.getElementById('reserva-fecha').value;
    const hora = document.getElementById('reserva-hora').value;

    // Simulación de envío
    const btn = e.target.querySelector('.btn-confirmar');
    btn.innerText = "Procesando...";
    btn.disabled = true;

    setTimeout(() => {
        document.getElementById('form-reserva').reset();
        document.getElementById('mensaje-confirmacion').classList.remove('hidden');
        btn.innerText = "Confirmar Cita Ahora";
        btn.disabled = false;

        // Ocultar mensaje después de 5 segundos
        setTimeout(() => {
            document.getElementById('mensaje-confirmacion').classList.add('hidden');
        }, 5000);
    }, 1500);
});