import React, { useEffect, useRef } from 'react';

interface CameraStreamProps {
  frame: Blob | null;
  isLive: boolean;
  isFlipped: boolean;
}

export const CameraStream: React.FC<CameraStreamProps> = ({ frame, isLive, isFlipped }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!frame) return;

    const img = new Image();
    
    img.onload = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          if (isFlipped) {
            ctx.setTransform(
              1, 0,
              0, isFlipped ? -1 : 1,
              0, isFlipped ? canvas.height : 0,
            );
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            ctx.setTransform(1, 0, 0, 1, 0, 0); 
          } else {
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          }
        }
      }
      URL.revokeObjectURL(img.src); // Очищаем память
    };

    img.src = URL.createObjectURL(frame);
  }, [frame, isFlipped]); // Эффект срабатывает КАЖДЫЙ РАЗ, когда прилетает новый кадр

  return (
    
    <div style={{ textAlign: 'center',
    width: '100%', 
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    boxSizing: 'border-box'}}>
      <canvas 
        ref={canvasRef}      
        style={{ 
          width: '100%', 
          maxWidth: '95%', 
          backgroundColor: '#222', 
          borderRadius: '8px',
          height:'100%'
        }} 
      />
    </div>
  );
};