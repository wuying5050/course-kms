const jwt = require('jsonwebtoken');
const config = require('../config');
const User = require('../models/User.model');

class AuthService {
  async login(username, password) {
    const user = await User.findOne({ username });
    if (!user) {
      const err = new Error('用户名或密码错误');
      err.statusCode = 401;
      err.code = 'AUTH_FAILED';
      throw err;
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      const err = new Error('用户名或密码错误');
      err.statusCode = 401;
      err.code = 'AUTH_FAILED';
      throw err;
    }

    user.lastLoginAt = Date.now();
    await user.save();

    const token = jwt.sign(
      { id: user._id, username: user.username, role: user.role },
      config.jwt.secret,
      { expiresIn: config.jwt.expiresIn }
    );

    return {
      token,
      user: {
        id: user._id,
        username: user.username,
        role: user.role,
        avatar: user.avatar,
        preferences: user.preferences,
        lastLoginAt: user.lastLoginAt
      }
    };
  }

  async getMe(userId) {
    const user = await User.findById(userId);
    if (!user) {
      const err = new Error('用户不存在');
      err.statusCode = 404;
      throw err;
    }
    return user.toJSON();
  }

  async ensureDefaultUser() {
    const count = await User.countDocuments();
    if (count === 0) {
      await User.create({
        username: config.admin.username,
        password: config.admin.password
      });
      console.log('✅ 默认管理员账号已创建');
    }
  }
}

module.exports = new AuthService();
