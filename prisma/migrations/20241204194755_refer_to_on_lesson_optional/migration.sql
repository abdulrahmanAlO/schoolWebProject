-- DropForeignKey
ALTER TABLE `lesson` DROP FOREIGN KEY `Lesson_refer_to_id_fkey`;

-- DropForeignKey
ALTER TABLE `string_content` DROP FOREIGN KEY `description_content_id`;

-- DropForeignKey
ALTER TABLE `string_content` DROP FOREIGN KEY `example_content_id`;

-- DropForeignKey
ALTER TABLE `string_content` DROP FOREIGN KEY `header_content_id`;

-- DropForeignKey
ALTER TABLE `string_content` DROP FOREIGN KEY `topic_content_id`;

-- AlterTable
ALTER TABLE `lesson` MODIFY `refer_to_id` INTEGER NULL;

-- AddForeignKey
ALTER TABLE `Lesson` ADD CONSTRAINT `Lesson_refer_to_id_fkey` FOREIGN KEY (`refer_to_id`) REFERENCES `Lesson`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `example_content_id` FOREIGN KEY (`lesson_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `description_content_id` FOREIGN KEY (`lesson_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `topic_content_id` FOREIGN KEY (`lesson_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `header_content_id` FOREIGN KEY (`lesson_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
