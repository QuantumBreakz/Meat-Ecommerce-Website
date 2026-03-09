import { Controller, Get, Post, Body, Patch, Param, UseGuards, Request, ForbiddenException } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { Prisma, OrderStatus } from '@prisma/client';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('orders')
export class OrdersController {
    constructor(private readonly ordersService: OrdersService) { }

    @Post()
    create(@Body() createOrderDto: Prisma.OrderCreateInput) {
        // If guest checkout is allowed, we don't strictly require JwtAuthGuard here.
        return this.ordersService.create(createOrderDto);
    }

    @UseGuards(JwtAuthGuard)
    @Get()
    findAll(@Request() req) {
        if (req.user.role !== 'SUPER_ADMIN' && req.user.role !== 'OPS_ADMIN') {
            throw new ForbiddenException('Admin access required');
        }
        return this.ordersService.findAll();
    }

    @UseGuards(JwtAuthGuard)
    @Get('mine')
    findMyOrders(@Request() req) {
        if (req.user.role !== 'CUSTOMER') {
            throw new ForbiddenException('Only customers can view their order history here');
        }
        return this.ordersService.findMyOrders(req.user.sub);
    }

    @UseGuards(JwtAuthGuard)
    @Get('supplier')
    findSupplierOrders(@Request() req) {
        if (req.user.role !== 'SUPPLIER_ADMIN' || !req.user.supplierId) {
            throw new ForbiddenException('Only suppliers can view supplier orders');
        }
        return this.ordersService.findSupplierOrders(req.user.supplierId);
    }

    @UseGuards(JwtAuthGuard)
    @Get(':id')
    async findOne(@Param('id') id: string, @Request() req) {
        const order = await this.ordersService.findOne(id);
        if (!order) return null;

        // RBAC: customers see own, suppliers see own, admins see all
        if (req.user.role === 'CUSTOMER' && order.customerId !== req.user.sub) throw new ForbiddenException();
        if (req.user.role === 'SUPPLIER_ADMIN' && order.supplierId !== req.user.supplierId) throw new ForbiddenException();

        return order;
    }

    @UseGuards(JwtAuthGuard)
    @Patch(':id/status')
    updateStatus(@Param('id') id: string, @Body('status') status: OrderStatus, @Request() req) {
        if (req.user.role === 'CUSTOMER') throw new ForbiddenException();
        return this.ordersService.updateStatus(id, status);
    }

    @UseGuards(JwtAuthGuard)
    @Patch(':id/issue')
    flagIssue(@Param('id') id: string, @Request() req) {
        if (req.user.role === 'CUSTOMER') throw new ForbiddenException();
        return this.ordersService.flagIssue(id);
    }
}
