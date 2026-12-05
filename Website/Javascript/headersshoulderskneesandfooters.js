// Header BS
const header = document.createElement('template');
async function loadHeader() {
  const resp = await fetch('/Javascript/Files/header.html');   // pause HERE until data arrives
  const text = await resp.text();             // pause HERE until parsing finishes
  header.innerHTML = text;
  document.body.prepend(header.content);      // only runs after the above
}

loadHeader();

// Footer BS
const footer = document.createElement('template');

async function loadFooter() {
  const resp = await fetch('/Javascript/Files/footer.html');   // pause HERE until data arrives
  const text = await resp.text();             // pause HERE until parsing finishes
  footer.innerHTML = text;
  document.body.appendChild(footer.content);      // only runs after the above
}

loadFooter();