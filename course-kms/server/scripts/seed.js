require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const config = require('../src/config');

const seed = async () => {
  try {
    await mongoose.connect(config.mongoUri);
    console.log('✅ MongoDB connected');

    const User = require('../src/models/User.model');
    const count = await User.countDocuments();
    if (count > 0) {
      console.log('⚠️  用户已存在，跳过种子数据');
      await mongoose.disconnect();
      return;
    }

    await User.create({
      username: config.admin.username,
      password: config.admin.password,
      role: 'admin'
    });
    console.log(`✅ 默认管理员已创建: ${config.admin.username}`);

    const Notebook = require('../src/models/Notebook.model');
    const notebooks = await Notebook.insertMany([
      { name: '高等数学', color: '#7C3AED', icon: 'calculator', sortIndex: 0 },
      { name: '线性代数', color: '#10B981', icon: 'matrix', sortIndex: 1 },
      { name: '大学英语', color: '#3B82F6', icon: 'language', sortIndex: 2 }
    ]);
    console.log(`✅ 已创建 ${notebooks.length} 个示例笔记本`);

    await mongoose.disconnect();
    console.log('✅ 种子数据创建完成!');
  } catch (error) {
    console.error('❌ 种子数据创建失败:', error.message);
    process.exit(1);
  }
};

seed();
