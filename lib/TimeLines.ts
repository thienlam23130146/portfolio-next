export type TimelineMilestone = {
  period: string;
  title: string;
  subtitle: string;
  isCurrent: boolean;
};

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    period: '2023 – now',
    title: 'HCMUS',
    subtitle: 'Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM',
    isCurrent: true,
  },
  {
    period: '2019 – 2023',
    title: 'Tốt nghiệp PTDT NT Bạc Liêu',
    subtitle: 'Trường Phổ thông Dân tộc Nội trú Bạc Liêu',
    isCurrent: false,
  },
];