import { Injectable, Inject, OnModuleInit } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';

@Injectable()
export class ConsumerService implements OnModuleInit {
    // OnModuleInit() is called
  
    // Client Kafka inject with 'KAFKA_SERVICE' token
    constructor(@Inject('KAFKA_SERVICE') private readonly kafkaClient: ClientKafka) {}

    // This is an hook called by NestJs when the module is ready
    async onModuleInit() {
        // Broker connection
        await this.kafkaClient.connect();
    }
}
