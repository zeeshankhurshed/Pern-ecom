/*
  Warnings:

  - You are about to drop the column `categoryId` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the `Category` table. If the table is not empty, all the data it contains will be lost.
  - Changed the type of `paymentType` on the `Order` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "public"."PaymentType" AS ENUM ('Cash', 'Card', 'Online');

-- DropForeignKey
ALTER TABLE "public"."Product" DROP CONSTRAINT "Product_categoryId_fkey";

-- AlterTable
ALTER TABLE "public"."Order" DROP COLUMN "paymentType",
ADD COLUMN     "paymentType" "public"."PaymentType" NOT NULL;

-- AlterTable
ALTER TABLE "public"."Product" DROP COLUMN "categoryId";

-- AlterTable
ALTER TABLE "public"."User" ALTER COLUMN "role" SET DEFAULT 'user';

-- DropTable
DROP TABLE "public"."Category";
