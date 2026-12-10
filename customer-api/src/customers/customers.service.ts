import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { CreateCustomerDto } from './dto/create-customer.dto.js';
import { UpdateCustomerDto } from './dto/update-customer.dto.js';

export interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
}

@Injectable()
export class CustomersService {
  private customers: Customer[] = [];
  private nextId = 1;

  // CREATE
  create(createCustomerDto: CreateCustomerDto) {
    const customer: Customer = {
      id: this.nextId++,
      ...createCustomerDto,
    };

    this.customers.push(customer);

    return customer;
  }

  // GET ALL
  findAll() {
    return this.customers;
  }

  // GET ONE
  findOne(id: number) {
    const customer = this.customers.find(
      (item) => item.id === id,
    );

    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    return customer;
  }

  // UPDATE
  update(id: number, updateCustomerDto: UpdateCustomerDto) {
    const customer = this.findOne(id);

    Object.assign(customer, updateCustomerDto);

    return customer;
  }

  // DELETE
  remove(id: number) {
    const customer = this.findOne(id);

    this.customers = this.customers.filter(
      (item) => item.id !== id,
    );

    return {
      message: 'Customer deleted successfully',
      customer,
    };
  }
}