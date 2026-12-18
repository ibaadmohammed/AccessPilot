
package com.accesspilot.backend.config;

import org.springframework.amqp.core.Queue;
import org.springframework.amqp.core.QueueBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RabbitMQConfig {

    public static final String RESULT_QUEUE = "accesspilot_scan_results";

    @Bean
    public Queue scanResultQueue() {
        return QueueBuilder.durable(RESULT_QUEUE).build();
    }
}
