
package com.gridweaver.backend.service;

import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
public class KafkaEventProducer {

    private static final String TOPIC = "gridweaver-events";

    private final KafkaTemplate<String, String> kafkaTemplate;

    public KafkaEventProducer(KafkaTemplate<String, String> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void sendDeviceEvent(String deviceId, String eventMessage) {

        kafkaTemplate.send(TOPIC, deviceId, eventMessage);

        System.out.println(
            "Kafka Event Published: " + deviceId + " -> " + eventMessage
        );
    }
}
