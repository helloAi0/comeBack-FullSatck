async function getSongs() {
    try {
        // Fetch the HTML file from your local server
        const res = await fetch("http://127.0.0.1:3001/song.html");
        const html = await res.text();

        // Create a temporary container to parse the HTML
        const div = document.createElement("div");
        div.innerHTML = html;

        // Select all .song elements
        const songElements = div.querySelectorAll(".song");
        const songs = [];

        // Extract song info
        songElements.forEach(song => {
            const songData = {
                title: song.textContent.trim(),
                file: song.getAttribute("data-file"),
                album: song.closest(".album")?.getAttribute("data-album") || "Unknown Album"
            };
            songs.push(songData);
        });

        console.log("Fetched songs:", songs);
        return songs;

    } catch (error) {
        console.error("Error fetching songs:", error);
        return [];
    }
}
async function main() {
    //Get the lists of all the  songs
    let songs = await getSongs()
    console.log(songs)

    // Create a global audio object (don’t play anything yet)
    var audio = new Audio();

    // Optional: log metadata when a song is loaded
    audio.addEventListener("loadeddata", () => {
        console.log("Loaded:", audio.currentSrc, "⏱️ Duration:", audio.duration);
    });


    songListContainer.innerHTML = "";

    // Add each song to the list
    songs.forEach((song, index) => {
        const li = document.createElement("li");
        li.style.listStyleType = "decimal";
        li.style.display = "flex";
        li.style.justifyContent = "space-between";
        li.style.alignItems = "center";
        li.style.gap = "34px";
        li.style.cursor = "pointer";
        li.style.padding = "13px";
        li.style.margin = "12px 0";
        li.style.borderRadius = "5px";
        li.style.borderBottom = "1px solid #333";
        li.style.transition = "background 0.2s";
        li.style.background = "transparent"; // default background
        li.addEventListener("mouseenter", () => (li.style.background = "#1a1a1a"));
        li.addEventListener("mouseleave", () => (li.style.background = "transparent"));

        // Left section (icon + text)
        const left = document.createElement("div");
        left.style.display = "flex";
        left.style.alignItems = "center";
        left.style.gap = "10px";

        // Create the music icon for THIS list item
        const icon = document.createElement("img");
        icon.src = "music.svg"; // ✅ Make sure this path is correct (relative to your HTML)
        icon.alt = "music icon";
        icon.width = 20;
        icon.height = 20;
        icon.style.filter = "invert(1)";

        // Create a span for text
        const text = document.createElement("span");
        text.textContent = `${song.album}: ${song.title}`;
        text.style.flex = "1";

        // Append icon + text into <li>
        li.appendChild(icon);
        li.appendChild(text);

        // Right section (play/pause buttons)
        const controls = document.createElement("div");
        controls.style.display = "flex";
        controls.style.gap = "8px";
        controls.style.alignItems = "center";

        const playBtn = document.createElement("img");
        playBtn.src = "play.svg";
        playBtn.alt = "Play";
        playBtn.width = 18;
        playBtn.height = 18;
        playBtn.style.cursor = "pointer";
        playBtn.style.filter = "invert(1)";

        const pauseBtn = document.createElement("img");
        pauseBtn.src = "pause.svg";
        pauseBtn.alt = "Pause";
        pauseBtn.width = 18;
        pauseBtn.height = 18;
        pauseBtn.style.cursor = "pointer";
        pauseBtn.style.filter = "invert(1)";
        pauseBtn.style.display = "none"; // Hidden until playing

        controls.appendChild(playBtn);
        controls.appendChild(pauseBtn);

        // Combine left + right
        li.appendChild(left);
        li.appendChild(controls);

        // Make the entire card clickable (except buttons)
        li.addEventListener("click", () => {
            audio.src = song.file;
            audio.play();
            console.log(`🎵 Playing: ${song.title}`);

            playBtn.style.display = "none";
            pauseBtn.style.display = "inline";
        });

        // Play button (if clicked directly)
        playBtn.addEventListener("click", (event) => {
            event.stopPropagation(); // prevent li click
            audio.src = song.file;
            audio.play();
            playBtn.style.display = "none";
            pauseBtn.style.display = "inline";
            console.log(`🎵 Playing: ${song.title}`);
        });

        // Pause button (if clicked directly)
        pauseBtn.addEventListener("click", (event) => {
            event.stopPropagation(); // prevent li click from firing
            audio.pause();
            playBtn.style.display = "inline";
            pauseBtn.style.display = "none";
            console.log(`⏸️ Paused: ${song.title}`);
        });


        songListContainer.appendChild(li);
    });


    // --- PLAYBAR CONTROLS SETUP ---
    const playBtn = document.querySelector(".playbar .play");
    const prevBtn = document.querySelector(".playbar .previous");
    const nextBtn = document.querySelector(".playbar .next");
    const songInfo = document.querySelector(".songinfo");
    const songTime = document.querySelector(".songtime");
    const seekbar = document.querySelector(".seekbar");
    const circle = document.querySelector(".circle");

    let currentSongIndex = 0;
    let isPlaying = false;

    // Update playbar info when song changes
    function loadSong(index) {
        const song = songs[index];
        if (!song) return;
        audio.src = song.file;
        songInfo.textContent = `${song.album} - ${song.title}`;
        audio.play();
        isPlaying = true;
        playBtn.src = "pause.svg";
    }

    // Format seconds → mm:ss
    function formatTime(sec) {
        const minutes = Math.floor(sec / 60);
        const seconds = Math.floor(sec % 60);
        return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
    }

    // PLAY / PAUSE button
    playBtn.addEventListener("click", () => {
        if (!audio.src) loadSong(currentSongIndex);
        if (isPlaying) {
            audio.pause();
            playBtn.src = "play.svg";
        } else {
            audio.play();
            playBtn.src = "pause.svg";
        }
        isPlaying = !isPlaying;
    });

    // PREVIOUS button
    prevBtn.addEventListener("click", () => {
        currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
        loadSong(currentSongIndex);
    });

    // NEXT button
    nextBtn.addEventListener("click", () => {
        currentSongIndex = (currentSongIndex + 1) % songs.length;
        loadSong(currentSongIndex);
    });

    // UPDATE seekbar + time as song plays
    audio.addEventListener("timeupdate", () => {
        if (audio.duration) {
            const progress = (audio.currentTime / audio.duration) * 100;
            circle.style.left = `${progress}%`;
            songTime.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
        }
    });

    // SEEK functionality (click anywhere on seekbar)
    seekbar.addEventListener("click", (e) => {
        const rect = seekbar.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const percent = clickX / rect.width;
        audio.currentTime = percent * audio.duration;
    });

}
main()