import React from 'react';

interface PlaceholderPageProps {
  title: string;
}

const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ title }) => {
  return (
    <div className="p-8 text-center">
      <h1 className="text-3xl font-bold text-gray-800">{title}</h1>
      <p className="mt-4 text-gray-600">This page content is currently being restored or finalized.</p>
    </div>
  );
};

export default PlaceholderPage;
