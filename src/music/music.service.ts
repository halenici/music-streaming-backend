import { Injectable } from '@nestjs/common';
const NodeID3 = require('node-id3');

@Injectable()
export class MusicService {
    processFile(file: Express.Multer.File) {
        const tags = NodeID3.read(file.buffer);
        console.log(tags);
        // We will save this to the database in the next step
        return tags;
    }
    getAllMusic() {
        // This will fetch all music records from the database in the next step
        return [{ title: 'Sample Song', artist: 'Sample Artist' }];
    }
}
