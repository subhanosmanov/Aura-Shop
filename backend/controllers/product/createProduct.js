const Product = require("../../models/Product");
const cloudinary = require("../../config/cloudinary");

const uploadToCloudinary = (fileBuffer) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            { folder: "aurashop/products" },
            (error, result) => {
                if (error) return reject(error);
                resolve(result);
            }
        );
        stream.end(fileBuffer);
    });
};

const createProduct = async (req, res) => {
    try {
        console.log("BODY:", req.body);
        console.log("FILE:", req.file);
        console.log("FILES:", req.files);
        console.log("FILES3445o:");
        const { title, description, price, stock, category } = req.body;

        let images = [];

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);
            images = [result.secure_url];
        }

        const newProduct = new Product({
            title,
            description,
            price,
            stock,
            images,
            category
        });

        await newProduct.save();

        res.status(201).json({
            success: true,
            message: "Məhsul uğurla əlavə edildi",
            product: newProduct
        });
    } catch (error) {
        console.error("createProduct xətası:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { createProduct };