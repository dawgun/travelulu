// Script para interactividad de Travelulu

// Botón Explorar Destinos
document.getElementById("btnExplorar").addEventListener("click", function () {
  document.getElementById("destinos").scrollIntoView({ behavior: "smooth" });
});

// Botones "Conocer más" en las tarjetas
const botonesViaje = document.querySelectorAll(".btn-viaje");
botonesViaje.forEach((boton) => {
  boton.addEventListener("click", function (e) {
    const destino = this.parentElement.querySelector("h4").textContent;
    alert(
      `¡Gracias por tu interés en ${destino}! Pronto tendremos más información.`,
    );
  });
});

// Suscripción por email
document.getElementById("btnSuscribir").addEventListener("click", function () {
  const email = document.getElementById("emailInput").value;
  const mensaje = document.getElementById("mensaje");

  if (email && email.includes("@")) {
    mensaje.textContent = `¡Gracias por suscribirse con ${email}! Te enviaremos actualizaciones pronto.`;
    mensaje.classList.remove("hidden");
    document.getElementById("emailInput").value = "";

    // Ocultar mensaje después de 5 segundos
    setTimeout(() => {
      mensaje.classList.add("hidden");
    }, 5000);
  } else {
    alert("Por favor ingresa un correo válido");
  }
});

// Cambiar color del navbar al hacer scroll
window.addEventListener("scroll", function () {
  const navbar = document.querySelector("nav");
  if (window.scrollY > 50) {
    navbar.classList.add("shadow-lg");
  } else {
    navbar.classList.remove("shadow-lg");
  }
});

// Animación de entrada para tarjetas de experiencia
const expCards = document.querySelectorAll(".exp-card");
expCards.forEach((card, index) => {
  card.style.opacity = "0";
  card.style.animation = `fadeIn 0.6s ease forwards ${index * 0.1}s`;
});

// Keyframes para animación
const style = document.createElement("style");
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

console.log("✈️ Travelulu cargado correctamente");
