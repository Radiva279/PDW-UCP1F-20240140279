// --- LOGIKA GANTI FOTO ---
const myImages = ['gallery/image1.jpg', 'gallery/image2.jpg', 'gallery/image3.jpg', 'gallery/image4.jpg', 'gallery/image5.jpg'];
let currentIndex = 0;

function changeImage() {
    const img = document.getElementById('mainImg');
    currentIndex = (currentIndex + 1) % myImages.length;
    img.src = myImages[currentIndex];
}

// --- LOGIKA AUDIO PLAYER ---
const audio = document.getElementById('myAudio');
const progressBar = document.getElementById('audioProgress');
const currentTimeText = document.getElementById('currentTime');
const totalTimeText = document.getElementById('totalTime');

function playAudio() { audio.play(); }
function stopAudio() { 
    audio.pause(); 
    audio.currentTime = 0; 
}

audio.ontimeupdate = function() {
    if (!isNaN(audio.duration)) {
        progressBar.max = audio.duration;
        progressBar.value = audio.currentTime;
        currentTimeText.innerText = formatTime(audio.currentTime);
        totalTimeText.innerText = formatTime(audio.duration);
    }
};

function formatTime(seconds) {
    let min = Math.floor(seconds / 60);
    let sec = Math.floor(seconds % 60);
    return min + ":" + (sec < 10 ? '0' + sec : sec);
}

progressBar.oninput = function() { audio.currentTime = progressBar.value; };