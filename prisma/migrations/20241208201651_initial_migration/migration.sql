-- CreateTable
CREATE TABLE `Grade` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `number` INTEGER NOT NULL,

    UNIQUE INDEX `Grade_number_key`(`number`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Subject` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `grade_id` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Category` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Lesson` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `subject_id` INTEGER NOT NULL,
    `refer_to_id` INTEGER NULL,
    `category_id` INTEGER NULL,
    `image_id` INTEGER NULL,
    `formula` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Image` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `src` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `alt` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Assignment` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `lesson_id` INTEGER NOT NULL,
    `solution` VARCHAR(191) NOT NULL,
    `op` ENUM('str_comp', 'part', 'split_decimal', 'chart') NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `string_content` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `en` VARCHAR(191) NOT NULL,
    `de` VARCHAR(191) NOT NULL,
    `assignment_id` INTEGER NULL,
    `lesson_example_id` INTEGER NULL,
    `lesson_description_id` INTEGER NULL,
    `lesson_topic_id` INTEGER NULL,
    `lesson_header_id` INTEGER NULL,
    `subject_id` INTEGER NULL,
    `category_id` INTEGER NULL,

    UNIQUE INDEX `string_content_assignment_id_key`(`assignment_id`),
    UNIQUE INDEX `string_content_lesson_example_id_key`(`lesson_example_id`),
    UNIQUE INDEX `string_content_lesson_description_id_key`(`lesson_description_id`),
    UNIQUE INDEX `string_content_lesson_topic_id_key`(`lesson_topic_id`),
    UNIQUE INDEX `string_content_lesson_header_id_key`(`lesson_header_id`),
    UNIQUE INDEX `string_content_subject_id_key`(`subject_id`),
    UNIQUE INDEX `string_content_category_id_key`(`category_id`),
    UNIQUE INDEX `string_content_subject_id_en_key`(`subject_id`, `en`),
    UNIQUE INDEX `string_content_subject_id_de_key`(`subject_id`, `de`),
    UNIQUE INDEX `string_content_lesson_header_id_de_key`(`lesson_header_id`, `de`),
    UNIQUE INDEX `string_content_lesson_header_id_en_key`(`lesson_header_id`, `en`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Subject` ADD CONSTRAINT `Subject_grade_id_fkey` FOREIGN KEY (`grade_id`) REFERENCES `Grade`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Lesson` ADD CONSTRAINT `Lesson_subject_id_fkey` FOREIGN KEY (`subject_id`) REFERENCES `Subject`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Lesson` ADD CONSTRAINT `Lesson_refer_to_id_fkey` FOREIGN KEY (`refer_to_id`) REFERENCES `Lesson`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Lesson` ADD CONSTRAINT `Lesson_category_id_fkey` FOREIGN KEY (`category_id`) REFERENCES `Category`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Lesson` ADD CONSTRAINT `Lesson_image_id_fkey` FOREIGN KEY (`image_id`) REFERENCES `Image`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Assignment` ADD CONSTRAINT `Assignment_lesson_id_fkey` FOREIGN KEY (`lesson_id`) REFERENCES `Lesson`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `string_content_assignment_id_fkey` FOREIGN KEY (`assignment_id`) REFERENCES `Assignment`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `string_content_lesson_example_id_fkey` FOREIGN KEY (`lesson_example_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `string_content_lesson_description_id_fkey` FOREIGN KEY (`lesson_description_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `string_content_lesson_topic_id_fkey` FOREIGN KEY (`lesson_topic_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `string_content_lesson_header_id_fkey` FOREIGN KEY (`lesson_header_id`) REFERENCES `Lesson`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `string_content_subject_id_fkey` FOREIGN KEY (`subject_id`) REFERENCES `Subject`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `string_content` ADD CONSTRAINT `string_content_category_id_fkey` FOREIGN KEY (`category_id`) REFERENCES `Category`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
