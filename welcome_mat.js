const welcome_mat = document.getElementById("welcome_mat");





async function KILL_WINDOW() {
    welcome_mat.classList.add("hide");
    welcome_mat.remove();
}

document.getElementById("start").addEventListener("click", async () => {
	welcome_mat.classList.add("transition");
    setTimeout(KILL_WINDOW, 500 )
});