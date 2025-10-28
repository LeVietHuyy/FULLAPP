import React from 'react';
import { useParams } from 'react-router-dom';
import { phetSimulations } from '../data/phetSimulations.js';

function SimulationDetail() {
  const { simId } = useParams();
  const sim = phetSimulations.find(s => s.id === simId);

  if (!sim) {
    return <div className="container">Không tìm thấy mô phỏng này!</div>;
  }

  return (
    <div className="simulation-detail container">
      <h2 className="sim-title">{sim.name}</h2>
      <p className="sim-info">Cấp độ: {sim.grade} | Chủ đề: {sim.topic}</p>
      
      {/* KHUNG NHÚNG IFRAME */}
      <div className="iframe-container">
        {/*
          Thẻ iframe sẽ tải ứng dụng HTML5 của PhET.
          Bạn có thể cần điều chỉnh chiều rộng/chiều cao phù hợp.
        */}
        <iframe
          src={sim.embedLink}
          title={sim.name}
          width="100%" 
          height="700px" 
          allowFullScreen
          loading="lazy"
        ></iframe>
      </div>
      
      <p className="sim-description">{sim.description}</p>
      <a href={sim.directLink} target="_blank" rel="noopener noreferrer" className="phet-link-button">
        Mở trên trang PhET (để có thêm tính năng)
      </a>
    </div>
  );
}

export default SimulationDetail;