
package com.accesspilot.backend.service;

import java.time.Instant;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.accesspilot.backend.model.ScanDocument;
import com.accesspilot.backend.model.ScanStatus;
import com.accesspilot.backend.repository.ScanRepository;

@Service
public class ScanService {

    private final ScanRepository scanRepository;

    public ScanService(ScanRepository scanRepository) {
        this.scanRepository = scanRepository;
    }

    public ScanDocument createScan(String jobId, String url) {
        Instant now = Instant.now();

        ScanDocument scan = new ScanDocument();
        scan.setId(jobId);
        scan.setUrl(url);
        scan.setStatus(ScanStatus.QUEUED);
        scan.setCreatedAt(now);
        scan.setUpdatedAt(now);

        return scanRepository.save(scan);
    }

    public ScanDocument markRunning(String jobId) {
        ScanDocument scan = getScan(jobId);

        if (isTerminal(scan.getStatus())) {
            return scan;
        }

        scan.setStatus(ScanStatus.RUNNING);
        scan.setUpdatedAt(Instant.now());

        return scanRepository.save(scan);
    }

    public ScanDocument markCompleted(
            String jobId,
            Map<String, Object> summary,
            List<Map<String, Object>> violations) {

        ScanDocument scan = getScan(jobId);

        if (isTerminal(scan.getStatus())) {
            return scan;
        }

        Instant now = Instant.now();

        scan.setStatus(ScanStatus.COMPLETED);
        scan.setSummary(summary);
        scan.setViolations(violations);
        scan.setCompletedAt(now);
        scan.setUpdatedAt(now);
        scan.setError(null);

        return scanRepository.save(scan);
    }

    public ScanDocument markFailed(String jobId, String error) {
        ScanDocument scan = getScan(jobId);

        if (isTerminal(scan.getStatus())) {
            return scan;
        }

        Instant now = Instant.now();

        scan.setStatus(ScanStatus.FAILED);
        scan.setError(error);
        scan.setCompletedAt(now);
        scan.setUpdatedAt(now);

        return scanRepository.save(scan);
    }

    public ScanDocument getScan(String jobId) {
        return scanRepository.findById(jobId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Scan not found: " + jobId));
    }

    public List<ScanDocument> getAllScans() {
        return scanRepository.findAllByOrderByCreatedAtDesc();
    }

    private boolean isTerminal(ScanStatus status) {
        return status == ScanStatus.COMPLETED
                || status == ScanStatus.FAILED;
    }
}
