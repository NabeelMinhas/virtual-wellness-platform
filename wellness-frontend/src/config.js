const config = {
  API_BASE_URL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001',
  EXTERNAL_API_BASE_URL: process.env.REACT_APP_EXTERNAL_API_BASE_URL || 'https://mock.api',
  EXTERNAL_API_KEY: process.env.REACT_APP_EXTERNAL_API_KEY || 'YOUR_API_KEY',
};

export default config;
