import React, { useState, useEffect, useRef } from 'react';
import './StoryViewer.css';

const STORY_DURATION = 5000;

function StoryViewer({ stories, currentIndex, onClose, onNext, onPrev }) {
  const [loaded, setLoaded] = useState(false);
  const timerRef = useRef(null);
  
  const currentStory = stories[currentIndex];

  useEffect(() => {
    // Reset state on story change
    setLoaded(false);
    clearTimeout(timerRef.current);
    
    // Preload image
    const img = new Image();
    img.src = currentStory.image;
    
    img.onload = () => {
      // Need a slight delay to ensure React state updates and CSS transitions can fire
      requestAnimationFrame(() => {
        setLoaded(true);
        timerRef.current = setTimeout(() => {
          onNext();
        }, STORY_DURATION);
      });
    };
    
    img.onerror = () => {
      // Skip on error
      timerRef.current = setTimeout(() => {
        onNext();
      }, 2000);
    };

    return () => {
      clearTimeout(timerRef.current);
    };
  }, [currentIndex, currentStory.image, onNext]);

  // Restart current story progress if prev is clicked on the first story
  const handlePrev = () => {
    if (currentIndex === 0) {
      setLoaded(false);
      clearTimeout(timerRef.current);
      // Small timeout to allow React to re-render without the 'loaded' class, then re-apply it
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
              <div 
                className={`progress-fill ${progressClass}`} 
                style={{
                  transitionDuration: index === currentIndex && loaded ? `${STORY_DURATION}ms` : '0ms'
                }} 
              />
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
