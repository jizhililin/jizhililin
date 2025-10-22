package com.admin.controller;

import com.admin.dto.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/system")
@Tag(name = "系统管理", description = "系统信息相关接口")
public class SystemController {
    
    @GetMapping("/info")
    @PreAuthorize("hasRole('ADMIN') or hasRole('SUPER_ADMIN')")
    @Operation(summary = "获取系统信息", description = "获取系统基本信息")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getSystemInfo() {
        Map<String, Object> systemInfo = new HashMap<>();
        systemInfo.put("name", "Admin Backend Management Platform");
        systemInfo.put("version", "1.0.0");
        systemInfo.put("description", "基于Spring Boot的后台管理系统");
        systemInfo.put("serverTime", LocalDateTime.now());
        systemInfo.put("javaVersion", System.getProperty("java.version"));
        systemInfo.put("osName", System.getProperty("os.name"));
        
        Runtime runtime = Runtime.getRuntime();
        Map<String, Object> memoryInfo = new HashMap<>();
        memoryInfo.put("totalMemory", runtime.totalMemory());
        memoryInfo.put("freeMemory", runtime.freeMemory());
        memoryInfo.put("maxMemory", runtime.maxMemory());
        systemInfo.put("memory", memoryInfo);
        
        return ResponseEntity.ok(ApiResponse.success(systemInfo));
    }
    
    @GetMapping("/health")
    @Operation(summary = "健康检查", description = "检查系统健康状态")
    public ResponseEntity<ApiResponse<Map<String, String>>> healthCheck() {
        Map<String, String> health = new HashMap<>();
        health.put("status", "UP");
        health.put("timestamp", LocalDateTime.now().toString());
        
        return ResponseEntity.ok(ApiResponse.success(health));
    }
}