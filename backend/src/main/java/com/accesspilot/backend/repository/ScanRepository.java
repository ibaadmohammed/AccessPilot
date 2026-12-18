
package com.accesspilot.backend.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.accesspilot.backend.model.ScanDocument;
import com.accesspilot.backend.model.ScanStatus;

public interface ScanRepository extends MongoRepository<ScanDocument, String> {

    List<ScanDocument> findByStatus(ScanStatus status);

    List<ScanDocument> findAllByOrderByCreatedAtDesc();
}
