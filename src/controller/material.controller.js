const materialModel = require("../model/material.model");
const upload = require("../util/multer.photo");

exports.createMaterial = async (req, res) => {
  try {
    const { name, description } = req.body;
    const material = req.file ? req.file.path : null;

    if (!material) {
      return res.status(400).json({ message: "Material file is required" });
    }

    const newMaterial = new materialModel({
      userId: req.user._id,
      name,
      description,
      material,
    });

    await newMaterial.save();

    res
      .status(201)
      .json({
        message: "Material created successfully",
        material: newMaterial,
      });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.getMaterials = async (req, res) => {
  try {
    const { id } = req.params;
    const materials = await materialModel.find({ userId: id });
    res.status(200).json({ materials });
    console.log(materials);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.getMaterialById = async (req, res) => {
  try {
    const { id } = req.params;
    const material = await materialModel.findById(id);
    if (!material) {
      return res.status(404).json({ message: "Material not found" });
    }
    res.status(200).json({ material });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.updateMaterial = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    const material = req.file ? req.file.path : null;

    const updatedMaterial = await materialModel.findByIdAndUpdate(
      id,
      { name, description, material },
      { new: true },
    );

    if (!updatedMaterial) {
      return res.status(404).json({ message: "Material not found" });
    }

    res
      .status(200)
      .json({
        message: "Material updated successfully",
        material: updatedMaterial,
      });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.deleteMaterial = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedMaterial = await materialModel.findByIdAndDelete(id);

    if (!deletedMaterial) {
      return res.status(404).json({ message: "Material not found" });
    }

    res.status(200).json({ message: "Material deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
