// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        // Create uploads directory if it doesn't exist
        const uploadPath = path.join(process.cwd(), 'uploads', 'profiles');
        
        // Ensure directory exists
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });
        }
        
        cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
        // Generate unique filename with timestamp
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname);
        cb(null, file.fieldname + '-' + uniqueSuffix + ext);
    }
});

// File filter to only allow images
const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true);
    } else {
        cb(new Error('Only image files are allowed!'), false);
    }
};

// Configure multer
const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB limit
    },
    fileFilter: fileFilter
});

// Middleware for single image upload
export const uploadSingleImage = upload.single('image');

// Middleware for multiple image uploads
export const uploadMultipleImages = upload.array('images', 10); // Allow up to 10 images

// Middleware for product images (multiple)
export const uploadProductImages = multer({
    storage: multer.diskStorage({
        destination: function (req, file, cb) {
            console.log('Multer destination called for file:', file.originalname, 'fieldname:', file.fieldname);
            // Create uploads directory if it doesn't exist
            const uploadPath = path.join(process.cwd(), 'uploads', 'products');
            
            // Ensure directory exists synchronously
            try {
                if (!fs.existsSync(uploadPath)) {
                    fs.mkdirSync(uploadPath, { recursive: true });
                    console.log('Created products upload directory:', uploadPath);
                }
                cb(null, uploadPath);
            } catch (error) {
                console.error('Error creating upload directory:', error);
                cb(error, null);
            }
        },
        filename: function (req, file, cb) {
            // Generate unique filename with timestamp
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
            const filename = 'product-' + uniqueSuffix + path.extname(file.originalname);
            console.log('Multer filename generated:', filename, 'for file:', file.originalname);
            cb(null, filename);
        }
    }),
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB limit per file
        files: 10 // Maximum 10 files
    },
    fileFilter: (req, file, cb) => {
        console.log('Multer fileFilter called for file:', file.originalname, 'mimetype:', file.mimetype);
        if (file.mimetype.startsWith('image/')) {
            console.log('File accepted:', file.originalname);
            cb(null, true);
        } else {
            console.log('File rejected:', file.originalname, 'mimetype:', file.mimetype);
            cb(new Error('Only image files are allowed!'), false);
        }
    }
}).array('images', 10);

export default upload;
