import { Controller } from '@nestjs/common';
import { ConsumerService } from './consumer.service';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller('requests')
export class ConsumerController {

    constructor(private readonly consumerService: ConsumerService) {}

    @MessagePattern('request_validated')
    handleValidated(@Payload() message: any) {
        console.log('Final consumer receives:', message.value);
        // Service with FB publication
    }
}
