# API 使用示例

## 认证接口

### 1. 用户登录
```bash
curl -X POST -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}' \
  http://localhost:8080/api/auth/login
```

**响应示例:**
```json
{
  "success": true,
  "message": "登录成功",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiJ9...",
    "tokenType": "Bearer",
    "expiresIn": 86400000,
    "user": {
      "id": 2,
      "username": "admin",
      "email": "admin@example.com",
      "firstName": "Admin",
      "lastName": "User",
      "role": "ADMIN",
      "status": "ACTIVE"
    }
  }
}
```

### 2. 用户退出
```bash
curl -X POST -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:8080/api/auth/logout
```

## 用户管理接口

### 1. 获取用户列表（分页）
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  "http://localhost:8080/api/users?page=0&size=10&sort=id&direction=desc"
```

### 2. 搜索用户
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  "http://localhost:8080/api/users?username=admin&role=ADMIN&status=ACTIVE"
```

### 3. 获取用户详情
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:8080/api/users/1
```

### 4. 创建用户
```bash
curl -X POST -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "username": "newuser",
    "password": "password123",
    "email": "newuser@example.com",
    "firstName": "New",
    "lastName": "User",
    "role": "USER"
  }' \
  http://localhost:8080/api/users
```

### 5. 更新用户
```bash
curl -X PUT -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "email": "updated@example.com",
    "firstName": "Updated",
    "lastName": "User"
  }' \
  http://localhost:8080/api/users/1
```

### 6. 删除用户（仅超级管理员）
```bash
curl -X DELETE -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:8080/api/users/1
```

### 7. 修改用户状态
```bash
curl -X PATCH -H "Authorization: Bearer YOUR_TOKEN" \
  "http://localhost:8080/api/users/1/status?status=INACTIVE"
```

### 8. 重置密码
```bash
curl -X PATCH -H "Authorization: Bearer YOUR_TOKEN" \
  "http://localhost:8080/api/users/1/password?newPassword=newpassword123"
```

## 系统管理接口

### 1. 获取系统信息
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:8080/api/system/info
```

**响应示例:**
```json
{
  "success": true,
  "data": {
    "name": "Admin Backend Management Platform",
    "version": "1.0.0",
    "description": "基于Spring Boot的后台管理系统",
    "serverTime": "2025-10-22T07:57:46.643686073",
    "javaVersion": "17.0.16",
    "osName": "Linux",
    "memory": {
      "totalMemory": 188743680,
      "freeMemory": 116749360,
      "maxMemory": 1035993088
    }
  }
}
```

### 2. 健康检查
```bash
curl http://localhost:8080/api/system/health
```

## 错误响应格式

所有 API 错误响应都遵循统一格式：

```json
{
  "success": false,
  "message": "错误消息",
  "data": null,
  "errorCode": "ERROR_CODE",
  "timestamp": "2025-10-22T07:57:46.643686073"
}
```

### 常见错误码

- `UNAUTHORIZED` - 未授权访问
- `ACCESS_DENIED` - 访问被拒绝
- `RESOURCE_NOT_FOUND` - 资源不存在
- `DUPLICATE_RESOURCE` - 资源重复
- `VALIDATION_FAILED` - 参数验证失败
- `INVALID_CREDENTIALS` - 用户名或密码错误

## 权限说明

### 角色权限级别
1. **SUPER_ADMIN** - 超级管理员，拥有所有权限
2. **ADMIN** - 管理员，可管理用户和查看系统信息
3. **USER** - 普通用户，只能查看和修改自己的信息
4. **GUEST** - 访客，只读权限

### 接口权限要求
- 认证接口：无需登录
- 用户管理：需要 ADMIN 或 SUPER_ADMIN 权限
- 用户删除：仅 SUPER_ADMIN
- 系统信息：需要 ADMIN 或 SUPER_ADMIN 权限
- 用户可以查看和修改自己的信息

## Swagger 文档

启动应用后，可以访问 Swagger UI 查看完整的 API 文档：
- URL: http://localhost:8080/api/swagger-ui.html