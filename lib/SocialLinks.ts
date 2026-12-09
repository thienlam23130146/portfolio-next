export type SocialIconKey =
  | 'email'
  | 'github'
  | 'instagram'
  | 'facebook'
  | 'discord';

export type SocialLinkItem = {
  label: string;
  handle: string;
  href: string;
  iconKey: SocialIconKey;
};

export const SOCIAL_LINKS: SocialLinkItem[] = [
    {
        label: 'Email',
        handle: 'thienlamc1.dtnt@gmail.com',
        href: 'mailto:thienlamc1.dtnt@gmail.com',
        iconKey: 'email',
    },
    {
        label: 'GitHub',
        handle: 'thienlam23130146',
        href: 'https://github.com/thienlam23130146',
        iconKey: 'github',
    },
    {
        label: 'Instagram',
        handle: '@gon.niuuyen.202',
        href: 'https://www.instagram.com/gon.niuuyen.202/',
        iconKey: 'instagram',
    },
    {
        label: 'Facebook',
        handle: 'gon.niuuyen',
        href: 'https://www.facebook.com/gon.niuuyen',
        iconKey: 'facebook',
    },
    {
        label: 'Discord',
        handle: '811614787716644864',
        href: 'https://discord.com/users/811614787716644864',
        iconKey: 'discord',
    },
];