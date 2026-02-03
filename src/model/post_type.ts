export type PostType = {
    pid: string;
    uid: string;
    title: string;
    content: string;
    createdAt: Date;
    updatedAt: Date;
};

export type PostRepository = {
    create: (post: PostType) => Promise<PostType>;
    findAll: () => Promise<PostType[]>;
    findById: (id: string) => Promise<PostType>;
    update: (id: string, post: PostType) => Promise<PostType>;
    delete: (id: string) => Promise<void>;
};
