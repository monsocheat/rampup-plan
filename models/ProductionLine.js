import mongoose from "mongoose";

const ProductionLineSchema = new mongoose.Schema(
  {
    factoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Factory",
      required: true,
      index: true,
    },
    code: { type: String, required: true, trim: true, uppercase: true },
    name: { type: String, required: true, trim: true },
    dailyCapacity: { type: Number, min: 0, default: 0 },
    capacityUnit: { type: String, default: "pcs/day" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

ProductionLineSchema.index(
  { factoryId: 1, code: 1 },
  { unique: true }
);

export default mongoose.models.ProductionLine ||
  mongoose.model("ProductionLine", ProductionLineSchema);
