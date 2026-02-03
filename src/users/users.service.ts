import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schemas/user.schemas';

@Injectable()
export class UsersService {
    constructor(@InjectModel(User.name) private userModel: Model<User>) {}

    create(name: string, age?: number) {
        return this.userModel.create({ name, age });
    }

    findAll() {
        return this.userModel.find().exec();
    }

    findByName(name: string) {
        return this.userModel.findOne({ name }).exec();
    }

    remove(id: string) {
        return this.userModel.findByIdAndDelete(id).exec();
    }
}
