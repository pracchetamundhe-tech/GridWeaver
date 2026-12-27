
package com.gridweaver.backend.service;

import com.gridweaver.backend.model.IoTDevice;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class IoTDeviceService {

    private final List<IoTDevice> devices = new ArrayList<>();

    public IoTDeviceService() {
        devices.add(new IoTDevice("SOL-01", "Solar Array North", "Solar", "Charging", 18.4, "ONLINE"));
        devices.add(new IoTDevice("BAT-02", "Battery Storage East", "Battery", "Discharging", 12.2, "ONLINE"));
        devices.add(new IoTDevice("SOL-03", "Solar Array West", "Solar", "Charging", 14.8, "ONLINE"));
        devices.add(new IoTDevice("BAT-04", "Battery Storage South", "Battery", "Idle", 0.0, "ONLINE"));
    }

    public List<IoTDevice> getAllDevices() {
        return devices;
    }

    public IoTDevice updateDeviceStatus(String deviceId, String status, double powerOutput) {
        for (IoTDevice device : devices) {
            if (device.getDeviceId().equals(deviceId)) {
                device.setStatus(status);
                device.setPowerOutput(powerOutput);
                return device;
            }
        }

        return null;
    }
}
