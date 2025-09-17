import { useEffect } from 'react';
import { FaCheckCircle, FaTimesCircle, FaInfoCircle } from 'react-icons/fa';

const Notification = ({ type, message, onClose, duration = 3000 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <FaCheckCircle className="text-green-500 text-xl" />;
      case 'error':
        return <FaTimesCircle className="text-red-500 text-xl" />;
      default:
        return <FaInfoCircle className="text-blue-500 text-xl" />;
    }
  };

  const getBgColor = () => {
    switch (type) {
      case 'success':
        return 'bg-green-50 border-green-200';
      case 'error':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-blue-50 border-blue-200';
    }
  };

  return (
    <div 
      className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg border ${getBgColor()} flex items-start gap-3 max-w-sm`}
      onClick={onClose}
    >
      <div className="mt-0.5">
        {getIcon()}
      </div>
      <div>
        <p className="font-medium text-gray-800">
          {type === 'success' ? 'Success!' : type === 'error' ? 'Error' : 'Info'}
        </p>
        <p className="text-sm text-gray-600">{message}</p>
      </div>
    </div>
  );
};

export default Notification;
