
import React, { useEffect, useRef } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { X } from 'lucide-react';

interface BarcodeScannerProps {
  onScan: (barcode: string) => void;
  onClose: () => void;
}

const BarcodeScanner: React.FC<BarcodeScannerProps> = ({ onScan, onClose }) => {
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);

  useEffect(() => {
    scannerRef.current = new Html5QrcodeScanner(
      "reader",
      { 
        fps: 10, 
        qrbox: { width: 250, height: 150 },
        aspectRatio: 1.0 
      },
      /* verbose= */ false
    );

    scannerRef.current.render(
      (decodedText) => {
        onScan(decodedText);
        if (scannerRef.current) {
          scannerRef.current.clear().catch(e => console.error(e));
        }
      },
      (error) => {
        // Just log errors, don't stop scanning
      }
    );

    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear().catch(e => console.error(e));
      }
    };
  }, [onScan]);

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center">
      <div className="absolute top-4 right-4 z-50">
        <button 
          onClick={onClose}
          className="p-2 bg-white/20 rounded-full text-white backdrop-blur-sm"
        >
          <X size={24} />
        </button>
      </div>
      
      <div className="w-full max-w-md px-4">
        <div id="reader" className="w-full bg-transparent overflow-hidden rounded-2xl border-2 border-primary-500"></div>
        <p className="text-white text-center mt-6 text-lg font-medium">
          قم بتوجيه الكاميرا نحو الباركود
        </p>
      </div>
    </div>
  );
};

export default BarcodeScanner;
