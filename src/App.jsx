import { useState, useEffect } from 'react';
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
        // fallback just in case the json fails (like cors issues)
        setStories([
          { "id": 1, "thumbnail": "https://loremflickr.com/100/100/football", "image": "https://loremflickr.com/1080/1920/football", "username": "football" },
          { "id": 2, "thumbnail": "https://loremflickr.com/100/100/stars", "image": "https://loremflickr.com/1080/1920/stars", "username": "stars" },
          { "id": 3, "thumbnail": "https://loremflickr.com/100/100/space", "image": "https://loremflickr.com/1080/1920/space", "username": "space" },
          { "id": 4, "thumbnail": "https://loremflickr.com/100/100/cat", "image": "https://loremflickr.com/1080/1920/cat", "username": "cat" },
          { "id": 5, "thumbnail": "https://loremflickr.com/100/100/city", "image": "https://loremflickr.com/1080/1920/city", "username": "city" },
          { "id": 6, "thumbnail": "https://loremflickr.com/100/100/cars", "image": "https://loremflickr.com/1080/1920/cars", "username": "cars" },
          { "id": 7, "thumbnail": "https://loremflickr.com/100/100/bike", "image": "https://loremflickr.com/1080/1920/bike", "username": "bike" },
          { "id": 8, "thumbnail": "https://loremflickr.com/100/100/flower", "image": "https://loremflickr.com/1080/1920/flower", "username": "flower" },
          { "id": 9, "thumbnail": "https://loremflickr.com/100/100/travel", "image": "https://loremflickr.com/1080/1920/travel", "username": "travel" },
          { "id": 10, "thumbnail": "https://loremflickr.com/100/100/chess", "image": "https://loremflickr.com/1080/1920/chess", "username": "chess" }
        ])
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
    setCurrentIndex(prevIndex => {
      if (prevIndex !== null && prevIndex < stories.length - 1) {
        setViewedStories(prevViewed => new Set([...prevViewed, prevIndex + 1]));
        return prevIndex + 1;
      }
      return null;
    });
  };

  const prevStory = () => {
    setCurrentIndex(prevIndex => {
      if (prevIndex !== null && prevIndex > 0) {
        setViewedStories(prevViewed => new Set([...prevViewed, prevIndex - 1]));
        return prevIndex - 1;
      }
      return prevIndex;
    });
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
