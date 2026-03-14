import { Injectable } from '@nestjs/common';
import { Producto } from './models/producto';
import { CreateProductoDto } from './dto/create-producto.dto';
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class ProductosService {
  private productos: Producto[] = [];
  private idCounter = 1;

  findAll() {
    return this.productos;
  }

  create(createProductoDto: CreateProductoDto) {
    const nuevo = { id: this.idCounter++, ...createProductoDto };
    this.productos.push(nuevo);
    return nuevo;
  }

  update(id: number, updateDto: CreateProductoDto) {
    const index = this.productos.findIndex(p => p.id === id);
    if (index === -1) throw new NotFoundException('Producto no encontrado');
    this.productos[index] = { ...this.productos[index], ...updateDto };
    return this.productos[index];
  }

  remove(id: number) {
    this.productos = this.productos.filter(p => p.id !== id);
    return { deleted: true };
  }
}
