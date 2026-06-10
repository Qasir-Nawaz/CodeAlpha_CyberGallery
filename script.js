const galleryItems = document.querySelectorAll('.gallery-item');
const filterBtns = document.querySelectorAll('.filter-btn');
const lightbox = document.getElementById('lightbox');
const modalLabel = document.getElementById('modal-label');
const modalInfo = document.getElementById('modal-info');
const closeLightbox = document.getElementById('close-lightbox');

// Sound Effect Trigger Beep
const playBeep = () => {
    const context = new (window.AudioContext || window.webkitAudioContext)();
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(850, context.currentTime);
    gain.gain.setValueAtTime(0.04, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.00001, context.currentTime + 0.08);
    osc.connect(gain); gain.connect(context.destination);
    osc.start(); osc.stop(context.currentTime + 0.08);
};

// Filter tab processing routing
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        playBeep();
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');
        const target = btn.getAttribute('data-target');

        galleryItems.forEach(item => {
            if (target === 'all' || item.getAttribute('data-category') === target) {
                item.style.display = 'flex'; // Triggers smooth system visibility grid shift
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Modal tracking string extraction
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        playBeep();
        const nodeName = item.querySelector('.card-status-bar span:first-child').innerText;
        const terminalLog = item.getAttribute('data-log');

        modalLabel.innerText = `>> DIAGNOSTIC_TRACE: ${nodeName}`;
        modalInfo.innerText = terminalLog;
        lightbox.classList.add('active');
    });
});

if (closeLightbox) {
    closeLightbox.addEventListener('click', () => { playBeep(); lightbox.classList.remove('active'); });
}
if (lightbox) {
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('active'); });
}