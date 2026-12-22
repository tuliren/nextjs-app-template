/** @type {import('@storybook/nextjs-vite').StorybookConfig} */
const config = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: [
    '@storybook/addon-links',
    '@chromatic-com/storybook',
    '@storybook/addon-docs',
  ],

  framework: {
    name: '@storybook/nextjs-vite',
    options: {},
  },

  core: {
    disableTelemetry: true,
  },
};

export default config;
