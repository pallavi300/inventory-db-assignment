import mongoose, { type InferSchemaType } from "mongoose";

const InventorySchema = new mongoose.Schema(
  {
    supplier_id: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "Supplier",
      index: true,
    },
    product_name: { type: String, required: true, trim: true },
    quantity: { type: Number, required: true, min: 0 },
    price: { type: Number, required: true, min: Number.EPSILON },
  },
  { timestamps: true },
);

export type InventoryDoc = InferSchemaType<typeof InventorySchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Inventory =
  (mongoose.models.Inventory as mongoose.Model<InventoryDoc>) ||
  mongoose.model<InventoryDoc>("Inventory", InventorySchema);

