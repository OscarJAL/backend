// src/upload/upload.controller.ts

import {
  BadRequestException,
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { UploadService } from './upload.service';

@Controller('upload')
export class UploadController {
  constructor(private readonly uploadService: UploadService) {}

  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      storage: memoryStorage(), // ✅ necesario para file.buffer
      limits: { fileSize: 50 * 1024 * 1024 }, // 25MB (ajústalo)
    }),
  )
  async upload(@UploadedFile() file: Express.Multer.File) {
    if (!file) throw new BadRequestException('No se recibió ningún archivo');

    const result = await this.uploadService.uploadAnyFile(file);

    return {
      message: 'Archivo subido',
      originalName: file.originalname,
      mimeType: file.mimetype,
      size: file.size,
      ...result,
    };
  }
}
