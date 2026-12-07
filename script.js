
function chooseGroup(group) {
    document.getElementById("groupText").textContent =
        "Tanlangan guruh: " + group;
}

function chooseMode(mode) {
    document.getElementById("modeText").textContent =
        "Tanlangan rejim: " + mode;
}

function chooseSong(song, mode) {
    document.getElementById("songText").textContent =
        song + " — " + mode + " tanlandi!";
}

function chooseRole(role) {
    const roleText = document.getElementById("roleText");

    if (role === "performer") {
        roleText.textContent =
            "🎤 Siz karaoke ishtirokchisisiz!";
    } else if (role === "spectator") {
        roleText.textContent =
            "👀 Siz karaoke tomoshabinisisiz!";
    }
}
