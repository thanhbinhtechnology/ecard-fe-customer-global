require('dotenv').config({ path: '.env.local' });
const { generate } = require('openapi-typescript-codegen');

const config = {
  input: process.env.OPENAPI_URL,
  output: './src/lib/api',
  client: 'axios',
  httpClient: 'axios',
  useOptions: true,
  useUnionTypes: false,
  exportCore: false,
  exportServices: true,
  exportModels: true,
};

console.log('🚀 Generating API from:', config.input);

generate(config)
  .then(() => {
    console.log('✅ API generated successfully!');
  })
  .catch((error) => {
    console.error('❌ Generation failed:', error);
    process.exit(1);
  });