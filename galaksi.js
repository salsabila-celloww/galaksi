const langit = document.getElementById("langit");

for (let i = 0; i < 250; i++) {
    const star = document.createElement("div");
    star.classList.add("star");

    const size = Math.random() * 3;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.top = Math.random() * window.innerHeight + "px";
    star.style.left = Math.random() * window.innerWidth + "px";

    star.style.animationDuration =
        (Math.random() * 3 + 1) + "s";

    langit.appendChild(star);
}

document.addEventListener("mousemove", (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    document.querySelectorAll(".star").forEach((star, index) => {
        const speed = (index % 5) + 1;

        star.style.transform =
            `translate(${x * speed}px, ${y * speed}px)`;
    });
});

const addNoteBtn = document.getElementById("addNoteBtn");
const popupCatatan = document.getElementById("popup-catatan");
const catatanInput = document.getElementById("catatan-input");
const saveNote = document.getElementById("saveNote");
const closeNote = document.getElementById("closeNote");
const noteTitle = document.querySelector(".notebook h5");

function resetPopup() {
    catatanInput.value = "";
    saveNote.style.display = "inline-block";
    closeNote.textContent = "Tutup";
}

function getNotes() {
    const data = localStorage.getItem("galaxyNotes");
    return data ? JSON.parse(data) : [];
}

function saveNotes(notes) {
    localStorage.setItem(
        "galaxyNotes",
        JSON.stringify(notes)
    );
}

function createNoteStar(note) {
    const noteStar = document.createElement("div");
    noteStar.classList.add("note-star");

    noteStar.style.top = note.top;
    noteStar.style.left = note.left;

    noteStar.dataset.message = note.message;

    noteStar.addEventListener("click", () => {
    
        catatanInput.value = noteStar.dataset.message;

        saveNote.style.display = "none";
        closeNote.textContent = "Tutup";

        popupCatatan.style.display = "flex";
    });

    langit.appendChild(noteStar);
}

function loadNotes() {
    const notes = getNotes();

    notes.forEach((note) => {
        createNoteStar(note);
    });
}

addNoteBtn.addEventListener("click", () => {
    resetPopup();
    popupCatatan.style.display = "flex";
    catatanInput.focus();
});

closeNote.addEventListener("click", () => {
    popupCatatan.style.display = "none";
    resetPopup();
});

saveNote.addEventListener("click", () => {
    const message = catatanInput.value.trim();

    if (message === "") {
        return;
    }

    const note = {
        message: message,
        top:
            Math.random() *
            (window.innerHeight - 20) + "px",
        left:
            Math.random() *
            (window.innerWidth - 20) + "px"
    };

    createNoteStar(note);

    const notes = getNotes();
    notes.push(note);
    saveNotes(notes);

    popupCatatan.style.display = "none";
    resetPopup();
});

popupCatatan.addEventListener("click", (e) => {
    if (e.target === popupCatatan) {
        popupCatatan.style.display = "none";
        resetPopup();
    }
});

loadNotes();