package com.admin.entity;

import com.admin.enums.LogLevel;
import com.admin.enums.OperationType;
import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@Entity
@Table(name = "system_logs")
@EqualsAndHashCode(callSuper = true)
public class SystemLog extends BaseEntity {
    
    @Column(nullable = false)
    private String module;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private OperationType operation;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    private String ipAddress;
    
    private String userAgent;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private LogLevel level = LogLevel.INFO;
    
    @Column(columnDefinition = "TEXT")
    private String requestData;
    
    @Column(columnDefinition = "TEXT")
    private String responseData;
    
    private Long executionTime;
    
    private String errorMessage;
}