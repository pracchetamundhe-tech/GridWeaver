package com.gridweaver.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.gridweaver.model.Device;
import com.gridweaver.repository.DeviceRepository;

@Service
public class DeviceService {

    private final DeviceRepository deviceRepository;

    public DeviceService(DeviceRepository deviceRepository) {
        this.deviceRepository = deviceRepository;
    }

    public Device saveDevice(Device device) {
        return deviceRepository.save(device);
    }

    public List<Device> getAllDevices() {
        return deviceRepository.findAll();
    }

    public Optional<Device> getDeviceById(Long id) {
        return deviceRepository.findById(id);
    }

    public Device updateDevice(Long id, Device device) {
        Device existingDevice = deviceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Device not found"));

        existingDevice.setDeviceName(device.getDeviceName());
        existingDevice.setDeviceType(device.getDeviceType());
        existingDevice.setStatus(device.getStatus());
        existingDevice.setLocation(device.getLocation());

        return deviceRepository.save(existingDevice);
    }

    public void deleteDevice(Long id) {
        deviceRepository.deleteById(id);
    }
}

