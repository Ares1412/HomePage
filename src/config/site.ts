import { siBehance, siDribbble, siGithub, siPixiv } from 'simple-icons';
import type { SimpleIcon } from 'simple-icons';
import wallpaper from '../assets/wallpaper.png';
import avatar from '../assets/avatar.png';

interface SocialLink {
  icon: SimpleIcon;
  href: `https://${string}`;
}

export const site = {
  name: 'Sora',
  copyright: 'Copyright © 2026 Ares. All rights reserved.',
  wallpaper,
  avatar,
  email: 'hello@example.com',
  socials: [
    { icon: siBehance, href: 'https://www.behance.net/' },
    { icon: siDribbble, href: 'https://dribbble.com/' },
    { icon: siPixiv, href: 'https://www.pixiv.net/' },
    { icon: siGithub, href: 'https://github.com/' },
  ] satisfies SocialLink[],
};
