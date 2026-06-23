const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');
const path = require('path');
const fs = require('fs');
const config = require('./config');
const routes = require('./routes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({
  origin: config.cors.origin.split(','),
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(morgan(config.nodeEnv === 'development' ? 'dev' : 'combined'));

const uploadDir = config.upload.dir;
fs.mkdirSync(path.join(uploadDir, 'note-attachments'), { recursive: true });
fs.mkdirSync(path.join(uploadDir, 'tool-files'), { recursive: true });

app.use('/api', routes);

const frontendPath = path.resolve(__dirname, '../../');
app.use(express.static(frontendPath));

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    data: {
      status: 'ok',
      version: '2.0.0',
      uptime: process.uptime(),
      timestamp: new Date().toISOString()
    }
  });
});

app.use(errorHandler);

module.exports = app;
