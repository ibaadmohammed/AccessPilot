package com.accesspilot.backend.messaging;

import java.util.List;
import java.util.Map;

import org.springframework.amqp.core.Message;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

import tools.jackson.databind.json.JsonMapper;

import com.accesspilot.backend.config.RabbitMQConfig;
import com.accesspilot.backend.model.ScanDocument;
import com.accesspilot.backend.service.ScanService;

@Component
public class ScanResultListener {

    private final ScanService scanService;
    private final JsonMapper jsonMapper;

    public ScanResultListener(
            ScanService scanService,
            JsonMapper jsonMapper) {
        this.scanService = scanService;
        this.jsonMapper = jsonMapper;
    }

    @RabbitListener(queues = RabbitMQConfig.RESULT_QUEUE)
    public void receiveScanResult(Message message) throws Exception {

        Map<String, Object> payload = jsonMapper.readValue(
                message.getBody(),
                Map.class
        );

        String jobId = (String) payload.get("jobId");
        String status = (String) payload.get("status");

        if (jobId == null || status == null) {
            throw new IllegalArgumentException(
                    "Invalid scan result: jobId or status is missing."
            );
        }

        if ("completed".equalsIgnoreCase(status)) {

            Object resultObject = payload.get("result");

            if (!(resultObject instanceof Map<?, ?> result)) {
                throw new IllegalArgumentException(
                        "Completed scan result is missing its result data."
                );
            }

            Map<String, Object> summary =
                    (Map<String, Object>) result.get("summary");

            List<Map<String, Object>> violations =
                    (List<Map<String, Object>>) result.get("violations");

            if (summary == null || violations == null) {
                throw new IllegalArgumentException(
                        "Scan summary or violations are missing."
                );
            }

            ScanDocument saved = scanService.markCompleted(
                    jobId,
                    summary,
                    violations
            );

            System.out.println(
                    "[AccessPilot] Scan completed and saved: " + saved.getId()
            );

        } else if ("failed".equalsIgnoreCase(status)) {

            String error = (String) payload.getOrDefault(
                    "error",
                    "Accessibility scan failed."
            );

            ScanDocument saved = scanService.markFailed(jobId, error);

            System.out.println(
                    "[AccessPilot] Failed scan saved: " + saved.getId()
            );

        } else {
            throw new IllegalArgumentException(
                    "Unsupported scan result status: " + status
            );
        }
    }
}
