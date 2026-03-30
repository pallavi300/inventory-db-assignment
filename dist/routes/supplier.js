import { Router } from "express";
import { z } from "zod";
import { Supplier } from "../models/Supplier.js";
export const supplierRouter = Router();
const CreateSupplierSchema = z.object({
    name: z.string().trim().min(1),
    city: z.string().trim().min(1),
});
supplierRouter.post("/", async (req, res) => {
    const parsed = CreateSupplierSchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({ error: "Invalid body", details: parsed.error.format() });
    }
    const supplier = await Supplier.create(parsed.data);
    res.status(201).json({
        id: supplier._id.toString(),
        name: supplier.name,
        city: supplier.city,
    });
});
