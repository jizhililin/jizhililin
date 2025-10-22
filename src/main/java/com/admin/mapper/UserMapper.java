package com.admin.mapper;

import com.admin.dto.CreateUserRequest;
import com.admin.dto.UpdateUserRequest;
import com.admin.dto.UserDto;
import com.admin.entity.User;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", 
        nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE,
        unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface UserMapper {
    
    UserDto toDto(User user);
    
    User toEntity(CreateUserRequest request);
    
    void updateEntityFromDto(UpdateUserRequest dto, @MappingTarget User entity);
}