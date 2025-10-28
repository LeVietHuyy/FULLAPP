// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-section">
          <h4>Về PhysiQuiz</h4>
          <p>Hệ thống học Vật lý online miễn phí từ Cấp 2 đến Cấp 3.</p>
        </div>
        <div className="footer-section">
          <h4>Liên kết nhanh</h4>
          <p><Link to="/quiz/12" className="footer-link">Trắc nghiệm Lớp 12</Link></p>
          <p><Link to="/simulations" className="footer-link">Thí nghiệm Ảo</Link></p>
        </div>
        <div className="footer-section">
          <h4>Nguồn</h4>
          <p>Mô phỏng sử dụng công nghệ từ <a href="https://phet.colorado.edu/" target="_blank" rel="noopener noreferrer" className="footer-link">PhET Colorado</a>.</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} PhysiQuiz. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;