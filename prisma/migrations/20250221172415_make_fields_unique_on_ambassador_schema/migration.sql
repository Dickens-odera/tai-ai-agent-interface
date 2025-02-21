/*
  Warnings:

  - A unique constraint covering the columns `[email]` on the table `Ambassador` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[telegramId]` on the table `Ambassador` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[twitterId]` on the table `Ambassador` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[discordId]` on the table `Ambassador` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Ambassador_email_key" ON "Ambassador"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Ambassador_telegramId_key" ON "Ambassador"("telegramId");

-- CreateIndex
CREATE UNIQUE INDEX "Ambassador_twitterId_key" ON "Ambassador"("twitterId");

-- CreateIndex
CREATE UNIQUE INDEX "Ambassador_discordId_key" ON "Ambassador"("discordId");
