package com.admin.service.impl;

import com.admin.dto.CreateUserRequest;
import com.admin.dto.UpdateUserRequest;
import com.admin.dto.UserDto;
import com.admin.entity.User;
import com.admin.enums.UserRole;
import com.admin.enums.UserStatus;
import com.admin.exception.ResourceNotFoundException;
import com.admin.exception.DuplicateResourceException;
import com.admin.mapper.UserMapper;
import com.admin.repository.UserRepository;
import com.admin.service.UserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class UserServiceImpl implements UserService {
    
    private final UserRepository userRepository;
    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;
    
    @Override
    public UserDto createUser(CreateUserRequest request) {
        log.debug("Creating user with username: {}", request.getUsername());
        
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new DuplicateResourceException("用户名已存在: " + request.getUsername());
        }
        
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("邮箱已存在: " + request.getEmail());
        }
        
        User user = userMapper.toEntity(request);
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        if (user.getRole() == null) {
            user.setRole(UserRole.USER);
        }
        
        User savedUser = userRepository.save(user);
        log.info("User created successfully with ID: {}", savedUser.getId());
        
        return userMapper.toDto(savedUser);
    }
    
    @Override
    public UserDto updateUser(Long id, UpdateUserRequest request) {
        log.debug("Updating user with ID: {}", id);
        
        User existingUser = findUserById(id);
        
        if (request.getEmail() != null && !request.getEmail().equals(existingUser.getEmail())) {
            if (userRepository.existsByEmail(request.getEmail())) {
                throw new DuplicateResourceException("邮箱已存在: " + request.getEmail());
            }
        }
        
        userMapper.updateEntityFromDto(request, existingUser);
        User savedUser = userRepository.save(existingUser);
        
        log.info("User updated successfully with ID: {}", savedUser.getId());
        return userMapper.toDto(savedUser);
    }
    
    @Override
    public void deleteUser(Long id) {
        log.debug("Deleting user with ID: {}", id);
        
        User user = findUserById(id);
        userRepository.delete(user);
        
        log.info("User deleted successfully with ID: {}", id);
    }
    
    @Override
    @Transactional(readOnly = true)
    public UserDto getUserById(Long id) {
        User user = findUserById(id);
        return userMapper.toDto(user);
    }
    
    @Override
    @Transactional(readOnly = true)
    public UserDto getUserByUsername(String username) {
        User user = findUserEntityByUsername(username);
        return userMapper.toDto(user);
    }
    
    @Override
    @Transactional(readOnly = true)
    public Page<UserDto> getAllUsers(Pageable pageable) {
        return userRepository.findAll(pageable)
                .map(userMapper::toDto);
    }
    
    @Override
    @Transactional(readOnly = true)
    public Page<UserDto> searchUsers(String username, String email, UserRole role, UserStatus status, Pageable pageable) {
        return userRepository.findUsersWithFilters(username, email, role, status, pageable)
                .map(userMapper::toDto);
    }
    
    @Override
    public void changeUserStatus(Long id, UserStatus status) {
        log.debug("Changing user status for ID: {} to {}", id, status);
        
        User user = findUserById(id);
        user.setStatus(status);
        userRepository.save(user);
        
        log.info("User status changed successfully for ID: {}", id);
    }
    
    @Override
    public void resetPassword(Long id, String newPassword) {
        log.debug("Resetting password for user ID: {}", id);
        
        User user = findUserById(id);
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
        
        log.info("Password reset successfully for user ID: {}", id);
    }
    
    @Override
    @Transactional(readOnly = true)
    public boolean existsByUsername(String username) {
        return userRepository.existsByUsername(username);
    }
    
    @Override
    @Transactional(readOnly = true)
    public boolean existsByEmail(String email) {
        return userRepository.existsByEmail(email);
    }
    
    @Override
    @Transactional(readOnly = true)
    public User findUserEntityByUsername(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("用户不存在: " + username));
    }
    
    private User findUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("用户不存在，ID: " + id));
    }
}