
import React from 'react';

const DataCard = ({ formData }) => {
  // This component displays the submitted form data
  if (!formData) {
    return (
      <div className="flex flex-col justify-center items-center ">
        <h1 className="text-3xl font-bold mb-4">No Data Submitted</h1>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <p className="text-red-500">No form data available.</p>
        </div>
      </div>
    );
  }
    return (
      <div className="flex flex-col justify-center items-center  m-4">
        <h1 className="text-3xl font-bold mb-4">Submitted Data</h1>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-2">Submitted Data</h2>
          <p className="mb-1">Name: {formData.name || '-'}</p>
          <p className="mb-1">Email: {formData.email || '-'}</p>
          <p className="mb-1">Password: {formData.password || '-'}</p>
          <p className="mb-1">Confirm Password: {formData.confirmPassword || '-'}</p>
        </div>
      </div>
    );


  
};

export default DataCard; 
