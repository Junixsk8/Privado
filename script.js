// CONFIG: senha definida aqui
const SECRET = '2610';

// ELEMENTOS
const openAccess = document.getElementById('openAccess');
const modal = document.getElementById('modal');
const closeModal = document.getElementById('closeModal');
const confirmPass = document.getElementById('confirmPass');
const passwordInput = document.getElementById('password');
const gallery = document.getElementById('gallery');
const hero = document.getElementById('hero');
const logout = document.getElementById('logout');
const musicBtn = document.getElementById('musicBtn');
const bgm = document.getElementById('bgm');

const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbClose = document.getElementById('lbClose');

// abrir modal
openAccess.addEventListener('click', () => {
    modal.classList.remove('hidden');
    passwordInput.focus();
});

// fechar modal
closeModal.addEventListener('click', () => {
    modal.classList.add('hidden');
});

// confirmar senha
confirmPass.addEventListener('click', (e) => {
    e.preventDefault();
    if (passwordInput.value.trim() === SECRET) {
        modal.classList.add('hidden');
        showGallery();
    } else {
        alert('Senha incorreta!');
        passwordInput.value = '';
    }
});

function showGallery() {
    hero.classList.add('hidden');
    gallery.classList.remove('hidden');

    // música
    bgm.play().catch(() => {});
    musicBtn.textContent = "⏸ Pausar";
}

// logout
logout.addEventListener('click', () => {
    gallery.classList.add('hidden');
    hero.classList.remove('hidden');
    bgm.pause();
    bgm.currentTime = 0;
});

// música toggle
musicBtn.addEventListener('click', () => {
    if (bgm.paused) {
        bgm.play();
        musicBtn.textContent = "⏸ Pausar";
    } else {
        bgm.pause();
        musicBtn.textContent = "▶ Música";
    }
});

// LIGHTBOX
document.querySelectorAll('.thumb').forEach(a => {
    a.addEventListener('click', (e) => {
        e.preventDefault();
        lbImg.src = a.getAttribute('href');
        lb.classList.remove('hidden');
    });
});

lbClose.addEventListener('click', () => {
    lb.classList.add('hidden');
});
