// I fucking hate ponpon shit

let activeTags = new Set();
let validTags = new Set();

let blogs, blogTemplate;

const blogListElement = document.getElementById("blog-list");

const tagInput = document.getElementById("tag-input");
const tagButton = document.getElementById("tagbutton");
const tagOptionsElement = document.getElementById("tag-options");
const tagSelect = document.getElementById("tag-selector");
const activeTagsElement = document.getElementById("active-tags");
const pagerElement = document.getElementById("pager");

const hiddenText = document.getElementById("hidden-text");

const pageSize = 9;
let currentPage = 0;

async function initBlogList() {
	// Get files
	const blogList = await fetch('/Javascript/Files/blogs.json');
	blogs = await blogList.json();
	blogs.sort((a, b) => new Date(b.date) - new Date(a.date));
	const templateResponse = await fetch('/Javascript/Files/blogposttemplate.html');
	const templateText = await templateResponse.text();

	const templateElement = document.createElement('template');
	templateElement.innerHTML = templateText;

	blogTemplate = templateElement;

	// Get tag stuff
	for (const post of blogs) {
		if (post.hidden) continue;
		for (const tag of post.tags) {
			validTags.add(tag);
		}
	}

	for (const tag of validTags) {
		const option = document.createElement("option");
		option.value = tag;
		tagOptionsElement.appendChild(option); // grab the datalist at top of file
	}

	for (const tag of validTags) {
		const option = document.createElement("option");
		option.value = tag;
		option.textContent = tag;
		tagSelect.appendChild(option);
	}
	renderPosts();
}

function renderPosts() {
	blogListElement.replaceChildren();

	const visible = [];
	for (const post of blogs) {
		if (post.hidden) continue;
		if (activeTags.size > 0) {
			let matches = false;
			for (const tag of activeTags) {
				if (post.tags.includes(tag)) {
					matches = true;
					break;
				}
			}
			if (!matches) continue;
		}
		visible.push(post);
	}
	const totalPages = Math.max(1, Math.ceil(visible.length / pageSize));
	if (currentPage >= totalPages) currentPage = totalPages - 1;   // safety clamp
	const pagePosts = visible.slice(currentPage * pageSize, (currentPage + 1) * pageSize);

	for (const post of pagePosts) {
		const copy = blogTemplate.content.cloneNode(true);
		const tagsElement = copy.querySelector(".tags");
		copy.querySelector(".title").textContent = post.title;
		copy.querySelector(".description").textContent = post.desc;
		let first = true;
		for (const tag of post.tags) {
			if (!first) tagsElement.append(", ");
			first = false;
			const tagLink = document.createElement("a");
			tagLink.textContent = tag;
			tagLink.dataset.tag = tag;
			tagsElement.appendChild(tagLink);
		}
		copy.querySelector(".continue").href = "/Blogs/" + post.file;
		copy.querySelector(".image").src = post.image;
		blogListElement.appendChild(copy);
	}

	if (visible.length === 0 && activeTags.size > 0) {
		hiddenText.hidden = false;
	} else {
		hiddenText.hidden = true;
	}

	renderPager(totalPages);
}

function renderTags() {
	activeTagsElement.replaceChildren();
	for (const tag of activeTags) {
		const chip = document.createElement("span");
		chip.className = "tag-chip";
		chip.textContent = tag;

		const x = document.createElement("span");
		x.className = "tag-chip-x";
		x.textContent = "✕";
		x.style.color = "red";
		x.style.cursor = "pointer";
		x.style.marginLeft = "5px"
		x.dataset.tag = tag;

		chip.appendChild(x);
		activeTagsElement.appendChild(chip);
	}
}

function renderPager(totalPages) {
	pagerElement.replaceChildren();

	if (blogs.length > pageSize) {
		const prev = document.createElement("button");
		prev.textContent = "← Prev";
		prev.disabled = currentPage === 0;
		prev.addEventListener("click", () => {
			currentPage--;
			renderPosts();
		});
		pagerElement.appendChild(prev);

		const next = document.createElement("button");
		next.textContent = "Next →";
		next.disabled = currentPage === totalPages - 1;
		next.addEventListener("click", () => {
			currentPage++;
			renderPosts();
		});
		pagerElement.appendChild(next);
	}
}

function addTag(name) {
	const tag = name.trim();
	if (tag === "" || !validTags.has(tag)) return;
	activeTags.add(tag);
	currentPage = 0;
	renderTags();
	renderPosts();
}

function removeTag(name) {
	activeTags.delete(name);
	currentPage = 0;
	renderTags();
	renderPosts();
}

function submitTagInput() {
	addTag(tagInput.value);
	tagInput.value = "";
	tagInput.focus();
}

tagButton.addEventListener("click", submitTagInput);

tagInput.addEventListener("keydown", (e) => {
	if (e.key !== "Enter") return;
	e.preventDefault();
	submitTagInput();
});


blogListElement.addEventListener("click", (e) => {
	const tagElement = e.target.closest("[data-tag]");
	if (!tagElement) return;              // click wasn't on a tag
	addTag(tagElement.dataset.tag);
});

activeTagsElement.addEventListener("click", (e) => {
	const x = e.target.closest("[data-tag]");
	if (!x) return;
	removeTag(x.dataset.tag);
});

function findCanonicalTag(input) {
	const lowered = input.trim().toLowerCase();
	for (const tag of validTags) {
		if (tag.toLowerCase() === lowered) return tag;
	}
	return null;   // no such tag
}

function addTag(name) {
	const tag = findCanonicalTag(name);
	if (tag === null) return;
	activeTags.add(tag);
	renderTags();
	renderPosts();
}

tagSelect.addEventListener("change", () => {
	if (tagSelect.value === "") return;
	addTag(tagSelect.value);
	tagSelect.value = "";
});

initBlogList();
