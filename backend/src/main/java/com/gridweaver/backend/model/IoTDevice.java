
package com.gridweaver.backend.model;

public class IoTDevice {

    private String deviceId;
    private String name;
    private String type;
    private String status;
    private double powerOutput;
    private String connectionStatus;

    public IoTDevice(String deviceId, String name, String type,
                     String status, double powerOutput,
                     String connectionStatus) {
        this.deviceId = deviceId;
        this.name = name;
        this.type = type;
        this.status = status;
        this.powerOutput = powerOutput;
        this.connectionStatus = connectionStatus;
    }

    public String getDeviceId() {
        return deviceId;
    }

    public String getName() {
        return name;
    }

    public String getType() {
        return type;
    }

    public String getStatus() {
        return status;
    }

    public double getPowerOutput() {
        return powerOutput;
    }

    public String getConnectionStatus() {
        return connectionStatus;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public void setPowerOutput(double powerOutput) {
        this.powerOutput = powerOutput;
    }

    public void setConnectionStatus(String connectionStatus) {
        this.connectionStatus = connectionStatus;
    }
}
