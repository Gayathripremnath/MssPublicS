import React from 'react';
import './News.css';

const News = () => {
  return (
    <div className="news-page-container">
      <div className="landing-banner">
        <div className="banner-overlay-gradient">
          <h1 className="banner-main-title">Latest News & Events</h1>
          <div className="banner-gold-line"></div>
          <p className="banner-subtext">
            Stay updated with the latest happenings, announcements, and events at our institution.
          </p>
        </div>
      </div>

      <div className="news-content-wrapper container">
        <h2 className="news-page-heading">Latest News & Events</h2>

        <div className="news-events-list">
          <div className="news-item no-news">
            <span className="news-link">No News Available</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default News;