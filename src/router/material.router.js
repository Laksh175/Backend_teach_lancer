const express = require('express');
const router = express.Router();
const materialController = require('../controller/material.controller');
const upload = require('../util/multer.photo');

router.post('/materials', upload.single('material'), materialController.createMaterial);
router.get('/materialsUser/:id', materialController.getMaterials);
router.get('/materials/:id', materialController.getMaterialById);
router.put('/materials/:id', upload.single('material'), materialController.updateMaterial);
router.delete('/materials/:id', materialController.deleteMaterial);

module.exports = router;