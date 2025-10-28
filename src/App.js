// src/App.js

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Navbar.jsx'; // Dùng tên Navbar.jsx
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';       // Dùng tên Home.jsx
import QuizPage from './pages/QuizPage.jsx';  // Dùng tên LyThuyet.jsx
import SimulationsPage from './pages/SimulationsPage.jsx'; // Dùng tên TroChoi.jsx

// Component cho trang chi tiết mô phỏng (cần tạo file này)
import SimulationDetail from './pages/SimulationsDetail.jsx'; 

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
            {/* 1. Trang Chủ */}
            <Route path="/" element={<HomePage />} />
            
            {/* 2. Trang Quiz/Lý thuyết (Dynamic theo Grade ID) */}
            <Route path="/quiz/:gradeId" element={<QuizPage />} />
            
            {/* 3. Trang Danh sách Mô phỏng (ROUTE CẦN THÊM) */}
            <Route path="/simulations" element={<SimulationsPage />} />
            
            {/* 4. Trang Chi tiết Mô phỏng (ROUTE CẦN THÊM - Dynamic theo Sim ID) */}
            <Route path="/simulations/:simId" element={<SimulationDetail />} /> 
            
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;