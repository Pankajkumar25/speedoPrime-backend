import {
  createUser,
  findUserByEmail,
} from "../repositories/auth.repository.js";

import {
  hashPassword,
  comparePassword,
} from "../utils/hash.js";

import { generateToken } from "../utils/jwt.js";

import { MESSAGE } from "../utils/constants.js";

export const registerService = async (data) => {
  const { name, email, password } = data;

  const userExists = await findUserByEmail(email);

  if (userExists) {
    const error = new Error(MESSAGE.USER_EXISTS);
    error.statusCode = 409;
    throw error;
  }

  const hashedPassword = await hashPassword(password);

  const user = await createUser({
    name,
    email,
    password: hashedPassword,
  });

  return user;
};

export const loginService = async (email, password) => {
  const user = await findUserByEmail(email);

  if (!user) {
    const error = new Error(MESSAGE.INVALID_CREDENTIALS);
    error.statusCode = 401;
    throw error;
  }

  const isMatch = await comparePassword(
    password,
    user.password
  );

  if (!isMatch) {
    const error = new Error(MESSAGE.INVALID_CREDENTIALS);
    error.statusCode = 401;
    throw error;
  }

  const token = generateToken({
    id: user._id,
    email: user.email,
  });

  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  };
};
