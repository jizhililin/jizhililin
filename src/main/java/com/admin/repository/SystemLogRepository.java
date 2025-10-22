package com.admin.repository;

import com.admin.entity.SystemLog;
import com.admin.enums.LogLevel;
import com.admin.enums.OperationType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface SystemLogRepository extends JpaRepository<SystemLog, Long> {
    
    List<SystemLog> findByModule(String module);
    
    List<SystemLog> findByOperation(OperationType operation);
    
    List<SystemLog> findByLevel(LogLevel level);
    
    @Query("SELECT s FROM SystemLog s WHERE s.createdAt BETWEEN :startTime AND :endTime")
    List<SystemLog> findByCreatedAtBetween(@Param("startTime") LocalDateTime startTime,
                                          @Param("endTime") LocalDateTime endTime);
    
    @Query("SELECT s FROM SystemLog s WHERE " +
           "(:module IS NULL OR s.module LIKE %:module%) AND " +
           "(:operation IS NULL OR s.operation = :operation) AND " +
           "(:level IS NULL OR s.level = :level) AND " +
           "(:startTime IS NULL OR s.createdAt >= :startTime) AND " +
           "(:endTime IS NULL OR s.createdAt <= :endTime)")
    Page<SystemLog> findLogsWithFilters(@Param("module") String module,
                                       @Param("operation") OperationType operation,
                                       @Param("level") LogLevel level,
                                       @Param("startTime") LocalDateTime startTime,
                                       @Param("endTime") LocalDateTime endTime,
                                       Pageable pageable);
}