import { ConflictException, Injectable } from '@nestjs/common';
import { Role } from '../common/role';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { USER_PUBLIC_SELECT, UserPublic } from './user-public';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateUserDto): Promise<UserPublic> {
    const hash = await bcrypt.hash(dto.password, 10);
    try {
      return await this.prisma.user.create({
        data: {
          email: dto.email,
          password: hash,
          role: dto.role as Role,
        },
        select: USER_PUBLIC_SELECT,
      });
    } catch (e: unknown) {
      const code =
        e && typeof e === 'object' && 'code' in e
          ? String((e as { code: string }).code)
          : '';
      if (code === 'P2002') {
        throw new ConflictException('Email already registered');
      }
      throw e;
    }
  }
}
