# YouTube Clone

A YouTube clone built with React, featuring video search, trending videos, and video playback.

## Features

- **Browse Trending Videos**: View the most popular videos
- **Search Videos**: Search for videos using the YouTube API
- **Video Player**: Watch videos on a dedicated page
- **Related Videos**: See related videos when watching
- **Pagination**: Navigate through search results and trending videos
- **Responsive Design**: Works on desktop and mobile devices

## Project Structure

```
src/
├── components/
│   ├── Feed.jsx              # Home page with trending videos
│   ├── Navbar.jsx            # Navigation bar with search
│   ├── SearchFeed.jsx        # Search results page
│   ├── WatchPage.jsx         # Video player page
│   ├── VideoCard.jsx         # Video card component
│   ├── Shimmer.jsx           # Loading skeleton
│   ├── Feed.css
│   ├── Navbar.css
│   ├── SearchFeed.css
│   ├── WatchPage.css
│   └── VideoCard.css
├── utils/
│   ├── App.jsx               # Main App component
│   ├── App.css
│   ├── main.jsx              # React DOM render
│   ├── index.css
│   └── youtubeApi.js         # YouTube API calls
├── assets/
└── index.html
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Get YouTube API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable the YouTube Data API v3
4. Create an API key (Credentials → Create API Key)
5. Copy your API key

### 3. Add API Key

Open `src/utils/youtubeApi.js` and replace:
```javascript
const YOUTUBE_API_KEY = 'YOUR_YOUTUBE_API_KEY_HERE';
```

With your actual API key:
```javascript
const YOUTUBE_API_KEY = 'your-actual-api-key-here';
```

### 4. Run the Project

```bash
npm run dev
```

The app will open at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Technologies Used

- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **YouTube Data API v3** - Video data
- **Vite** - Build tool

## Features Explained

### Feed Page
Displays the most trending videos with pagination support. Click on any video to watch it.

### Search Functionality
Use the search bar in the navbar to search for videos. Results will display with pagination.

### Watch Page
- Embedded YouTube player
- Video details (title, channel, views, description)
- Related videos sidebar for continuous watching

### Pagination
Both trending and search pages support pagination to browse through results.

## API Limits

The free tier of YouTube API allows 10,000 quota units per day. Some operations cost different amounts:
- Search request: 100 units
- Video details request: 1 unit

## Notes

- API key should never be committed to version control in production
- Consider using environment variables for production
- The app respects YouTube rate limits

## Future Enhancements

- User authentication with YouTube
- Save watch history
- Create playlists
- Comment functionality
- Like/Subscribe functionality
- Advanced filters for search
- Dark mode

## License

This project is for educational purposes.
