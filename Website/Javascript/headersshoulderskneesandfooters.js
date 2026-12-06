// Header BS
const header = document.createElement('template');
async function loadHeader() {
	const resp = await fetch('/Javascript/Files/header.html');
	const text = await resp.text();
	header.innerHTML = text;
	document.body.prepend(header.content);
}

loadHeader();

// Footer BS
const footer = document.createElement('template');

async function loadFooter() {
	const resp = await fetch('/Javascript/Files/footer.html');
	const text = await resp.text();
	footer.innerHTML = text;
	document.body.appendChild(footer.content);
}

loadFooter();