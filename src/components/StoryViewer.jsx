import React, { useState, useEffect, useRef } from 'react';
import './StoryViewer.css';

const STORY_DURATION = 5000;

function StoryViewer({ stories, currentIndex, onClose, onNext, onPrev }) {
  const [loaded, setLoaded] = useState(false);
  const timerRef = useRef(null);

  const currentStory = stories[currentIndex];

  useEffect(() => {
    let isActive = true;
    
    // reset state on story change
    setLoaded(false);
    clearTimeout(timerRef.current);

    // preload the image
    const img = new Image();
    img.src = currentStory.image;

    img.onload = () => {
      if (!isActive) return;
      // need a tiny delay so react and css can catch up
      requestAnimationFrame(() => {
        if (!isActive) return;
        setLoaded(true);
        timerRef.current = setTimeout(() => {
          onNext();
        }, STORY_DURATION);
      });
    };

    img.onerror = () => {
      if (!isActive) return;
      // just skip if theres an error
      timerRef.current = setTimeout(() => {
        onNext();
      }, 2000);
    };

    return () => {
      isActive = false;
      clearTimeout(timerRef.current);
    };
  }, [currentIndex, currentStory.image, onNext]);

  // restart the first story if they click prev again
  const handlePrev = () => {
    if (currentIndex === 0) {
      setLoaded(false);
      clearTimeout(timerRef.current);
      // small timeout to force a re-render so the animation restarts
      setTimeout(() => {
        setLoaded(true);
        timerRef.current = setTimeout(() => onNext(), STORY_DURATION);
      }, 50);
    } else {
      onPrev();
    }
  };

  return (
    <div className="story-viewer active">
      <div className="progress-container">
        {stories.map((story, index) => {
          let progressClass = '';
          if (index < currentIndex) progressClass = 'completed';
          else if (index === currentIndex && loaded) progressClass = 'active';

          return (
            <div key={story.id} className="progress-bar">
              <div className={`progress-fill ${progressClass}`} />
            </div>
          );
        })}
      </div>

      <div className="story-header-overlay">
        <div className="user-info">
          <img src={currentStory.thumbnail} alt="Avatar" />
          <span>{currentStory.username}</span>
        </div>
        <button className="close-btn" onClick={onClose}>&times;</button>
      </div>

      <div className="story-content">
        {!loaded && <div className="loading-spinner active"></div>}

        <img
          src={currentStory.image}
          alt="Story"
          className={loaded ? 'loaded' : ''}
          style={{ display: loaded ? 'block' : 'none' }}
        />

        <div className="nav-left" onClick={handlePrev}></div>
        <div className="nav-right" onClick={onNext}></div>
      </div>
    </div>
  );
}

export default StoryViewer;
