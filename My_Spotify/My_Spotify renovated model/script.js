// async function getSongs() {
//     try {
//         // Fetch the HTML file from your local server
//         const res = await fetch("http://127.0.0.1:3001/song.html");
//         const html = await res.text();

//         // Create a temporary container to parse the HTML
//         const div = document.createElement("div");
//         div.innerHTML = html;

//         // Select all .song elements
//         const songElements = div.querySelectorAll(".song");
//         const songs = [];

//         // Extract song info
//         songElements.forEach(song => {
//             const songData = {
//                 title: song.textContent.trim(),
//                 file: song.getAttribute("data-file"),
//                 album: song.closest(".album")?.getAttribute("data-album") || "Unknown Album"
//             };
//             songs.push(songData);
//         });

//         console.log("Fetched songs:", songs);
//         return songs;

//     } catch (error) {
//         console.error("Error fetching songs:", error);
//         return [];
//     }
// }
// async function main() {
//     //Get the lists of all the  songs
//     let songs = await getSongs()
//     console.log(songs)

//     // Create a global audio object (don’t play anything yet)
//     var audio = new Audio();

//     // Optional: log metadata when a song is loaded
//     audio.addEventListener("loadeddata", () => {
//         console.log("Loaded:", audio.currentSrc, "⏱️ Duration:", audio.duration);
//     });


//     songListContainer.innerHTML = "";

//     // Add each song to the list
//     songs.forEach((song, index) => {
//         const li = document.createElement("li");
//         li.style.listStyleType = "decimal";
//         li.style.display = "flex";
//         li.style.justifyContent = "space-between";
//         li.style.alignItems = "center";
//         li.style.gap = "34px";
//         li.style.cursor = "pointer";
//         li.style.padding = "13px";
//         li.style.margin = "12px 0";
//         li.style.borderRadius = "5px";
//         li.style.borderBottom = "1px solid #333";
//         li.style.transition = "background 0.2s";
//         li.style.background = "transparent"; // default background
//         li.addEventListener("mouseenter", () => (li.style.background = "#1a1a1a"));
//         li.addEventListener("mouseleave", () => (li.style.background = "transparent"));

//         // Left section (icon + text)
//         const left = document.createElement("div");
//         left.style.display = "flex";
//         left.style.alignItems = "center";
//         left.style.gap = "10px";

//         // Create the music icon for THIS list item
//         const icon = document.createElement("img");
//         icon.src = "music.svg"; // ✅ Make sure this path is correct (relative to your HTML)
//         icon.alt = "music icon";
//         icon.width = 20;
//         icon.height = 20;
//         icon.style.filter = "invert(1)";

//         // Create a span for text
//         const text = document.createElement("span");
//         text.textContent = `${song.album}: ${song.title}`;
//         text.style.flex = "1";

//         // Append icon + text into <li>
//         li.appendChild(icon);
//         li.appendChild(text);

//         // Right section (play/pause buttons)
//         const controls = document.createElement("div");
//         controls.style.display = "flex";
//         controls.style.gap = "8px";
//         controls.style.alignItems = "center";

//         const playBtn = document.createElement("img");
//         playBtn.src = "play.svg";
//         playBtn.alt = "Play";
//         playBtn.width = 18;
//         playBtn.height = 18;
//         playBtn.style.cursor = "pointer";
//         playBtn.style.filter = "invert(1)";

//         const pauseBtn = document.createElement("img");
//         pauseBtn.src = "pause.svg";
//         pauseBtn.alt = "Pause";
//         pauseBtn.width = 18;
//         pauseBtn.height = 18;
//         pauseBtn.style.cursor = "pointer";
//         pauseBtn.style.filter = "invert(1)";
//         pauseBtn.style.display = "none"; // Hidden until playing

//         controls.appendChild(playBtn);
//         controls.appendChild(pauseBtn);

//         // Combine left + right
//         li.appendChild(left);
//         li.appendChild(controls);

//         // Make the entire card clickable (except buttons)
//         li.addEventListener("click", () => {
//             audio.src = song.file;
//             audio.play();
//             console.log(`🎵 Playing: ${song.title}`);

//             playBtn.style.display = "none";
//             pauseBtn.style.display = "inline";
//         });

//         // Play button (if clicked directly)
//         playBtn.addEventListener("click", (event) => {
//             event.stopPropagation(); // prevent li click
//             audio.src = song.file;
//             audio.play();
//             playBtn.style.display = "none";
//             pauseBtn.style.display = "inline";
//             console.log(`🎵 Playing: ${song.title}`);
//         });

//         // Pause button (if clicked directly)
//         pauseBtn.addEventListener("click", (event) => {
//             event.stopPropagation(); // prevent li click from firing
//             audio.pause();
//             playBtn.style.display = "inline";
//             pauseBtn.style.display = "none";
//             console.log(`⏸️ Paused: ${song.title}`);
//         });


//         songListContainer.appendChild(li);
//     });


//     // --- PLAYBAR CONTROLS SETUP ---
//     const playBtn = document.querySelector(".playbar .play");
//     const prevBtn = document.querySelector(".playbar .previous");
//     const nextBtn = document.querySelector(".playbar .next");
//     const songInfo = document.querySelector(".songinfo");
//     const songTime = document.querySelector(".songtime");
//     const seekbar = document.querySelector(".seekbar");
//     const circle = document.querySelector(".circle");

//     let currentSongIndex = 0;
//     let isPlaying = false;

//     // Update playbar info when song changes
//     function loadSong(index) {
//         const song = songs[index];
//         if (!song) return;
//         audio.src = song.file;
//         songInfo.textContent = `${song.album} - ${song.title}`;
//         audio.play();
//         isPlaying = true;
//         playBtn.src = "pause.svg";
//     }

//     // Format seconds → mm:ss
//     function formatTime(sec) {
//         const minutes = Math.floor(sec / 60);
//         const seconds = Math.floor(sec % 60);
//         return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
//     }

//     // PLAY / PAUSE button
//     playBtn.addEventListener("click", () => {
//         if (!audio.src) loadSong(currentSongIndex);
//         if (isPlaying) {
//             audio.pause();
//             playBtn.src = "play.svg";
//         } else {
//             audio.play();
//             playBtn.src = "pause.svg";
//         }
//         isPlaying = !isPlaying;
//     });

//     // PREVIOUS button
//     prevBtn.addEventListener("click", () => {
//         currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
//         loadSong(currentSongIndex);
//     });

//     // NEXT button
//     nextBtn.addEventListener("click", () => {
//         currentSongIndex = (currentSongIndex + 1) % songs.length;
//         loadSong(currentSongIndex);
//     });

//     // UPDATE seekbar + time as song plays
//     audio.addEventListener("timeupdate", () => {
//         if (audio.duration) {
//             const progress = (audio.currentTime / audio.duration) * 100;
//             circle.style.left = `${progress}%`;
//             songTime.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
//         }
//     });

//     // SEEK functionality (click anywhere on seekbar)
//     seekbar.addEventListener("click", (e) => {
//         const rect = seekbar.getBoundingClientRect();
//         const clickX = e.clientX - rect.left;
//         const percent = clickX / rect.width;
//         audio.currentTime = percent * audio.duration;
//     });

// }
// main()













// async function fetchSongsFromFolder(folderName) {
//     try {
//         const res = await fetch(`songs/${folderName}/`);
//         const html = await res.text();

//         // Create a temporary element to parse HTML directory listing
//         const div = document.createElement("div");
//         div.innerHTML = html;

//         const links = div.querySelectorAll("a");
//         const songs = [];

//         links.forEach(link => {
//             const href = link.getAttribute("href");
//             if (href && (href.endsWith(".mp3") || href.endsWith(".wav"))) {
//                 songs.push({
//                     title: decodeURIComponent(href.replace(/\.[^/.]+$/, "")), // remove file extension
//                     file: `songs/${folderName}/${href}`,
//                     album: folderName
//                 });
//             }
//         });

//         console.log(`🎵 Found ${songs.length} songs in ${folderName}:`, songs);
//         return songs;
//     } catch (err) {
//         console.error(`❌ Error loading folder ${folderName}:`, err);
//         return [];
//     }
// }

// async function main() {
//     const audio = new Audio();
//     const songListContainer = document.querySelector(".songList ul");
//     const cards = document.querySelectorAll(".card");

//     const playBtn = document.querySelector(".playbar .play");
//     const prevBtn = document.querySelector(".playbar .previous");
//     const nextBtn = document.querySelector(".playbar .next");
//     const songInfo = document.querySelector(".songinfo");
//     const songTime = document.querySelector(".songtime");
//     const seekbar = document.querySelector(".seekbar");
//     const circle = document.querySelector(".circle");

//     let currentPlaylist = [];
//     let currentSongIndex = 0;
//     let isPlaying = false;

//     // Load and display a specific album folder
//     async function loadAlbum(albumName) {
//         const songs = await fetchSongsFromFolder(albumName);
//         currentPlaylist = songs;
//         currentSongIndex = 0;
//         songListContainer.innerHTML = "";

//         songs.forEach((song, i) => {
//             const li = document.createElement("li");
//             li.style.display = "flex";
//             li.style.justifyContent = "space-between";
//             li.style.alignItems = "center";
//             li.style.padding = "10px";
//             li.style.borderBottom = "1px solid #333";
//             li.style.cursor = "pointer";

//             const left = document.createElement("div");
//             left.style.display = "flex";
//             left.style.alignItems = "center";
//             left.style.gap = "10px";

//             const icon = document.createElement("img");
//             icon.src = "music.svg";
//             icon.width = 20;
//             icon.style.filter = "invert(1)";

//             const text = document.createElement("span");
//             text.textContent = song.title;

//             left.appendChild(icon);
//             left.appendChild(text);
//             li.appendChild(left);

//             const playIcon = document.createElement("img");
//             playIcon.src = "play.svg";
//             playIcon.width = 18;
//             playIcon.style.filter = "invert(1)";
//             li.appendChild(playIcon);

//             li.addEventListener("click", () => {
//                 playSong(i);
//             });

//             songListContainer.appendChild(li);
//         });

//         // Load first song info but don't play automatically
//         if (songs.length > 0) {
//             audio.src = songs[0].file;
//             songInfo.textContent = `${songs[0].album} - ${songs[0].title}`;
//         }
//     }

//     // Play selected song
//     function playSong(index) {
//         if (!currentPlaylist.length) return;
//         currentSongIndex = index;
//         const song = currentPlaylist[index];
//         audio.src = song.file;
//         audio.play();
//         isPlaying = true;
//         playBtn.src = "pause.svg";
//         songInfo.textContent = `${song.album} - ${song.title}`;
//     }

//     // Playbar controls
//     playBtn.addEventListener("click", () => {
//         if (!audio.src && currentPlaylist.length) {
//             playSong(currentSongIndex);
//             return;
//         }
//         if (isPlaying) {
//             audio.pause();
//             playBtn.src = "play.svg";
//         } else {
//             audio.play();
//             playBtn.src = "pause.svg";
//         }
//         isPlaying = !isPlaying;
//     });

//     prevBtn.addEventListener("click", () => {
//         if (!currentPlaylist.length) return;
//         currentSongIndex = (currentSongIndex - 1 + currentPlaylist.length) % currentPlaylist.length;
//         playSong(currentSongIndex);
//     });

//     nextBtn.addEventListener("click", () => {
//         if (!currentPlaylist.length) return;
//         currentSongIndex = (currentSongIndex + 1) % currentPlaylist.length;
//         playSong(currentSongIndex);
//     });

//     // Progress bar
//     audio.addEventListener("timeupdate", () => {
//         if (audio.duration) {
//             const progress = (audio.currentTime / audio.duration) * 100;
//             circle.style.left = `${progress}%`;
//             songTime.textContent = `${Math.floor(audio.currentTime / 60)}:${String(Math.floor(audio.currentTime % 60)).padStart(2, "0")} / ${Math.floor(audio.duration / 60)}:${String(Math.floor(audio.duration % 60)).padStart(2, "0")}`;
//         }
//     });

//     seekbar.addEventListener("click", (e) => {
//         const rect = seekbar.getBoundingClientRect();
//         const percent = (e.clientX - rect.left) / rect.width;
//         audio.currentTime = percent * audio.duration;
//     });

//     // Volume
//     const volumeSlider = document.querySelector(".volume-slider");
//     volumeSlider.addEventListener("input", () => {
//         audio.volume = volumeSlider.value;
//     });

//     // Album card clicks
//     cards.forEach(card => {
//         const albumName = card.querySelector("h2").textContent.trim();
//         card.addEventListener("click", () => {
//             console.log(`🎧 Loading album: ${albumName}`);
//             loadAlbum(albumName);
//         });
//     });
// }

// main();













//Main change :


async function getSongs() {
    try {
        const res = await fetch("http://127.0.0.1:3001/song.html");
        const html = await res.text();
        const div = document.createElement("div");
        div.innerHTML = html;

        const songElements = div.querySelectorAll(".song");
        const songs = [];

        songElements.forEach(song => {
            songs.push({
                title: song.textContent.trim(),
                file: song.getAttribute("data-file"),
                album: song.closest(".album")?.getAttribute("data-album") || "Unknown Album"
            });
        });

        console.log("🎶 All songs:", songs);
        return songs;
    } catch (err) {
        console.error("Error fetching songs:", err);
        return [];
    }
}

async function main() {
    const allSongs = await getSongs();
    const audio = new Audio();
    const cards = document.querySelectorAll(".card");
    const songListContainer = document.getElementById("songListContainer");

    const playBtn = document.querySelector(".playbar .play");
    const prevBtn = document.querySelector(".playbar .previous");
    const nextBtn = document.querySelector(".playbar .next");
    const songInfo = document.querySelector(".songinfo");
    const songTime = document.querySelector(".songtime");
    const seekbar = document.querySelector(".seekbar");
    const circle = document.querySelector(".circle");

    let currentAlbumSongs = [];
    let currentSongIndex = 0;
    let isPlaying = false;

    // Utility
    function formatTime(sec) {
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60);
        return `${m}:${s < 10 ? "0" : ""}${s}`;
    }

    function loadSong(index) {
        const song = currentAlbumSongs[index];
        if (!song) return;
        audio.src = song.file;
        audio.play();
        songInfo.textContent = `${song.album} - ${song.title}`;
        playBtn.src = "pause.svg";
        isPlaying = true;
    }

    function renderAlbumSongs(albumName) {
        songListContainer.innerHTML = "";
        currentAlbumSongs = allSongs.filter(s => s.album.toLowerCase() === albumName.toLowerCase());
        currentSongIndex = 0;

        if (currentAlbumSongs.length === 0) {
            songListContainer.innerHTML = `<li>No songs found for "${albumName}"</li>`;
            return;
        }

        currentAlbumSongs.forEach((song, i) => {
            const li = document.createElement("li");
            li.style.listStyleType = "none";
            li.style.display = "flex";
            li.style.justifyContent = "space-between";
            li.style.alignItems = "center";
            li.style.gap = "34px";
            li.style.cursor = "pointer";
            li.style.padding = "13px";
            li.style.margin = "8px 0";
            li.style.borderRadius = "5px";
            li.style.borderBottom = "1px solid #333";
            li.style.transition = "background 0.2s";
            li.style.background = "transparent";

            // Hover effects
            li.addEventListener("mouseenter", () => (li.style.background = "#1a1a1a"));
            li.addEventListener("mouseleave", () => (li.style.background = "transparent"));

            // Left side: music icon + song title
            const left = document.createElement("div");
            left.style.display = "flex";
            left.style.alignItems = "center";
            left.style.gap = "10px";

            const icon = document.createElement("img");
            icon.src = "music.svg";
            icon.alt = "music icon";
            icon.width = 20;
            icon.height = 20;
            icon.style.filter = "invert(1)";

            const text = document.createElement("span");
            text.textContent = song.title;
            left.appendChild(icon);
            left.appendChild(text);

            // Right side: play/pause buttons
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
            pauseBtn.style.display = "none";

            controls.appendChild(playBtn);
            controls.appendChild(pauseBtn);

            li.appendChild(left);
            li.appendChild(controls);

            // --- Interactivity ---
            const handlePlay = () => {
                currentSongIndex = i;
                audio.src = song.file;
                audio.play();
                songInfo.textContent = `${song.album} - ${song.title}`;
                playBtn.style.display = "none";
                pauseBtn.style.display = "inline";
                isPlaying = true;
                document.querySelector(".playbar .play").src = "pause.svg";
            };

            const handlePause = () => {
                audio.pause();
                playBtn.style.display = "inline";
                pauseBtn.style.display = "none";
                isPlaying = false;
                document.querySelector(".playbar .play").src = "play.svg";
            };

            playBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                handlePlay();
            });

            pauseBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                handlePause();
            });

            li.addEventListener("click", handlePlay);

            songListContainer.appendChild(li);
        });
    }


    // CARD click logic
    cards.forEach(card => {
        const cardAlbumName = card.getAttribute("data-album");
        const cardPlayButton = card.querySelector(".play");

        // Click anywhere on card → show its songs
        card.addEventListener("click", (e) => {
            if (e.target.closest(".play")) return; // ignore if clicking play button
            renderAlbumSongs(cardAlbumName);
            console.log(`📀 Selected album: ${cardAlbumName}`);
        });

        // Click the play button inside the card → start playing first song
        cardPlayButton.addEventListener("click", (e) => {
            e.stopPropagation();
            renderAlbumSongs(cardAlbumName);
            if (currentAlbumSongs.length > 0) {
                loadSong(0);
            }
        });
    });

    // Play/Pause in bottom playbar
    playBtn.addEventListener("click", () => {
        if (!audio.src && currentAlbumSongs.length > 0) loadSong(currentSongIndex);
        if (isPlaying) {
            audio.pause();
            playBtn.src = "play.svg";
        } else {
            audio.play();
            playBtn.src = "pause.svg";
        }
        isPlaying = !isPlaying;
    });

    // Next/Prev buttons in playbar
    prevBtn.addEventListener("click", () => {
        if (currentAlbumSongs.length === 0) return;
        currentSongIndex = (currentSongIndex - 1 + currentAlbumSongs.length) % currentAlbumSongs.length;
        loadSong(currentSongIndex);
    });

    nextBtn.addEventListener("click", () => {
        if (currentAlbumSongs.length === 0) return;
        currentSongIndex = (currentSongIndex + 1) % currentAlbumSongs.length;
        loadSong(currentSongIndex);
    });

    // --- SEEK BAR LOGIC (click + drag) ---
    let isDragging = false;

    const progressBar = document.querySelector(".progress");

    audio.addEventListener("timeupdate", () => {
        if (!audio.duration) return;
        const progress = (audio.currentTime / audio.duration) * 100;
        circle.style.left = `${progress}%`;
        if (progressBar) progressBar.style.width = `${progress}%`;
        songTime.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
    });

    seekbar.addEventListener("mousedown", (e) => {
        if (!audio.duration) return;
        isDragging = true;
        const rect = seekbar.getBoundingClientRect();
        const updatePosition = (x) => {
            const percent = Math.min(Math.max((x - rect.left) / rect.width, 0), 1);
            circle.style.left = `${percent * 100}%`;
            songTime.textContent = `${formatTime(percent * audio.duration)} / ${formatTime(audio.duration)}`;
            return percent;
        };
        const percent = updatePosition(e.clientX);

        const moveHandler = (eMove) => updatePosition(eMove.clientX);
        const upHandler = (eUp) => {
            const newPercent = updatePosition(eUp.clientX);
            audio.currentTime = newPercent * audio.duration;
            isDragging = false;
            document.removeEventListener("mousemove", moveHandler);
            document.removeEventListener("mouseup", upHandler);
        };

        document.addEventListener("mousemove", moveHandler);
        document.addEventListener("mouseup", upHandler);
    });

    // --- VOLUME CONTROL ---
    const volumeBar = document.querySelector(".volume");
    if (volumeBar) {
        // update audio volume live
        volumeBar.addEventListener("input", (e) => {
            const volume = parseFloat(e.target.value);
            audio.volume = volume;
        });

        // optional: log feedback
        volumeBar.addEventListener("change", (e) => {
            console.log(`🔊 Volume: ${Math.round(audio.volume * 100)}%`);
        });
    }

} // <-- Keep this as the last line inside main()

main();
