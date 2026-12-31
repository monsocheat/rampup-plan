import mongoose from "mongoose";

const FactorySchema = new mongoose.Schema(
  {
    code: { type: String, required: true, trim: true, uppercase: true },
    name: { type: String, required: true, trim: true },
    location: { type: String, trim: true, default: "" },
    timezone: { type: String, default: "Asia/Phnom_Penh" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

FactorySchema.index({ code: 1 }, { unique: true });

export default mongoose.models.Factory ||
  mongoose.model("Factory", FactorySchema);
