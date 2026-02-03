import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PostData } from './schemas/post.schema';

@Injectable()
export class PostService {
    constructor(@InjectModel(PostData.name) private postModel: Model<PostData>) {}

    create(title: string, content: string) {
        return this.postModel.create({ title, content });
    }

    findByName(uid: string, title: string) {
        // 특정 필드를 하나만 조회하려면 findOne({})
        // 특정 필드를 여러개 조회하려면 find({})
        // 두개의 필드가 참인 값을 찾으려면 필드의 벨류값 두개 넣으면 됨
        return this.postModel.findOne({ uid, title }).exec();
    }

    findByUId(uid: string) {
        return this.postModel.findOne({ uid }).exec();
    }

    findByPid(pid: string) {
        return this.postModel.findOne({ pid }).exec();
    }
}
