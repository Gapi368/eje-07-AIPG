import { Controller, Get, Put, Post, Delete, Body, Param} from '@nestjs/common';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { ClientesService } from './clientes.service';
import { ParseIntPipe } from '@nestjs/common';

@Controller('clientes')
export class ClientesController {
  constructor(private readonly clientesService: ClientesService) {}

  @Get()
  obtenerTodos() {
    return this.clientesService.findAll();
  }

  @Post()
  crear(@Body() dto: CreateClienteDto) {
    return this.clientesService.create(dto);
  }

  @Put(':id')
  actualizar(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateClienteDto) {
    return this.clientesService.update(id, dto);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.clientesService.remove(id);
  }
}