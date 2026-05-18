
const contenedor = document.querySelector(".fond_cont");

window.addEventListener("scroll", () => {

    const posicion = contenedor.getBoundingClientRect().top;

    const pantalla = window.innerHeight;

    if(posicion < pantalla - 200){

        contenedor.classList.add("active");

    }

});
