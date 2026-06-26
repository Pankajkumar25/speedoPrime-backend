import mongoose from "mongoose";

const randomUserSchema = new mongoose.Schema(
  {
    firstName: String,

    lastName: String,

    gender: String,

    email: {
      type: String,
      unique: true,
    },

    phone: String,

    city: String,

    state: String,

    country: String,

    picture: String,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("RandomUser", randomUserSchema);