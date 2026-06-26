import RandomUser from "../models/RandomUser.model.js";

export const getAllUsers = async (query = {}, page = 1, limit = 10) => {
  const skip = (page - 1) * limit;

  const users = await RandomUser.find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await RandomUser.countDocuments(query);

  return { users, total, page, limit };
};

export const getUsersCount = async () => {
  return await RandomUser.countDocuments();
};

export const createManyUsers = async (users) => {
  return await RandomUser.insertMany(users);
};
