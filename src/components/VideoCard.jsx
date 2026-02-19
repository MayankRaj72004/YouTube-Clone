import React from 'react';
import { Link } from 'react-router-dom';
import './VideoCard.css';

const VideoCard = ({ video }) => {
  const videoId = video.id.videoId || video.id;
  const title = video.snippet.title;
  const thumbnail = video.snippet.thumbnails.medium.url;
  const channelTitle = video.snippet.channelTitle;
  const views = video.statistics?.viewCount || 'N/A';

  const formatViews = (views) => {
    if (views === 'N/A') return 'N/A';
    if (views >= 1000000) return (views / 1000000).toFixed(1) + 'M';
    if (views >= 1000) return (views / 1000).toFixed(1) + 'K';
    return views;
  };

  return (
    <Link to={`/watch/${videoId}`} className="video-card">
      <img src={thumbnail} alt={title} className="video-thumbnail" />
      <div className="video-info">
        <div className="video-title">{title}</div>
        <div className="video-channel">{channelTitle}</div>
        <div className="video-stats">{formatViews(views)} views</div>
      </div>
    </Link>
  );
};

export default VideoCard;
