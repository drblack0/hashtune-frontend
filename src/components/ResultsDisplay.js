import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';
import './ResultsDisplay.css';

const ResultsDisplay = ({ postIdeas, onReset }) => {
  const markdownComponents = {
    code({ node, inline, className, children, ...props }) {
      const match = /language-(\w+)/.exec(className || '');
      return !inline && match ? (
        <SyntaxHighlighter
          style={tomorrow}
          language={match[1]}
          PreTag="div"
          {...props}
        >
          {String(children).replace(/\n$/, '')}
        </SyntaxHighlighter>
      ) : (
        <code className={className} {...props}>
          {children}
        </code>
      );
    },
  };

  return (
    <div className="results-container">
      <div className="results-header">
        <h2>🎉 Your Post Ideas Are Ready!</h2>
        <p>Here are 5 trending post ideas and scripts based on your data:</p>
        <button onClick={onReset} className="reset-button">
          Generate New Ideas
        </button>
      </div>

      <div className="results-content">
        {postIdeas.markdown_string ? (
          <div className="markdown-content">
            <ReactMarkdown 
              components={markdownComponents}
            >
              {postIdeas.markdown_string}
            </ReactMarkdown>
          </div>
        ) : (
          <div className="no-content">
            <p>No post ideas were generated. Please try again.</p>
          </div>
        )}
      </div>

      <div className="results-footer">
        <button onClick={onReset} className="reset-button">
          Start Over
        </button>
      </div>
    </div>
  );
};

export default ResultsDisplay;


