# 🎬 MyMovieApp

A clean and responsive React application to explore movies, view details, and search for your favorites using the TMDB API.

## 🚀 Features

*   **Dynamic Search:** Real-time search functionality with debouncing for optimized API calls.
*   **Movie Details:** Dedicated pages showing comprehensive information about individual movies.
*   **Smooth Navigation:** Seamless routing using React Router DOM.
*   **Polished UX:** 
    *   Loading spinners for better visual feedback during data fetching.
    *   Automatic `ScrollToTop` feature when navigating between pages.
    *   Clear "No Results Found" states and Error Handling.
*   **Modern Styling:** Clean UI without cluttered or redundant CSS.

## 🛠️ Technologies Used

*   **Frontend:** React.js, React Router DOM
*   **Styling:** CSS3 (Custom Styles)
*   **API:** The Movie Database (TMDB) API
*   **Tooling:** Vite

## ⚙️ Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/vandanamahant/movie-database-app.git
    ```

2.  **Navigate to the project directory:**
    ```bash
    cd "The Movie database"
    ```

3.  **Install dependencies:**
    ```bash
    npm install
    ```

4.  **Set up Environment Variables:**
    *   Create a `.env` file in the root directory.
    *   Add your TMDB API Key like this:
        ```env
        VITE_APP_TMDB_TOKEN=your_api_token_here
        ```

5.  **Start the development server:**
    ```bash
    npm run dev
    ```

## 🧠 Key Learnings & Implementations

*   **Debouncing (`useDebounce` hook):** Implemented to delay API requests until the user stops typing, reducing unnecessary network calls.
*   **Controlled Components:** Ensured the search bar state stays perfectly synced with the URL parameters, even after a page refresh.
*   **Error Boundaries:** Managed edge cases where API calls might fail, providing a clean fallback UI instead of crashing the app.

---

*Built with ❤️ focusing on clean code and user experience.*