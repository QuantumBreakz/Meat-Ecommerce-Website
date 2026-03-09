import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, Order, OrderStatus } from '@prisma/client';
import { StripeService } from '../stripe/stripe.service';
import { TwilioService } from '../twilio/twilio.service';
import { TookanService } from '../tookan/tookan.service';

@Injectable()
export class OrdersService {
    constructor(
        private prisma: PrismaService,
        private stripe: StripeService,
        private twilio: TwilioService,
        private tookan: TookanService,
    ) { }

    async create(data: Prisma.OrderCreateInput): Promise<Order> {
        let subtotal = 0;
        let complexCount = 0;
        let complexityFlag = false;

        const items = data.items?.create;
        if (Array.isArray(items)) {
            for (const item of items) {
                // Determine dynamic pricing additions
                let customCost = 0;
                if (item.weight === '2kg' || item.weight === '1.5kg') customCost += 3;
                if (item.fatPreference === 'No Fat') customCost += 1;
                if (item.packingStyle === 'Individually Packed') customCost += 2;

                const itemPrice = Number(item.priceAtTime || 0) + customCost;

                // Determine complexity for flag & prep time
                let itemComplexities = 0;
                if (item.cutType && item.cutType !== 'Standard') itemComplexities++;
                if (item.fatPreference && item.fatPreference !== 'Standard') itemComplexities++;
                if (item.bonePreference && item.bonePreference !== 'Bone In') itemComplexities++;
                if (item.packingStyle && item.packingStyle !== 'Single Pack') itemComplexities++;
                if (item.specialNotes && item.specialNotes.length > 10) itemComplexities++;
                if (item.texture || item.grind) itemComplexities += 2; // Mince configs

                complexCount += itemComplexities;

                // Re-assign processed price constraints
                item.priceAtTime = itemPrice;
                subtotal += (itemPrice * (item.quantity || 1));
            }
        }

        if (complexCount >= 3) {
            complexityFlag = true; // Route to Admin review
        }

        const deliveryFee = Number(data.deliveryFee || 3.99);
        const totalAmount = subtotal + deliveryFee;

        // Payment Processing via Stripe
        await this.stripe.createPaymentIntent(totalAmount);

        // Overwrite calculation properties
        const orderData = {
            ...data,
            subtotal,
            totalAmount,
            complexityFlag,
        };

        const createdOrder = await this.prisma.order.create({
            data: orderData,
            include: {
                items: true,
                customer: true,
            }
        });

        // Twilio SMS
        const phone = createdOrder.guestPhone || createdOrder.customer?.phone;
        if (phone) {
            await this.twilio.sendSms(phone, `Your TEZA order ${createdOrder.orderNumber} is confirmed. Est: ${complexityFlag ? '60 mins' : '45 mins'}.`);
        }

        return createdOrder;
    }

    async findAll(): Promise<Order[]> {
        return this.prisma.order.findMany({
            include: { items: true, customer: true, supplier: true }
        });
    }

    async findMyOrders(customerId: string): Promise<Order[]> {
        return this.prisma.order.findMany({
            where: { customerId },
            include: { items: true }
        });
    }

    async findSupplierOrders(supplierId: string): Promise<Order[]> {
        return this.prisma.order.findMany({
            where: { supplierId },
            include: { items: true, customer: true }
        });
    }

    async findOne(id: string): Promise<Order | null> {
        return this.prisma.order.findUnique({
            where: { id },
            include: { items: true, customer: true, supplier: true, address: true }
        });
    }

    async updateStatus(id: string, status: OrderStatus): Promise<Order> {
        const order = await this.prisma.order.update({
            where: { id },
            data: { status },
            include: { customer: true, supplier: true }
        });

        const phone = order.guestPhone || order.customer?.phone;

        if (status === 'IN_PREPARATION' && phone) {
            await this.twilio.sendSms(phone, `Your order is being prepared by ${order.supplier?.name || 'the butcher'}.`);
        }

        if (status === 'READY_FOR_PICKUP') {
            // Create Delivery Task on Tookan
            const task = await this.tookan.createDeliveryTask({
                orderId: order.orderNumber,
                supplierName: order.supplier?.name || 'TEZA Supplier',
                supplierPhone: order.supplier?.phone || '+447000000000',
                supplierAddress: 'Platform Default Address',
                customerName: order.guestEmail ? 'Guest' : (order.customer?.firstName || 'Customer'),
                customerPhone: phone || '',
                customerAddress: 'See Order Details',
                price: Number(order.totalAmount),
                customerEmail: order.guestEmail || order.customer?.email || ''
            });

            if (task && task.job_id) {
                await this.prisma.order.update({
                    where: { id },
                    data: { tookanTaskId: String(task.job_id), trackingUrl: task.tracking_link }
                });

                if (phone) {
                    await this.twilio.sendSms(phone, `Your order is on the way! Track live: ${task.tracking_link}`);
                }
            }
        }

        if (status === 'DELIVERED' && phone) {
            await this.twilio.sendSms(phone, `Your TEZA order has been delivered. Enjoy!`);
        }

        return order;
    }

    async flagIssue(id: string): Promise<Order> {
        return this.prisma.order.update({
            where: { id },
            data: { status: 'ISSUE_FLAGGED' }
        });
    }
}
