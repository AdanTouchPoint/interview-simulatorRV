
import React from 'react';

const Loader = ({ message }: { message: string }) => {
  return (
    <div className="loader-overlay">
      <div className="loader-card">
        <div className="spinner" aria-hidden="true"></div>
        <div>
          <p className="text-gray-800 font-semibold">{message}</p>
        </div>
      </div>
    </div>
  );
};

export default Loader;
