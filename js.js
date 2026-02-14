document.getElementById('btnSurprise').addEventListener('click', function() {
    // 1. Efecto de confeti
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#d4a373', '#f4e1d2', '#3e3a37']
    });

    // 2. Mostrar mensaje oculto con una pequeña transición
    const mensaje = document.getElementById('mensaje-final');
    mensaje.style.display = 'block';
    
    // 3. Cambiar el botón
    this.innerText = "¡Eres lo mejor de mi vida!";
    this.style.backgroundColor = "#d4a373";
});