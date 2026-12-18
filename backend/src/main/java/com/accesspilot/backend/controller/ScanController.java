
package com.accesspilot.backend.controller;

import java.util.List;
import java.util.Map;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.accesspilot.backend.messaging.ScanPublisher;
import com.accesspilot.backend.model.ScanDocument;
import com.accesspilot.backend.service.ScanService;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

@RestController
@RequestMapping("/api/scans")
public class ScanController {

    private final ScanService scanService;
    private final ScanPublisher scanPublisher;

    public ScanController(
            ScanService scanService,
            ScanPublisher scanPublisher) {
        this.scanService = scanService;
        this.scanPublisher = scanPublisher;
    }

    public record ScanRequest(
        @NotBlank(message = "Website URL is required")
        @Pattern(
            regexp = "^https?://.+",
            message = "Only HTTP and HTTPS URLs are allowed"
        )
        String url
    ) {}

    @PostMapping
    public ResponseEntity<?> submitScan(
            @Valid @RequestBody ScanRequest request) {

        String jobId = UUID.randomUUID().toString();

        try {
            ScanDocument scan = scanService.createScan(
                jobId,
                request.url()
            );

            try {
                scanPublisher.publishScan(jobId, request.url());
            } catch (Exception publishError) {
                scanService.markFailed(
                    jobId,
                    "Unable to publish scan job: " + publishError.getMessage()
                );
                throw publishError;
            }

            return ResponseEntity.status(HttpStatus.ACCEPTED)
                .body(Map.of(
                    "success", true,
                    "message", "Scan job added to the queue.",
                    "jobId", jobId,
                    "status", scan.getStatus(),
                    "url", scan.getUrl()
                ));

        } catch (Exception error) {
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                .body(Map.of(
                    "success", false,
                    "message", "Unable to submit scan job.",
                    "error", error.getMessage() == null
                        ? "Unknown error"
                        : error.getMessage()
                ));
        }
    }

    @GetMapping("/{jobId}")
    public ResponseEntity<ScanDocument> getScan(
            @PathVariable String jobId) {
        return ResponseEntity.ok(scanService.getScan(jobId));
    }

    @GetMapping
    public ResponseEntity<List<ScanDocument>> getAllScans() {
        return ResponseEntity.ok(scanService.getAllScans());
    }
}
