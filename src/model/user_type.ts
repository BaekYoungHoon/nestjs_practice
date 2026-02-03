export type UserType = {
    uid: string;
    name: string;
    email: string;
    password: string;
    createdAt: Date;
    updatedAt: Date;
};

export type UserRepository = {
    create: (user: UserType) => Promise<UserType>;
    findAll: () => Promise<UserType[]>;
    findById: (id: string) => Promise<UserType>;
    update: (id: string, user: UserType) => Promise<UserType>;
    delete: (id: string) => Promise<void>;
};
