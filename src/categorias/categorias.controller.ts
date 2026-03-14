import { Body, Controller, Post, Get, Param, Delete, Put} from '@nestjs/common';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { Categoria } from './models/categoria';
import { CategoriasService } from './categorias.service';
import { ParseIntPipe } from '@nestjs/common';


@Controller('categorias')
export class CategoriasController {
  constructor(private readonly categoriasService: CategoriasService) {}

  @Get()
  obtenerTodas() {
    return this.categoriasService.findAll();
  }

  @Post()
  crear(@Body() dto: CreateCategoriaDto) {
    return this.categoriasService.create(dto);
  }

  @Put(':id')
  actualizar(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateCategoriaDto) {
    return this.categoriasService.update(id, dto);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.categoriasService.remove(id);
  }
}