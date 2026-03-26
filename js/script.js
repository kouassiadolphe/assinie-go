document.addEventListener('DOMContentLoaded', () => {
    console.log('%cAssinieGo - Prêt 🌴', 'color:#00C2A8; font-size:18px;');

    const burger = document.getElementById('burger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    let open = false;

    burger.addEventListener('click', () => {
        open = !open;
        if (open) {
            mobileMenu.classList.remove('hidden');
            burger.innerHTML = '<i class="fas fa-times"></i>';
        } else {
            mobileMenu.classList.add('hidden');
            burger.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
});

function handleBooking(e) {
    if (e) e.preventDefault();
    alert("✅ Réservation envoyée ! Nous te contactons sur WhatsApp pour le paiement (Wave / Orange Money).");
    window.open("https://wa.me/2250171466918?text=Bonjour%20AssinieGo%2C%20je%20viens%20de%20réserver%20sur%20le%20site%20!", "_blank");
}