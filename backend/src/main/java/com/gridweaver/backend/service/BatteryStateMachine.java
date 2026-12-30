
package com.gridweaver.backend.service;

import com.gridweaver.backend.model.BatteryState;
import org.springframework.stereotype.Service;

@Service
public class BatteryStateMachine {

    public BatteryState transition(
            BatteryState currentState,
            BatteryState nextState) {

        // Prevent normal transitions from FAULT
        if (currentState == BatteryState.FAULT) {
            throw new IllegalStateException(
                    "Battery is in FAULT state. Reset is required."
            );
        }

        // Any normal state can move to FAULT
        if (nextState == BatteryState.FAULT) {
            return BatteryState.FAULT;
        }

        // Allow the same state
        if (currentState == nextState) {
            return currentState;
        }

        // Validate battery state transitions
        return switch (currentState) {

            case CHARGING ->
                    nextState == BatteryState.IDLE
                            || nextState == BatteryState.DISCHARGING
                            ? nextState : invalidTransition();

            case DISCHARGING ->
                    nextState == BatteryState.IDLE
                            || nextState == BatteryState.CHARGING
                            ? nextState : invalidTransition();

            case IDLE ->
                    nextState == BatteryState.CHARGING
                            || nextState == BatteryState.DISCHARGING
                            ? nextState : invalidTransition();

            case FAULT -> throw new IllegalStateException(
                    "Battery is in FAULT state."
            );
        };
    }

    // Handle invalid transitions
    private BatteryState invalidTransition() {
        throw new IllegalStateException(
                "Invalid battery state transition."
        );
    }

    // Reset a faulty battery to IDLE
    public BatteryState reset(BatteryState currentState) {

        if (currentState != BatteryState.FAULT) {
            throw new IllegalStateException(
                    "Battery is not in FAULT state."
            );
        }

        return BatteryState.IDLE;
    }
}
