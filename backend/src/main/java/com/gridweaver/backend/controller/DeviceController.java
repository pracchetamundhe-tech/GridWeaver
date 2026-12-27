
package com.gridweaver.backend.controller;

import com.gridweaver.backend.model.IoTDevice;
import com.gridweaver.backend.service.IoTDeviceService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/devices")
public class DeviceController {

    private final IoTDeviceService deviceService;

    public DeviceController(IoTDeviceService deviceService) {
        this.deviceService = deviceService;
    }

    @GetMapping
    public List<IoTDevice> getAllDevices() {
        return deviceService.getAllDevices();
    }

    @PutMapping("/{deviceId}/status")
    public ResponseEntity<IoTDevice> updateDeviceStatus(
            @PathVariable String deviceId,
            @RequestParam String status,
            @RequestParam double powerOutput) {

        IoTDevice updatedDevice =
                deviceService.updateDeviceStatus(deviceId, status, powerOutput);

        if (updatedDevice == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(updatedDevice);
    }
}
