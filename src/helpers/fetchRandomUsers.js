import axiosInstance from "../config/axios.js";
import env from "../config/env.js";

const fetchRandomUsers = async () => {
  try {
    const { data } = await axiosInstance.get(env.RANDOM_USER_API);

    if (!data.results || !Array.isArray(data.results)) {
      throw new Error("Invalid Random User API Response");
    }

    const users = data.results.map((user) => ({
      firstName: user.name.first,
      lastName: user.name.last,
      gender: user.gender,
      email: user.email,
      phone: user.phone,
      city: user.location.city,
      state: user.location.state,
      country: user.location.country,
      picture: user.picture.large,
    }));

    return users;
  } catch (error) {
    console.error("Random User API Error:", error.message);

    throw new Error("Unable to fetch random users");
  }
};

export default fetchRandomUsers;