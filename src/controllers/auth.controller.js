import { registerService, loginService } from "../services/auth.service.js";
import { MESSAGE } from "../utils/constants.js";
import { successResponse, errorResponse } from "../utils/response.js";

export const signup = async (req, res, next) => {
  try {
    const user = await registerService(req.body);

    successResponse(res, MESSAGE.USER_REGISTERED, user, 201);
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const data = await loginService(email, password);

    successResponse(res, MESSAGE.LOGIN_SUCCESS, data);
  } catch (error) {
    next(error);
  }
};
