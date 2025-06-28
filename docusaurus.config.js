// @ts-check

import { themes as prismThemes } from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Hoppscotch User Guide',
  tagline: 'Simplified API Testing for Everyone',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  // 🔗 Your GitHub Pages URL
  url: 'https://madhumita96.github.io',
  baseUrl: '/hoppscotch-docs/',

  // 🔧 Deployment settings
  organizationName: 'Madhumita96', // your GitHub username
  projectName: 'hoppscotch-docs',  // your GitHub repo name
  deploymentBranch: 'gh-pages',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/Madhumita96/hoppscotch-docs/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    navbar: {
      title: 'Hoppscotch User Guide',
      logo: {
        alt: 'Hoppscotch Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Docs',
        },
        {
          href: 'https://github.com/Madhumita96/hoppscotch-docs',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Introduction',
              to: '/docs/introduction',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/Madhumita96/hoppscotch-docs',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Madhumita Halder. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  },
};

export default config;
