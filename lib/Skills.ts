import * as simpleIcons from 'simple-icons';

type SimpleIconData = {
  title: string;
  slug: string;
  hex: string;
  path: string;
};

export type SkillItem = {
  name: string;
  path: string;
  hex: string;
  invertOnDark?: boolean;
};

type SkillConfig = {
  name: string;
  /** Key export trong simple-icons, 'siPython', 'siNextdotjs' */
  iconExport: string;
  invertOnDark?: boolean;
};

const SKILL_CONFIGS: SkillConfig[] = [
  { name: 'C / C++', iconExport: 'siCplusplus' },
  { name: 'C#', iconExport: 'siSharp' },
  { name: 'Python', iconExport: 'siPython' },
  { name: 'React', iconExport: 'siReact' },
  { name: 'Next.js', iconExport: 'siNextdotjs', invertOnDark: true },
  { name: 'Vite', iconExport: 'siVite' },
  { name: 'Arduino', iconExport: 'siArduino' },
  { name: 'MQTT', iconExport: 'siMqtt' },
  { name: 'Wireshark', iconExport: 'siWireshark' },
  { name: 'Blender', iconExport: 'siBlender' },
  { name: 'Unity', iconExport: 'siUnity', invertOnDark: true },
  { name: 'Clip Studio Paint', iconExport: 'siClipstudiopaint' },
  { name: 'Git', iconExport: 'siGit' },
  { name: 'GitHub', iconExport: 'siGithub', invertOnDark: true },
  { name: 'Notion', iconExport: 'siNotion', invertOnDark: true },
  { name: 'MATLAB', iconExport: 'siMatlab' },
  { name: 'Vercel', iconExport: 'siVercel', invertOnDark: true},
  { name: 'Neon', iconExport: 'siNeon'},
  { name: 'MediBang Paint', iconExport: 'siMedibangpaint'},
  { name: 'Proteus', iconExport: 'siProteus'},
];

const iconRegistry = simpleIcons as unknown as Record<
  string,
  SimpleIconData | undefined
>;

export const SKILLS: SkillItem[] = SKILL_CONFIGS.flatMap((item) => {
  const icon = iconRegistry[item.iconExport];
  if (!icon || !icon.path) {
    return [];
  }

  return [
    {
      name: item.name,
      path: icon.path,
      hex: icon.hex,
      invertOnDark: item.invertOnDark,
    },
  ];
});