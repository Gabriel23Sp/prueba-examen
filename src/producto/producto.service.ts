import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { Producto } from './entities/producto.entity';

@Injectable()
export class ProductoService {
  private productos: Producto[] = [];
  private idCounter = 1;

  findAll(): Producto[] {
    return this.productos;
  }

  findOne(id: number): Producto {
    const producto = this.productos.find(p => p.id === id);
    if (!producto) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }
    return producto;
  }

  create(createProductoDto: CreateProductoDto): Producto {
    const newProducto: Producto = {
      id: this.idCounter++,
      ...createProductoDto,
    };
    this.productos.push(newProducto);
    return newProducto;
  }

  update(id: number, updateProductoDto: UpdateProductoDto): Producto {
    const producto = this.findOne(id);
    const index = this.productos.findIndex(p => p.id === id);
    
    const updatedProducto = {
      ...producto,
      ...updateProductoDto,
      id: producto.id,
    };
    
    this.productos[index] = updatedProducto;
    return updatedProducto;
  }

  remove(id: number): { message: string } {
    const producto = this.findOne(id);
    const index = this.productos.findIndex(p => p.id === id);
    this.productos.splice(index, 1);
    return { message: `Producto con ID ${id} eliminado correctamente` };
  }
}