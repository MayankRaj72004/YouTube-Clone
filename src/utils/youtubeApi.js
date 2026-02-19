import axios from 'axios';

// Replace with your YouTube API key
const YOUTUBE_API_KEY = 'AIzaSyBi-8YT1DC4HdS9oI1YPPoi0aGKkAp8VTQ';
const BASE_URL = 'https://www.googleapis.com/youtube/v3';

const youtubeApi = axios.create({
  baseURL: BASE_URL,
  params: {
    key: YOUTUBE_API_KEY,
  },
});

export const fetchVideos = async (searchQuery, pageToken = '') => {
  try {
    const response = await youtubeApi.get('/search', {
      params: {
        q: searchQuery || 'programming',
        part: 'snippet',
        type: 'video',
        maxResults: 20,
        pageToken: pageToken,
        order: 'relevance',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching videos:', error);
    return null;
  }
};

export const fetchTrendingVideos = async (pageToken = '') => {
  try {
    const response = await youtubeApi.get('/videos', {
      params: {
        part: 'snippet,contentDetails,statistics',
        chart: 'mostPopular',
        regionCode: 'US',
        maxResults: 20,
        pageToken: pageToken,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching trending videos:', error);
    return null;
  }
};

export const fetchVideoDetails = async (videoId) => {
  try {
    const response = await youtubeApi.get('/videos', {
      params: {
        part: 'snippet,contentDetails,statistics',
        id: videoId,
      },
    });
    return response.data.items[0];
  } catch (error) {
    console.error('Error fetching video details:', error);
    return null;
  }
};

export const fetchRelatedVideos = async (videoId) => {
  try {
    const response = await youtubeApi.get('/search', {
      params: {
        part: 'snippet',
        type: 'video',
        maxResults: 15,
        relatedToVideoId: videoId,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching related videos:', error);
    return null;
  }
};
