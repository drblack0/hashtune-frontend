# Hashtune Frontend

A React frontend application for the Hashtune Instagram content generator. This application allows users to input hashtags and Instagram profiles, scrape trending data, and generate AI-powered post ideas.

## Features

- **Input Forms**: Clean, user-friendly forms for entering hashtags and Instagram profiles
- **Real-time Loading**: Beautiful loading animations during data scraping
- **Markdown Rendering**: Rich display of generated post ideas with syntax highlighting
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Error Handling**: Comprehensive error handling with user-friendly messages

## Prerequisites

- Node.js (version 14 or higher)
- npm or yarn
- Backend server running on `http://localhost:5000`

## Installation

1. Navigate to the project directory:
   ```bash
   cd hashtune-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and navigate to `http://localhost:3000`

## Usage

1. **Enter Data**: Input hashtags (without #) and/or Instagram usernames (without @) separated by commas
2. **Start Scraping**: Click "Start Scraping" to begin data collection
3. **Wait for Completion**: The app will show a loading animation during scraping
4. **Generate Ideas**: Once scraping is complete, click "Generate Post Ideas"
5. **View Results**: Browse through the AI-generated post ideas and scripts

## API Endpoints

The frontend communicates with the following backend endpoints:

- `POST /scrape-hashtags` - Scrape hashtag data
- `POST /scrape-posts` - Scrape profile data  
- `POST /scrape-hashtags-and-posts` - Scrape both hashtags and profiles
- `POST /get-post-ideas` - Generate post ideas from scraped data

## Project Structure

```
src/
├── components/
│   ├── InputForm.js          # Input form component
│   ├── InputForm.css         # Input form styles
│   ├── Loader.js             # Loading animation component
│   ├── Loader.css            # Loader styles
│   ├── ResultsDisplay.js     # Results display component
│   └── ResultsDisplay.css    # Results display styles
├── services/
│   └── api.js                # API service functions
├── App.js                    # Main application component
├── App.css                   # Main application styles
└── index.js                  # Application entry point
```

## Technologies Used

- **React** - Frontend framework
- **Axios** - HTTP client for API calls
- **React Markdown** - Markdown rendering
- **React Syntax Highlighter** - Code syntax highlighting
- **CSS3** - Styling with modern features

## Development

To run the application in development mode:

```bash
npm start
```

To build for production:

```bash
npm run build
```

## Configuration

The API base URL is configured in `src/services/api.js`. Update the `API_BASE_URL` constant to match your backend server URL if different from `http://localhost:5000`.

## Troubleshooting

- **Connection Issues**: Ensure the backend server is running on the correct port
- **CORS Errors**: Make sure your backend has CORS enabled for the frontend domain
- **Build Issues**: Clear node_modules and reinstall dependencies if you encounter build errors

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is part of the Hashtune application suite.
