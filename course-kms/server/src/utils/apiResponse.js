const success = (res, data, message = 'ok', statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    data,
    message,
    timestamp: new Date().toISOString()
  });
};

const created = (res, data, message = '创建成功') => {
  return success(res, data, message, 201);
};

const paginated = (res, data, pagination, message = 'ok') => {
  return res.json({
    success: true,
    data,
    pagination,
    message,
    timestamp: new Date().toISOString()
  });
};

const error = (res, code, message, statusCode = 400) => {
  return res.status(statusCode).json({
    success: false,
    error: { code, message },
    timestamp: new Date().toISOString()
  });
};

module.exports = { success, created, paginated, error };
