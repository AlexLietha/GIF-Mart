const panel = document.getElementById("cartPanel");
const backdrop = document.getElementById("backdrop");
const checkoutPanel = document.getElementById("checkoutPanel");

cart.addEventListener("click", () => {
	panel.hidden = false;
	if (checkoutPanel) {
		checkoutPanel.hidden = true;
	}
	backdrop.hidden = false;
});

document.querySelectorAll(".closePanel, #closePanel").forEach(button => {
	button.addEventListener("click", ClosePanel);
});

backdrop.addEventListener("click", event => {
	if (event.target === event.currentTarget) {
		ClosePanel();
	}
});
document.addEventListener("keydown", (event) => {
	if (event.key === "Escape") {
		ClosePanel();
	}
});

function ClosePanel() {
	panel.hidden = true;
	if (checkoutPanel) {
		checkoutPanel.hidden = true;
	}
	backdrop.hidden = true;
}



function AppendToPanel(src, original) {
	const item = document.createElement("div");
	item.className = "cartItem";

	const copy = document.createElement("img");
	copy.src = src;
	copy.className = "shoppingCartGifCopy";
	copy.draggable = false;

	const removeButton = document.createElement("button");
	removeButton.className = "removeCartItem";
	removeButton.innerHTML = "🗑";

	
	removeButton.addEventListener("click", () => {
		item.remove();
		original.remove();

		const index = list.indexOf(src);
		if(index !== -1) {
			list.splice(index, 1);
		}


	});	

	item.append(copy, removeButton);
	document.getElementById("cartItems").appendChild(item);

}



// Working checkout panel functionality

var checkout = document.getElementById("checkout");
if (checkoutPanel) {
	checkout.addEventListener("click", () => {
	const checkoutItems = document.getElementById("checkoutItems");
	checkoutItems.replaceChildren();

	list.forEach(src => {
		const item = document.createElement("div");
		item.className = "checkoutItem";

		const gif = document.createElement("img");
		gif.src = src;
		gif.alt = "GIF in your cart";

		const copyButton = document.createElement("button");
		copyButton.type = "button";
		copyButton.textContent = "Copy GIF";
		copyButton.addEventListener("click", async () => {
			try {
				await navigator.clipboard.writeText(src);
				copyButton.textContent = "Copied!";
				setTimeout(() => {
					copyButton.textContent = "Copy GIF";
				}, 1500);
			} catch (error) {
				copyButton.textContent = "Copy failed";
				copyButton.title = `Could not copy GIF URL: ${error.message}`;
			}
		});

		item.append(gif, copyButton);
		checkoutItems.appendChild(item);
	});

	panel.hidden = true;
	checkoutPanel.hidden = false;
	});

	document.getElementById("backToCart").addEventListener("click", () => {
		checkoutPanel.hidden = true;
		panel.hidden = false;
	});
}



