const songInfo = [
  {
    listeners: "47,248,192 monthly listeners",
    bg: "#1a0541",
    bgScrolled: "linear-gradient(to top, #000 10%, #210654 90%)",
    credit2: "Jacob Kasher Hindlin",
    role2: "Composer • Lyricist",
  },
  {
    listeners: "203,373,813 monthly listeners",
    bg: "#3b0764",
    bgScrolled: "linear-gradient(to top, #000 10%, #3b0764 90%)",
    credit2: "Lill Gollu",
    role2: "Composer • Lyricist",
  },
  {
    listeners: "3,756,670 monthly listeners",
    bg: "#4f1d4c",
    bgScrolled: "linear-gradient(to top, #000 10%, #4f1d4c 90%)",
    credit2: "Anmol Ashish",
    role2: "Composer • Lyricist",
  },
  {
    listeners: "116,939,653 monthly listeners",
    bg: "#450a0a",
    bgScrolled: "linear-gradient(to top, #000 10%, #450a0a 90%)",
    credit2: "Max Martin",
    role2: "Composer • Lyricist",
  },
  {
    listeners: "49,917,666 monthly listeners",
    bg: "#642d1a",
    bgScrolled: "linear-gradient(to top, #000 10%, #642d1a 90%)",
    credit2: "Vishal Dadlani",
    role2: "Composer • Lyricist",
  },
  {
    listeners: "2,773,337 monthly listeners",
    bg: "#14532d",
    bgScrolled: "linear-gradient(to top, #000 10%, #14532d 90%)",
    credit2: "TEDD",
    role2: "Composer • Lyricist",
  },
];

let shuffle = false;
let like = false;
let audioPlayer = document.getElementById("audioPlayer");
let playBtn = document.getElementById("playBtn");
let playIcon = document.getElementById("playIcon");
let currentImg = document.getElementById("currentImg");
let soundBar = document.getElementById("soundBar");
let liked = document.querySelectorAll(".row");
let bigPlay = document.getElementById("bigPlay");
let sideImg = document.getElementById("sideImg");
let sideSong = document.getElementById("sideSong");
let sideArtist = document.getElementById("sideArtist");
let credits = document.getElementById("credits");

function updatePlayer() {
  currentSong.textContent = song[counter].querySelectorAll("p")[0].textContent;
  currentArtist.textContent = song[counter].querySelectorAll("p")[1].textContent;
  sideSong.textContent = song[counter].querySelectorAll("p")[0].textContent;
  sideArtist.textContent = song[counter].querySelectorAll("p")[1].textContent;
  credits.textContent = song[counter].querySelectorAll("p")[1].textContent;
  currentImg.src = imgsrc[counter];
  sideImg.src = imgsrc[counter];
  updateSongView();
  audioPlayer.src = songsrc[counter];
  audioPlayer.play();
  playIcon.classList.replace("fa-play", "fa-pause");
}
function nextSong() {
  if (shuffle === true) {
    counter = Math.floor(Math.random() * song.length);
  } else {
    counter++;
    if (counter >= song.length) {
      counter = 0;
    }
  }
  updatePlayer();
}

function togglePlay() {
  if (audioPlayer.paused) {
    audioPlayer.play();
    playIcon.classList.replace("fa-play", "fa-pause");
  } else {
    audioPlayer.pause();
    playIcon.classList.replace("fa-pause", "fa-play");
  }
}

document.addEventListener("keydown", function (e) {
  if (e.code === "Space" && e.target !== searchSong) {
    e.preventDefault();
    togglePlay();
  }
});

playBtn.addEventListener("click", togglePlay);

let songsrc = ["/media/songs/song1.mp3", "/media/songs/song2.mp3", "/media/songs/song3.mp3", "/media/songs/song4.mp3", "/media/songs/song5.mp3", "/media/songs/song6.mp3"];
let song1 = document.getElementById("song1");
let song2 = document.getElementById("song2");
let song3 = document.getElementById("song3");
let song4 = document.getElementById("song4");
let song5 = document.getElementById("song5");
let song6 = document.getElementById("song6");
let song = [song1, song2, song3, song4, song5, song6];

let imgsrc = [
  "/static/music/assets/attention.jpg",
  "/static/music/assets/blue eyes.jpg",
  "/static/music/assets/kabhi.jpg",
  "/static/music/assets/a lonely night.jpg",
  "/static/music/assets/balam pichkari.jpg",
  "/static/music/assets/changiyan.jpg",
];
let img1 = document.getElementById("one");
let img2 = document.getElementById("two");
let img3 = document.getElementById("three");
let img4 = document.getElementById("four");
let img5 = document.getElementById("five");
let img6 = document.getElementById("six");
let image = [img1, img2, img3, img4, img5, img6];

let counter = 0;
let currentArtist = document.getElementById("currentArtist");
let currentSong = document.getElementById("currentSong");
let forBtn = document.getElementById("forBtn");
let prevBtn = document.getElementById("prevBtn");

forBtn.addEventListener("click", function () {
  nextSong();
});

prevBtn.addEventListener("click", function () {
  counter--;
  if (counter < 0) {
    counter = song.length - 1;
  }
  updatePlayer();
});

let currentTime = document.getElementById("currentTime");
let totalDuration = document.getElementById("totalDuration");

function formatTime(seconds) {
  let mins = Math.floor(seconds / 60);
  let sec = Math.floor(seconds % 60);
  if (sec < 10) {
    sec = "0" + sec;
  }
  return mins + ":" + sec;
}
let progressBar = document.getElementById("progressBar");
audioPlayer.addEventListener("loadedmetadata", function () {
  progressBar.max = audioPlayer.duration;
  totalDuration.textContent = formatTime(audioPlayer.duration);
});

audioPlayer.addEventListener("timeupdate", function () {
  progressBar.value = audioPlayer.currentTime;
  currentTime.textContent = formatTime(audioPlayer.currentTime);
});

progressBar.addEventListener("input", function () {
  audioPlayer.currentTime = progressBar.value;
});

audioPlayer.addEventListener("ended", function () {
  nextSong();
});

let volumeSlider = document.getElementById("volumeSlider");
volumeSlider.addEventListener("input", function () {
  audioPlayer.volume = volumeSlider.value;
  if (audioPlayer.volume === 0) {
    volumeIcon.classList.replace("fa-volume-high", "fa-volume-mute");
  } else {
    volumeIcon.classList.replace("fa-volume-mute", "fa-volume-high");
  }
});

let volumeBtn = document.getElementById("volumeBtn");
let volumeIcon = document.getElementById("volumeIcon");
volumeBtn.addEventListener("click", function () {
  if (volumeIcon.classList.contains("fa-volume-high")) {
    audioPlayer.volume = 0;
    volumeIcon.classList.replace("fa-volume-high", "fa-volume-mute");
    volumeSlider.value = 0;
  } else {
    audioPlayer.volume = 1;
    volumeIcon.classList.replace("fa-volume-mute", "fa-volume-high");
    volumeSlider.value = 1;
  }
});

let searchSong = document.getElementById("searchSong");
searchSong.addEventListener("input", function () {
  let found = 0;
  song.forEach(function (card) {
    let cardText = card.textContent.toLowerCase();
    let searchText = searchSong.value.toLowerCase();
    if (cardText.includes(searchText)) {
      found++;
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});

let shuffleBtn = document.getElementById("shuffleBtn");
let shuffleBtn2 = document.getElementById("shuffleBtn2");
let downloadBtn = document.getElementById("downloadBtn");

function toggleShuffle() {
  shuffle = !shuffle;
  shuffleBtn.classList.toggle("text-violet-400", shuffle);
  shuffleBtn2.classList.toggle("text-violet-200", !shuffle);
  shuffleBtn2.classList.toggle("text-violet-400", shuffle);
}

let likeBtn = document.getElementById("likeBtn");
likeBtn.addEventListener("click", function () {
  like = !like;
  if (like === true) {
    likeBtn.classList.add("text-violet-400");
  } else {
    likeBtn.classList.remove("text-violet-400");
  }
});

downloadBtn.addEventListener("click", () => {
  downloadBtn.classList.toggle("text-violet-400");
});
shuffleBtn.addEventListener("click", toggleShuffle);
shuffleBtn2.addEventListener("click", toggleShuffle);

liked.forEach(function (row, index) {
  row.addEventListener("click", function () {
    if (counter === index && audioPlayer.src) togglePlay();
    else {
      counter = index;
      updatePlayer();
    }
  });
});

let edgeWrap = document.getElementById("edgeWrap");
let likedLeft = document.getElementById("likedLeft");

audioPlayer.addEventListener("play", () => {
    soundBar.classList.toggle("hidden");
    layout.dataset.side = 'open';
    edgeWrap.classList.toggle("hidden");
    likedLeft.classList.replace("mr-4", "mr-8");
    layout.classList.toggle("bottom-28");
  },
  { once: true },
);

bigPlay.addEventListener("click", function () {
  if (!audioPlayer.src) updatePlayer();
  else {
    togglePlay();
  }
});

const toggleBtn = document.getElementById('toggleSide');
const layout = document.getElementById('layout');
const edgeBtn = document.getElementById("edgeBtn");

toggleBtn.addEventListener('click', () => {
    if (layout.dataset.side === 'open') {
        layout.dataset.side = 'closed';
    } else {
        layout.dataset.side = 'open';
    }
});

edgeBtn.addEventListener('click', () => {
    if (layout.dataset.side === 'open') {
        layout.dataset.side = 'closed';
    } else {
        layout.dataset.side = 'open';
    }
});

document.querySelectorAll(".follow").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const active = btn.classList.toggle("following");
    btn.textContent = active ? "following" : "follow";
  });
});

const songView = document.getElementById("songView");
const backLink = document.getElementById("backLink");
const songBg = document.getElementById("songBg");

function applyBg() {
  const info = songInfo[counter] || songInfo[0];
  songBg.style.background =
    songView.dataset.scrolled === "true" ? info.bgScrolled : info.bg;
}

function updateSongView() {
  const info = songInfo[counter];
  const next = (counter + 1) % song.length;
  const artist = song[counter].querySelectorAll("p")[1].textContent;

  document.getElementById("songCover").src = imgsrc[counter];
  document.getElementById("songArtistName").textContent = artist;
  document.getElementById("songListeners").textContent = info.listeners;
  document.getElementById("songCredit").textContent = artist;
  document.getElementById("songCredit2").textContent = info.credit2;
  document.getElementById("songCredit2Role").textContent = info.role2;
  document.getElementById("queueImg").src = imgsrc[next];
  document.getElementById("queueSong").textContent = song[next].querySelectorAll("p")[0].textContent;
  document.getElementById("queueArtist").textContent = song[next].querySelectorAll("p")[1].textContent;

  songBg.dataset.color = info.bg;
  applyBg();

  document.querySelectorAll(".follow").forEach(function (btn) {
    btn.classList.remove("following");
    btn.textContent = "follow";
  });
}

function showSong() {
  layout.style.display = "none";
  songView.style.display = "block";
  window.scrollTo(0, 0);
}
function showList() {
  songView.style.display = "none";
  songView.dataset.scrolled = false;
  applyBg();
  layout.style.display = "";
}

document.getElementById("expand").addEventListener("click", showSong);
document.getElementById("fwdBtn").addEventListener("click", showSong);
document.getElementById("collapseTitle").addEventListener("click", showList);
document.getElementById("collapseIcon").addEventListener("click", showList);
backLink.addEventListener("click", function (e) {
  if (songView.style.display === "block") {
    e.preventDefault();
    showList();
  }
});

window.addEventListener("scroll", function () {
  songView.dataset.scrolled = scrollY > 50;
  applyBg();
});
