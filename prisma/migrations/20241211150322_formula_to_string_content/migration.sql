/*
  Warnings:

  - You are about to drop the column `formula` on the `lesson` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[lesson_formula_id]` on the table `string_content` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE `lesson` DROP COLUMN `formula`;

-- AlterTable
ALTER TABLE `string_content` ADD COLUMN `lesson_formula_id` INTEGER NULL;

-- CreateIndex
CREATE UNIQUE INDEX `string_content_lesson_formula_id_key` ON `string_content`(`lesson_formula_id`);

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `string_content_lesson_formula_id_fkey` FOREIGN KEY (`lesson_formula_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
