-- CreateTable
CREATE TABLE "Ambassador" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "telegramId" TEXT,
    "twitterId" TEXT,
    "discordId" TEXT,
    "has_been_contacted" BOOLEAN NOT NULL DEFAULT false,
    "website" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6),
    "deleted_at" TIMESTAMPTZ(6),

    CONSTRAINT "Ambassador_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Ambassador_email_key" ON "Ambassador"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Ambassador_telegramId_key" ON "Ambassador"("telegramId");

-- CreateIndex
CREATE UNIQUE INDEX "Ambassador_twitterId_key" ON "Ambassador"("twitterId");

-- CreateIndex
CREATE UNIQUE INDEX "Ambassador_discordId_key" ON "Ambassador"("discordId");
