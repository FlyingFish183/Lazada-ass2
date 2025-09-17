// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import React from 'react';
import { FaCheckCircle, FaExclamationCircle, FaSpinner, FaUpload, FaTimes } from 'react-icons/fa';

const UploadStatus = ({ 
  status, 
  message, 
  progress = 0, 
  onClose, 
  show = false 
}) => {
  if (!show) return null;

  const getStatusIcon = () => {
    switch (status) {
      case 'uploading':
        return <FaSpinner className="animate-spin text-blue-500" />;
      case 'success':
        return <FaCheckCircle className="text-green-500" />;
      case 'error':
        return <FaExclamationCircle className="text-red-500" />;
      default:
        return <FaUpload className="text-gray-500" />;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'uploading':
        return 'border-blue-200 bg-blue-50';
      case 'success':
        return 'border-green-200 bg-green-50';
      case 'error':
        return 'border-red-200 bg-red-50';
      default:
        return 'border-gray-200 bg-gray-50';
    }
  };

  const getTextColor = () => {
    switch (status) {
      case 'uploading':
        return 'text-blue-700';
      case 'success':
        return 'text-green-700';
      case 'error':
        return 'text-red-700';
      default:
        return 'text-gray-700';
    }
  };

  return (
    <div className={`fixed top-4 right-4 z-50 max-w-sm w-full bg-white rounded-lg shadow-lg border-l-4 ${getStatusColor()} transition-all duration-300 ease-in-out transform ${show ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}>
      <div className="p-4">
        <div className="flex items-start">
          <div className="flex-shrink-0 mr-3">
            {getStatusIcon()}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className={`text-sm font-medium ${getTextColor()}`}>
              {status === 'uploading' && 'Uploading Image...'}
              {status === 'success' && 'Upload Successful'}
              {status === 'error' && 'Upload Failed'}
            </h3>
            <p className={`mt-1 text-sm ${getTextColor()}`}>
              {message}
            </p>
            {status === 'uploading' && (
              <div className="mt-2">
                <div className="bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">{progress}% complete</p>
              </div>
            )}
          </div>
          {onClose && (
            <div className="flex-shrink-0 ml-2">
              <button
                onClick={onClose}
                className={`inline-flex rounded-md p-1.5 ${getTextColor()} hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500`}
              >
                <FaTimes className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UploadStatus;
