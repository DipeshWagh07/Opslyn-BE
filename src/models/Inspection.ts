import mongoose from "mongoose";

const inspectionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    asset: {
      type: String,
      required: true,
    },

    inspector: {
      type: String,
      required: true,
    },

    dueDate: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["Scheduled", "Completed", "Action Required"],
      default: "Scheduled",
    },

    remarks: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Inspection", inspectionSchema);
