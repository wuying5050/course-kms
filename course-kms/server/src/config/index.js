require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/course_kms',
  jwt: {
    secret: process.env.JWT_SECRET || 'dev_secret_change_in_production',
    expiresIn: process.env.JWT_EXPIRES_IN || '24h'
  },
  admin: {
    username: process.env.ADMIN_USERNAME || 'wuying',
    password: process.env.ADMIN_PASSWORD || 'wuyingcucntu'
  },
  ai: {
    apiKey: process.env.DEEPSEEK_API_KEY || '',
    baseUrl: process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com/v1',
    model: process.env.DEEPSEEK_MODEL || 'deepseek-chat'
  },
  upload: {
    dir: process.env.UPLOAD_DIR || './uploads',
    maxFileSize: parseInt(process.env.MAX_FILE_SIZE) || 52428800
  },
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:5500'
  },
  logLevel: process.env.LOG_LEVEL || 'debug'
};
