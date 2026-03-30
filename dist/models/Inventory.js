import mongoose from "mongoose";
const InventorySchema = new mongoose.Schema({
    supplier_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "Supplier",
        index: true,
    },
    product_name: { type: String, required: true, trim: true },
    quantity: { type: Number, required: true, min: 0 },
    price: { type: Number, required: true, min: Number.EPSILON },
}, { timestamps: true });
InventorySchema.index({ supplier_id: 1 });
export const Inventory = mongoose.models.Inventory ||
    mongoose.model("Inventory", InventorySchema);
