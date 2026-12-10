
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { Customer } from './customer.interface';

@Injectable()
export class CustomersService {

  // Memory Storage
  private customers: Customer[] = [
    {
      id: 1,
      name: 'Mg Mg',
      email: 'mg@gmail.com',
      phone: '09123456789',
      address: 'Yangon',
    },
    {
      id: 2,
      name: 'Aye Aye',
      email: 'aye@gmail.com',
      phone: '09987654321',
      address: 'Mandalay',
    },
  ];

  private nextId = 3;

  // Get All Customers
  findAll(): Customer[] {
    return this.customers;
  }

  // Get Customer By ID
  findOne(id: number): Customer {
    const customer = this.customers.find(
      (item) => item.id === id,
    );

    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    return customer;
  }

  // Create Customer
  create(data: Omit<Customer, 'id'>): Customer {
    const newCustomer: Customer = {
      id: this.nextId++,
      ...data,
    };

    this.customers.push(newCustomer);

    return newCustomer;
  }

  // Update Customer
  update(
    id: number,
    data: Partial<Omit<Customer, 'id'>>,
  ): Customer {
    const customer = this.findOne(id);

    Object.assign(customer, data);

    return customer;
  }

  // Delete Customer
  remove(id: number): { message: string } {
    this.findOne(id);

    this.customers = this.customers.filter(
      (item) => item.id !== id,
    );

    return {
      message: 'Customer deleted successfully',
    };
  }
}
