  function subirArriba() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth' // Para un desplazamiento suave
            });
        }

        // Muestra el botón al hacer scroll
        window.onscroll = function() {
            if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
                document.querySelector(".btn-subir").style.display = "block";
            } else {
                document.querySelector(".btn-subir").style.display = "none";
            }
        };