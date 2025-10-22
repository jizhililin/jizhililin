package com.admin.dto;

import com.admin.enums.UserRole;
import com.admin.enums.UserStatus;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class UserDto {
    
    private Long id;
    private String username;
    private String email;
    private String firstName;
    private String lastName;
    private String phone;
    private UserRole role;
    private UserStatus status;
    private LocalDateTime lastLoginTime;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}