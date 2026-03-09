import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ProductsModule } from './products/products.module';
import { PostcodesModule } from './postcodes/postcodes.module';
import { CustomersModule } from './customers/customers.module';
import { SuppliersModule } from './suppliers/suppliers.module';
import { OrdersModule } from './orders/orders.module';
import { StripeModule } from './stripe/stripe.module';
import { TwilioModule } from './twilio/twilio.module';
import { TookanModule } from './tookan/tookan.module';

@Module({
  imports: [PrismaModule, AuthModule, UsersModule, ProductsModule, PostcodesModule, CustomersModule, SuppliersModule, OrdersModule, StripeModule, TwilioModule, TookanModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
