
package com.accesspilot.backend.messaging;

import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.concurrent.TimeUnit;

import tools.jackson.databind.json.JsonMapper;

import org.springframework.amqp.core.Message;
import org.springframework.amqp.core.MessageDeliveryMode;
import org.springframework.amqp.core.MessageProperties;
import org.springframework.amqp.rabbit.connection.CorrelationData;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Service;

@Service
public class ScanPublisher {

    private static final String SCAN_QUEUE = "accesspilot_scans";

    private final RabbitTemplate rabbitTemplate;
    private final JsonMapper jsonMapper;

    public ScanPublisher(
            RabbitTemplate rabbitTemplate,
            JsonMapper jsonMapper) {
        this.rabbitTemplate = rabbitTemplate;
        this.jsonMapper = jsonMapper;
    }

    public void publishScan(String jobId, String url) throws Exception {

        Map<String, Object> job = new LinkedHashMap<>();
        job.put("jobId", jobId);
        job.put("url", url);
        job.put("requestedAt", Instant.now().toString());

        byte[] body = jsonMapper.writeValueAsBytes(job);

        MessageProperties properties = new MessageProperties();
        properties.setContentType(MessageProperties.CONTENT_TYPE_JSON);
        properties.setDeliveryMode(MessageDeliveryMode.PERSISTENT);
        properties.setMessageId(jobId);

        Message message = new Message(body, properties);

        CorrelationData correlationData = new CorrelationData(jobId);

        rabbitTemplate.send("", SCAN_QUEUE, message, correlationData);

        CorrelationData.Confirm confirm = correlationData
                .getFuture()
                .get(5, TimeUnit.SECONDS);

        if (!confirm.isAck()) {
            throw new IllegalStateException(
                    "RabbitMQ rejected scan job: " + confirm.getReason()
            );
        }

        if (correlationData.getReturned() != null) {
            throw new IllegalStateException(
                    "RabbitMQ could not route scan job to its queue."
            );
        }

        System.out.println("[AccessPilot] Scan job published: " + jobId);
    }
}
