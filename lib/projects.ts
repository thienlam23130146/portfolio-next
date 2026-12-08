export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  image?: string;
  imageAlt?: string;
};

export const projects: Project[] = [
  {
    slug: 'portfolio',
    title: 'Portfolio cá nhân v2',
    description: 'HTML, CSS, JS, React, Next.js',
    tags: ['web'],
  },
  {
    slug: 'iot-smart-warehouse',
    title: 'Hệ thống nhà kho tự động hóa',
    description:
      'Hệ thống tự động nâng hạ hàng theo mực nước, phân loại màu sắc và thông gió theo cảm biến nhiệt độ, khí gas.',
    tags: ['IoT', 'Arduino', 'C/C++'],
  },
  {
    slug: 'rice-leaf-disease-ml',
    title: 'Mô hình phân loại bệnh trên lá lúa',
    description:
      'Hệ thống học máy nhận diện và phân loại bệnh trên lá lúa, triển khai đối chứng 4 mô hình cơ sở: SVM, Random Forest, KNN và K-Means.',
    tags: ['Machine Learning', 'Python'],
  },
  {
    slug: 'yana-virtual-companion',
    title: 'YANA - Người bạn ảo hỗ trợ tinh thần',
    description:
      'Hệ thống hỗ trợ sức khỏe tinh thần tích hợp công nghệ thực tế tăng cường nền web (WebAR) để mô phỏng nhân vật trong không gian thực, vận hành bởi lõi AI tương tác và phân tích cảm xúc theo thời gian thực.',
    tags: ['web', 'AI', 'AR'],
  },
  {
    slug: 'asteroid-game-oop',
    title: 'Phát triển Game Asteroid',
    description:
      'Phát triển và tinh chỉnh lại môi trường vật lý của game, bổ sung các trạng thái game.',
    tags: ['OOP', 'C/C++'],
  },
  {
    slug: 'finance-planner',
    title: 'Finance Planner - Quản lý tài chính cá nhân',
    description:
      'Ứng dụng web full-stack quản lý chi tiêu cá nhân và chia tiền nhóm, cảnh báo ngân sách theo danh mục, biểu đồ xu hướng chi tiêu và hiệu ứng đăng nhập 3D Three.js.',
    tags: ['Web', 'Next.js', 'Prisma'],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}