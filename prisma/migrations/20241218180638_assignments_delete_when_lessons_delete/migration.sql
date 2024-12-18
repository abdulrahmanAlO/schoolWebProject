-- DropForeignKey
ALTER TABLE `assignment` DROP FOREIGN KEY `Assignment_lesson_id_fkey`;

-- AddForeignKey
ALTER TABLE `Assignment` ADD CONSTRAINT `Assignment_lesson_id_fkey` FOREIGN KEY (`lesson_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
