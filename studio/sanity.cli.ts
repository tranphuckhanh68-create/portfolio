import { defineCliConfig } from 'sanity/cli';
export default defineCliConfig({
  api: { projectId: process.env.SANITY_STUDIO_PROJECT_ID, dataset: process.env.SANITY_STUDIO_DATASET || 'production' },
  // Địa chỉ Studio sau khi deploy: https://hanhthikve.sanity.studio
  studioHost: 'hanhthikve',
  deployment: { appId: 'r9784cko84x2qzd57xenv2o5' },
});
