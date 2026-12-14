
package com.gridweaver.gridweaver_backend.model;

import java.time.Instant;

public class Telemetry {

    private String deviceId;
    private double powerGeneration;
    private Instant timestamp;
    private String status;

    public Telemetry() {
    }

    public Telemetry(String deviceId, double powerGeneration,
            Instant timestamp, String status) {
        this.deviceId = deviceId;
        this.powerGeneration = powerGeneration;
        this.timestamp = timestamp;
        this.status = status;
    }

    public String getDeviceId() {
        return deviceId;
    }

    public void setDeviceId(String deviceId) {
        this.deviceId = deviceId;
    }

    public double getPowerGeneration() {
        return powerGeneration;
    }

    public void setPowerGeneration(double powerGeneration) {
        this.powerGeneration = powerGeneration;
    }

    public Instant getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(Instant timestamp) {
        this.timestamp = timestamp;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
