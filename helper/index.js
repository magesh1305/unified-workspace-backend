const sendResponse = (res, statusCode, message, data = null) => {
  return res.status(statusCode).json({
    success: statusCode >= 200 && statusCode < 300,
    message,
    ...(data && { data }),
  });
};

export const responseHandler = {
  ok: (res, message = "Success", data = null) =>
    sendResponse(res, 200, message, data),

  created: (res, message = "Resource created", data = null) =>
    sendResponse(res, 201, message, data),

  badRequest: (res, message = "Bad Request") => sendResponse(res, 400, message),

  unauthorized: (res, message = "Unauthorized") =>
    sendResponse(res, 401, message),

  forbidden: (res, message = "Forbidden") => sendResponse(res, 403, message),

  notFound: (res, message = "Not Found") => sendResponse(res, 404, message),

  conflict: (res, message = "Conflict") => sendResponse(res, 409, message),

  serverError: (res, err) =>
    sendResponse(res, 500, err?.message || "Internal Server Error"),
};

export default responseHandler;
