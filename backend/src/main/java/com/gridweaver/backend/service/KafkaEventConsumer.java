
package com.gridweaver.backend.service;

import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class KafkaEventConsumer {

    @KafkaListener(
        topics = "gridweaver-events",
        groupId = "gridweaver-consumer-group"
    )
    public void consumeDeviceEvent(String message) {

        System.out.println("================================");
        System.out.println("GRIDWEAVER KAFKA EVENT RECEIVED");
        System.out.println("Event: " + message);
        System.out.println("================================");
    }
}
