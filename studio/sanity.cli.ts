import { defineCliConfig } from 'sanity/cli';
export default defineCliConfig({
  api: { projectId: process.env.SANITY_STUDIO_PROJECT_ID, dataset: process.env.SANITY_STUDIO_DATASET || 'production' },
  // Địa chỉ Studio sau khi deploy: https://tranphuckhanh-portfolio.sanity.studio
  studioHost: 'tranphuckhanh-portfolio',
  deployment: { appId: 'my5j2vjah4udhr10tve32jou' },
});
