import { Request, Response } from "express";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import crypto from "crypto";
import { auth } from "../auth/auth.service";
import sharp from "sharp";

const S3 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
  },
});

export const uploadImage = async (req: Request, res: Response) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session || !session.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const { originalname, mimetype, buffer } = req.file;

    // Process image with sharp: resize (max 1200px width/height maintaining ratio) and compress to webp
    const processedBuffer = await sharp(buffer)
      .resize({
        width: 1200,
        height: 1200,
        fit: sharp.fit.inside,
        withoutEnlargement: true
      })
      .webp({ quality: 80 })
      .toBuffer();

    const uniqueFilename = `${crypto.randomUUID()}.webp`;

    const command = new PutObjectCommand({
      Bucket: process.env.R2_BUCKET_NAME,
      Key: uniqueFilename,
      ContentType: "image/webp",
      Body: processedBuffer,
    });

    await S3.send(command);
    
    const publicUrl = `${process.env.R2_DEV_URL}/${uniqueFilename}`;

    res.json({ url: publicUrl, filename: uniqueFilename });
  } catch (error: any) {
    console.error("Error uploading image:", error);
    res.status(500).json({ 
      error: "Failed to upload image", 
      details: error.message || String(error) 
    });
  }
};
