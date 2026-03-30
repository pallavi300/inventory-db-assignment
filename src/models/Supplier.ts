import mongoose, { type InferSchemaType } from "mongoose";

const SupplierSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
  },
  { timestamps: true },
);

export type SupplierDoc = InferSchemaType<typeof SupplierSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Supplier =
  (mongoose.models.Supplier as mongoose.Model<SupplierDoc>) ||
  mongoose.model<SupplierDoc>("Supplier", SupplierSchema);

