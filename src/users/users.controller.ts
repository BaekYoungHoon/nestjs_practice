import { Body, Controller, Delete, Get, NotFoundException, Param, Post } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    @Post()
    create(@Body() body: { name: string; age?: number }) {
        return this.usersService.create(body.name, body.age);
    }

    @Get()
    findAll() {
        return this.usersService.findAll();
    }

    @Get(':name')
    async findOne(@Param('name') name: string) {
        const user = await this.usersService.findByName(name);
        if (!user) {
            throw new NotFoundException('User not found');
        }
        return user;
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.usersService.remove(id);
    }
}
