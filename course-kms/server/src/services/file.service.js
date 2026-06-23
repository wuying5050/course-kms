const File = require('../models/File.model');
const fs = require('fs');
const path = require('path');
const config = require('../config');

class FileService {
  async upload(fileData, category = 'tool-file') {
    const subDir = category === 'note-attachment' ? 'note-attachments' : 'tool-files';
    const relativePath = fileData.path;

    const fileRecord = await File.create({
      originalName: fileData.originalname,
      filename: fileData.filename,
      mimetype: fileData.mimetype,
      size: fileData.size,
      path: relativePath,
      url: `/api/files/${fileData.filename}/download`,
      category
    });

    return fileRecord;
  }

  async getById(id) {
    const file = await File.findById(id);
    if (!file) {
      const err = new Error('文件不存在');
      err.statusCode = 404;
      throw err;
    }
    return file;
  }

  async getByFilename(filename) {
    const file = await File.findOne({ filename });
    if (!file) {
      const err = new Error('文件不存在');
      err.statusCode = 404;
      throw err;
    }
    return file;
  }

  async delete(id) {
    const file = await File.findById(id);
    if (!file) {
      const err = new Error('文件不存在');
      err.statusCode = 404;
      throw err;
    }

    if (file.path && fs.existsSync(file.path)) {
      fs.unlinkSync(file.path);
    }

    await file.deleteOne();
    return { message: '文件已删除' };
  }

  async readFileContent(filePath) {
    return new Promise((resolve, reject) => {
      fs.readFile(filePath, (err, data) => {
        if (err) reject(err);
        else resolve(data);
      });
    });
  }

  async extractPdfText(filePath) {
    const pdfParse = require('pdf-parse');
    const dataBuffer = await this.readFileContent(filePath);
    const pdfData = await pdfParse(dataBuffer);
    return pdfData.text;
  }

  async extractText(filePath, mimetype) {
    if (mimetype === 'application/pdf') {
      return this.extractPdfText(filePath);
    }

    if (mimetype.startsWith('text/') || mimetype === 'application/json') {
      const buffer = await this.readFileContent(filePath);
      return buffer.toString('utf-8');
    }

    throw new Error(`不支持的文件类型: ${mimetype}`);
  }
}

module.exports = new FileService();
