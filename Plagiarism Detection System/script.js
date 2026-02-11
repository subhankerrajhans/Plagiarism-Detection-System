function simulateScan() {
    alert("Scanning started... (Backend integration pending)");
}

const dropArea = document.getElementById("drop-area");
const fileInput = document.getElementById("fileInput");

if (dropArea && fileInput) {

    dropArea.addEventListener("click", () => {
        fileInput.click();
    });

    dropArea.addEventListener("dragover", (e) => {
        e.preventDefault();
        dropArea.style.background = "#f0f8ff";
    });

    dropArea.addEventListener("dragleave", () => {
        dropArea.style.background = "transparent";
    });

    dropArea.addEventListener("drop", (e) => {
        e.preventDefault();
        dropArea.style.background = "transparent";
        const files = e.dataTransfer.files;
        fileInput.files = files;
    });

}
