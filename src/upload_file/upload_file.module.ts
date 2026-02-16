import { Module } from '@nestjs/common';
import { UploadFileService } from './upload_file.service';
import { UploadFileController } from './upload_file.controller';

@Module({
  controllers: [UploadFileController],
  providers: [UploadFileService],
})
export class UploadFileModule {}
