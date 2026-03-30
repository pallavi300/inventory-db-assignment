import mongoose from "mongoose";
export async function connectDb(config) {
    await mongoose.connect(config.mongoUri, { dbName: config.dbName });
}
