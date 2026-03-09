import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, Postcode } from '@prisma/client';

@Injectable()
export class PostcodesService {
    constructor(private prisma: PrismaService) { }

    async checkRoute(code: string): Promise<Postcode | null> {
        const formattedCode = code.replace(/\s+/g, '').toUpperCase();
        return this.prisma.postcode.findFirst({
            where: {
                code: { startsWith: formattedCode.substring(0, Math.min(4, formattedCode.length)) },
                active: true
            },
        });
    }

    async findAll(): Promise<Postcode[]> {
        return this.prisma.postcode.findMany();
    }

    async create(data: Prisma.PostcodeCreateInput): Promise<Postcode> {
        // Format to upper case and remove spaces
        data.code = data.code.replace(/\s+/g, '').toUpperCase();
        return this.prisma.postcode.create({ data });
    }

    async update(code: string, data: Prisma.PostcodeUpdateInput): Promise<Postcode> {
        return this.prisma.postcode.update({
            where: { code: code.replace(/\s+/g, '').toUpperCase() },
            data,
        });
    }

    async remove(code: string): Promise<Postcode> {
        return this.prisma.postcode.delete({
            where: { code: code.replace(/\s+/g, '').toUpperCase() },
        });
    }
}
