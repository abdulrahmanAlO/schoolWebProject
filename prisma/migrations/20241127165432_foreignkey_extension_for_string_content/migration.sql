/*
  Warnings:

  - You are about to drop the column `description_id` on the `lesson` table. All the data in the column will be lost.
  - You are about to drop the column `example_id` on the `lesson` table. All the data in the column will be lost.
  - You are about to drop the column `header_id` on the `lesson` table. All the data in the column will be lost.
  - You are about to drop the column `topic_id` on the `lesson` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[assignment_id]` on the table `string_content` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[lesson_id]` on the table `string_content` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE `assignment` DROP FOREIGN KEY `Assignment_text_id_fkey`;

-- DropForeignKey
ALTER TABLE `lesson` DROP FOREIGN KEY `Lesson_description_id_fkey`;

-- DropForeignKey
ALTER TABLE `lesson` DROP FOREIGN KEY `Lesson_example_id_fkey`;

-- DropForeignKey
ALTER TABLE `lesson` DROP FOREIGN KEY `Lesson_header_id_fkey`;

-- DropForeignKey
ALTER TABLE `lesson` DROP FOREIGN KEY `Lesson_topic_id_fkey`;

-- DropForeignKey
ALTER TABLE `solution` DROP FOREIGN KEY `Solution_assignment_id_fkey`;

-- AlterTable
ALTER TABLE `assignment` MODIFY `text_id` INTEGER NULL;

-- AlterTable
ALTER TABLE `lesson` DROP COLUMN `description_id`,
    DROP COLUMN `example_id`,
    DROP COLUMN `header_id`,
    DROP COLUMN `topic_id`;

-- AlterTable
ALTER TABLE `string_content` ADD COLUMN `assignment_id` INTEGER NULL,
    ADD COLUMN `lesson_id` INTEGER NULL;

-- CreateIndex
CREATE UNIQUE INDEX `string_content_assignment_id_key` ON `string_content`(`assignment_id`);

-- CreateIndex
CREATE UNIQUE INDEX `string_content_lesson_id_key` ON `string_content`(`lesson_id`);

-- AddForeignKey
ALTER TABLE `Solution` ADD CONSTRAINT `Solution_assignment_id_fkey` FOREIGN KEY (`assignment_id`) REFERENCES `Assignment`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `string_content_assignment_id_fkey` FOREIGN KEY (`assignment_id`) REFERENCES `Assignment`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `example_content_id` FOREIGN KEY (`lesson_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `description_content_id` FOREIGN KEY (`lesson_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `topic_content_id` FOREIGN KEY (`lesson_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `header_content_id` FOREIGN KEY (`lesson_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
