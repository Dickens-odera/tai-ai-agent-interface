-- CreateTable
CREATE TABLE "Ambassador" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "telegramId" TEXT,
    "twitterId" TEXT,
    "discordId" TEXT,
    "website" TEXT,

    CONSTRAINT "Ambassador_pkey" PRIMARY KEY ("id")
);
