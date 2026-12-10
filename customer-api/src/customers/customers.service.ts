import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCustomerDto } from './dto/create-customer.dto.js';

export interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
}

@Injectable()
export class CustomersService {

  // Temporary memory storage
  private customers: Customer[] = [];
  private nextId = 1;

  // CREATE CUSTOMER
  create(createCustomerDto: CreateCustomerDto) {
    const customer: Customer = {
      id: this.nextId++,
      ...createCustomerDto,
    };

    this.customers.push(customer);

    return customer;
  }

  // GET ALL CUSTOMERS
  findAll() {
    return this.customers;
  }

  // GET CUSTOMER BY ID
  findOne(id: number) {
    const customer = this.customers.find(
      (item) => item.id === id,
    );

    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    return customer;
  }

  // UPDATE CUSTOMER
  update(id: number, updateData: Partial<CreateCustomerDto>) {
    const customer = this.findOne(id);

    Object.assign(customer, updateData);

    return customer;
  }

  // DELETE CUSTOMER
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
