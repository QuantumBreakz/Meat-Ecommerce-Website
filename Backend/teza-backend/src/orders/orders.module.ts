import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { StripeModule } from '../stripe/stripe.module';
import { TwilioModule } from '../twilio/twilio.module';
import { TookanModule } from '../tookan/tookan.module';

@Module({
  imports: [StripeModule, TwilioModule, TookanModule],
  controllers: [OrdersController],
  providers: [OrdersService]
})
export class OrdersModule { }
