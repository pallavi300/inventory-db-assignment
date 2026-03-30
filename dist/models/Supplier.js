import mongoose from "mongoose";
const SupplierSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
}, { timestamps: true });
export const Supplier = mongoose.models.Supplier ||
    mongoose.model("Supplier", SupplierSchema);
