function templateImages(i) {
	return /*html*/ `
		<button aria-label="Open Dialog" onclick="openDialog(${i})" tabindex="0">
			<figure>
            <img src="./assets/img/${dialogImages[i].filename}" alt="${dialogImages[i].title}">
			</figure>
		</button>
    `;
}

function templateDialog() {
	return /*html*/ `
    <div class="dialog-inner" onclick="event.stopPropagation()">
		<div class="dialog-header">
			<h2 id="dialog-title"></h2>
			<button aria-label="Close Dialog" class="btn-close" onclick="closeDialog()">
				<img src="./assets/img/close.svg" alt="">
			</button>
		</div>
		<div class="dialog-content">
			<figure>
				<img id="dialog-img" class="dialog-img" src="" alt="">
			</figure>
			<div class="btn-group">
				<button class="btn-prev" aria-label="Previous image" onclick="prev()">
					<img src="./assets/img/arrow.svg" width="32" alt="">
				</button>
				<p id="dialog-counter"></p>
				<button class="btn-next" aria-label="Next image" onclick="next()">
					<img src="./assets/img/arrow.svg" width="32" alt="">
				</button>
			</div>
		</div>
        </div>
	`;
}
