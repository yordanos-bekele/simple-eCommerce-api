import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transactions } from './transaction.entity';

@Injectable()
export class TransactionService {

    constructor(
        @InjectRepository(Transactions) private transactionsRepository: Repository<Transactions>
    ){}

    async getTransactions() {
    return this.transactionsRepository.find({ relations: ['user', 'product'] });
  }
}
