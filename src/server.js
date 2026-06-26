import app from "./app.js";
import env from "./config/env.js";
import connectDB from "./config/db.js";

const startServer = async () => {
  try {
    await connectDB();

    app.listen(env.PORT, () => {
      console.log("--------------------------------");

      console.log(`Server Running`);

      console.log(`Environment : ${env.NODE_ENV}`);

      console.log(`Port : ${env.PORT}`);

      console.log("--------------------------------");
    });
  } catch (error) {
    console.error(error);
  }
};

startServer();