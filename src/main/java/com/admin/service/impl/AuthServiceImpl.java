package com.admin.service.impl;

import com.admin.dto.LoginRequest;
import com.admin.dto.LoginResponse;
import com.admin.entity.User;
import com.admin.mapper.UserMapper;
import com.admin.service.AuthService;
import com.admin.service.UserService;
import com.admin.util.JwtTokenUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {
    
    private final AuthenticationManager authenticationManager;
    private final JwtTokenUtil jwtTokenUtil;
    private final UserService userService;
    private final UserMapper userMapper;
    
    @Override
    public LoginResponse login(LoginRequest request) {
        log.debug("Attempting login for user: {}", request.getUsername());
        
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getUsername(),
                        request.getPassword()
                )
        );
        
        User user = (User) authentication.getPrincipal();
        user.setLastLoginTime(LocalDateTime.now());
        
        String token = jwtTokenUtil.generateToken(user.getUsername());
        
        log.info("User logged in successfully: {}", request.getUsername());
        
        return LoginResponse.builder()
                .token(token)
                .tokenType("Bearer")
                .expiresIn(jwtTokenUtil.getExpirationTime())
                .user(userMapper.toDto(user))
                .build();
    }
    
    @Override
    public void logout(String token) {
        log.debug("User logout requested");
        // In a real application, you might want to blacklist the token
        // For now, we'll just log the logout event
        log.info("User logged out");
    }
    
    @Override
    public boolean validateToken(String token) {
        try {
            return jwtTokenUtil.validateToken(token);
        } catch (Exception e) {
            log.debug("Token validation failed: {}", e.getMessage());
            return false;
        }
    }
    
    @Override
    public String getUsernameFromToken(String token) {
        return jwtTokenUtil.getUsernameFromToken(token);
    }
}