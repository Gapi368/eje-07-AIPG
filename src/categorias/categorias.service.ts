import { Injectable } from '@nestjs/common';
import { Categoria } from './models/categoria';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class CategoriasService {
  private categorias: Categoria[] = [];
  private idCounter = 1;

  findAll(): Categoria[] {
    return this.categorias;
  }

  create(dto: CreateCategoriaDto): Categoria {
    const nuevaCategoria: Categoria = {
      id: this.idCounter++,
      ...dto,
    };
    this.categorias.push(nuevaCategoria);
    return nuevaCategoria;
  }

  update(id: number, dto: CreateCategoriaDto): Categoria {
    const indice = this.categorias.findIndex(c => c.id === id);
    if (indice === -1) throw new NotFoundException('Categoría no encontrada');
    
    this.categorias[indice] = { ...this.categorias[indice], ...dto };
    return this.categorias[indice];
  }

  remove(id: number) {
    const indice = this.categorias.findIndex(c => c.id === id);
    if (indice === -1) throw new NotFoundException('Categoría no encontrada');
    
    this.categorias = this.categorias.filter(c => c.id !== id);
    return { mensaje: `Categoría ${id} eliminada` };
  }
}