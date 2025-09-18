
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center p-8 bg-gray-900 border-b border-gray-800">
      <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
        Serverless YouTube Content Factory
      </h1>
      <p className="mt-4 text-lg text-gray-400 max-w-4xl mx-auto">
        An event-driven architecture for detecting trends, generating content with AI, and securely uploading to a designated YouTube channel.
      </p>
    </header>
  );
};

export default Header;
