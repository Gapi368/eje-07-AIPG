import { Injectable } from '@nestjs/common';
import { Cliente } from './models/cliente';
import { NotFoundException } from '@nestjs/common';
import { CreateClienteDto } from './dto/create-cliente.dto';

@Injectable()
export class ClientesService {
  private clientes: Cliente[] = [];
  private idCounter = 1;

  findAll(): Cliente[] {
    return this.clientes;
  }


  create(dto: CreateClienteDto): Cliente {
    const nuevoCliente: Cliente = {
      id: this.idCounter++,
      ...dto,
    };
    this.clientes.push(nuevoCliente);
    return nuevoCliente;
  }


  update(id: number, dto: CreateClienteDto): Cliente {
    const indice = this.clientes.findIndex(c => c.id === id);
    if (indice === -1) throw new NotFoundException('Cliente no encontrado');
    
    this.clientes[indice] = { ...this.clientes[indice], ...dto };
    return this.clientes[indice];
  }

  remove(id: number) {
    const indice = this.clientes.findIndex(c => c.id === id);
    if (indice === -1) throw new NotFoundException('Cliente no encontrado');
    
    this.clientes = this.clientes.filter(c => c.id !== id);
    return { mensaje: `Cliente con ID ${id} eliminado correctamente` };
  }
}
