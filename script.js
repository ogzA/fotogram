const dialogRef = document.getElementById("my-dialog");
const CONTENT = document.getElementById("gallery-container");
let currentIndex = 0;

function openDialog(i) {
	currentIndex = i;
	showImage();
	dialogRef.showModal();
	dialogRef.classList.add("opened");
}

function closeDialog() {
	dialogRef.close();
	dialogRef.classList.remove("opened");
}

function showImage() {
	const img = dialogImages[currentIndex];
	document.getElementById("dialog-title").textContent = img.title;
	document.getElementById("dialog-img").src = `./assets/img/${img.filename}`;
	document.getElementById("dialog-img").alt = img.title;
	document.getElementById("dialog-counter").textContent =
		`${currentIndex + 1} / ${dialogImages.length}`;
}

function next() {
	currentIndex = (currentIndex + 1) % dialogImages.length;
	showImage();
}

function prev() {
	currentIndex =
		(currentIndex - 1 + dialogImages.length) % dialogImages.length;
	showImage();
}

function render() {
	let galleryHTML = "";

	for (let i = 0; i < dialogImages.length; i++) {
		galleryHTML += templateImages(i);
	}
	CONTENT.innerHTML = galleryHTML;
	dialogRef.innerHTML = templateDialog();
}

dialogRef.addEventListener("click", closeDialog);
