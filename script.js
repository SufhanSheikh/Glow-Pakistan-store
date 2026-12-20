let buttons = document.querySelectorAll(".card button");

buttons.forEach(function(btn) {
    btn.addEventListener("click", function() {
        btn.textContent = "Added ✓";
        btn.style.backgroundColor = "#28a745";
        
        setTimeout(function() {
            btn.textContent = "Add to Cart";
            btn.style.backgroundColor = "#ff5e8a";
        }, 1500);
    });
});

let shopBtn = document.querySelector(".hero button");
if (shopBtn) {
    shopBtn.addEventListener("click", function() {
        alert("Welcome to GLOW PAKISTAN! Shop our featured products below.");
    });
}