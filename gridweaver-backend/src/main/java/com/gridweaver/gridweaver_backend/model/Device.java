
package com.gridweaver.gridweaver_backend.model;

public class Device {

    private String deviceId;
    private double powerGeneration;
    private String status;

    public Device() {
    }

    public Device(String deviceId, double powerGeneration, String status) {
        this.deviceId = deviceId;
        this.powerGeneration = powerGeneration;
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

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
