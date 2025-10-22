package com.admin.dto;

import com.admin.enums.UserRole;
import com.admin.enums.UserStatus;
import jakarta.validation.constraints.Email;
import lombok.Data;

@Data
public class UpdateUserRequest {
    
    @Email(message = "邮箱格式不正确")
    private String email;
    
    private String firstName;
    
    private String lastName;
    
    private String phone;
    
    private UserRole role;
    
    private UserStatus status;
}