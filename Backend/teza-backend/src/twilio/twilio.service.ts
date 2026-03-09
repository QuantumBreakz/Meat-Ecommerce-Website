import { Injectable } from '@nestjs/common';
import { Twilio } from 'twilio';

@Injectable()
export class TwilioService {
    private client: Twilio;
    private fromNumber: string;

    constructor() {
        this.client = new Twilio(
            process.env.TWILIO_ACCOUNT_SID || 'AC_placeholder',
            process.env.TWILIO_AUTH_TOKEN || 'auth_placeholder'
        );
        this.fromNumber = process.env.TWILIO_FROM_NUMBER || '+1234567890';
    }

    async sendSms(to: string, body: string) {
        try {
            const message = await this.client.messages.create({
                body,
                from: this.fromNumber,
                to,
            });
            return message;
        } catch (error) {
            console.error('Failed to send SMS via Twilio', error);
        }
    }
}
