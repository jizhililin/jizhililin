package com.admin.service;

import com.admin.dto.CreateUserRequest;
import com.admin.dto.UpdateUserRequest;
import com.admin.dto.UserDto;
import com.admin.entity.User;
import com.admin.enums.UserRole;
import com.admin.enums.UserStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface UserService {
    
    UserDto createUser(CreateUserRequest request);
    
    UserDto updateUser(Long id, UpdateUserRequest request);
    
    void deleteUser(Long id);
    
    UserDto getUserById(Long id);
    
    UserDto getUserByUsername(String username);
    
    Page<UserDto> getAllUsers(Pageable pageable);
    
    Page<UserDto> searchUsers(String username, String email, UserRole role, UserStatus status, Pageable pageable);
    
    void changeUserStatus(Long id, UserStatus status);
    
    void resetPassword(Long id, String newPassword);
    
    boolean existsByUsername(String username);
    
    boolean existsByEmail(String email);
    
    User findUserEntityByUsername(String username);
}