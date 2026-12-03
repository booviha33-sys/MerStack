
import express from "express";
import Product from "../models/Product.js";
import multer from "multer";
import cloudinary from "../config/cloudinary.js";

const router = express.Router();

// Multer configuration (store image temporarily in memory)
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
        cb(null, true);
    } else {
        cb(new Error("Only image files are allowed!"));
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024 // Maximum 5 MB
    }
});

// 1. CREATE PRODUCT
router.post("/", async (req, res) => {
    try {
        const product = new Product(req.body);
        const savedProduct = await product.save();

        res.status(201).json({
            message: "Product created successfully",
            data: savedProduct
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// 2. GET ALL PRODUCTS
router.get("/", async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// 3. GET PRODUCT BY ID
router.get("/:id", async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// 4. UPDATE PRODUCT
router.put("/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product updated successfully",
            data: product
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// 5. DELETE PRODUCT
router.delete("/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully"
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// 6. UPLOAD PRODUCT IMAGE TO CLOUDINARY
router.post("/:id/upload", upload.single("image"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please select an image"
            });
        }

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        // Convert image buffer to Base64 data URI
        const imageData = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

        // Upload image to Cloudinary
        const result = await cloudinary.uploader.upload(imageData, {
            folder: "product-management",
            resource_type: "image"
        });

        // Save Cloudinary URL in MongoDB
        product.image = result.secure_url;

        const updatedProduct = await product.save();

        res.status(200).json({
            message: "Image uploaded to Cloudinary successfully",
            imageUrl: result.secure_url,
            data: updatedProduct
        });

    } catch (error) {
        console.error("Image upload error:", error);

        res.status(500).json({
            message: error.message
        });
    }
});

export default router;
