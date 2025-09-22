import React, { useState } from 'react';
import './InputForm.css';

const InputForm = ({ onScrape, isLoading }) => {
  const [hashtags, setHashtags] = useState('');
  const [profiles, setProfiles] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!hashtags.trim() && !profiles.trim()) {
      alert('Please enter at least one hashtag or profile');
      return;
    }

    const hashtagList = hashtags.trim() ? hashtags.split(',').map(tag => tag.trim()) : [];
    const profileList = profiles.trim() ? profiles.split(',').map(profile => profile.trim()) : [];

    onScrape(hashtagList, profileList);
  };

  return (
    <div className="input-form-container">
      <form onSubmit={handleSubmit} className="input-form">
        <h2>Enter Your Data</h2>
        
        <div className="input-group">
          <label htmlFor="hashtags">
            Hashtags (comma-separated)
          </label>
          <input
            type="text"
            id="hashtags"
            value={hashtags}
            onChange={(e) => setHashtags(e.target.value)}
            placeholder="e.g., #fitness, #workout, #health"
            disabled={isLoading}
          />
          <small>Enter hashtags without the # symbol, separated by commas</small>
        </div>

        <div className="input-group">
          <label htmlFor="profiles">
            Instagram Profiles (comma-separated)
          </label>
          <input
            type="text"
            id="profiles"
            value={profiles}
            onChange={(e) => setProfiles(e.target.value)}
            placeholder="e.g., @fitnessguru, @healthcoach, @workoutmotivation"
            disabled={isLoading}
          />
          <small>Enter usernames without the @ symbol, separated by commas</small>
        </div>

        <button 
          type="submit" 
          className="scrape-button"
          disabled={isLoading || (!hashtags.trim() && !profiles.trim())}
        >
          {isLoading ? 'Scraping...' : 'Start Scraping'}
        </button>
      </form>
    </div>
  );
};

export default InputForm;


