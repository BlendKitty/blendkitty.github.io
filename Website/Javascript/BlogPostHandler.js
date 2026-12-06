
/* The loom of thought entwined within your heart
Threads through the vaein and the damned
Conjoined at the hands
And it winds
And it weaves
All it binds
All it bleeds */

let blogs;

const currentPath = location.pathname;
const pagerElement = document.getElementById("pager");

async function initBlogPostHandler() {
    // Get file
    const blogList = await fetch('/Javascript/Files/blogs.json');
    blogs = await blogList.json();

    blogs.sort((a, b) => new Date(b.date) - new Date(a.date));
    blogs = blogs.filter((blog) => blog.hidden !== true);

    console.log(blogs);
    console.log(location.pathname);

    const index = blogs.findIndex((blog) =>
        ("/Blogs/" + blog.file).replace(/\/$/, "") === currentPath
    );

    console.log("nav index:", index, "path:", currentPath);

    if (index === -1) return;

    // Get neighboring posts
    let newerPath;
    let olderPath;

    if (index > 0) {
        const newer = blogs[index - 1];
        newerPath = "/Blogs/" + newer.file;
    }

    if (index < blogs.length - 1) {
        const older = blogs[index + 1];
        olderPath = "/Blogs/" + older.file;
    }

	document.getElementById("post-title").textContent = blogs[index].title;

	document.getElementById("post-date").textContent = "Posted on " + new Date(blogs[index].date).toLocaleDateString("en-US", {
		month: "long",
		day: "numeric",
		year: "numeric"
	});

	document.getElementById("post-image").src = blogs[index].image;

    renderPager(index, newerPath, olderPath);
}

function renderPager(page, newerPath, olderPath) {
    pagerElement.replaceChildren();

    const prev = document.createElement("button");
    prev.textContent = "← Prev";
    prev.disabled = page === 0;

    if (newerPath) {
        prev.addEventListener("click", () => {
            location.assign(newerPath);
        });
    }

    pagerElement.appendChild(prev);

    const next = document.createElement("button");
    next.textContent = "Next →";
    next.disabled = page === blogs.length - 1;

    if (olderPath) {
        next.addEventListener("click", () => {
            location.assign(olderPath);
        });
    }

    pagerElement.appendChild(next);
}

initBlogPostHandler();
