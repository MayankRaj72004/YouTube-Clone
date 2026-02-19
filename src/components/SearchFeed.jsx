import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import VideoCard from './VideoCard';
import Shimmer from './Shimmer';
import { fetchVideos } from '../utils/youtubeApi';
import './SearchFeed.css';

const SearchFeed = () => {
  const { searchTerm } = useParams();
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageToken, setPageToken] = useState('');
  const [nextPageToken, setNextPageToken] = useState('');
  const [prevPageToken, setPrevPageToken] = useState('');
  const [pageHistory, setPageHistory] = useState(['']);

  useEffect(() => {
    setLoading(true);
    setPageToken('');
    setPageHistory(['']);
    const getVideos = async () => {
      const data = await fetchVideos(searchTerm, '');
      if (data) {
        setVideos(data.items);
        setNextPageToken(data.nextPageToken || '');
        setPrevPageToken(data.prevPageToken || '');
      }
      setLoading(false);
    };
    getVideos();
  }, [searchTerm]);

  useEffect(() => {
    if (pageToken !== '') {
      setLoading(true);
      const getVideos = async () => {
        const data = await fetchVideos(searchTerm, pageToken);
        if (data) {
          setVideos(data.items);
          setNextPageToken(data.nextPageToken || '');
          setPrevPageToken(data.prevPageToken || '');
        }
        setLoading(false);
      };
      getVideos();
      window.scrollTo(0, 0);
    }
  }, [pageToken, searchTerm]);

  const handleNextPage = () => {
    if (nextPageToken) {
      setPageHistory([...pageHistory, nextPageToken]);
      setPageToken(nextPageToken);
    }
  };

  const handlePrevPage = () => {
    if (pageHistory.length > 1) {
      const newHistory = pageHistory.slice(0, -1);
      setPageHistory(newHistory);
      setPageToken(newHistory[newHistory.length - 1]);
    }
  };

  return (
    <div className="search-feed">
      <h2 className="search-title">Search Results for "{searchTerm}"</h2>
      {loading ? (
        <Shimmer />
      ) : (
        <>
          <div className="search-results">
            {videos.map((video) => (
              <VideoCard key={video.id.videoId} video={video} />
            ))}
          </div>
          <div className="pagination">
            <button onClick={handlePrevPage} disabled={pageHistory.length <= 1}>
              ← Previous
            </button>
            <button onClick={handleNextPage} disabled={!nextPageToken}>
              Next →
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default SearchFeed;
