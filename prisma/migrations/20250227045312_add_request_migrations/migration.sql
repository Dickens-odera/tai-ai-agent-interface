-- CreateEnum
CREATE TYPE "ApiRequestStatus" AS ENUM ('CREATED', 'PENDING', 'SUCCESS', 'FAILED');

-- CreateEnum
CREATE TYPE "ApiRequestMethod" AS ENUM ('GET', 'POST', 'PUT', 'PATCH', 'DELETE');

-- CreateTable
CREATE TABLE "ApiRequest" (
    "id" TEXT NOT NULL,
    "api_key_id" TEXT,
    "request_timestamp" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status_code" INTEGER NOT NULL,
    "method" TEXT,
    "endpoint" TEXT,
    "client_ip" TEXT,
    "error_message" TEXT,
    "response_time_ms" INTEGER,

    CONSTRAINT "ApiRequest_pkey" PRIMARY KEY ("id")
);
