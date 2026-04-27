import mongoose from "mongoose";

const itemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Item name is required"],
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },
    serial_number: {
      type: Number,
      required: [true, "Serial Number is required"],
    },
    discount: {
      type: Number,
      required: [true, "Discount is required"],
    },
    manufacture_country: {
      type: String,
      required: [true, "Manufacture Country is required"],
    },
  },
  { timestamps: true }
);

export default mongoose.model("Item", itemSchema);
