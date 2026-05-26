const mongoose = require("mongoose");

const materialSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      default: null,
    },
    material: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

const Material = mongoose.model("Material", materialSchema);

module.exports = Material;
