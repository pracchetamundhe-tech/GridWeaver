package com.gridweaver.contoller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.gridweaver.model.Battery;
import com.gridweaver.service.BatteryService;

@RestController
@RequestMapping("/api/batteries")
public class BatteryController {

    private final BatteryService batteryService;

    public BatteryController(BatteryService batteryService) {
        this.batteryService = batteryService;
    }

    // Add Battery
    @PostMapping
    public Battery addBattery(@RequestBody Battery battery) {
        return batteryService.saveBattery(battery);
    }

    // Get All Batteries
    @GetMapping
    public List<Battery> getAllBatteries() {
        return batteryService.getAllBatteries();
    }

    // Get Battery By ID
    @GetMapping("/{id}")
    public ResponseEntity<Battery> getBatteryById(@PathVariable Long id) {
        return batteryService.getBatteryById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Update Battery
    @PutMapping("/{id}")
    public ResponseEntity<Battery> updateBattery(
            @PathVariable Long id,
            @RequestBody Battery battery) {
        try {
            return ResponseEntity.ok(batteryService.updateBattery(id, battery));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Delete Battery
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBattery(@PathVariable Long id) {
        batteryService.deleteBattery(id);
        return ResponseEntity.noContent().build();
    }

}
