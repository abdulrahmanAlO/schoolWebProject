/*
  Warnings:

  - You are about to drop the column `text_id` on the `assignment` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[subject_id]` on the table `string_content` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `subject_id` to the `Lesson` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `string_content` DROP FOREIGN KEY `description_content_id`;

-- DropForeignKey
ALTER TABLE `string_content` DROP FOREIGN KEY `example_content_id`;

-- DropForeignKey
ALTER TABLE `string_content` DROP FOREIGN KEY `header_content_id`;

-- DropForeignKey
ALTER TABLE `string_content` DROP FOREIGN KEY `topic_content_id`;

-- DropIndex
DROP INDEX `Assignment_text_id_fkey` ON `assignment`;

-- AlterTable
ALTER TABLE `assignment` DROP COLUMN `text_id`;

-- AlterTable
ALTER TABLE `lesson` ADD COLUMN `subject_id` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `string_content` ADD COLUMN `subject_id` INTEGER NULL;

-- CreateTable
CREATE TABLE `Subject` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE UNIQUE INDEX `string_content_subject_id_key` ON `string_content`(`subject_id`);

-- AddForeignKey
ALTER TABLE `Lesson` ADD CONSTRAINT `Lesson_subject_id_fkey` FOREIGN KEY (`subject_id`) REFERENCES `Subject`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `example_content_id` FOREIGN KEY (`lesson_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `description_content_id` FOREIGN KEY (`lesson_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `topic_content_id` FOREIGN KEY (`lesson_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `header_content_id` FOREIGN KEY (`lesson_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `string_content_subject_id_fkey` FOREIGN KEY (`subject_id`) REFERENCES `Subject`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
