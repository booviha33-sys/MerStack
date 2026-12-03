import multer from "multer";
const storage = multer.memoryStorage();
const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
];
const upload = multer({
    storage,
    limits: { 
        fileSize: 5 * 1024 * 1024,
        files: 1
    },
    fileFilter: (req, file, cb) => {
        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error("Only images are allowed"));
        }
    }
});

export const uploadMiddleware = (req, res, next) => {
    upload.single("image")(req, res, (err) => {
        if (err instanceof multer.MulterError) {
            return res.status(400).json({ 
                message: error.code === "LIMIT_FILE_SIZE" 
                ? "File size exceeds the limit of 5MB" 
                : err.message
            });
        }
        if(err){
            return res.status(400).json({
                 message: err.message 
            });
        }
        next();
    });
}