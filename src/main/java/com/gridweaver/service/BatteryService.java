package com.gridweaver.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.gridweaver.model.Battery;
import com.gridweaver.repository.BatteryRepository;

@Service
public class BatteryService {

    private final BatteryRepository batteryRepository;

    public BatteryService(BatteryRepository batteryRepository) {
        this.batteryRepository = batteryRepository;
    }

    public Battery saveBattery(Battery battery) {
        return batteryRepository.save(battery);
    }

    public List<Battery> getAllBatteries() {
        return batteryRepository.findAll();
    }

    public Optional<Battery> getBatteryById(Long id) {
        return batteryRepository.findById(id);
    }

    public Battery updateBattery(Long id, Battery battery) {
        Battery existingBattery = batteryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Battery not found"));

        existingBattery.setBatteryName(battery.getBatteryName());
        existingBattery.setCapacity(battery.getCapacity());
        existingBattery.setCurrentCharge(battery.getCurrentCharge());
        existingBattery.setStatus(battery.getStatus());

        return batteryRepository.save(existingBattery);
    }

    public void deleteBattery(Long id) {
        batteryRepository.deleteById(id);
    }
}

}
