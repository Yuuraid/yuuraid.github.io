// Handles optional subtle click ripples or click tracking
document.addEventListener("DOMContentLoaded", () => {
	const buttons = document.querySelectorAll(".link-btn");

	buttons.forEach((button) => {
		button.addEventListener("click", (e) => {
			// Example: Track link clicks or handle analytics here if needed
			console.log(`User clicked: ${e.target.innerText.trim()}`);
		});
	});
});
