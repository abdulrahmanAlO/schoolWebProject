/*
  Warnings:

  - You are about to drop the column `name` on the `class` table. All the data in the column will be lost.
  - You are about to drop the `solution` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[class_id]` on the table `string_content` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `solution` to the `Assignment` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `solution` DROP FOREIGN KEY `Solution_assignment_id_fkey`;

-- DropForeignKey
ALTER TABLE `string_content` DROP FOREIGN KEY `description_content_id`;

-- DropForeignKey
ALTER TABLE `string_content` DROP FOREIGN KEY `example_content_id`;

-- DropForeignKey
ALTER TABLE `string_content` DROP FOREIGN KEY `header_content_id`;

-- DropForeignKey
ALTER TABLE `string_content` DROP FOREIGN KEY `topic_content_id`;

-- DropIndex
DROP INDEX `Class_name_key` ON `class`;

-- AlterTable
ALTER TABLE `assignment` ADD COLUMN `solution` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `class` DROP COLUMN `name`;

-- AlterTable
ALTER TABLE `string_content` ADD COLUMN `class_id` INTEGER NULL;

-- DropTable
DROP TABLE `solution`;

-- CreateIndex
CREATE UNIQUE INDEX `string_content_class_id_key` ON `string_content`(`class_id`);

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `example_content_id` FOREIGN KEY (`lesson_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `description_content_id` FOREIGN KEY (`lesson_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `topic_content_id` FOREIGN KEY (`lesson_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `header_content_id` FOREIGN KEY (`lesson_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `string_content_class_id_fkey` FOREIGN KEY (`class_id`) REFERENCES `Class`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
