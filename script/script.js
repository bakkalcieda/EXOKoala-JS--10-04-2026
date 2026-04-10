const zoo = document.getElementById("zoo");

// je crée et j'ajoute un ✕ dans chaque koala
// forEach c'est une méthode qui permet de parcourir chaque élément d'un tableau (ou d'une liste) et d'exécuter une fonction pour chacun!
document.querySelectorAll(".koala").forEach(function(koala) {
    const croix = document.createElement("span");
    croix.textContent = "✕";
    croix.classList.add("croix");
    koala.appendChild(croix);
});

// Délégation d'événement sur le parent #zoo!!!
zoo.addEventListener("click", function(e) {
    
    const koala = e.target.closest(".koala");
    
    if (koala) {
        koala.style.transition = "opacity 0.4s, transform 0.4s";
        koala.style.opacity = "0";
        koala.style.transform = "scale(0)";
        
        setTimeout(function() {
            koala.remove();
        }, 400);
    }
    
});

