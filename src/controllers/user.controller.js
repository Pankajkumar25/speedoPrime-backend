import { getUsersService } from "../services/user.service.js";
import { MESSAGE } from "../utils/constants.js";
import { successResponse } from "../utils/response.js";

export const getUsers = async (req, res, next) => {
  try {
    const keyword = req.query.keyword || "";
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const { users, total, page: currentPage, limit: currentLimit } =
      await getUsersService(keyword, page, limit);

    successResponse(res, MESSAGE.USERS_FETCHED, {
      users,
      pagination: {
        page: currentPage,
        limit: currentLimit,
        total,
        totalPages: Math.ceil(total / currentLimit),
      },
    });
  } catch (error) {
    next(error);
  }
};
