// 1️ getElementById
document.getElementById("btnColor").onclick = function() {
    document.getElementById("titulo").style.color = "yellow";
};

// 2️ querySelector
document.querySelector(".parrafo").onclick = function() {
    this.style.color = "lightgreen";
};

// 3️ querySelector
document.querySelector("#inputTexto").addEventListener("keyup", function() {
    document.querySelector("#resultado").textContent = this.value;
});

// 4️ querySelectorAll
document.querySelectorAll(".lista li").forEach(function(item) {
    item.onclick = function() {
        this.style.backgroundColor = "orange";
    };
});

// 5️ getElementsByTagName
document.getElementsByTagName("footer")[0].onclick = function() {
    this.style.backgroundColor = "black";
};

// 6️ Cambio de lista
document.getElementById("btnLista").onclick = function() {
    let items = document.querySelectorAll(".lista li");
    items.forEach(function(item) {
        item.textContent = "Elemento Modificado";
    });
};

// 7️ Cambio de imagen
let imagen = document.getElementById("imagen");
let cambiada = false;

document.getElementById("btnImagen").onclick = function() {
    if (!cambiada) {
        imagen.src = "images.jpeg";
        cambiada = true;
    } else {
        imagen.src = "img.webp";
        cambiada = false;
    }
};

// 8️ Doble clic
document.getElementById("titulo").ondblclick = function() {
    alert("Has hecho doble clic en la etiqueta 1");
};