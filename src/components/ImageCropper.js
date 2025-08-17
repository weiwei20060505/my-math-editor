import React, { useState, useCallback } from 'react';
import Cropper from 'react-easy-crop';
import './ImageCropper.css';

function ImageCropper({ imageSrc }) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const onCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  if (!imageSrc) {
    return <div className="image-cropper-placeholder">請從左側導入一張圖片</div>;
  }

  return (
    <div className="image-cropper-container">
      <div className="cropper-wrapper">
        <Cropper
          image={imageSrc}
          crop={crop}
          zoom={zoom}
          aspect={4 / 3}
          onCropChange={setCrop}
          onZoomChange={setZoom}
          onCropComplete={onCropComplete}
        />
      </div>
      <div className="controls">
        <label>
          縮放: {zoom.toFixed(2)}x
          <input
            type="range"
            value={zoom}
            min={1}
            max={3}
            step={0.1}
            aria-labelledby="Zoom"
            onChange={(e) => {
              setZoom(e.target.value);
            }}
          />
        </label>
      </div>
      {croppedAreaPixels && (
        <div className="cropped-info">
          <h4>裁切座標:</h4>
          <pre>
            {JSON.stringify(croppedAreaPixels, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

export default ImageCropper;
