import { Module } from '@nestjs/common';
import { PostService } from './post.service';
import { PostController } from './post.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { PostData, PostSchema } from './schemas/post.schema';

@Module({
    providers: [PostService],
    controllers: [PostController],
    imports: [MongooseModule.forFeature([{ name: PostData.name, schema: PostSchema }])],
})
export class PostModule {}
