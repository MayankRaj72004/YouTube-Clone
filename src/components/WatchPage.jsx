import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchVideoDetails, fetchRelatedVideos } from '../utils/youtubeApi';
import './WatchPage.css';

const WatchPage = () => {
  const { id } = useParams();
  const [video, setVideo] = useState(null);
  const [relatedVideos, setRelatedVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const getVideoDetails = async () => {
      const videoData = await fetchVideoDetails(id);
      if (videoData) {
        setVideo(videoData);
      }

      const relatedData = await fetchRelatedVideos(id);
      if (relatedData) {
        setRelatedVideos(relatedData.items);
      }
      setLoading(false);
    };

    getVideoDetails();
  }, [id]);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!video) {
    return <div className="loading">Video not found</div>;
  }

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num;
  };

  const publishDate = new Date(video.snippet.publishedAt).toLocaleDateString();

  return (
    <div className="watch-page">
      <div>
        <div className="video-player">
          <iframe
            title={video.snippet.title}
            src={`https://www.youtube.com/embed/${id}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        <div className="video-details">
          <h1 className="video-title">{video.snippet.title}</h1>

          <div className="video-meta">
            <div className="channel-info">
              <div>
                <div className="channel-name">{video.snippet.channelTitle}</div>
                <div className="video-stats">{formatNumber(video.statistics.viewCount)} views • {publishDate}</div>
              </div>
            </div>
            <button className="subscribe-btn">Subscribe</button>
          </div>

          <div className="video-description">
            <h3>Description</h3>
            <p>{video.snippet.description}</p>
          </div>
        </div>
      </div>

      <div className="related-videos">
        <h3 style={{ marginBottom: '15px' }}>Related Videos</h3>
        {relatedVideos.map((relatedVideo) => (
          <Link
            key={relatedVideo.id.videoId}
            to={`/watch/${relatedVideo.id.videoId}`}
            className="related-video-item"
          >
            <img
              src={relatedVideo.snippet.thumbnails.medium.url}
              alt={relatedVideo.snippet.title}
              className="related-video-thumbnail"
            />
            <div className="related-video-info">
              <div className="related-video-title">{relatedVideo.snippet.title}</div>
              <div style={{ color: '#606060', fontSize: '12px' }}>{relatedVideo.snippet.channelTitle}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default WatchPage;
