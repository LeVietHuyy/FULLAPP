import React,{useState} from 'react'; 
// src/data/phetSimulations.js
export const SimulationsPage = [
    {
        id: '1',
        name: 'Lực và Chuyển động: Cơ bản',
        grade: 'Cấp 2 / Lớp 10',
        topic: 'Cơ học',
        description: 'Khám phá sự cân bằng lực và ảnh hưởng của lực lên vận tốc.',
        // Đây là ví dụ về link nhúng (cần lấy link chính xác từ trang PhET)
        embedLink: 'https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_vi.html',
        directLink: 'https://phet.colorado.edu/vi/simulation/forces-and-motion-basics' 
    },
    {
        id: '2',
        name: 'Phòng thí nghiệm Mạch điện DC',
        grade: 'Lớp 11',
        topic: 'Điện học',
        description: 'Xây dựng mạch điện bằng các thành phần như pin, điện trở, và công tắc.',
        embedLink: 'https://phet.colorado.edu/sims/html/circuit-construction-kit-dc-virtual-lab/latest/circuit-construction-kit-dc-virtual-lab_vi.html',
        directLink: 'https://phet.colorado.edu/vi/simulation/circuit-construction-kit-dc-virtual-lab'
    },
    {
        id: '3',
        name: 'Đường đi của Tia sáng',
        grade: 'Lớp 11',
        topic: 'Quang học',
        description: 'Tìm hiểu cách ánh sáng phản xạ và khúc xạ qua các vật liệu khác nhau.',
        embedLink: 'https://phet.colorado.edu/sims/html/bending-light/latest/bending-light_vi.html',
        directLink: 'https://phet.colorado.edu/vi/simulation/bending-light' 
    },
    // ... Thêm 5-10 mô phỏng khác theo ý muốn của bạn từ link PhET
];
export default SimulationsPage;