import React from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MainContent from './components/MainContent';
import './App.css';

function App() {
  return (
    <div className="app">
      <Sidebar />
      <Header title="仪表盘" />
      <MainContent />
    </div>
  );
}

export default App
