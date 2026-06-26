import {
  getAllUsers,
  getUsersCount,
  createManyUsers,
} from "../repositories/user.repository.js";

import { getRandomUsers } from "./randomUser.service.js";

export const getUsersService = async (keyword = "", page = 1, limit = 10) => {
  const count = await getUsersCount();

  if (count === 0) {
    const users = await getRandomUsers();

    await createManyUsers(users);
  }

  const query = keyword
    ? {
        $or: [
          { firstName: { $regex: keyword, $options: "i" } },
          { lastName: { $regex: keyword, $options: "i" } },
          { email: { $regex: keyword, $options: "i" } },
          { city: { $regex: keyword, $options: "i" } },
          { state: { $regex: keyword, $options: "i" } },
          { country: { $regex: keyword, $options: "i" } },
          { phone: { $regex: keyword, $options: "i" } },
        ],
      }
    : {};

  return await getAllUsers(query, page, limit);
};
