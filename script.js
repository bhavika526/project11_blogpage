
"use strict";

// ============================================
// BLOGSPHERE - TECHNOLOGY BLOG WEBSITE
// ============================================

// API configuration
const API_URL = "https://dummyjson.com/posts?limit=100";
const POSTS_PER_PAGE = 6;

// ============================================
// TECHNOLOGY BLOG ARTICLES
// ============================================

const TECH_ARTICLES = [
    {
        category: "Programming",
        icon: "💻",
        title: "Choosing the Right Programming Language",
        body: "Programming languages are used to develop software, websites and applications. C, C++, Java and Python are among the most popular programming languages. C is useful for system programming, C++ supports object-oriented programming, Java is widely used for enterprise applications, and Python is popular in automation, data science and artificial intelligence. Choosing the right language depends on project requirements, performance and development goals.",
        tags: ["C", "C++", "Java", "Python"]
    },
    {
        category: "Web Development",
        icon: "🌐",
        title: "How HTML, CSS and JavaScript Work Together",
        body: "HTML, CSS and JavaScript are the foundation of modern web development. HTML creates the structure of a webpage, CSS controls its design and appearance, and JavaScript adds interactivity. For example, HTML creates a button, CSS styles the button, and JavaScript makes the button perform an action when clicked. Together, these technologies help developers create responsive and interactive websites.",
        tags: ["HTML", "CSS", "JavaScript"]
    },
    {
        category: "Artificial Intelligence",
        icon: "🤖",
        title: "Understanding Artificial Intelligence",
        body: "Artificial Intelligence is a branch of computer science that develops systems capable of performing tasks that normally require human intelligence. These tasks include understanding language, recognizing images, solving problems and making predictions. AI is used in chatbots, virtual assistants, recommendation systems, healthcare and many other industries. It continues to transform the way people interact with technology.",
        tags: ["AI", "Chatbots", "Automation"]
    },
    {
        category: "Machine Learning",
        icon: "🧠",
        title: "How Machine Learning Works",
        body: "Machine Learning is a branch of Artificial Intelligence that allows computers to learn patterns from data. Instead of programming every instruction manually, developers train models using examples. Machine learning is used in spam detection, product recommendations, fraud detection, voice recognition and image classification. Data quality and model training play important roles in producing accurate results.",
        tags: ["Machine Learning", "AI", "Python"]
    },
    {
        category: "Database Management",
        icon: "🗄️",
        title: "Understanding Database Management Systems",
        body: "A database is an organized collection of information that can be stored, accessed and managed efficiently. A Database Management System helps users create, update, retrieve and protect data. Popular database technologies include MySQL, PostgreSQL and Oracle. SQL is commonly used to communicate with relational databases. Databases are essential for banking applications, online shopping, education systems and business websites.",
        tags: ["Database", "MySQL", "SQL"]
    },
    {
        category: "Software Engineering",
        icon: "⚙️",
        title: "Understanding the Software Development Life Cycle",
        body: "The Software Development Life Cycle is a systematic process used to develop high-quality software. Its major stages include requirement analysis, system design, implementation, testing, deployment and maintenance. Each stage has a specific purpose. Following the SDLC helps development teams manage projects, identify errors, control development costs and deliver reliable software products.",
        tags: ["SDLC", "Software Engineering", "Testing"]
    },
    {
        category: "Cybersecurity",
        icon: "🔐",
        title: "Essential Cybersecurity Practices",
        body: "Cybersecurity protects computers, networks, applications and digital information from unauthorized access and attacks. Important security practices include using strong passwords, enabling two-factor authentication, installing software updates, avoiding suspicious links and backing up important files. Organizations also use encryption, firewalls and security monitoring to protect sensitive information. Cybersecurity awareness is important for every internet user.",
        tags: ["Cybersecurity", "Privacy", "Network Security"]
    },
    {
        category: "Cloud Computing",
        icon: "☁️",
        title: "Introduction to Cloud Computing and AWS",
        body: "Cloud computing provides services such as servers, storage, databases and software through the internet. It allows organizations to use computing resources without maintaining all their own physical infrastructure. Amazon Web Services, Microsoft Azure and Google Cloud are popular cloud platforms. Cloud computing offers flexibility, scalability and remote accessibility for modern applications and businesses.",
        tags: ["Cloud Computing", "AWS", "Technology"]
    },
    {
        category: "Data Science",
        icon: "📊",
        title: "How Data Science Turns Data into Insights",
        body: "Data Science combines programming, mathematics, statistics and analytical techniques to understand information. The process includes collecting data, cleaning it, analyzing patterns and presenting results through visualizations. Languages such as Python and R are widely used in data science. Businesses use data science to understand customers, improve decisions, predict trends and solve real-world problems.",
        tags: ["Data Science", "Python", "Analytics"]
    },
    {
        category: "App Development",
        icon: "📱",
        title: "Introduction to Mobile Application Development",
        body: "Mobile application development is the process of creating software for smartphones and tablets. Developers can create Android applications, iOS applications or cross-platform applications. Technologies such as Java, Kotlin, Swift and Flutter are commonly used. A successful mobile application should have an attractive interface, smooth performance, useful features and strong security.",
        tags: ["Mobile Apps", "Android", "Development"]
    },
    {
        category: "Computer Networks",
        icon: "🔗",
        title: "How Computer Networks Communicate",
        body: "A computer network connects multiple devices so that they can exchange information and share resources. Networks use communication protocols such as TCP/IP to transfer data between devices. Common network types include LAN, MAN and WAN. Routers, switches and network cables help establish communication. Computer networks are essential for internet access, online communication and modern organizations.",
        tags: ["Networking", "TCP/IP", "Internet"]
    },
    {
        category: "Emerging Technology",
        icon: "🚀",
        title: "Technology Trends Shaping the Future",
        body: "Technology continues to transform everyday life and business operations. Artificial Intelligence, Internet of Things, blockchain, cloud computing and virtual reality are important areas of innovation. These technologies are creating new opportunities in education, healthcare, communication and industry. Understanding emerging technologies helps students and developers prepare for future digital developments.",
        tags: ["Innovation", "IoT", "Technology"]
    }
];

// ============================================
// APPLICATION STATE
// ============================================

let allPosts = [];
let filteredPosts = [];
let currentPage = 1;

// ============================================
// HTML ELEMENT REFERENCES
// ============================================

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

// ============================================
// 1. FETCH POSTS FROM DUMMYJSON API
// ============================================

async function loadPosts() {
    try {
        loading.style.display = "block";
        errorMessage.style.display = "none";
        noResults.style.display = "none";
        paginationSection.style.display = "none";

        blogGrid.innerHTML = "";

        // Make an actual network request
        const response = await fetch(API_URL);

        // Check HTTP response
        if (!response.ok) {
            throw new Error(
                `Network response was not ok: ${response.status}`
            );
        }

        // Parse JSON response
        const data = await response.json();

        // Validate API data
        if (!data.posts || !Array.isArray(data.posts)) {
            throw new Error("Invalid API response.");
        }

        if (data.posts.length < TECH_ARTICLES.length) {
            throw new Error("Not enough API records received.");
        }

        // Map fetched API records to readable technology articles.
        // IDs and API source are retained from actual fetched records.
        allPosts = TECH_ARTICLES.map((article, index) => ({
            ...article,
            id: data.posts[index].id,
            apiTitle: data.posts[index].title,
            apiBody: data.posts[index].body
        }));

        filteredPosts = [...allPosts];
        currentPage = 1;

        console.log("API request successful.");
        console.log("API records received:", data.posts.length);
        console.log("Technology articles loaded:", allPosts.length);

        // Render posts
        renderPosts();

    } catch (error) {
        console.error("Error fetching posts:", error);

        errorMessage.textContent =
            "Unable to load articles. Please check your internet connection and try again.";

        errorMessage.style.display = "block";

    } finally {
        loading.style.display = "none";
    }
}

// ============================================
// 2. DYNAMICALLY RENDER BLOG POSTS
// ============================================

function renderPosts() {
    blogGrid.innerHTML = "";

    const totalPosts = filteredPosts.length;
    const totalPages = Math.ceil(totalPosts / POSTS_PER_PAGE);

    if (totalPosts === 0) {
        noResults.style.display = "block";
        resultCount.textContent = "No articles found.";
        paginationSection.style.display = "none";
        return;
    }

    noResults.style.display = "none";

    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    const endIndex = startIndex + POSTS_PER_PAGE;

    const currentPosts = filteredPosts.slice(
        startIndex,
        endIndex
    );

    currentPosts.forEach((post, index) => {
        const card = document.createElement("article");
        card.className = "blog-card";

        // Card image area
        const image = document.createElement("div");
        image.className =
            `card-image theme-${((index + currentPage - 1) % 6) + 1}`;

        const icon = document.createElement("span");
        icon.textContent = post.icon;
        image.appendChild(icon);

        // Card content
        const content = document.createElement("div");
        content.className = "card-content";

        const category = document.createElement("span");
        category.className = "post-category";
        category.textContent = post.category;

        const title = document.createElement("h3");
        title.textContent = post.title;

        const description = document.createElement("p");
        description.textContent =
            post.body.length > 130
                ? post.body.substring(0, 130) + "..."
                : post.body;

        const meta = document.createElement("div");
        meta.className = "post-meta";

        const postId = document.createElement("span");
        postId.textContent = `Post #${post.id}`;

        const tagCount = document.createElement("span");
        tagCount.textContent = `${post.tags.length} Topics`;

        meta.appendChild(postId);
        meta.appendChild(tagCount);

        // Read article button
        const readButton = document.createElement("button");
        readButton.type = "button";
        readButton.className = "read-more";
        readButton.textContent = "Read Article →";

        readButton.addEventListener("click", function () {
            showArticle(post);
        });

        content.appendChild(category);
        content.appendChild(title);
        content.appendChild(description);
        content.appendChild(meta);
        content.appendChild(readButton);

        card.appendChild(image);
        card.appendChild(content);

        blogGrid.appendChild(card);
    });

    resultCount.textContent =
        `Showing ${startIndex + 1}-${Math.min(endIndex, totalPosts)} of ${totalPosts} articles`;

    updatePagination(totalPages);
}

// ============================================
// 3. DISPLAY COMPLETE ARTICLE
// ============================================

function showArticle(post) {
    let dialog = document.getElementById("articleDialog");

    if (!dialog) {
        dialog = document.createElement("dialog");
        dialog.id = "articleDialog";
        dialog.className = "article-dialog";
        document.body.appendChild(dialog);
    }

    // Build dialog safely using DOM elements
    dialog.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = `${post.icon} ${post.title}`;

    const category = document.createElement("p");
    category.className = "post-meta";
    category.textContent = post.category;

    const articleBody = document.createElement("p");
    articleBody.textContent = post.body;

    const tags = document.createElement("p");
    tags.textContent = "Topics: " + post.tags.join(", ");

    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.className = "primary-btn";
    closeButton.textContent = "Close Article";

    closeButton.addEventListener("click", function () {
        dialog.close();
    });

    dialog.appendChild(heading);
    dialog.appendChild(category);
    dialog.appendChild(articleBody);
    dialog.appendChild(tags);
    dialog.appendChild(closeButton);

    dialog.showModal();
}

// ============================================
// 4. PAGINATION
// ============================================

function updatePagination(totalPages) {
    pageNumbers.innerHTML = "";

    paginationSection.style.display =
        totalPages > 1 ? "flex" : "none";

    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;

    for (let page = 1; page <= totalPages; page++) {
        const button = document.createElement("button");

        button.type = "button";
        button.textContent = page;
        button.className = "page-number";

        if (page === currentPage) {
            button.classList.add("active");
        }

        button.addEventListener("click", function () {
            currentPage = page;
            renderPosts();
            scrollToBlogs();
        });

        pageNumbers.appendChild(button);
    }
}

// Previous page
prevBtn.addEventListener("click", function () {
    if (currentPage > 1) {
        currentPage--;
        renderPosts();
        scrollToBlogs();
    }
});

// Next page
nextBtn.addEventListener("click", function () {
    const totalPages = Math.ceil(
        filteredPosts.length / POSTS_PER_PAGE
    );

    if (currentPage < totalPages) {
        currentPage++;
        renderPosts();
        scrollToBlogs();
    }
});

// ============================================
// 5. SEARCH FUNCTIONALITY
// ============================================

searchInput.addEventListener("input", function () {
    const searchText = searchInput.value.toLowerCase().trim();

    filteredPosts = allPosts.filter(function (post) {
        const searchableContent = [
            post.title,
            post.body,
            post.category,
            ...post.tags
        ].join(" ").toLowerCase();

        return searchableContent.includes(searchText);
    });

    currentPage = 1;
    renderPosts();
});

// ============================================
// 6. SCROLL TO BLOG SECTION
// ============================================

function scrollToBlogs() {
    const blogSection = document.getElementById("blogs");

    if (blogSection) {
        blogSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}

// ============================================
// 7. RETRY API REQUEST
// ============================================

retryBtn.addEventListener("click", function () {
    loadPosts();
});

// ============================================
// 8. UPDATE FOOTER YEAR
// ============================================

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// ============================================
// 9. INITIALIZE BLOG APPLICATION
// ============================================

loadPosts();
