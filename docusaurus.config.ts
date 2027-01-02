import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Kompetitif',
  tagline: 'Open-source tools for running programming contests',
  favicon: 'img/favicon.svg',

  url: 'https://kompetitif.dev',
  baseUrl: '/',

  future: {
    v4: true,
    faster: true,
  },

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: false,
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // A 1200 x 630 screenshot of the homepage hero.
    image: 'img/preview.png',
    colorMode: {
      defaultMode: 'light',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'Kompetitif',
      logo: {
        alt: '',
        src: 'img/logo.svg',
      },
      items: [
        {
          to: 'https://tcframe.kompetitif.dev',
          target: '_self',
          label: 'TCFrame',
          position: 'left',
        },
        {
          to: 'https://judgels.kompetitif.dev',
          target: '_self',
          label: 'Judgels',
          position: 'left',
        },
        {
          href: 'https://github.com/kompetitif',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'light',
      copyright:
        'By <a href="https://kompetitif.id">kompetitif.id</a>, the Indonesian competitive programming community',
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
