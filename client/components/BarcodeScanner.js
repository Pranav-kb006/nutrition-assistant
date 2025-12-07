// /components/BarcodeScanner.js
import React, { useState } from 'react';
import { useZxing } from 'react-zxing';
import { X } from 'lucide-react';

const BarcodeScanner = ({ onResult, onClose }) => {
  const [error, setError] = useState('');

  const { ref } = useZxing({
    onDecodeResult(result) {
      // Once a barcode is found, send it to the parent page
      onResult(result.getText()); 
    },
    onError(err) {
      if (err.name === 'NotAllowedError') {
        setError('Camera permission denied. Please allow camera access.');
      }
    },
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4">
      
      {/* Header */}
      <div className="w-full max-w-md flex justify-between items-center mb-4 text-white">
        <h2 className="text-xl font-bold">Scan Barcode</h2>
        <button onClick={onClose} className="p-2 bg-gray-800 rounded-full hover:bg-gray-700">
          <X size={24} />
        </button>
      </div>

      {/* Camera Viewport */}
      <div className="relative w-full max-w-md aspect-[3/4] bg-black rounded-2xl overflow-hidden border-2 border-gray-700 shadow-2xl">
        <video ref={ref} className="w-full h-full object-cover" />

        {/* Scanning Line Animation */}
        <div className="absolute inset-0 border-2 border-green-500/50 m-8 rounded-lg pointer-events-none flex items-center justify-center">
          <div className="w-full h-0.5 bg-red-500 animate-pulse"></div>
        </div>

        {error && (
          <div className="absolute top-0 left-0 right-0 bg-red-600 text-white text-center p-2 text-sm">
            {error}
          </div>
        )}
      </div>

      <p className="mt-6 text-gray-400 text-center text-sm">
        Point your camera at a food barcode.<br/>Ensure good lighting.
      </p>
    </div>
  );
};

export default BarcodeScanner;