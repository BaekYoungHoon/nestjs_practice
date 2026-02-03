const name: string = '백영훈';
console.log(name);

let age: number = 29;

console.log(age);

age = 23;
console.log(age);

class UserModel {
    constructor(
        private name: string,
        private age: number,
    ) {}

    toJson() {
        return {
            name: this.name,
            age: this.age,
        };
    }

    isOlder(age: number): boolean {
        return age > this.age;
    }
}
const user: UserModel = new UserModel(name, age);
console.log(user);
console.log(user.toJson());
console.log(user.isOlder(340));
