import express from 'express';
import fs from 'fs';
import multer from 'multer';
import os from 'os';
import path from 'path';

import { requireAuth } from '../middleware/requireAuth.js';
import { createBusinessProfile, getMyBusinessProfile, updateBusinessProfile } from '../controllers/businessProfileController.js';

const businessProfileRouter = express.Router();

businessProfileRouter.use(requireAuth);

const uploadDir = process.env.VERCEL
    ? path.join(os.tmpdir(), "uploads")
    : path.join(process.cwd(), "uploads");
fs.mkdirSync(uploadDir, { recursive: true });

// multer setup
const storage = multer.diskStorage({
    destination: (req, file, cb) =>{
        cb(null, uploadDir);
    },
    filename:(req, file, cb)=>{
       const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
       const ext = path.extname(file.originalname);
       cb(null, `business-${unique}${ext}`);
    },
    
});

const upload = multer({storage});

const uploadProfileFields = upload.fields([
    { name: "logo", maxCount: 1 },
    { name: "stamp", maxCount: 1 },
    { name: "signature", maxCount: 1 },
    { name: "logoName", maxCount: 1 },
    { name: "stampName", maxCount: 1 },
    { name: "signatureNameMeta", maxCount: 1 },
]);

// create
businessProfileRouter.post(
    "/",
    uploadProfileFields,
    createBusinessProfile
);

// to update
businessProfileRouter.put(
    "/:id",
    uploadProfileFields,
    updateBusinessProfile
);

businessProfileRouter.get("/me", getMyBusinessProfile);

export default businessProfileRouter;