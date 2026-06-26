import fetchRandomUsers from "../helpers/fetchRandomUsers.js";

export const getRandomUsers = async () => {
  return await fetchRandomUsers();
};