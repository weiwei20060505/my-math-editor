import React from 'react';
import './Importer.css';

function Importer({ setImageSrc }) {
  const onFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.addEventListener('load', () => {
        setImageSrc(reader.result);
      });
      reader.readAsDataURL(file);
      // Reset file input to allow re-uploading the same file
      e.target.value = null;
    }
  };

  return (
    <div className="importer-container">
      <div className="importer-controls">
        <p>請選擇一張圖片，預覽及裁切功能將顯示於右側面板。</p>
        <input type="file" onChange={onFileChange} accept="image/*" />
      </div>
    </div>
  );
}

export default Importer;
