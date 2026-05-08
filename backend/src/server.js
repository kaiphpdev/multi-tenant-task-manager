import dotenv from "dotenv";
import app from "./app.js";
// import sequelize from "./config/db.js";
import db from "./models/index.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // await sequelize.authenticate();

    await db.sequelize.authenticate();

    await db.sequelize.sync({
    alter: true,
    });

    console.log("Database Connected");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (err) {
    console.log(err);
  }
};

startServer();