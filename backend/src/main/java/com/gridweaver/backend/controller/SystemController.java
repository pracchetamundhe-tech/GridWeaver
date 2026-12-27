
package com.gridweaver.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class SystemController {

    @GetMapping("/status")
    public Map<String, String> getStatus() {
        return Map.of(
            "project", "GridWeaver",
            "status", "Running",
            "message", "Backend API is working"
        );
    }

    @GetMapping("/virtual-threads")
    public Map<String, Object> checkVirtualThreads() {
        Thread currentThread = Thread.currentThread();

        return Map.of(
            "threadName", currentThread.getName(),
            "isVirtual", currentThread.isVirtual(),
            "message", currentThread.isVirtual()
                ? "Request is running on a Virtual Thread"
                : "Request is running on a Platform Thread"
        );
    }
}
