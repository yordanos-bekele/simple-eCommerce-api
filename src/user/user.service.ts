import { ConflictException, Injectable} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/creat-user.dto';
import { User } from './user.entity';

@Injectable()
export class UserService {

  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async createUser(dto: CreateUserDto): Promise<User> {
    const { userName, email } = dto;

    // Check for existing user
    const existing = await this.usersRepository.findOne({ where: [{ userName }, { email }] });
    if (existing) {
      throw new ConflictException('User with this username or email already exists');
    }

    const user = this.usersRepository.create({ userName, email });

    return await this.usersRepository.save(user);
    
  }
}
