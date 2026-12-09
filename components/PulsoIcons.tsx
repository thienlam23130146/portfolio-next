'use client';

import type { ComponentType } from 'react';
import {
  GraduationCapIcon,
  CpuIcon,
  MailIcon,
  MapPinIcon,
  GithubIcon,
  InstagramIcon,
  FacebookIcon,
  DiscordIcon,
} from 'pulsoicon-react';
import type { SocialIconKey } from '@/lib/SocialLinks';

type IconProps = {
  size?: number;
  className?: string;
};

const SOCIAL_ICON_MAP: Record<SocialIconKey, ComponentType<IconProps>> = {
  email: MailIcon,
  github: GithubIcon,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  discord: DiscordIcon,
};

export function SocialIcon({
  iconKey,
  size = 15,
  className,
}: IconProps & { iconKey: SocialIconKey }) {
  const Icon = SOCIAL_ICON_MAP[iconKey];
  return <Icon size={size} className={className} />;
}

export function AboutGraduationIcon(props: IconProps) {
  return <GraduationCapIcon {...props} />;
}

export function AboutMapPinIcon(props: IconProps) {
  return <MapPinIcon {...props} />;
}

export function AboutCpuIcon(props: IconProps) {
  return <CpuIcon {...props} />;
}

export function AboutMailIcon(props: IconProps) {
  return <MailIcon {...props} />;
}