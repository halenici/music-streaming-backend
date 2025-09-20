import { Controller, Post, UploadedFile, UseInterceptors,Get } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { MusicService } from './music.service';

@Controller('music')
export class MusicController {
    constructor(private readonly musicService: MusicService) {}

    @Post('upload')
    @UseInterceptors(FileInterceptor('file'))
    uploadFile(@UploadedFile() file: Express.Multer.File) {
        return this.musicService.processFile(file);
    }

    @Get()
    getAllMusic() {
        return this.musicService.getAllMusic();
    }
}
