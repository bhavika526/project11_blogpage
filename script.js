
const API_URL = "https://dummyjson.com/posts?limit=100";
const POSTS_PER_PAGE = 6;

// General technology and computer science articles
const TECH_ARTICLES = [
    {
        category: "Programming",
        icon: "💻",
        title: "Choosing the Right Programming Language",
        body: "Programming languages help developers create software, websites and applications. Popular languages include C, C++, Java and Python. Each language has different features and uses. C and C++ are commonly used for system programming, Java is widely used for enterprise applications, and Python is popular in automation, data science and artificial intelligence. Choosing a language depends on the project requirements and your learning goals.",
        tags: ["C", "C++", "Java", "Python"]
    },
    {
        category: "Web Development",
        icon: "🌐",
        title: "How HTML, CSS and JavaScript Work Together",
        body: "HTML, CSS and JavaScript are the main technologies used to build interactive websites. HTML creates the structure of a webpage, CSS controls its appearance and layout, and JavaScript adds functionality. Together, these technologies help developers create responsive and user-friendly websites.",
        tags: ["HTML", "CSS", "JavaScript"]
    },
    {
        category: "Artificial Intelligence",
        icon: "🤖",
        title: "Understanding Artificial Intelligence",
        body: "Artificial Intelligence is a field of computer science that focuses on creating systems capable of performing tasks that normally require human intelligence. These tasks include understanding language, recognizing images, solving problems and making predictions. AI is used in chatbots, virtual assistants, recommendation systems and many other applications.",
        tags: ["AI", "Technology", "Automation"]
    },
    {
        category: "Machine Learning",
        icon: "🧠",
        title: "Machine Learning in Everyday Applications",
        body: "Machine Learning is a branch of artificial intelligence that allows computers to learn patterns from data. It is used in email spam detection, product recommendations, fraud detection, voice recognition and image classification. Machine learning systems improve their predictions by learning from examples and data.",
        tags: ["Machine Learning", "AI", "Data"]
    },
    {
        category: "Database Technology",
        icon: "🗄️",
        title: "Why Database Management Matters",
        body: "A database is an organized collection of information that can be stored, managed and retrieved efficiently. Database management systems such as MySQL, PostgreSQL and Oracle help applications handle information securely. Databases are important for websites, banking systems, education platforms and business applications.",
        tags: ["Database", "MySQL", "SQL"]
    },
    {
        category: "Software Engineering",
        icon: "⚙️",
        title: "Understanding the Software Development Life Cycle",
        body: "The Software Development Life Cycle is a structured process used to develop software. Its common stages include requirement analysis, system design, implementation, testing, deployment and maintenance. Following these stages helps development teams organize their work, improve software quality and deliver reliable applications.",
        tags: ["SDLC", "Software", "Testing"]
    },
    {
        category: "Cybersecurity",
        icon: "🔐",
        title: "Essential Cybersecurity Practices",
        body: "Cybersecurity protects computers, networks and digital information from unauthorized access and attacks. Important practices include using strong passwords, enabling two-factor authentication, installing security updates, avoiding suspicious links and backing up important data. Good security habits help protect both individuals and organizations.",
        tags: ["Security", "Passwords", "Privacy"]
    },
    {
        category: "Cloud Computing",
        icon: "☁️",
        title: "Introduction to Cloud Computing",
        body: "Cloud computing provides computing services such as storage, databases, servers and software through the internet. Platforms such as Amazon Web Services, Microsoft Azure and Google Cloud allow organizations to access resources without maintaining all their own physical infrastructure. Cloud services can improve flexibility, scalability and accessibility.",
        tags: ["Cloud", "AWS", "Internet"]
    },
    {
        category: "Data Science",
        icon: "📊",
        title: "How Data Science Turns Data into Insights",
        body: "Data science combines statistics, programming and analytical methods to understand information and discover useful patterns. Data scientists collect, clean, analyze and visualize data to support decision-making. It is used in healthcare, finance, marketing, education and many other industries.",
        tags: ["Data Science", "Analytics", "Python"]
    },
    {
        category: "App Development",
        icon: "📱",
        title: "Getting Started with Mobile App Development",
        body: "Mobile app development involves creating applications for smartphones and tablets. Developers can build Android applications, iOS applications or cross-platform apps. Common technologies include Kotlin, Swift, Java and Flutter. A good mobile application should be easy to use, responsive and secure.",
        tags: ["Mobile Apps", "Android", "Development"]
    },
    {
        category: "Computer Networks",
        icon: "🔗",
        title: "How Computer Networks Communicate",
        body: "A computer network connects devices so that they can exchange information and share resources. Networks use communication protocols such as TCP/IP to transfer data. Common network types include LAN, MAN and WAN. Networking is essential for internet access, online communication and business operations.",
        tags: ["Networking", "TCP/IP", "Internet"]
    },
    {
        category: "Emerging Technology",
        icon: "🚀",
        title: "Technology Trends Shaping the Future",
        body: "Technology continues to change the way people live and work. Artificial intelligence, cloud computing, Internet of Things, blockchain and virtual reality are important areas of development. These technologies are creating new opportunities in education, healthcare, business and communication.",
        tags: ["Innovation", "IoT", "Technology"]
    }
];

let allPosts = [];
let filteredPosts = [];
let currentPage = 1;

// Get HTML elements
const blogGrid = document.getElementById("blogGrid");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("errorMessage");
const retryBtn = document.getElementById("retryBtn");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");
const paginationSection = document.getElementById("paginationSection");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageNumbers = document.getElementById("pageNumbers");

// Fetch posts from the mock API
async function fetchPosts() {
    loading.style.display = "block";
    errorMessage.style.display = "none";
    noResults.style.display = "none";
    blogGrid.innerHTML = "";
    paginationSection.style.display = "none";

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch posts from the API.");
        }

        const data = await response.json();

        if (!data.posts || !Array.isArray(data.posts) ||
            data.posts.length < TECH_ARTICLES.length) {
            throw new Error("The API returned insufficient post records.");
        }

        // Map API records to readable technology articles.
        // API records provide the IDs; article content is authored for this blog.
        allPosts = TECH_ARTICLES.map((article, index) => ({
            id: data.posts[index].id,
            ...article
        }));

        filteredPosts = [...allPosts];
        currentPage = 1;

        loading.style.display = "none";
        displayPosts();

    } catch (error) {
        loading.style.display = "none";
        errorMessage.style.display = "block";
        errorMessage.textContent =
            "Unable to load blog posts. Please check your internet connection and try again.";
        console.error("API Error:", error);
    }
}

// Display blog cards
function displayPosts() {
    blogGrid.innerHTML = "";

    const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);

    if (filteredPosts.length === 0) {
        noResults.style.display = "block";
        resultCount.textContent = "No articles found";
        paginationSection.style.display = "none";
        return;
    }

    noResults.style.display = "none";

    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    const endIndex = startIndex + POSTS_PER_PAGE;
    const currentPosts = filteredPosts.slice(startIndex, endIndex);

    currentPosts.forEach((post, index) => {
        const card = document.createElement("article");
        card.className = "blog-card";

        const themeNumber = ((post.id - 1) % 6) + 1;

        card.innerHTML = `
            <div class="card-image theme-${themeNumber}">
                <span>${post.icon}</span>
            </div>

            <div class="card-content">
                <span class="post-category">${post.category}</span>

                <h3>${post.title}</h3>

                <p>${post.body.substring(0, 125)}...</p>

                <div class="post-meta">
                    <span>Article ${startIndex + index + 1}</span>
                    <span>${post.tags.length} Topics</span>
                </div>

                <button class="read-more" type="button">
                    Read Article →
                </button>
            </div>
        `;

        card.querySelector(".read-more").addEventListener("click", () => {
            showArticle(post);
        });

        blogGrid.appendChild(card);
    });

    resultCount.textContent =
        `Showing ${startIndex + 1}-${Math.min(endIndex, filteredPosts.length)} of ${filteredPosts.length} articles`;

    paginationSection.style.display = totalPages > 1 ? "flex" : "none";

    updatePagination(totalPages);
}

// Display article details in a dialog
function showArticle(post) {
    let dialog = document.getElementById("articleDialog");

    if (!dialog) {
        dialog = document.createElement("dialog");
        dialog.id = "articleDialog";
        dialog.className = "article-dialog";
        document.body.appendChild(dialog);
    }

    dialog.innerHTML = `
        <h2>${post.icon} ${post.title}</h2>

        <p class="post-meta">${post.category}</p>

        <p>${post.body}</p>

        <p><strong>Topics:</strong> ${post.tags.join(", ")}</p>

        <button class="primary-btn" id="closeDialog" type="button">
            Close Article
        </button>
    `;

    dialog.querySelector("#closeDialog").addEventListener("click", () => {
        dialog.close();
    });

    if (typeof dialog.showModal === "function") {
        dialog.showModal();
    } else {
        alert(`${post.title}\n\n${post.body}`);
    }
}

// Update pagination buttons
function updatePagination(totalPages) {
    pageNumbers.innerHTML = "";

    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;

    for (let page = 1; page <= totalPages; page++) {
        const button = document.createElement("button");

        button.textContent = page;
        button.className = "page-number";

        if (page === currentPage) {
            button.classList.add("active");
        }

        button.addEventListener("click", () => {
            currentPage = page;
            displayPosts();
            scrollToBlogs();
        });

        pageNumbers.appendChild(button);
    }
}

// Previous page
prevBtn.addEventListener("click", () => {
    if (currentPage > 1) {
        currentPage--;
        displayPosts();
        scrollToBlogs();
    }
});

// Next page
nextBtn.addEventListener("click", () => {
    const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);

    if (currentPage < totalPages) {
        currentPage++;
        displayPosts();
        scrollToBlogs();
    }
});

// Search articles
searchInput.addEventListener("input", () => {
    const searchText = searchInput.value.toLowerCase().trim();

    filteredPosts = allPosts.filter(post => {
        const searchableText = [
            post.title,
            post.body,
            post.category,
            ...post.tags
        ].join(" ").toLowerCase();

        return searchableText.includes(searchText);
    });

    currentPage = 1;
    displayPosts();
});

// Scroll to blog section
function scrollToBlogs() {
    document.getElementById("blogs").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// Retry API request
retryBtn.addEventListener("click", fetchPosts);

// Set current year in footer
const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// Initial API request
fetchPosts();
