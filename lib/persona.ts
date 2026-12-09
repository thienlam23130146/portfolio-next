export type PersonaMode = "light" | "dark";

export interface PersonaHighlight {
  title: string;
  description: string;
}

export interface PersonaContent {
  badge: string;
  name: string;
  bio: string;
  avatar: string;
  avatarAlt: string;
  skillsLabel: string;
  skills: string[];
  highlights: [PersonaHighlight, PersonaHighlight, PersonaHighlight];
}

export const PERSONAS: Record<PersonaMode, PersonaContent> = {
  light: {
    badge: "Physics Engineer & Web Developer",
    name: "Nguyen Thi thien Lam",
    bio: "Mình là sinh viên ngành Vật lý có niềm đam mê đặc biệt với lập trình Web. Mình thích kết hợp tư duy phân tích logic của vật lý để xây dựng các giao diện web tinh gọn, mượt mà và giàu tính tương tác.",
    avatar: "/thienlam.png",
    avatarAlt: "Nguyễn Thị Thiên Lam",
    skillsLabel: "Công nghệ & Lĩnh vực quan tâm",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vật lý tính toán",
      "UI/UX",
    ],
    highlights: [
      {
        title: "Tư duy Vật lý",
        description:
          "Giải quyết vấn đề từ bản chất, mô hình hóa hệ thống và tối ưu hiệu năng.",
      },
      {
        title: "Phát triển Web",
        description:
          "Xây dựng ứng dụng hiện đại với Next.js, React, TypeScript và Tailwind CSS.",
      },
      {
        title: "Hai bản sắc",
        description:
          "Thử chuyển đổi giao diện Sáng / Tối để khám phá hai góc nhìn khác nhau của mình.",
      },
    ],
  },
  dark: {
    badge: "Inking Artist",
    name: "Gon Niu'uyen",
    bio: "Bản thể sáng tạo ẩn sau màn đêm. Nơi mình tập trung vào vẽ đi nét (inking), minh họa nhân vật kỹ thuật số và kết hợp nghệ thuật thị giác vào thế giới web.",
    avatar: "/avatabluedark.png",
    avatarAlt: "Gon Niu'uyen",
    skillsLabel: "Công cụ & Phong cách nghệ thuật",
    skills: [
      "Inking & Lineart",
      "ClipStudioPaint",
      "Photoshop",
      "Illustrator",
      "Character Design",
      "Creative UI",
    ],
    highlights: [
      {
        title: "Nét vẽ & Sáng tạo",
        description:
          "Phác họa ý tưởng, đi nét minh họa và thổi hồn nghệ thuật vào từng chi tiết.",
      },
      {
        title: "Nghệ thuật thị giác",
        description:
          "Xây dựng phong cách thẩm mỹ riêng biệt, kết hợp tương phản ánh sáng và đường nét.",
      },
      {
        title: "Hai bản sắc",
        description:
          "Chuyển về giao diện Sáng để quay lại góc nhìn kỹ thuật & Vật lý của Thiên Lâm.",
      },
    ],
  },
};