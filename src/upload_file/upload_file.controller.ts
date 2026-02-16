import { Controller } from '@nestjs/common';
import { UploadFileService } from './upload_file.service';

@Controller('upload-file')
export class UploadFileController {
  constructor(private readonly uploadFileService: UploadFileService) {}
}
