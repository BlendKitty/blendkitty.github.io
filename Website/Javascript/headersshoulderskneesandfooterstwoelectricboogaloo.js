// Header BS
const header = document.createElement('template');
async function loadHeader() {
	const resp = await fetch('/Javascript/Files/blogheader.html');
	const text = await resp.text();
	header.innerHTML = text;
	document.body.prepend(header.content);
}

loadHeader();

// Footer BS
const footer = document.createElement('template');

async function loadFooter() {
	const resp = await fetch('/Javascript/Files/blogfooter.html');
	const text = await resp.text();
	footer.innerHTML = text;
	document.body.appendChild(footer.content);

	const blogs = await fetch('/Javascript/Files/blogs.json');
	const posts = await blogs.json();

	const currentPost = posts.find(post =>
		location.pathname.endsWith(post.file)
	);

	const chat = document.getElementById("chattable");

	if (currentPost && currentPost.chat) {
		chat.src = `https://iframe.chat/embed?chat=${currentPost.chat}`;
	}
}

loadFooter();