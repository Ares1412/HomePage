import type { Messages } from './types';
import profileHtml from '../profile/en.html?raw';

export default {
  language: 'English',
  selectLanguage: 'Change language',
  title: 'Personal homepage',
  motto: 'Where the wind takes me.',
  subtitle: 'Notes from a summer by the sea.',
  about: 'About me',
  scroll: 'Scroll',
  description: 'Hi, I’m a visual designer and occasional illustrator.',
  profileHtml,
  links: 'Portfolio and contact',
  email: 'Email',
  backToTop: 'Back to top',
} satisfies Messages;
