import React, { useState, useEffect } from 'react';
import StoryViewer from './components/StoryViewer';
import './App.css';

function App() {
  const [stories, setStories] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(null);
  const [viewedStories, setViewedStories] = useState(new Set());

  useEffect(() => {
    fetch('/stories.json')
      .then(res => res.json())
      .then(data => setStories(data))
      .catch(err => {
        console.error("Error fetching stories:", err);
        // Fallback data if JSON fails to load (e.g. CORS/local issues)
        setStories([
          { "id": 1, "thumbnail": "https://picsum.photos/id/10/100/100", "image": "https://picsum.photos/id/10/400/800", "username": "nature_lover" },
          { "id": 2, "thumbnail": "https://picsum.photos/id/20/100/100", "image": "https://picsum.photos/id/20/400/800", "username": "desk_setup" },
          { "id": 3, "thumbnail": "https://picsum.photos/id/30/100/100", "image": "https://picsum.photos/id/30/400/800", "username": "coffee_mug" },
          { "id": 4, "thumbnail": "https://picsum.photos/id/40/100/100", "image": "https://picsum.photos/id/40/400/800", "username": "cat_person" },
          { "id": 5, "thumbnail": "https://picsum.photos/id/50/100/100", "image": "https://picsum.photos/id/50/400/800", "username": "city_streets" }
        ]);
      });
  }, []);

  const openStory = (index) => {
    setCurrentIndex(index);
    setViewedStories(prev => new Set([...prev, index]));
  };

  const closeStory = () => {
    setCurrentIndex(null);
  };

  const nextStory = () => {
    if (currentIndex !== null && currentIndex < stories.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setViewedStories(prev => new Set([...prev, currentIndex + 1]));
    } else {
      closeStory();
    }
  };

  const prevStory = () => {
    if (currentIndex !== null && currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setViewedStories(prev => new Set([...prev, currentIndex - 1]));
    }
  };

  return (
    <div className="app-main">
      <header className="story-header">
        <div className="header-top">
          <h2>Instagram</h2>
        </div>
        <div className="story-list">
          {stories.map((story, index) => (
            <div 
              key={story.id} 
              className={`story-item ${viewedStories.has(index) ? 'viewed' : ''}`}
              onClick={() => openStory(index)}
            >
              <div className="story-ring">
                <img src={story.thumbnail} alt={story.username} />
              </div>
              <span className="story-username">{story.username}</span>
            </div>
          ))}
        </div>
      </header>

      <main className="feed">
        <div className="feed-placeholder">
          <div className="skeleton-header">
            <div className="skeleton-avatar"></div>
            <div className="skeleton-text"></div>
          </div>
          <div className="skeleton-image"></div>
        </div>
        <div className="feed-placeholder">
          <div className="skeleton-header">
            <div className="skeleton-avatar"></div>
            <div className="skeleton-text"></div>
          </div>
          <div className="skeleton-image"></div>
        </div>
      </main>

      {currentIndex !== null && (
        <StoryViewer
          stories={stories}
          currentIndex={currentIndex}
          onClose={closeStory}
          onNext={nextStory}
          onPrev={prevStory}
        />
      )}
    </div>
  );
}

export default App;
