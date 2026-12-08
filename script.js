
const editor = document.getElementById("editor");

editor.addEventListener("input", updateCounter);

function updateCounter() {
    const text = editor.value;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;

    document.getElementById("counter").textContent =
        `Words: ${words} | Characters: ${text.length}`;
}

function newFile() {
    if (editor.value && !confirm("Create a new file? Unsaved text will be lost.")) return;
    editor.value = "";
    updateCounter();
    document.getElementById("status").textContent = "New file";
}

function openFile() {
    document.getElementById("fileInput").click();
}

function loadFile(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = function() {
        editor.value = reader.result;
        updateCounter();
        document.getElementById("status").textContent = "File opened";
    };

    reader.readAsText(file);
    event.target.value = "";
}

function saveFile() {
    const blob = new Blob([editor.value], {
        type: "text/plain"
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Bala-Note.txt";
    link.click();

    URL.revokeObjectURL(link.href);
    document.getElementById("status").textContent = "File saved";
}

function toggleTheme() {
    document.body.classList.toggle("dark");
}
