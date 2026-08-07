/*
  Warnings:

  - You are about to drop the column `token` on the `user` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[code]` on the table `user` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "user_token_key";

-- AlterTable
ALTER TABLE "user" DROP COLUMN "token",
ADD COLUMN     "code" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "user_code_key" ON "user"("code");
