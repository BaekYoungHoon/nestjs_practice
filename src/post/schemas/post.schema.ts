import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { PostType } from '../../model/post_type';

@Schema({ timestamps: true })
export class PostData extends Document implements PostType {
    @Prop({ required: true })
    pid: string;

    @Prop({ repuired: true })
    uid: string;

    @Prop({ required: true })
    title: string;

    @Prop()
    content: string;

    @Prop({ required: true })
    createdAt: Date;

    @Prop({ required: true })
    updatedAt: Date;
}

export const PostSchema = SchemaFactory.createForClass(PostData);
