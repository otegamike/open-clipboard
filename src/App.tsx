import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { NavBar } from './components/NavBar/NavBar';
import { Landing } from './pages/Landing/Landing';
import { CreateClipboard } from './pages/CreateClipboard/CreateClipboard';
import { AccessClipboard } from './pages/AccessClipboard/AccessClipboard';
import { ToastProvider } from './components/Toast/Toast';
import { ClipboardProvider } from './context/ClipboardContext';

function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <ClipboardProvider>
          <NavBar />
          <main>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/create" element={<CreateClipboard />} />
              <Route path="/clipboard/:id" element={<AccessClipboard />} />
            </Routes>
          </main>
        </ClipboardProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
