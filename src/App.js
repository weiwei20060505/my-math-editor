import React, { useState } from 'react';
import Editor from './components/Editor';
import Preview from './components/Preview';
import Importer from './components/Importer';
import ImageCropper from './components/ImageCropper';
import './App.css';


function App() {
  const [markdown, setMarkdown] = useState(
    '# 數學公式範例\n\n' +
    '這是一個行內公式，例如畢氏定理：$a^2 + b^2 = c^2$。\n\n' +
    '這是一個獨立的區塊公式：\n\n' +
    '$$\n' +
    '\\int_0^\\infty e^{-x^2} dx = \\frac{\\sqrt{\\pi}}{2}\n' +
    '$$'
  );

  const [activeTab, setActiveTab] = useState('editor');
  const [imageSrc, setImageSrc] = useState(null);

  // 當分頁切換到編輯器時，清除圖片，反之亦然
  const handleTabChange = (tab) => {
    if (tab === 'editor') {
      setImageSrc(null);
    }
    setActiveTab(tab);
  }

  return (
    <div className="App">
      <div className="left-pane">
        <div className="tabs">
          <button onClick={() => handleTabChange('editor')} className={activeTab === 'editor' ? 'active' : ''}>
            Markdown 編輯器
          </button>
          <button onClick={() => handleTabChange('importer')} className={activeTab === 'importer' ? 'active' : ''}>
            圖片導入器
          </button>
        </div>
        <div className="tab-content">
          {activeTab === 'editor' ? <Editor markdown={markdown} setMarkdown={setMarkdown} /> : <Importer setImageSrc={setImageSrc} />}
        </div>
      </div>
      <div className="right-pane">
        {activeTab === 'editor' ? <Preview markdown={markdown} /> : <ImageCropper imageSrc={imageSrc} />}
      </div>
    </div>
  );
}

export default App;
