/*
  Warnings:

  - You are about to drop the column `position` on the `user` table. All the data in the column will be lost.
  - Added the required column `salary` to the `user` table without a default value. This is not possible if the table is not empty.
  - Added the required column `wage` to the `user` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "user" DROP COLUMN "position",
ADD COLUMN     "salary" TEXT NOT NULL,
ADD COLUMN     "wage" TEXT NOT NULL;
