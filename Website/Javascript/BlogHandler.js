const tagsEl = copy.querySelector(".tags");
for (const tag of post.tags) {
	const t = document.createElement("a")
	t.textContent = tag;
	t.dataset.tag = tag;
	tagsEl.appendChild(t);
}