
package com.gridweaver.backend.service;

import com.gridweaver.backend.model.BatteryState;
import com.gridweaver.backend.model.IoTDevice;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class IoTDeviceService {

    private final List<IoTDevice> devices = new ArrayList<>();

    private final BatteryStateMachine batteryStateMachine;
    private final KafkaEventProducer kafkaEventProducer;

    public IoTDeviceService(
            BatteryStateMachine batteryStateMachine,
            KafkaEventProducer kafkaEventProducer) {

        this.batteryStateMachine = batteryStateMachine;
        this.kafkaEventProducer = kafkaEventProducer;

        devices.add(new IoTDevice("SOL-01", "Solar Array North", "Solar", "Charging", 18.4, "ONLINE"));
        devices.add(new IoTDevice("BAT-02", "Battery Storage East", "Battery", "Discharging", 12.2, "ONLINE"));
        devices.add(new IoTDevice("SOL-03", "Solar Array West", "Solar", "Charging", 14.8, "ONLINE"));
        devices.add(new IoTDevice("BAT-04", "Battery Storage South", "Battery", "Idle", 0.0, "ONLINE"));
    }

    public List<IoTDevice> getAllDevices() {
        return devices;
    }

    public IoTDevice updateDeviceStatus(
            String deviceId, String status, double powerOutput) {

        for (IoTDevice device : devices) {
            if (device.getDeviceId().equals(deviceId)) {

                String oldStatus = device.getStatus();

                device.setStatus(status);
                device.setPowerOutput(powerOutput);

                kafkaEventProducer.sendDeviceEvent(
                        deviceId,
                        "Device status changed from " + oldStatus
                                + " to " + status
                                + ", Power Output: " + powerOutput + " kW"
                );

                return device;
            }
        }

        return null;
    }

    // Change battery state
    public IoTDevice transitionBatteryState(
            String deviceId, BatteryState nextState) {

        for (IoTDevice device : devices) {
            if (device.getDeviceId().equals(deviceId)) {

                if (!device.getType().equalsIgnoreCase("Battery")) {
                    throw new IllegalArgumentException(
                            "This device is not a battery."
                    );
                }

                BatteryState currentState =
                        BatteryState.valueOf(device.getStatus().toUpperCase());

                BatteryState updatedState =
                        batteryStateMachine.transition(currentState, nextState);

                device.setStatus(
                        updatedState.name().charAt(0)
                                + updatedState.name().substring(1).toLowerCase()
                );

                kafkaEventProducer.sendDeviceEvent(
                        deviceId,
                        "Battery state changed from " + currentState
                                + " to " + updatedState
                );

                return device;
            }
        }

        return null;
    }

    // Reset faulty battery
    public IoTDevice resetBattery(String deviceId) {

        for (IoTDevice device : devices) {

            if (device.getDeviceId().equals(deviceId)) {

                if (!device.getType().equalsIgnoreCase("Battery")) {
                    throw new IllegalArgumentException(
                            "This device is not a battery."
                    );
                }

                BatteryState currentState =
                        BatteryState.valueOf(device.getStatus().toUpperCase());

                BatteryState resetState =
                        batteryStateMachine.reset(currentState);

                device.setStatus(
                        resetState.name().charAt(0)
                                + resetState.name().substring(1).toLowerCase()
                );

                kafkaEventProducer.sendDeviceEvent(
                        deviceId,
                        "Battery reset from " + currentState
                                + " to " + resetState
                );

                return device;
            }
        }

        return null;
    }
}
