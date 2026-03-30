import "dotenv/config";
import cors from "cors";
import express from "express";
import { connectDb } from "./db.js";
import { inventoryRouter } from "./routes/inventory.js";
import { supplierRouter } from "./routes/supplier.js";
const PORT = Number(process.env.PORT) || 4000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017";
const DB_NAME = process.env.DB_NAME || "zeerostock_inventory";
const app = express();
app.use(cors());
app.use(express.json());
app.get("/health", (_req, res) => {
    res.json({ ok: true });
});
app.use("/supplier", supplierRouter);
app.use("/inventory", inventoryRouter);
async function start() {
    await connectDb({ mongoUri: MONGODB_URI, dbName: DB_NAME });
    app.listen(PORT, () => {
        console.log(`Inventory DB API listening on http://localhost:${PORT}`);
    });
}
start().catch((err) => {
    console.error(err);
    process.exit(1);
});
