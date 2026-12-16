# Video Streaming Platform — Frontend Roadmap & Folder Structure

This document outlines the React frontend for the existing video streaming and social media backend.

The backend is already developed with Node.js, Express.js, MongoDB, Mongoose, JWT authentication, Multer, and Cloudinary. The frontend will be developed separately and will communicate with the backend through REST APIs.

## 1. Project Structure

Keep the backend and frontend in the same repository, but maintain separate folders and dependencies:

```text
VideoStreamingPlatform/
│
├── backend/                         # Existing Node.js + Express backend
│   ├── src/
│   │   ├── controllers/
│   │   ├── db/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── app.js
│   │   ├── constants.js
│   │   └── index.js
│   ├── .env
│   └── package.json
│
├── frontend/                        # New React + Vite frontend
│   ├── public/
│   │   └── assets/                  # Public/static assets, if needed
│   │
│   ├── src/
│   │   ├── api/                     # Backend API communication
│   │   │   ├── axios.js
│   │   │   ├── authService.js
│   │   │   ├── videoService.js
│   │   │   ├── playlistService.js
│   │   │   ├── commentService.js
│   │   │   ├── likeService.js
│   │   │   ├── tweetService.js
│   │   │   ├── subscriptionService.js
│   │   │   └── dashboardService.js
│   │   │
│   │   ├── assets/                  # Imported images, fonts, etc.
│   │   │   └── images/
│   │   │
│   │   ├── components/              # Reusable UI components
│   │   │   ├── Header/
│   │   │   │   ├── Header.jsx
│   │   │   │   ├── SearchBar.jsx
│   │   │   │   └── UserMenu.jsx
│   │   │   ├── Sidebar/
│   │   │   │   └── Sidebar.jsx
│   │   │   ├── Container/
│   │   │   │   └── Container.jsx
│   │   │   ├── Video/
│   │   │   │   ├── VideoCard.jsx
│   │   │   │   ├── VideoGrid.jsx
│   │   │   │   ├── VideoPlayer.jsx
│   │   │   │   ├── VideoInfo.jsx
│   │   │   │   └── VideoActions.jsx
│   │   │   ├── Comments/
│   │   │   │   ├── CommentSection.jsx
│   │   │   │   └── CommentCard.jsx
│   │   │   ├── Playlist/
│   │   │   │   ├── PlaylistCard.jsx
│   │   │   │   └── PlaylistForm.jsx
│   │   │   ├── Tweet/
│   │   │   │   ├── TweetCard.jsx
│   │   │   │   └── TweetForm.jsx
│   │   │   ├── Auth/
│   │   │   │   ├── AuthLayout.jsx
│   │   │   │   ├── ProtectedRoute.jsx
│   │   │   │   ├── Login.jsx
│   │   │   │   └── Signup.jsx
│   │   │   ├── Dashboard/
│   │   │   │   ├── StatCard.jsx
│   │   │   │   └── VideoTable.jsx
│   │   │   └── common/
│   │   │       ├── Button.jsx
│   │   │       ├── Input.jsx
│   │   │       ├── Modal.jsx
│   │   │       ├── Loader.jsx
│   │   │       └── Avatar.jsx
│   │   │
│   │   ├── pages/                   # Route-level pages
│   │   │   ├── Home.jsx
│   │   │   ├── SearchResults.jsx
│   │   │   ├── WatchVideo.jsx
│   │   │   ├── Channel.jsx
│   │   │   ├── History.jsx
│   │   │   ├── LikedVideos.jsx
│   │   │   ├── Subscriptions.jsx
│   │   │   ├── Playlists.jsx
│   │   │   ├── PlaylistDetails.jsx
│   │   │   ├── Tweets.jsx
│   │   │   ├── UploadVideo.jsx
│   │   │   ├── EditVideo.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ProfileSettings.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Signup.jsx
│   │   │
│   │   ├── store/                   # Redux Toolkit state
│   │   │   ├── authSlice.js
│   │   │   └── store.js
│   │   │
│   │   ├── hooks/                   # Reusable custom hooks
│   │   │   └── useAuth.js
│   │   │
│   │   ├── utils/                   # Helper functions/constants
│   │   │   ├── formatDuration.js
│   │   │   ├── formatViews.js
│   │   │   └── constants.js
│   │   │
│   │   ├── App.jsx                  # Main app layout and route setup
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx                 # React entry point
│   │
│   ├── .env                         # Frontend environment variables
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

> Create files as you need them. You do not need to create every empty file and folder before starting development.

## 2. Folder Responsibilities

| Folder | Responsibility |
|---|---|
| `api/` | Axios setup and functions that call backend endpoints. |
| `assets/` | Images, fonts, and other assets imported into React components. |
| `components/` | Reusable interface elements used across pages. |
| `pages/` | Complete pages connected to routes. |
| `store/` | Redux Toolkit store and global application state. |
| `hooks/` | Reusable custom React hooks. |
| `utils/` | Formatting helpers and shared constants. |

## 3. Pages to Build

| Page | Main contents |
|---|---|
| Home | Video feed, category filters, recommended videos, and video grid. |
| Login | User login form. |
| Signup | Registration form. |
| Search Results | Videos matching the search query. |
| Watch Video | Video player, title, description, channel details, likes, comments, and related videos. |
| Channel | Channel profile, cover image, avatar, subscriber information, and videos. |
| Watch History | Videos previously watched by the logged-in user. |
| Liked Videos | Videos liked by the logged-in user. |
| Subscriptions | Channels followed by the logged-in user. |
| Playlists | The user's playlists. |
| Playlist Details | Playlist information and its videos. |
| Tweets | Social feed with text posts. |
| Upload Video | Video and thumbnail upload form with video details. |
| Edit Video | Update video details and publishing status. |
| Creator Dashboard | Channel statistics and uploaded-video management. |
| Profile Settings | Update account details, avatar, and cover image. |

## 4. Recommended Frontend Technologies

| Technology | Use |
|---|---|
| React | Build the user interface. |
| Vite | Frontend development server and build tool. |
| Tailwind CSS | Styling and responsive layouts. |
| React Router DOM | Page navigation and protected routes. |
| Redux Toolkit + React Redux | Shared application and authentication state. |
| Axios | HTTP requests to the Express backend. |
| React Hook Form | Form state and validation. |
| React Hot Toast | Success and error notifications. |
| Lucide React | Interface icons. |

Cloudinary is used by the backend for media storage. Do not put Cloudinary secret credentials in frontend environment variables.

## 5. Frontend Setup and Installation

Run these commands from the repository root to create the frontend:

```bash
npm create vite@latest frontend -- --template react
cd frontend
npm install
```

Install the main frontend dependencies:

```bash
npm install react-router-dom @reduxjs/toolkit react-redux axios react-hot-toast lucide-react react-hook-form
```

Install Tailwind CSS using its Vite integration:

```bash
npm install tailwindcss @tailwindcss/vite
```

Configure `vite.config.js`:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

Add this to `src/index.css`:

```css
@import "tailwindcss";
```

Start the frontend development server:

```bash
npm run dev
```

The frontend and backend run in separate terminals. The frontend normally runs at `http://localhost:5173`; use the actual URL printed by Vite if it selects another port.

## 6. Environment and API Connection

Create `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

Create `src/api/axios.js`:

```js
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
});

export default api;
```

The `withCredentials` option is relevant when the backend uses cookie-based authentication. The Express CORS configuration must allow the frontend origin and credentials. Confirm the actual backend port, CORS origin, cookie settings, and API request/response formats in the backend code before integration.

## 7. Development Roadmap

### Phase 1 — Frontend Setup and Layout

- [ ] Create the React + Vite frontend.
- [ ] Install the required dependencies.
- [ ] Configure Tailwind CSS.
- [ ] Create the frontend folder structure.
- [ ] Build reusable common components such as Button, Input, Avatar, and Loader.
- [ ] Build the Header, SearchBar, and Sidebar.
- [ ] Create the main application layout.
- [ ] Configure React Router.

**Deliverable:** A working frontend shell with navigation and responsive layout.

### Phase 2 — Authentication

- [ ] Configure the Axios instance.
- [ ] Create authentication API functions.
- [ ] Build Signup and Login pages.
- [ ] Set up the Redux store and `authSlice`.
- [ ] Implement current-user retrieval and logout.
- [ ] Add protected routes.
- [ ] Handle loading, validation, and authentication errors.

**Deliverable:** Users can register, log in, access protected pages, and log out.

### Phase 3 — Core Video Experience

- [ ] Build the Home page.
- [ ] Build reusable VideoCard and VideoGrid components.
- [ ] Fetch and display videos from the backend.
- [ ] Build the Search Results page, after verifying search support in the backend.
- [ ] Build the Watch Video page.
- [ ] Add the video player and video information.
- [ ] Display related videos where supported by the available data/API.

**Deliverable:** Users can browse videos and open a video-watch page.

### Phase 4 — Social Features

- [ ] Implement video likes and unlike behavior using the toggle endpoint.
- [ ] Build the comment section.
- [ ] Add, edit, and delete comments.
- [ ] Build channel profiles.
- [ ] Implement subscribe/unsubscribe behavior.
- [ ] Build the subscriptions page.
- [ ] Build playlist creation and playlist management.
- [ ] Build the tweets feed and tweet creation/edit/delete flows.

**Deliverable:** Users can interact with videos, creators, comments, playlists, and tweets.

### Phase 5 — Creator Dashboard and Video Management

- [ ] Build the Upload Video page.
- [ ] Add video and thumbnail upload using the backend API.
- [ ] Build the creator dashboard.
- [ ] Display channel statistics.
- [ ] Display the channel's uploaded videos.
- [ ] Implement edit and delete video actions.
- [ ] Implement publish/unpublish functionality.

**Deliverable:** Creators can upload and manage videos and view their channel statistics.

### Phase 6 — Account Features and Final Polish

- [ ] Build Watch History.
- [ ] Build Liked Videos.
- [ ] Build Profile Settings.
- [ ] Implement avatar and cover-image updates.
- [ ] Add loading, empty, and error states throughout the app.
- [ ] Make pages responsive for mobile, tablet, and desktop.
- [ ] Test authentication, navigation, API integration, and user flows.

**Deliverable:** A complete, responsive frontend integrated with the existing backend.

## 8. Suggested Build Order

For the first working version, prioritize these screens and components:

1. Header and Sidebar.
2. Main layout and routing.
3. Home page and VideoCard.
4. Login and Signup.
5. Watch Video page.
6. Comments and likes.
7. Channel page and subscriptions.
8. Upload Video and Creator Dashboard.
9. Playlists, tweets, history, and profile settings.

Build each feature in two passes: first complete its UI with realistic placeholder data, then connect it to the backend API and handle real loading, success, empty, and error states.

## 9. Backend Integration Checks

The README documents the backend routes, but some frontend integration details must be confirmed by inspecting the backend controllers and middleware:

- [ ] Confirm the backend's actual port and frontend CORS origin.
- [ ] Confirm cookie names, token behavior, and credential requirements.
- [ ] Confirm request and response shapes for every endpoint.
- [ ] Confirm the exact multipart field names for video and thumbnail uploads.
- [ ] Confirm which response field contains the playable video URL and thumbnail URL.
- [ ] Confirm whether the video listing endpoint supports search, filtering, sorting, and pagination.
- [ ] Confirm how watch history is recorded and retrieved.
- [ ] Confirm the authorization requirements for each protected endpoint.

Do not assume an endpoint supports a feature just because the frontend needs it. Verify the backend implementation first.

---

## Notes

- Keep the existing `backend` folder separate from the React `frontend` folder.
- Do not copy the old MegaBlog Appwrite integration into this project. Use Axios to communicate with the Express backend.
- Keep backend secrets in `backend/.env`. Only expose non-secret frontend configuration through `frontend/.env` variables prefixed with `VITE_`.
- You can create the folders and files gradually as each roadmap phase begins.


Primary:       #284B63
Secondary:     #6B9080
Light Accent:  #B8DBD9
Background:    #F8FAFC