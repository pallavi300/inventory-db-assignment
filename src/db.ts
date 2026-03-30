import mongoose from "mongoose";

export type DbConfig = {
  mongoUri: string;
  dbName: string;
};

export async function connectDb(config: DbConfig): Promise<void> {
  await mongoose.connect(config.mongoUri, { dbName: config.dbName });
}

