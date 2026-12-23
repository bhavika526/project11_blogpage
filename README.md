BlogSphere – Blog Front-End Consuming a Mock API

Project Overview
BlogSphere is a responsive blog website developed using HTML, CSS and JavaScript. It fetches mock post records from the DummyJSON API and displays readable technology-related articles 
in an attractive blog layout. The website allows users to browse articles, search for topics, read complete articles and navigate through multiple pages.

Technologies Used

- HTML5:Creates the structure of the website.
- CSS3:Provides styling and responsive layouts.
- JavaScript:Handles API requests, dynamic rendering, search and pagination.
- DummyJSON API:Provides mock post records.

Project Structure
project_11_blog_frontend/
│
├── index.html
├── style.css
├── script.js
└── README.md

Implementation Steps
Step 1: Design Post List Layout
Created a responsive blog interface using HTML and CSS. The layout includes a navigation bar, hero section, blog cards, search bar, pagination and footer.

Step 2: Fetch Posts via API
Used JavaScript's Fetch API to retrieve mock post records from DummyJSON. Added response validation and error handling.

Step 3: Render Posts Dynamically
Used JavaScript to generate blog cards dynamically. Each card displays an article title, category, description and related information. Users can open an article to read its complete content.

Step 4: Add Pagination
Implemented pagination to display six articles per page. Users can navigate between pages using Previous, Next and page-number buttons.

How to Run the Project

1. Download or extract the project folder.
2. Open the project folder in Sublime Text or another code editor.
3. Make sure all four project files are present.
4. Open the terminal in the project folder.
5. Run the following command:

```bash
npx serve .
```
6. Open the local URL displayed in the terminal in your web browser.
7. Make sure you have an active internet connection to access the API.

Expected Output
The website displays a collection of technology-related blog articles. Users can search for articles, read complete content and navigate between pages.

