import React from 'react';
import './Editor.css';

function Editor({ markdown, setMarkdown }) {
  return (
    <div className="editor-pane">
      <textarea
        value={markdown}
        onChange={(e) => setMarkdown(e.target.value)}
        aria-label="Markdown Editor"
      />
    </div>
  );
}

export default Editor;
