const songs = [
    {
        title: "Patricinha de Olho Azul",
        artist: "Grupo Bom Gosto",
        src: "assets/bomgosto-patricinha-de-olho-azul-ccc5895d.mp3",
        cover: "./assets/bomgosto.jpg"
    },
    {
        title: "Sugar",
        artist: "Maroon 5",
        src: "assets/Maroon 5 - Sugar (Lyrics).mp3",
        cover: "./assets/sugar5.jpg"
    },
    {
        title: "Eu Vou na Sua Casa",
        artist: "BIN, Felipe Amorim e Vitão",
        src: "assets/Felipe Amorim, Bin, Vitão, Malibu - Eu Vou Na Sua Casa (Penelope) - Lyric Vídeo.mp3",
        cover: "assets/felipeamo.jpg"
    },
    {
        title: "Love",
        artist: "Keyshia Cole",
        src: "assets/Love.mp3",
        cover: "assets/love.webp"
    },
    {
        title: "Rock That Body",
        artist: "Black Eyed Peas",
        src: "assets/Rock That Body.mp3",
        cover: "assets/rock.webp"
    },
    {
        title: "Company",
        artist: "Justin Bieber",
        src: "assets/Justin Bieber - Company (Audio).mp3",
        cover: "assets/company.webp"
    }
];

const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const progress = document.getElementById('progress');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const cover = document.getElementById('cover');
const playlistEl = document.getElementById('playlist');

let currentSongIndex = 0;
let isPlaying = false;

function loadSong(index) {
    const song = songs[index];
    title.textContent = song.title;
    artist.textContent = song.artist;
    audio.src = song.src;
    cover.src = song.cover;

    updateActivePlaylistItem();
}

function playSong() {
    audio.play();
    isPlaying = true;
    playBtn.textContent = '⏸';
}

function pauseSong() {
    audio.pause();
    isPlaying = false;
    playBtn.textContent = '▶';
}

playBtn.addEventListener('click', () => {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

prevBtn.addEventListener('click', () => {
    currentSongIndex--;
    if (currentSongIndex < 0) currentSongIndex = songs.length - 1;
    loadSong(currentSongIndex);
    playSong();
});

nextBtn.addEventListener('click', () => {
    currentSongIndex++;
    if (currentSongIndex > songs.length - 1) currentSongIndex = 0;
    loadSong(currentSongIndex);
    playSong();
});

audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
        const progressPercent = (audio.currentTime / audio.duration) * 100;
        progress.value = progressPercent;
    }
});

progress.addEventListener('input', () => {
    if (audio.duration) {
        const seekTime = (progress.value / 100) * audio.duration;
        audio.currentTime = seekTime;
    }
});

audio.addEventListener('ended', () => {
    nextBtn.click();
});

function createPlaylist() {
    songs.forEach((song, index) => {
        const li = document.createElement('li');
        li.textContent = `${song.title} - ${song.artist}`;
        li.addEventListener('click', () => {
            currentSongIndex = index;
            loadSong(currentSongIndex);
            playSong();
        });
        playlistEl.appendChild(li);
    });
}

function updateActivePlaylistItem() {
    Array.from(playlistEl.children).forEach((li, idx) => {
        li.classList.toggle('active', idx === currentSongIndex);
    });
}

// Inicializa o player
createPlaylist();
loadSong(currentSongIndex);
