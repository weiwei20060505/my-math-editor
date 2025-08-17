import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';

// 關閉在測試中由非同步渲染引起的 act(...) 警告
// 這在 create-react-app 的測試環境中很常見
// 參考: https://github.com/testing-library/react-testing-library/issues/1051
const originalError = console.error;
beforeAll(() => {
  console.error = (...args) => {
    if (/Warning: An update to/.test(args[0])) {
      return;
    }
    originalError.call(console, ...args);
  };
});

afterAll(() => {
  console.error = originalError;
});


test('renders markdown with math formula correctly', () => {
  const { container } = render(<App />);

  // 1. 找到 textarea
  const textarea = screen.getByRole('textbox');
  expect(textarea).toBeInTheDocument();

  // 2. 檢查初始狀態下的內容是否被正確渲染
  const previewPane = screen.getByTestId('preview-pane');
  //    - 應該要能看到畢氏定理的文字 (在預覽面板中)
  expect(within(previewPane).getByText(/畢氏定理/i)).toBeInTheDocument();
  //    - 應該要能找到由 KaTeX 渲染出來的公式 (在預覽面板中)
  const initialKatexElement = previewPane.querySelector('.katex');
  expect(initialKatexElement).toBeInTheDocument();

  // 3. 模擬使用者輸入新的 markdown 內容
  const newMarkdown = '# 這是一個新的標題\n\n這是一個新的公式: $E=mc^2$';
  fireEvent.change(textarea, { target: { value: newMarkdown } });

  // 4. 驗證新的內容是否被正確渲染
  //    - 檢查新的標題 (h1) 是否出現
  const newHeader = screen.getByRole('heading', { level: 1, name: /這是一個新的標題/i });
  expect(newHeader).toBeInTheDocument();

  //    - 檢查新的 KaTeX 公式是否被渲染 (在預覽面板中)
  const newKatexElements = previewPane.querySelectorAll('.katex');
  // 在新的內容中，應該只剩下一個 katex 公式
  expect(newKatexElements.length).toBe(1);
  expect(newKatexElements[0].textContent).toContain('E=mc');
});
