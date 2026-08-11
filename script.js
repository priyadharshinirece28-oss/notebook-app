const noteInput = document.getElementById("noteInput");
const count = document.getElementById("count");
const submitBtn = document.getElementById("submitBtn");
const notesContainer = document.getElementById("notesContainer");

let editId = null;

// Character count
noteInput.addEventListener("input", () => {
    count.innerText = `${noteInput.value.length} / 500`;
});


// ============================
// CREATE / UPDATE NOTE
// ============================
function saveNote() {

    const text = noteInput.value.trim();

    if (text === "") {
        alert("Please write a note!");
        return;
    }

    // UPDATE
    if (editId !== null) {

        fetch(`http://localhost:3000/notes/${editId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: "My Note",
                content: text
            })
        })
        .then(res => res.json())
        .then(data => {

            alert(data.message);

            editId = null;

            submitBtn.innerHTML =
                '<i class="fa-solid fa-paper-plane"></i> Submit';

            noteInput.value = "";
            count.innerText = "0 / 500";

            loadNotes();
        })
        .catch(error => {
            console.log(error);
            alert("Failed to update note");
        });

        return;
    }


    // CREATE
    fetch("http://localhost:3000/notes", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: "My Note",
            content: text
        })
    })
    .then(res => res.json())
    .then(data => {

        alert(data.message);

        noteInput.value = "";
        count.innerText = "0 / 500";

        loadNotes();
    })
    .catch(error => {
        console.log(error);
        alert("Failed to save note");
    });
}


// Submit button
submitBtn.addEventListener("click", saveNote);


// ============================
// READ - LOAD NOTES
// ============================
function loadNotes() {

    fetch("http://localhost:3000/notes")
        .then(res => res.json())
        .then(notes => {

            notesContainer.innerHTML = "";

            notes.forEach(note => {

                const noteDiv = document.createElement("div");
                noteDiv.className = "note";

                noteDiv.innerHTML = `
                    <p>${escapeHTML(note.content)}</p>

                    <button class="updateBtn"
                        onclick="editNote(${note.id}, '${escapeJS(note.content)}')">
                        <i class="fa-solid fa-pen"></i>
                        Update
                    </button>

                    <button class="deleteBtn"
                        onclick="deleteNote(${note.id})">
                        <i class="fa-solid fa-trash"></i>
                        Delete
                    </button>
                `;

                notesContainer.appendChild(noteDiv);
            });
        })
        .catch(error => {
            console.log(error);
            alert("Failed to load notes");
        });
}


// ============================
// UPDATE - EDIT NOTE
// ============================
function editNote(id, content) {

    editId = id;

    noteInput.value = content;

    count.innerText = `${content.length} / 500`;

    submitBtn.innerHTML =
        '<i class="fa-solid fa-pen"></i> Update';

    noteInput.focus();
}


// ============================
// DELETE NOTE
// ============================
function deleteNote(id) {

    if (!confirm("Are you sure you want to delete this note?")) {
        return;
    }

    fetch(`http://localhost:3000/notes/${id}`, {
        method: "DELETE"
    })
    .then(res => res.json())
    .then(data => {

        alert(data.message);

        loadNotes();
    })
    .catch(error => {
        console.log(error);
        alert("Failed to delete note");
    });
}


// ============================
// SECURITY HELPERS
// ============================
function escapeHTML(text) {

    const div = document.createElement("div");
    div.textContent = text;

    return div.innerHTML;
}

function escapeJS(text) {

    return text
        .replace(/\\/g, "\\\\")
        .replace(/'/g, "\\'")
        .replace(/\n/g, "\\n")
        .replace(/\r/g, "\\r");
}


// ============================
// LOAD NOTES WHEN PAGE OPENS
// ============================
loadNotes();