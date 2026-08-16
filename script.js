// ===== DATA APLIKASI =====
// Ganti iconPath dengan path gambar kamu
const aplikasi = [
    {
        id: 1,
        nama: 'Truth Or Dare',
        iconPath: 'icons/truth-or-dare.png',  // ← path gambar
        deskripsi: 'Deskripsi aplikasi 1',
        url: 'https://tod.denimulyawan.com'
    },
    // {
    //     id: 2,
    //     nama: 'Aplikasi 2',
    //     iconPath: 'icons/app2.png',
    //     deskripsi: 'Deskripsi aplikasi 2',
    //     url: 'https://aplikasi2.com'
    // },
    // {
    //     id: 3,
    //     nama: 'Aplikasi 3',
    //     iconPath: 'icons/app3.png',
    //     deskripsi: 'Deskripsi aplikasi 3',
    //     url: 'https://aplikasi3.com'
    // },
    // {
    //     id: 4,
    //     nama: 'Aplikasi 4',
    //     iconPath: 'icons/app4.png',
    //     deskripsi: 'Deskripsi aplikasi 4',
    //     url: 'https://aplikasi4.com'
    // },
    // {
    //     id: 5,
    //     nama: 'Aplikasi 5',
    //     iconPath: 'icons/app5.png',
    //     deskripsi: 'Deskripsi aplikasi 5',
    //     url: 'https://aplikasi5.com'
    // },
    // {
    //     id: 6,
    //     nama: 'Aplikasi 6',
    //     iconPath: 'icons/app6.png',
    //     deskripsi: 'Deskripsi aplikasi 6',
    //     url: 'https://aplikasi6.com'
    // }
];

// ===== RENDER MENU =====
function renderMenu() {
    const menuGrid = document.getElementById('menuGrid');

    menuGrid.innerHTML = aplikasi.map(app => `
        <a href="${app.url}" class="menu-item" target="_blank" rel="noopener noreferrer">
            <div class="icon" id="icon-${app.id}">
                <img src="${app.iconPath}" alt="${app.nama}" onerror="handleImageError(${app.id})">
                <span class="fallback">📱</span>
            </div>
            <div class="name">${app.nama}</div>
            <div class="description">${app.deskripsi}</div>
        </a>
    `).join('');
}

// ===== HANDLE ERROR GAMBAR =====
function handleImageError(id) {
    const iconDiv = document.getElementById(`icon-${id}`);
    if (iconDiv) {
        iconDiv.classList.add('error');
    }
}

// ===== MUSIC PLAYER =====
class MusicPlayer {
    constructor() {
        this.audio = document.getElementById('bgMusic');
        this.isPlaying = false;
        this.toggleBtn = document.getElementById('musicToggle');
        this.icon = document.getElementById('musicIcon');
        this.text = document.getElementById('musicText');

        this.init();
    }

    init() {
        this.audio.volume = 0.4;

        this.toggleBtn.addEventListener('click', () => {
            this.toggle();
        });

        this.audio.addEventListener('ended', () => {
            if (this.isPlaying) {
                this.audio.currentTime = 0;
                this.audio.play();
            }
        });

        this.autoPlay();
    }

    autoPlay() {
        this.audio.play().then(() => {
            this.isPlaying = true;
            this.updateUI();
        }).catch(() => {
            this.isPlaying = false;
            this.updateUI();
        });
    }

    toggle() {
        if (this.isPlaying) {
            this.audio.pause();
            this.isPlaying = false;
        } else {
            this.audio.play().catch(() => {
                alert('Klik tombol lagi untuk memutar musik');
            });
            this.isPlaying = true;
        }
        this.updateUI();
    }

    updateUI() {
        if (this.isPlaying) {
            this.icon.textContent = '🔊';
            this.text.textContent = 'Matikan Musik';
            this.toggleBtn.classList.add('playing');
        } else {
            this.icon.textContent = '🔇';
            this.text.textContent = 'Putar Musik';
            this.toggleBtn.classList.remove('playing');
        }
    }
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    renderMenu();
    const music = new MusicPlayer();

    console.log('🚀 Menu Aplikasi siap!');
    console.log('📝 Edit data aplikasi di file script.js');
    console.log('🖼️  Taruh gambar icon di folder icons/');
});