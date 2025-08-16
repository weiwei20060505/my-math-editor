import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';

// 1. 引入我們需要的插件
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// 2. 這是最重要的一步：引入 KaTeX 的 CSS 樣式表，才能讓公式看起來漂亮
import 'katex/dist/katex.min.css'; 

import './App.css';

function App() {
  // 我更新了初始文字，加入一些數學公式作為範例
  const [markdown, setMarkdown] = useState(
    '# 數學公式範例\n\n' +
    '這是一個行內公式，例如畢氏定理：$a^2 + b^2 = c^2$。\n\n' +
    '這是一個獨立的區塊公式：\n\n' +
    '$$\n' +
    '\\int_0^\\infty e^{-x^2} dx = \\frac{\\sqrt{\\pi}}{2}\n' +
    '$$'
  );

  return (
    <div className="App">
      <textarea
        value={markdown}
        onChange={(e) => setMarkdown(e.target.value)}
      />
      <div className="preview">
        {/* 3. 將插件作為 props 傳遞給 ReactMarkdown 元件 */}
        <ReactMarkdown
          remarkPlugins={[remarkMath]}
          rehypePlugins={[rehypeKatex]}
        >
          {markdown}
        </ReactMarkdown>
      </div>
    </div>
  );
}

export default App;
