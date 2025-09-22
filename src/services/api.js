import axios from 'axios';

const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? process.env.REACT_APP_API_URL || '/api'  // Use environment variable or nginx proxy
  : 'http://127.0.0.1:5000'; // Direct connection in development

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiService = {
  // Scrape hashtags
  scrapeHashtags: async (hashtags) => {
    try {
      const response = await api.post('/scrape-hashtags', { hashtags });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to scrape hashtags: ${error.message}`);
    }
  },

  // Scrape profiles
  scrapeProfiles: async (usernames) => {
    try {
      const response = await api.post('/scrape-posts', { usernames });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to scrape profiles: ${error.message}`);
    }
  },

  // Scrape both hashtags and profiles
  scrapeBoth: async (hashtags, profiles) => {
    try {
      console.log(hashtags, profiles);
      const response = await api.post('/scrape-hashtags-and-posts', { 
        hashtags, 
        profiles 
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to scrape data: ${error.message}`);
    }
  },

  // Get post ideas
  getPostIdeas: async (hashtagsUsed, postsUsed) => {
    try {
      const response = await api.post('/get-post-ideas', { 
        hashtags_used: hashtagsUsed, 
        posts_used: postsUsed 
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get post ideas: ${error.message}`);
    }
  },
};

export default api;
