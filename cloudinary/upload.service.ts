
import { Injectable } from '@nestjs/common';
import { v2 as cloudinary } from 'cloudinary';
import { initCloudinary } from '../cloudinary/cloudinary.config';
import type { Express } from 'express';

@Injectable()
export class UploadService {
  constructor() {
    initCloudinary();
  };

  uploadAnyFile(file: Express.Multer.File) {
    // Cloudinary recomienda upload_stream para buffers (memoryStorage)
    return new Promise<{ url: string; public_id: string; bytes: number }>((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          resource_type: 'auto',      // ✅ clave para “cualquier archivo”
          folder: 'customer_uploads' // cambia el folder si quieres
        },
        (error, result) => {
          if (error) return reject(error);
          if (!result) return reject(new Error('Upload failed: empty result'));
          resolve({
            url: result.secure_url,
            public_id: result.public_id,
            bytes: result.bytes,
          });
        },
      );

      uploadStream.end(file.buffer);
    });
  };
};
