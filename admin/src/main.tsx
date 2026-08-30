import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ReactDOM from 'react-dom'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

// Polyfill findDOMNode for React 19 compatibility
if (!(ReactDOM as any).findDOMNode) {
  (ReactDOM as any).findDOMNode = (node: any) => {
    if (!node) return null;
    if (node instanceof HTMLElement) return node;
    if (node && node.nodeType === 1) return node;
    if (node && (node as any).editor && (node as any).editor.root) {
      return (node as any).editor.root;
    }
    return null;
  };
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
