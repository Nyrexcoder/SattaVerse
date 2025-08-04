"use client";

import { useEffect, useRef } from 'react';

interface QrCodeDisplayProps {
  value: string;
}

export function QrCodeDisplay({ value }: QrCodeDisplayProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Dynamically import the library to avoid SSR issues
    import('qr-code-styling').then(QRCodeStyling => {
      const qrCode = new QRCodeStyling.default({
        width: 200,
        height: 200,
        data: value,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/UPI-Logo-vector.svg/1200px-UPI-Logo-vector.svg.png",
        dotsOptions: {
          color: "#000000",
          type: "rounded"
        },
        cornersSquareOptions: {
            type: "extra-rounded"
        },
        imageOptions: {
          crossOrigin: "anonymous",
          margin: 4,
          imageSize: 0.3
        }
      });

      if (ref.current) {
        ref.current.innerHTML = '';
        qrCode.append(ref.current);
      }
    });
  }, [value]);

  return <div ref={ref} className="p-2 bg-white rounded-lg inline-block" />;
}
