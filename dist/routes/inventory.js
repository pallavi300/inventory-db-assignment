import { Router } from "express";
import mongoose from "mongoose";
import { z } from "zod";
import { Inventory } from "../models/Inventory.js";
import { Supplier } from "../models/Supplier.js";
export const inventoryRouter = Router();
const CreateInventorySchema = z.object({
    supplier_id: z.string().min(1),
    product_name: z.string().trim().min(1),
    quantity: z.number().int().min(0),
    price: z.number().gt(0),
});
inventoryRouter.post("/", async (req, res) => {
    const parsed = CreateInventorySchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({ error: "Invalid body", details: parsed.error.format() });
    }
    const { supplier_id, product_name, quantity, price } = parsed.data;
    if (!mongoose.isValidObjectId(supplier_id)) {
        return res.status(400).json({ error: "supplier_id must be a valid ObjectId" });
    }
    const supplierObjectId = new mongoose.Types.ObjectId(supplier_id);
    const supplierExists = await Supplier.exists({ _id: supplierObjectId });
    if (!supplierExists) {
        return res.status(404).json({ error: "Supplier not found" });
    }
    const item = await Inventory.create({
        supplier_id: supplierObjectId,
        product_name,
        quantity,
        price,
    });
    res.status(201).json({
        id: item._id.toString(),
        supplier_id: item.supplier_id.toString(),
        product_name: item.product_name,
        quantity: item.quantity,
        price: item.price,
    });
});
inventoryRouter.get("/", async (_req, res) => {
    const items = await Inventory.find({})
        .sort({ createdAt: -1 })
        .populate("supplier_id", "name city")
        .lean();
    const results = items.map((i) => {
        const supplier = typeof i.supplier_id === "object" && i.supplier_id && "_id" in i.supplier_id
            ? {
                id: String(i.supplier_id._id),
                name: String(i.supplier_id.name),
                city: String(i.supplier_id.city),
            }
            : null;
        return {
            id: String(i._id),
            supplier,
            supplier_id: supplier === null ? String(i.supplier_id) : undefined,
            product_name: String(i.product_name),
            quantity: Number(i.quantity),
            price: Number(i.price),
        };
    });
    res.json({ results });
});
inventoryRouter.get("/grouped-by-supplier", async (_req, res) => {
    const pipeline = [
        { $addFields: { itemValue: { $multiply: ["$quantity", "$price"] } } },
        {
            $group: {
                _id: "$supplier_id",
                totalValue: { $sum: "$itemValue" },
                items: { $push: "$$ROOT" },
            },
        },
        { $sort: { totalValue: -1 } },
        {
            $lookup: {
                from: "suppliers",
                localField: "_id",
                foreignField: "_id",
                as: "supplier",
            },
        },
        { $unwind: { path: "$supplier", preserveNullAndEmptyArrays: true } },
    ];
    const grouped = await Inventory.aggregate(pipeline);
    const results = grouped.map((g) => ({
        supplier: g.supplier
            ? {
                id: String(g.supplier._id),
                name: String(g.supplier.name),
                city: String(g.supplier.city),
            }
            : null,
        totalValue: Number(g.totalValue ?? 0),
        items: (g.items ?? []).map((it) => ({
            id: String(it._id),
            supplier_id: String(it.supplier_id),
            product_name: String(it.product_name),
            quantity: Number(it.quantity),
            price: Number(it.price),
            itemValue: Number((it.quantity ?? 0) * (it.price ?? 0)),
        })),
    }));
    res.json({ results });
});
