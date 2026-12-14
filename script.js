// Upload & Add New Polaroid Photos
const photoUpload = document.getElementById('photoUpload');
const polaroidGrid = document.getElementById('polaroidGrid');
const tapeClasses = ['tape-matcha', 'tape-choco', 'tape-cream'];
const rotations = ['-2deg', '2deg', '-1.5deg', '1.5deg', '-2.5deg'];

photoUpload.addEventListener('change', function (e) {
  const files = Array.from(e.target.files);
  files.forEach((file) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = function (event) {
      const randomTape = tapeClasses[Math.floor(Math.random() * tapeClasses.length)];
      const randomRot = rotations[Math.floor(Math.random() * rotations.length)];

      const card = document.createElement('div');
      card.className = 'polaroid';
      card.style.setProperty('--rot', randomRot);
      card.innerHTML = `
        <div class="washi-tape ${randomTape}"></div>
        <div class="photo-frame" onclick="openLightbox(this)">
          <img src="${event.target.result}" alt="Kenangan Baru">
        </div>
        <p class="caption" contenteditable="true">Kenangan manis baru kita 🤎✨</p>
      `;
      polaroidGrid.appendChild(card);
    };
    reader.readAsDataURL(file);
  });
  photoUpload.value = '';
});

// Toggle Envelope & Thank You Letter
function toggleEnvelope() {
  const envelope = document.getElementById('envelope');
  const letterPaper = document.getElementById('letterPaper');
  envelope.classList.toggle('hidden');
  letterPaper.classList.toggle('open');
}

// Lightbox Preview
function openLightbox(frameEl) {
  const img = frameEl.querySelector('img');
  const caption = frameEl.nextElementSibling.innerText;
  document.getElementById('lightboxImg').src = img.src;
  document.getElementById('lightboxCaption').innerText = caption;
  document.getElementById('lightbox').classList.add('active');
}

function closeLightbox(e) {
  if (e.target.id === 'lightbox' || e.target.classList.contains('lightbox-close')) {
    document.getElementById('lightbox').classList.remove('active');
  }
}