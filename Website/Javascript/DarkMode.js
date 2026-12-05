// Apply the saved mode when the page loads
if (localStorage.getItem("darkmode") === "true") {
    document.documentElement.classList.add("darkmode");
}

// Toggle dark mode
document.addEventListener("click", () => {
	const btn = event.target.closest("#darkmode-btn");
	if (!btn) return;
    document.documentElement.classList.toggle("darkmode");

    // Save the current state
    const darkmodeEnabled = document.documentElement.classList.contains("darkmode");
    localStorage.setItem("darkmode", darkmodeEnabled);
});