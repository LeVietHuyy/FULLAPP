// src/components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <header className="header">
      <div className="logo">
        <Link to="/" className="nav-link">
          ⚛️ **PhysiQuiz**
        </Link>
      </div>
      <nav>
        <Link to="/" className="nav-link">Trang Chủ</Link>
        <Link to="/quiz/6" className="nav-link">Trắc nghiệm</Link>
        <Link to="/simulations" className="nav-link">Mô phỏng</Link>
        {/* Bạn có thể thêm link Liên hệ/Giới thiệu khác ở đây */}
      </nav>
    </header>
  );
}

export default Navbar;