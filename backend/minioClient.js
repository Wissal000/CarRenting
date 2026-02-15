import { Client } from "minio";

// Configure your MinIO client
export const minioClient = new Client({
  endPoint: "localhost",       // MinIO host
  port: 9000,                  // MinIO port
  useSSL: false,               // true if using HTTPS
  accessKey: "minioadmin",     // from your docker-compose env
  secretKey: "admin123",       // from your docker-compose env
});
