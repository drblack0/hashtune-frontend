import React, { useState } from 'react';
import './App.css';
import InputForm from './components/InputForm';
import Loader from './components/Loader';
import ResultsDisplay from './components/ResultsDisplay';
import { apiService } from './services/api';

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [scrapingComplete, setScrapingComplete] = useState(false);
  const [postIdeas, setPostIdeas] = useState(null);
  const [error, setError] = useState(null);
  const [scrapedData, setScrapedData] = useState(null);

  const handleScrape = async (hashtags, profiles) => {
    setIsLoading(true);
    setError(null);
    setScrapedData(null);
    setPostIdeas(null);
    setScrapingComplete(false);

    try {
      const result = await apiService.scrapeBoth(hashtags, profiles);
      setScrapedData(result);
      setScrapingComplete(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateIdeas = async () => {
    if (!scrapedData) return;

    setIsLoading(true);
    setError(null);

    try {
      const hashtagsUsed = scrapedData.hashtag_result !== null;
      const postsUsed = scrapedData.profile_result !== null;
      
      const result = await apiService.getPostIdeas(hashtagsUsed, postsUsed);
      setPostIdeas(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setScrapingComplete(false);
    setPostIdeas(null);
    setError(null);
    setScrapedData(null);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Hashtune - Instagram Content Generator</h1>
        <p>Generate trending post ideas based on hashtags and profiles</p>
      </header>

      <main className="App-main">
        {!scrapingComplete && !postIdeas && (
          <InputForm onScrape={handleScrape} isLoading={isLoading} />
        )}

        {isLoading && <Loader />}

        {error && (
          <div className="error-message">
            <h3>Error</h3>
            <p>{error}</p>
            <button onClick={handleReset} className="reset-button">
              Try Again
            </button>
          </div>
        )}

        {scrapingComplete && !postIdeas && !isLoading && (
          <div className="scraping-complete">
            <h3>✅ Scraping Complete!</h3>
            <p>Data has been successfully scraped. Ready to generate post ideas.</p>
            <button onClick={handleGenerateIdeas} className="generate-button">
              Generate Post Ideas
            </button>
            <button onClick={handleReset} className="reset-button">
              Start Over
            </button>
          </div>
        )}

        {postIdeas && (
          <ResultsDisplay 
            postIdeas={postIdeas} 
            onReset={handleReset}
          />
        )}
      </main>
    </div>
  );
}

export default App;
