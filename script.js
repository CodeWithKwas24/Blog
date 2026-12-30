
/* ============================
   TECHBRIDGE JAVASCRIPT
============================ */

// ARTICLE DATABASE

const articles = [
    {
        id: 1,
        title: "What Is HTML? A Beginner's Guide",
        category: "Web Development",
        description: "Learn how HTML works and how it forms the foundation of every website.",
        icon: "🌐",
        link: "articles/html-guide.html"
    },

    {
        id: 2,
        title: "Understanding CSS for Beginners",
        category: "Web Development",
        description: "Discover how CSS transforms ordinary HTML into beautiful websites.",
        icon: "🎨",
        link: "articles/css-guide.html"
    },

    {
        id: 3,
        title: "What Is JavaScript?",
        category: "Web Development",
        description: "Understand JavaScript and how it makes websites interactive.",
        icon: "⚡",
        link: "articles/javascript-guide.html"
    },

    {
        id: 4,
        title: "Introduction to Artificial Intelligence",
        category: "Artificial Intelligence",
        description: "Explore AI, how it works and its applications in everyday life.",
        icon: "🤖",
        link: "articles/ai-guide.html"
    },

    {
        id: 5,
        title: "Best Free Tools for Developers",
        category: "Software",
        description: "Discover useful software tools that can improve your development workflow.",
        icon: "🛠️",
        link: "articles/developer-tools.html"
    },

    {
        id: 6,
        title: "How to Build a Website on Your Phone",
        category: "Tech Tips",
        description: "Learn how to create websites using only your Android smartphone.",
        icon: "📱",
        link: "articles/build-website-phone.html"
    }
];


// SELECT ELEMENTS

const articleGrid = document.getElementById("articleGrid");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");


// DISPLAY ARTICLES

function displayArticles(articleList) {

    if (!articleGrid) return;

    articleGrid.innerHTML = "";

    if (articleList.length === 0) {

        articleGrid.innerHTML = `
            <p class="no-results">
                No articles found. Try another search.
            </p>
        `;

        return;
    }

    articleList.forEach(article => {

        const card = document.createElement("article");

        card.className = "article-card";

        card.innerHTML = `
            <div class="article-image">
                ${article.icon}
            </div>

            <div class="article-info">

                <span class="article-category">
                    ${article.category}
                </span>

                <h3>${article.title}</h3>

                <p>${article.description}</p>

                <a href="${article.link}" class="read-more">
                    Read Article →
                </a>

            </div>
        `;

        articleGrid.appendChild(card);

    });

}


// MOBILE NAVIGATION

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuBtn.textContent = isOpen ? "✕" : "☰";

        menuBtn.setAttribute("aria-expanded", isOpen);

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuBtn.textContent = "☰";

            menuBtn.setAttribute("aria-expanded", "false");

        });

    });

}


// INITIALIZE WEBSITE

document.addEventListener("DOMContentLoaded", () => {

    displayArticles(articles);

});


// EXPORT FOR FUTURE SEARCH AND FILTER FEATURES

window.techBridge = {
    articles,
    displayArticles
};
