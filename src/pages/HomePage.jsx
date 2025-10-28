// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import GradeCard from '../components/GradeCard.jsx'; // Giả sử bạn tạo component này

function Home() {
  const grades = [
    { title: 'Vật lý Lớp 6', gradeId: 6, icon: '🧪', description: 'Cơ học, Nhiệt học cơ bản' },
    { title: 'Vật lý Lớp 7', gradeId: 7, icon: '💡', description: 'Quang học, Điện học cơ bản' },
    { title: 'Vật lý Lớp 8', gradeId: 8, icon: '⚡', description: 'Cơ học, Nhiệt học nâng cao' },
    { title: 'Vật lý Lớp 9', gradeId: 9, icon: '🔭', description: 'Điện từ học, Năng lượng' },
    { title: 'Vật lý Lớp 10', gradeId: 10, icon: '⚙️', description: 'Cơ học chất điểm, Động lực học' },
    { title: 'Vật lý Lớp 11', gradeId: 11, icon: '🔌', description: 'Điện học, Quang học' },
    { title: 'Vật lý Lớp 12', gradeId: 12, icon: '🌌', description: 'Dao động, Sóng, Lượng tử' },
  ];

  return (
    <div className="homepage container">
      
      {/* 1. HERO SECTION */}
      <section className="hero">
        <h1>PhysiQuiz - Chinh phục Vũ trụ Vật lý 🚀</h1>
        <p>Hệ thống học tập và kiểm tra kiến thức toàn diện, từ cấp 2 đến cấp 3, với các mô phỏng thí nghiệm ảo PhET.</p>
        <Link to="/simulations" className="cta-button">
          Khám phá Mô phỏng Tương tác ngay!
        </Link>
      </section>

      {/* 2. CHỌN LỚP HỌC */}
      <section className="grade-selection">
        <h2>Chọn Lớp Học Của Bạn để bắt đầu</h2>
        <div className="card-container">
          {grades.map(grade => (
            <GradeCard 
              key={grade.gradeId} 
              title={grade.title} 
              gradeId={grade.gradeId} 
              icon={grade.icon} 
              description={grade.description}
            />
          ))}
        </div>
      </section>
      
      {/* 3. VÍ DỤ: Cần tạo file GradeCard.jsx trong src/components */}
      
    </div>
  );
}

export default Home;