function playOceanSound() {
    const textPlace = document.getElementById('audio-text');
    
    // Mostramos el texto del dato
    textPlace.innerHTML = `
        <div style="color: #58a6ff; margin-top: 15px; font-weight: bold;">
            🌊 Reproduciendo sonido de olas... <br>
            DATO: El océano contiene el 97% del agua de la Tierra y es el hogar de la criatura más grande: la ballena azul.
        </div>
    `;

    // Intentamos reproducir sonido de una fuente externa
    const oceanAudio = new Audio('https://www.soundjay.com/nature/ocean-waves-1.mp3');
    oceanAudio.volume = 0.5;
    oceanAudio.play().catch(e => {
        console.log("El navegador bloqueó el audio automático. Haz clic de nuevo.");
    });
}