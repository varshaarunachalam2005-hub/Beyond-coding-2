const posts = [
  {
    title: "Build responsive layouts with CSS Grid",
    summary: "Create fluid, modern layouts using CSS Grid and responsive design techniques.",
    date: "July 20, 2026",
    category: "CSS",
    tags: ["Layout", "Grid", "Responsive"]
  },
  {
    title: "JavaScript tips for clean DOM interactions",
    summary: "Keep your code readable and maintainable with clear DOM selection and event handling.",
    date: "July 15, 2026",
    category: "JavaScript",
    tags: ["DOM", "Events", "Best practices"]
  },
  {
    title: "Designing accessible forms for every user",
    summary: "Build forms that are easy to use, accessible, and mobile-friendly.",
    date: "July 10, 2026",
    category: "Accessibility",
    tags: ["Forms", "A11y", "UX"]
  },
  {
    title: "How to organize a front-end project",
    summary: "Structure your files and components for faster development and easier maintenance.",
    date: "July 5, 2026",
    category: "Workflow",
    tags: ["Project structure", "Tools", "Best practices"]
  }
];

const postsContainer = document.getElementById("postsContainer");
const searchInput = document.getElementById("searchInput");
const categoryTags = document.getElementById("categoryTags");

function renderPosts(filteredPosts) {
  if (!postsContainer) return;
  postsContainer.innerHTML = filteredPosts.map(post => {
    const tagsHtml = post.tags.map(tag => `<span>${tag}</span>`).join("");
    return `
      <article class="card">
        <h3>${post.title}</h3>
        <p>${post.summary}</p>
        <div class="post-meta">
          <span>${post.category}</span>
          <span>${post.date}</span>
          ${tagsHtml}
        </div>
      </article>
    `;
  }).join("");
}

function renderCategories() {
  if (!categoryTags) return;
  const categories = [...new Set(posts.map(post => post.category))];
  categoryTags.innerHTML = categories.map(category => `
    <span class="tag">${category}</span>
  `).join("");
}

function filterPosts(query) {
  const lowerQuery = query.trim().toLowerCase();
  if (!lowerQuery) return posts;
  return posts.filter(post => {
    return (
      post.title.toLowerCase().includes(lowerQuery) ||
      post.summary.toLowerCase().includes(lowerQuery) ||
      post.tags.some(tag => tag.toLowerCase().includes(lowerQuery)) ||
      post.category.toLowerCase().includes(lowerQuery)
    );
  });
}

if (searchInput) {
  searchInput.addEventListener("input", (event) => {
    renderPosts(filterPosts(event.target.value));
  });
}

renderPosts(posts);
renderCategories();

