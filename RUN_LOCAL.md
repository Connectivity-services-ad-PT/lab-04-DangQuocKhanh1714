# RUN_LOCAL.md - Core Business API

## Yêu cầu hệ thống
- Docker Desktop hoặc Docker Engine (>= 20.10)
- Port 8000 không bị chiếm dụng
- (Optional) Node.js 20+ nếu chạy local không dùng Docker

## Cách 1: Chạy với Docker (khuyến nghị)

### Bước 1: Build Docker image
```bash
docker build -t fit4110/core-business:lab04 . 