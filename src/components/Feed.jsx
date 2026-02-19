import React, { useEffect, useState, useRef, useCallback } from 'react';
import VideoCard from './VideoCard';
import Shimmer from './Shimmer';
import { fetchTrendingVideos } from '../utils/youtubeApi';
import './Feed.css';

const Feed = () => {
  const [videos, setVideos] = useState([]);
  const [initialLoading, setInitialLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [nextPageToken, setNextPageToken] = useState('');
  const observerTarget = useRef(null);

  // Initial load
  useEffect(() => {
    const getVideos = async () => {
      const data = await fetchTrendingVideos('');
      if (data) {
        setVideos(data.items);
        setNextPageToken(data.nextPageToken || '');
      }
      setInitialLoading(false);
    };
    getVideos();
  }, []);

  // Load more videos
  const loadMoreVideos = useCallback(async () => {
    if (loadingMore || !nextPageToken) return;
    
    setLoadingMore(true);
    const data = await fetchTrendingVideos(nextPageToken);
    if (data) {
      setVideos((prev) => [...prev, ...data.items]);
      setNextPageToken(data.nextPageToken || '');
    }
    setLoadingMore(false);
  }, [nextPageToken, loadingMore]);

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && nextPageToken && !loadingMore) {
          loadMoreVideos();
        }
      },
      { threshold: 0.1 }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => {
      if (observerTarget.current) {
        observer.unobserve(observerTarget.current);
      }
    };
  }, [nextPageToken, loadingMore, loadMoreVideos]);

  return (
    <div>
      {initialLoading ? (
        <Shimmer />
      ) : (
        <>
          <div className="video-grid">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
          <div ref={observerTarget} className="scroll-observer">
            {loadingMore && <Shimmer />}
          </div>
        </>
      )}
    </div>
  );
};

export default Feed;
