import mongoose from "mongoose";

const workOrderSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    asset: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["Open", "In Progress", "Completed"],
      default: "Open",
    },

    assignedTo: {
      type: String,
      required: true,
    },

    dueDate: {
      type: String,
      required: true,
    },

    notes: {
      type: String,
    },

    // future-proof (inspection → work order)
    inspectionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Inspection",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("WorkOrder", workOrderSchema);
