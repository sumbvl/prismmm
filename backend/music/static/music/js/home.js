const API_URL = "/api/songs/";

const audioPlayer = document.getElementById("audioPlayer");
const songGrid = document.getElementById("songGrid");
const noResults = document.getElementById("noResults");
const searchSong = document.getElementById("searchSong");
const soundBar = document.getElementById("soundBar");
const sideBar = document.getElementById("sideBar");
const bigPlay = document.getElementById("bigPlay");
const vinyl = document.getElementById("vinyl");
const vinylArt = document.getElementById("vinyl-art");
const currentImg = document.getElementById("currentImg");
const currentSong = document.getElementById("currentSong");
const currentArtist = document.getElementById("currentArtist");
const playBtn = document.getElementById("playBtn");
const playIcon = document.getElementById("playIcon");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("forBtn");
const shuffleBtn = document.getElementById("shuffleBtn");
const likeBtn = document.getElementById("likeBtn");
const currentTime = document.getElementById("currentTime");
const totalDuration = document.getElementById("totalDuration");
const progressBar = document.getElementById("progressBar");
const volumeSlider = document.getElementById("volumeSlider");
const volumeBtn = document.getElementById("volumeBtn");
const volumeIcon = document.getElementById("volumeIcon");

let tracks = [];
let currentIndex = 0;
let shuffle = false;
let liked = false;

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

function getCover(track) {
  return track.cover_art || "/static/music/assets/no song.jpg";
}

function getArtistNames(track) {
  return Array.isArray(track.artists) ? track.artists.join(", ") : "Unknown artist";
}

function createSongCard(track, index) {
  const card = document.createElement("button");
  card.type = "button";
  card.className =
    "song-card group rounded-2xl border border-white/10 bg-white/5 p-3 text-left transition hover:-translate-y-1 hover:bg-white/10 hover:cursor-pointer";
  card.dataset.searchText = `${track.title} ${getArtistNames(track)} ${track.album || ""}`.toLowerCase();

  const imageWrap = document.createElement("div");
  imageWrap.className = "relative";

  const image = document.createElement("img");
  image.src = getCover(track);
  image.alt = `${track.title} cover art`;
  image.className = "relative h-70 w-70 rounded-xl object-cover";
  image.onerror = () => {
    image.onerror = null;
    image.src = "/static/music/assets/no song.jpg";
  };

  const playBadge = document.createElement("span");
  playBadge.className =
    "absolute bottom-3 right-3 grid size-11 place-items-center rounded-full bg-white text-black opacity-0 shadow-lg transition group-hover:opacity-100";
  playBadge.innerHTML = '<i class="fa-solid fa-play" aria-hidden="true"></i>';
  imageWrap.append(image, playBadge);

  const title = document.createElement("p");
  title.className = "mt-3 font-bold text-white";
  title.textContent = track.title;

  const artist = document.createElement("p");
  artist.className = "text-sm text-zinc-500";
  artist.textContent = getArtistNames(track);

  card.append(imageWrap, title, artist);
  card.addEventListener("click", () => {
    if (currentIndex === index && audioPlayer.getAttribute("src")) {
      togglePlay();
    } else {
      playTrack(index);
    }
  });

  return card;
}

function renderSongs() {
  songGrid.replaceChildren();
  tracks.forEach((track, index) => {
    songGrid.appendChild(createSongCard(track, index));
  });
  songGrid.appendChild(noResults);
  filterSongs();
}

function filterSongs() {
  const query = searchSong.value.trim().toLowerCase();
  let visibleCount = 0;

  songGrid.querySelectorAll(".song-card").forEach((card) => {
    const matches = card.dataset.searchText.includes(query);
    card.classList.toggle("hidden", !matches);
    if (matches) visibleCount += 1;
  });

  noResults.textContent = tracks.length
    ? "No songs found"
    : "No songs are available yet. Add songs in Django admin.";
  noResults.classList.toggle("hidden", visibleCount > 0);
}

async function loadSongs() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`Song API returned HTTP ${response.status}`);
    }

    const data = await response.json();
    tracks = Array.isArray(data) ? data : [];
    renderSongs();
  } catch (error) {
    console.error("Could not load songs from Django:", error);
    tracks = [];
    renderSongs();
    noResults.textContent =
      "Could not load songs. Make sure Django is running, then refresh this page.";
    noResults.classList.remove("hidden");
  }
}

function updatePlayIcon() {
  const isPlaying = !audioPlayer.paused;
  playIcon.classList.toggle("fa-play", !isPlaying);
  playIcon.classList.toggle("fa-pause", isPlaying);
}

function playTrack(index) {
  if (!tracks.length || index < 0 || index >= tracks.length) return;

  currentIndex = index;
  const track = tracks[currentIndex];
  const cover = getCover(track);

  currentSong.textContent = track.title;
  currentArtist.textContent = getArtistNames(track);
  currentImg.src = cover;
  vinylArt.src = cover;
  audioPlayer.src = track.audio_file;
  audioPlayer.play().catch((error) => {
    console.error("Audio could not start:", error);
  });
  liked = false;
  likeBtn.classList.remove("text-violet-400");
}

function playNext() {
  if (!tracks.length) return;

  if (shuffle && tracks.length > 1) {
    let nextIndex = currentIndex;
    while (nextIndex === currentIndex) {
      nextIndex = Math.floor(Math.random() * tracks.length);
    }
    playTrack(nextIndex);
    return;
  }

  playTrack((currentIndex + 1) % tracks.length);
}

function playPrevious() {
  if (!tracks.length) return;
  const previousIndex = (currentIndex - 1 + tracks.length) % tracks.length;
  playTrack(previousIndex);
}

function togglePlay() {
  if (!tracks.length) return;

  if (!audioPlayer.getAttribute("src")) {
    playTrack(currentIndex);
  } else if (audioPlayer.paused) {
    audioPlayer.play().catch((error) => {
      console.error("Audio could not start:", error);
    });
  } else {
    audioPlayer.pause();
  }
}

playBtn.addEventListener("click", togglePlay);
nextBtn.addEventListener("click", playNext);
prevBtn.addEventListener("click", playPrevious);

bigPlay.addEventListener("click", () => {
  if (!audioPlayer.getAttribute("src")) {
    playTrack(0);
  } else {
    togglePlay();
  }
});

searchSong.addEventListener("input", filterSongs);

shuffleBtn.addEventListener("click", () => {
  shuffle = !shuffle;
  shuffleBtn.classList.toggle("text-violet-400", shuffle);
});

likeBtn.addEventListener("click", () => {
  liked = !liked;
  likeBtn.classList.toggle("text-violet-400", liked);
});

audioPlayer.addEventListener("play", () => {
  soundBar.classList.remove("hidden");
  sideBar.classList.add("bottom-28");
  vinyl.dataset.playing = "true";
  updatePlayIcon();
});

audioPlayer.addEventListener("pause", () => {
  vinyl.dataset.playing = "false";
  updatePlayIcon();
});

audioPlayer.addEventListener("ended", playNext);

audioPlayer.addEventListener("loadedmetadata", () => {
  progressBar.max = Number.isFinite(audioPlayer.duration)
    ? audioPlayer.duration
    : 0;
  totalDuration.textContent = formatTime(audioPlayer.duration);
});

audioPlayer.addEventListener("timeupdate", () => {
  progressBar.value = audioPlayer.currentTime;
  currentTime.textContent = formatTime(audioPlayer.currentTime);
});

progressBar.addEventListener("input", () => {
  audioPlayer.currentTime = Number(progressBar.value);
});

volumeSlider.addEventListener("input", () => {
  audioPlayer.volume = Number(volumeSlider.value);
  volumeIcon.classList.toggle("fa-volume-mute", audioPlayer.volume === 0);
  volumeIcon.classList.toggle("fa-volume-high", audioPlayer.volume > 0);
});

volumeBtn.addEventListener("click", () => {
  const shouldMute = audioPlayer.volume > 0;
  audioPlayer.volume = shouldMute ? 0 : 1;
  volumeSlider.value = String(audioPlayer.volume);
  volumeIcon.classList.toggle("fa-volume-mute", shouldMute);
  volumeIcon.classList.toggle("fa-volume-high", !shouldMute);
});

document.addEventListener("keydown", (event) => {
  const target = event.target;
  const isTyping =
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target.isContentEditable;

  if (event.code === "Space" && !isTyping) {
    event.preventDefault();
    togglePlay();
  }
});

loadSongs();

