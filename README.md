# Admin Backend Management Platform

基于 Spring Boot 3 开发的现代化后台管理系统，提供完整的用户管理、权限控制、系统监控等功能。

## 🚀 技术栈

- **框架**: Spring Boot 3.2.0
- **安全**: Spring Security + JWT
- **数据库**: Spring Data JPA + H2/MySQL
- **文档**: SpringDoc OpenAPI (Swagger)
- **工具**: Lombok, MapStruct
- **监控**: Spring Boot Actuator

## ✨ 主要功能

### 🔐 认证授权
- JWT Token 认证
- 基于角色的权限控制 (RBAC)
- 支持多种用户角色: SUPER_ADMIN, ADMIN, USER, GUEST

### 👥 用户管理
- 用户 CRUD 操作
- 用户状态管理 (活跃/锁定/过期等)
- 密码重置
- 用户搜索和分页

### 📊 系统监控
- 系统信息查询
- 健康检查接口
- 内存使用监控

### 📝 日志管理
- 系统操作日志记录
- 日志分级管理
- 操作审计追踪

## 🛠️ 快速开始

### 环境要求
- JDK 17+
- Maven 3.6+

### 运行步骤

1. **克隆项目**
```bash
git clone <repository-url>
cd admin-backend
```

2. **编译项目**
```bash
mvn clean compile
```

3. **运行应用**
```bash
mvn spring-boot:run
```

4. **访问应用**
- 应用地址: http://localhost:8080/api
- Swagger 文档: http://localhost:8080/api/swagger-ui.html
- H2 控制台: http://localhost:8080/api/h2-console

### 默认账户

系统启动后会自动创建以下测试账户:

| 用户名 | 密码 | 角色 |
|--------|------|------|
| superadmin | admin123 | SUPER_ADMIN |
| admin | admin123 | ADMIN |
| user | user123 | USER |

## 📋 API 接口

### 认证接口
- `POST /auth/login` - 用户登录
- `POST /auth/logout` - 用户退出

### 用户管理接口
- `GET /users` - 获取用户列表 (分页/搜索)
- `GET /users/{id}` - 获取用户详情
- `POST /users` - 创建用户
- `PUT /users/{id}` - 更新用户
- `DELETE /users/{id}` - 删除用户
- `PATCH /users/{id}/status` - 修改用户状态
- `PATCH /users/{id}/password` - 重置密码

### 系统管理接口
- `GET /system/info` - 获取系统信息
- `GET /system/health` - 健康检查

## 🔧 配置说明

### 数据库配置
默认使用 H2 内存数据库，如需使用 MySQL，请修改 `application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/admin_db
    username: your_username
    password: your_password
    driver-class-name: com.mysql.cj.jdbc.Driver
```

### JWT 配置
```yaml
jwt:
  secret: your_secret_key
  expiration: 86400000  # 24小时
```

## 📁 项目结构

```
src/main/java/com/admin/
├── config/          # 配置类
├── controller/      # 控制器
├── dto/            # 数据传输对象
├── entity/         # 实体类
├── enums/          # 枚举类
├── exception/      # 异常处理
├── mapper/         # 对象映射
├── repository/     # 数据访问层
├── security/       # 安全配置
├── service/        # 业务逻辑层
└── util/           # 工具类
```

## 🔒 权限说明

### 角色权限
- **SUPER_ADMIN**: 系统超级管理员，拥有所有权限
- **ADMIN**: 普通管理员，可管理用户和查看系统信息
- **USER**: 普通用户，只能查看和修改自己的信息
- **GUEST**: 访客用户，只读权限

### 接口权限控制
使用 `@PreAuthorize` 注解进行方法级权限控制，支持复杂的权限表达式。

## 🐛 问题反馈

如果您在使用过程中遇到问题，请通过以下方式反馈:
- 创建 Issue
- 发送邮件至: support@example.com

## 📄 许可证

本项目采用 MIT 许可证，详情请查看 LICENSE 文件。