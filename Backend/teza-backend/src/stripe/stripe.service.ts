import { Injectable } from '@nestjs/common';
import Stripe from 'stripe';

@Injectable()
export class StripeService {
    private stripe: Stripe;

    constructor() {
        this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder', {
            apiVersion: '2025-01-27.acacia' as any,
        });
    }

    async createPaymentIntent(amount: number, currency: string = 'gbp') {
        return this.stripe.paymentIntents.create({
            amount: Math.round(amount * 100), // convert to pence
            currency,
        });
    }
}
