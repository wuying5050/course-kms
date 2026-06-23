const AuthService = require('../services/auth.service');
const { success, error } = require('../utils/apiResponse');

class AuthController {
  async login(req, res, next) {
    try {
      const { username, password } = req.body;
      if (!username || !password) {
        return error(res, 'MISSING_FIELDS', '请输入用户名和密码', 400);
      }
      const result = await AuthService.login(username, password);
      return success(res, result, '登录成功');
    } catch (err) {
      next(err);
    }
  }

  async getMe(req, res, next) {
    try {
      const user = await AuthService.getMe(req.user._id);
      return success(res, user);
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new AuthController();
