import mongoose from "mongoose";

const db_url = process.env.DB_URL;

export const connectToDB = async () => {
  try {
    const conn = await mongoose.connect(db_url);
    console.log(
      `Connected to DB: ${conn.connection.name} at host: ${conn.connection.host}`,
    );

    console.log(`Connected to DB successfully`);
  } catch (err) {
    throw err;
  }
};
