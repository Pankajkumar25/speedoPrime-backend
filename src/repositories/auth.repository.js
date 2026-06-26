import AuthUser from "../models/AuthUser.model.js";

export const findUserByEmail = async (email) => {
  return await AuthUser.findOne({ email });
};

export const createUser = async (userData) => {
  return await AuthUser.create(userData);
};

export const findUserById = async (id) => {
  return await AuthUser.findById(id).select("-password");
};