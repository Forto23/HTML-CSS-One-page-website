// Select elements
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close');

// Open lightbox when clicking a gallery image
document.querySelectorAll('#gallery img').forEach(img => {
  img.addEventListener('click', () => {
    const fullImg = img.getAttribute('data-full') || img.src;
    lightboxImg.src = fullImg;
    lightbox.style.display = 'flex';
  });
});

// Close when clicking the X button
closeBtn.addEventListener('click', () => {
  lightbox.style.display = 'none';
  lightboxImg.src = '';
});

// Optional: close when clicking outside the image
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = 'none';
    lightboxImg.src = '';
  }
});






