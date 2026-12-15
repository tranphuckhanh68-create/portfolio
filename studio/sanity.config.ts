import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './schemaTypes';

// Điền mã project vào file .env của thư mục studio: SANITY_STUDIO_PROJECT_ID=...
export default defineConfig({
  name: 'default',
  title: 'Portfolio',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'chua-co-ma',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [structureTool()],
  schema: { types: schemaTypes },
});
