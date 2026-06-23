const http = require('http');
const config = require('./config');
const connectDB = require('./config/db');
const AuthService = require('./services/auth.service');
const app = require('./app');

const PORT = config.port;

const startServer = async () => {
  try {
    await connectDB();
    console.log('✅ 数据库连接成功');

    await AuthService.ensureDefaultUser();
    console.log('✅ 默认用户已就绪');

    const server = http.createServer(app);

    server.listen(PORT, () => {
      console.log('');
      console.log('🚀 Course KMS Server v2.0');
      console.log(`   环境: ${config.nodeEnv}`);
      console.log(`   端口: ${PORT}`);
      console.log(`   API:  http://localhost:${PORT}/api`);
      console.log(`   健康检查: http://localhost:${PORT}/api/health`);
      console.log('');
    });

    process.on('unhandledRejection', (err) => {
      console.error('❌ Unhandled Rejection:', err.message);
      server.close(() => process.exit(1));
    });

    process.on('uncaughtException', (err) => {
      console.error('❌ Uncaught Exception:', err.message);
      server.close(() => process.exit(1));
    });
  } catch (error) {
    console.error('❌ 服务器启动失败:', error.message);
    process.exit(1);
  }
};

startServer();
