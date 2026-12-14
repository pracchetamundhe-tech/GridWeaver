
package com.gridweaver.gridweaver_backend.service;

import com.gridweaver.gridweaver_backend.model.Telemetry;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class TelemetryService {

    // Stores the latest telemetry reading for each device
    private final Map<String, Telemetry> latestTelemetry = new ConcurrentHashMap<>();

    // Store or update telemetry received from a device
    public void processTelemetry(Telemetry telemetry) {

        if (telemetry == null || telemetry.getDeviceId() == null
                || telemetry.getDeviceId().isBlank()) {
            throw new IllegalArgumentException("Invalid telemetry: device ID is required");
        }

        latestTelemetry.put(telemetry.getDeviceId(), telemetry);
    }

    // Get the latest telemetry for one device
    public Telemetry getTelemetry(String deviceId) {
        return latestTelemetry.get(deviceId);
    }

    // Get the latest telemetry for all devices
    public Map<String, Telemetry> getAllTelemetry() {
        return Map.copyOf(latestTelemetry);
    }
}
