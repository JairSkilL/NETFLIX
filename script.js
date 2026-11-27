
function abrirModal(archivo, titulo, descripcion, capitulo = "Cap. 1") {
    const modal = document.getElementById('modal');
    const imgElement = document.getElementById('modal-img');
    const videoElement = document.getElementById('modal-video');
 
    videoElement.pause();
    videoElement.currentTime = 0;

    
    if (archivo.endsWith('.mp4') || archivo.endsWith('.webm') || archivo.endsWith('.mov')) {
        imgElement.style.display = "none"; 
        videoElement.style.display = "block"; 
        
        videoElement.src = archivo;
        
      
        videoElement.loop = true;      
        videoElement.muted = true;     
        videoElement.autoplay = true;  

   
        const musicaFondo = document.getElementById('musica-fondo');
        if (musicaFondo) musicaFondo.pause();

        let playPromise = videoElement.play();
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.log("El navegador bloqueó el autoplay.");
            });
        }
    } else {
        videoElement.style.display = "none"; 
        imgElement.style.display = "block"; 
        imgElement.src = archivo;
    }
    
  
    document.getElementById('modal-title').innerText = titulo;
    document.getElementById('modal-desc').innerText = descripcion;

    const tagCapitulo = document.querySelector('.modal-tags .tag-text');
    if (tagCapitulo) {
        tagCapitulo.innerText = capitulo;
    }

    modal.style.display = "block";
}


function cerrarModal() {
    const modal = document.getElementById('modal');
    const videoElement = document.getElementById('modal-video');
    
    if (videoElement) {
        videoElement.pause(); 
    }

 
    const musicaFondo = document.getElementById('musica-fondo');
    if (musicaFondo) {
        musicaFondo.play();
    }

    modal.style.display = "none";
}


window.addEventListener('click', function(event) {
    const modal = document.getElementById('modal');
    
  
    if (event.target === modal) {
        cerrarModal();
    }
});

// Pequeña sorpresa para el botón de reproducir
function alertaPlay() {
    alert("¡Felicidades por nuestro 1 año y 6 meses! Mi Pandita Hermosa ❤️ \n\nPrepárate, porque lo mejor de nuestra serie apenas comienza...");
}
