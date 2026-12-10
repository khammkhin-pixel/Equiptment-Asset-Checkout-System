
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Delete,
  Param,
  ParseIntPipe,
} from '@nestjs/common';

import { CustomersService } from './customers.service';
import type { Customer } from './customer.interface';

@Controller('customers')
export class CustomersController {
  constructor(
    private readonly customersService: CustomersService,
  ) {}

  // GET: All Customers
  @Get()
  findAll(): Customer[] {
    return this.customersService.findAll();
  }

  // GET: Customer By ID
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Customer {
    return this.customersService.findOne(id);
  }

  // POST: Create Customer
  @Post()
  create(@Body() data: Omit<Customer, 'id'>): Customer {
    return this.customersService.create(data);
  }

  // PATCH: Update Customer
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Partial<Omit<Customer, 'id'>>,
  ): Customer {
    return this.customersService.update(id, data);
  }

  // DELETE: Delete Customer
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.customersService.remove(id);
  }
}
