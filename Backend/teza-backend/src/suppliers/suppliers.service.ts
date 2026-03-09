import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, Supplier, SupplierStatus } from '@prisma/client';

@Injectable()
export class SuppliersService {
    constructor(private prisma: PrismaService) { }

    async findAll(): Promise<Supplier[]> {
        return this.prisma.supplier.findMany();
    }

    async findOne(id: string): Promise<Supplier | null> {
        return this.prisma.supplier.findUnique({
            where: { id },
            include: {
                products: true,
            }
        });
    }

    async create(data: Prisma.SupplierCreateInput): Promise<Supplier> {
        return this.prisma.supplier.create({ data });
    }

    async updateStatus(id: string, status: SupplierStatus): Promise<Supplier> {
        return this.prisma.supplier.update({
            where: { id },
            data: { status },
        });
    }
}
