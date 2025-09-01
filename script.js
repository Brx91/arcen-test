// Handles form submission
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    alert('¡Gracias por tu mensaje! En breve nos pondremos en contacto contigo.');
    
    this.reset();
});
// Image Modal functionality
const modal = document.getElementById('modal');
const modalImg = document.getElementById('expandedImg');
const captionText = document.getElementById('caption');

function expandImage(element) {
    modal.style.display = 'flex'; /* Lo cambiamos a flex para centrar */
    modalImg.src = element.src;
    captionText.innerHTML = element.alt;
}

function closeModal() {
    modal.style.display = 'none';
}