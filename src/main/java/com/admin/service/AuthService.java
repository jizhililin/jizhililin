package com.admin.service;

import com.admin.dto.LoginRequest;
import com.admin.dto.LoginResponse;

public interface AuthService {
    
    LoginResponse login(LoginRequest request);
    
    void logout(String token);
    
    boolean validateToken(String token);
    
    String getUsernameFromToken(String token);
}