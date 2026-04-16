import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(login: string, password: string): Promise<User> {
    const hashedPassword = await bcrypt.hash(password, 8);
    const user = this.usersRepository.create({
      login,
      password: hashedPassword,
      regTime: new Date(),
    });
    return this.usersRepository.save(user);
  }

  async findByLogin(login: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { login } });
  }

  async findById(id: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { id } });
  }

  async findAll(): Promise<User[]> {
    return this.usersRepository.find({ order: { login: 'ASC' } });
  }

  async validatePassword(user: User, password: string): Promise<boolean> {
    return bcrypt.compare(password, user.password);
  }

  async updateUserInfo(
    id: string,
    firstname: string,
    secondname: string,
    vklink: string,
    bdate: Date,
  ): Promise<User> {
    const user = await this.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    user.firstname = firstname;
    user.secondname = secondname;
    user.vklink = vklink;
    user.bdate = bdate;
    return this.usersRepository.save(user);
  }

  async changePassword(id: string, oldPassword: string, newPassword: string): Promise<User> {
    const user = await this.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    const isValid = await this.validatePassword(user, oldPassword);
    if (!isValid) {
      throw new NotFoundException('Old password is incorrect');
    }
    user.password = await bcrypt.hash(newPassword, 8);
    return this.usersRepository.save(user);
  }

  async incrementSingCount(id: string): Promise<User> {
    const user = await this.findById(id);
    if (user) {
      user.singCount = (user.singCount || 0) + 1;
      return this.usersRepository.save(user);
    }
    return user;
  }

  async decrementSingCount(id: string): Promise<User> {
    const user = await this.findById(id);
    if (user) {
      user.singCount = Math.max(0, (user.singCount || 0) - 1);
      return this.usersRepository.save(user);
    }
    return user;
  }

  async updateLastActivity(id: string): Promise<User> {
    const user = await this.findById(id);
    if (user) {
      user.lastActivity = new Date();
      return this.usersRepository.save(user);
    }
    return user;
  }

  async toggleCollapse(id: string): Promise<User> {
    const user = await this.findById(id);
    if (user) {
      user.collapseIn = !user.collapseIn;
      return this.usersRepository.save(user);
    }
    return user;
  }

  async remove(id: string): Promise<void> {
    const user = await this.findById(id);
    if (user) {
      await this.usersRepository.remove(user);
    }
  }

  async generateNewPassword(id: string): Promise<{ user: User; newPassword: string }> {
    const user = await this.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    const newPassword = this.generateGuid();
    user.password = await bcrypt.hash(newPassword, 8);
    await this.usersRepository.save(user);
    return { user, newPassword };
  }

  private generateGuid(): string {
    const S4 = () => (((1 + Math.random()) * 0x10000) | 0).toString(16).substring(1);
    return S4() + S4() + '-' + S4() + '-' + S4() + '-' + S4() + '-' + S4() + S4() + S4();
  }
}
