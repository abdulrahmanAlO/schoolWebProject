/*
  Warnings:

  - You are about to drop the column `class_id` on the `string_content` table. All the data in the column will be lost.
  - You are about to drop the column `class_id` on the `subject` table. All the data in the column will be lost.
  - You are about to drop the `class` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[category_id]` on the table `string_content` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `grade_id` to the `Subject` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `string_content` DROP FOREIGN KEY `description_content_id`;

-- DropForeignKey
ALTER TABLE `string_content` DROP FOREIGN KEY `example_content_id`;

-- DropForeignKey
ALTER TABLE `string_content` DROP FOREIGN KEY `header_content_id`;

-- DropForeignKey
ALTER TABLE `string_content` DROP FOREIGN KEY `string_content_class_id_fkey`;

-- DropForeignKey
ALTER TABLE `string_content` DROP FOREIGN KEY `topic_content_id`;

-- DropForeignKey
ALTER TABLE `subject` DROP FOREIGN KEY `Subject_class_id_fkey`;

-- DropIndex
DROP INDEX `string_content_class_id_key` ON `string_content`;

-- AlterTable
ALTER TABLE `lesson` ADD COLUMN `category_id` INTEGER NULL;

-- AlterTable
ALTER TABLE `string_content` DROP COLUMN `class_id`,
    ADD COLUMN `category_id` INTEGER NULL;

-- AlterTable
ALTER TABLE `subject` DROP COLUMN `class_id`,
    ADD COLUMN `grade_id` INTEGER NOT NULL;

-- DropTable
DROP TABLE `class`;

-- CreateTable
CREATE TABLE `Grade` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `number` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Category` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE UNIQUE INDEX `string_content_category_id_key` ON `string_content`(`category_id`);

-- AddForeignKey
ALTER TABLE `Subject` ADD CONSTRAINT `Subject_grade_id_fkey` FOREIGN KEY (`grade_id`) REFERENCES `Grade`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Lesson` ADD CONSTRAINT `Lesson_category_id_fkey` FOREIGN KEY (`category_id`) REFERENCES `Category`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `example_content_id` FOREIGN KEY (`lesson_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `description_content_id` FOREIGN KEY (`lesson_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `topic_content_id` FOREIGN KEY (`lesson_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `header_content_id` FOREIGN KEY (`lesson_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `string_content_category_id_fkey` FOREIGN KEY (`category_id`) REFERENCES `Category`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
