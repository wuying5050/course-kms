const FileService = require('../services/file.service');
const { success, created, error } = require('../utils/apiResponse');
const fs = require('fs');
const path = require('path');

class FileController {
  async upload(req, res, next) {
    try {
      if (!req.file) {
        return error(res, 'NO_FILE', '请选择文件', 400);
      }
      const category = req.body.category || 'tool-file';
      const fileRecord = await FileService.upload(req.file, category);
      return created(res, { file: fileRecord }, '文件上传成功');
    } catch (err) {
      next(err);
    }
  }

  async download(req, res, next) {
    try {
      const file = await FileService.getByFilename(req.params.filename);
      if (!fs.existsSync(file.path)) {
        return error(res, 'FILE_NOT_FOUND', '文件不存在于磁盘', 404);
      }
      res.setHeader('Content-Type', file.mimetype);
      res.setHeader('Content-Disposition', `inline; filename="${encodeURIComponent(file.originalName)}"`);
      const fileStream = fs.createReadStream(file.path);
      fileStream.pipe(res);
    } catch (err) {
      next(err);
    }
  }

  async getInfo(req, res, next) {
    try {
      const file = await FileService.getById(req.params.id);
      return success(res, file);
    } catch (err) {
      next(err);
    }
  }

  async delete(req, res, next) {
    try {
      const result = await FileService.delete(req.params.id);
      return success(res, null, result.message);
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new FileController();
