document.getElementById("window").addEventListener("click", event => {
	const card = event.target.closest(".card");
	if (!card) {
		return;
	}

	const gif = card.querySelector("img");
	if (!gif) {
		return;
	}

	const src = gif.src;
	list.push(src);
	AppendToPanel(src, card);
	card.remove();
});
