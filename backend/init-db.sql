-- Auto-generated database initialization script
-- Created for onl
--
-- To initialize the database, run:
--   createdb 4c18fd2f_ae24_4742_aa49_62bd1c4f4427
--   psql -d 4c18fd2f_ae24_4742_aa49_62bd1c4f4427 -f init-db.sql
--
-- Or use the npm script:
--   DB_NAME=4c18fd2f_ae24_4742_aa49_62bd1c4f4427 npm run db:init
--

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS "courses" (
  "id" UUID PRIMARY KEY NOT NULL,
  "title" VARCHAR(255) NOT NULL,
  "description" TEXT,
  "slug" VARCHAR(255) NOT NULL UNIQUE,
  "instructor_id" UUID NOT NULL,
  "category_id" UUID,
  "level" VARCHAR(255) NOT NULL DEFAULT 'beginner',
  "price" VARCHAR(255) NOT NULL DEFAULT 0,
  "thumbnail_url" VARCHAR(255),
  "preview_video_url" VARCHAR(255),
  "duration_minutes" INTEGER,
  "language" VARCHAR(255) NOT NULL DEFAULT 'en',
  "is_published" BOOLEAN NOT NULL DEFAULT false,
  "enrollment_count" INTEGER NOT NULL DEFAULT 0,
  "rating" VARCHAR(255),
  "published_at" TIMESTAMP,
  "created_at" TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  "updated_at" TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS "categories" (
  "id" UUID PRIMARY KEY NOT NULL,
  "name" VARCHAR(255) NOT NULL,
  "slug" VARCHAR(255) NOT NULL UNIQUE,
  "description" TEXT,
  "icon" VARCHAR(255),
  "parent_id" UUID,
  "display_order" INTEGER NOT NULL DEFAULT 0,
  "created_at" TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  "updated_at" TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS "course_modules" (
  "id" UUID PRIMARY KEY NOT NULL,
  "course_id" UUID NOT NULL,
  "title" VARCHAR(255) NOT NULL,
  "description" TEXT,
  "display_order" INTEGER NOT NULL,
  "created_at" TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  "updated_at" TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS "lessons" (
  "id" UUID PRIMARY KEY NOT NULL,
  "module_id" UUID NOT NULL,
  "title" VARCHAR(255) NOT NULL,
  "content" TEXT,
  "type" VARCHAR(255) NOT NULL DEFAULT 'video',
  "video_url" VARCHAR(255),
  "duration_minutes" INTEGER,
  "attachments" JSONB,
  "display_order" INTEGER NOT NULL,
  "is_preview" BOOLEAN NOT NULL DEFAULT false,
  "created_at" TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  "updated_at" TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS "enrollments" (
  "id" UUID PRIMARY KEY NOT NULL,
  "course_id" UUID NOT NULL,
  "student_id" UUID NOT NULL,
  "status" VARCHAR(255) NOT NULL DEFAULT 'active',
  "progress_percentage" INTEGER NOT NULL DEFAULT 0,
  "enrolled_at" TIMESTAMP NOT NULL,
  "completed_at" TIMESTAMP,
  "expires_at" TIMESTAMP,
  "created_at" TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  "updated_at" TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS "lesson_progress" (
  "id" UUID PRIMARY KEY NOT NULL,
  "lesson_id" UUID NOT NULL,
  "student_id" UUID NOT NULL,
  "is_completed" BOOLEAN NOT NULL DEFAULT false,
  "watch_time_seconds" INTEGER NOT NULL DEFAULT 0,
  "completed_at" TIMESTAMP,
  "created_at" TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  "updated_at" TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS "quizzes" (
  "id" UUID PRIMARY KEY NOT NULL,
  "module_id" UUID NOT NULL,
  "title" VARCHAR(255) NOT NULL,
  "description" TEXT,
  "passing_score" INTEGER NOT NULL DEFAULT 70,
  "time_limit_minutes" INTEGER,
  "questions" JSONB NOT NULL,
  "display_order" INTEGER NOT NULL,
  "created_at" TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  "updated_at" TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS "quiz_attempts" (
  "id" UUID PRIMARY KEY NOT NULL,
  "quiz_id" UUID NOT NULL,
  "student_id" UUID NOT NULL,
  "score" INTEGER NOT NULL,
  "answers" JSONB NOT NULL,
  "is_passed" BOOLEAN NOT NULL DEFAULT false,
  "started_at" TIMESTAMP NOT NULL,
  "completed_at" TIMESTAMP,
  "created_at" TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE "courses" ADD CONSTRAINT "fk_courses_category_id" FOREIGN KEY ("category_id") REFERENCES "categories"(id) ON DELETE CASCADE;
ALTER TABLE "categories" ADD CONSTRAINT "fk_categories_parent_id" FOREIGN KEY ("parent_id") REFERENCES "categories"(id) ON DELETE CASCADE;
ALTER TABLE "course_modules" ADD CONSTRAINT "fk_course_modules_course_id" FOREIGN KEY ("course_id") REFERENCES "courses"(id) ON DELETE CASCADE;
ALTER TABLE "lessons" ADD CONSTRAINT "fk_lessons_module_id" FOREIGN KEY ("module_id") REFERENCES "course_modules"(id) ON DELETE CASCADE;
ALTER TABLE "enrollments" ADD CONSTRAINT "fk_enrollments_course_id" FOREIGN KEY ("course_id") REFERENCES "courses"(id) ON DELETE CASCADE;
ALTER TABLE "lesson_progress" ADD CONSTRAINT "fk_lesson_progress_lesson_id" FOREIGN KEY ("lesson_id") REFERENCES "lessons"(id) ON DELETE CASCADE;
ALTER TABLE "quizzes" ADD CONSTRAINT "fk_quizzes_module_id" FOREIGN KEY ("module_id") REFERENCES "course_modules"(id) ON DELETE CASCADE;
ALTER TABLE "quiz_attempts" ADD CONSTRAINT "fk_quiz_attempts_quiz_id" FOREIGN KEY ("quiz_id") REFERENCES "quizzes"(id) ON DELETE CASCADE;

CREATE INDEX IF NOT EXISTS "idx_courses_created_at" ON "courses"("created_at");
CREATE INDEX IF NOT EXISTS "idx_categories_created_at" ON "categories"("created_at");
CREATE INDEX IF NOT EXISTS "idx_course_modules_created_at" ON "course_modules"("created_at");
CREATE INDEX IF NOT EXISTS "idx_lessons_created_at" ON "lessons"("created_at");
CREATE INDEX IF NOT EXISTS "idx_enrollments_created_at" ON "enrollments"("created_at");
CREATE INDEX IF NOT EXISTS "idx_enrollments_status" ON "enrollments"("status");
CREATE INDEX IF NOT EXISTS "idx_lesson_progress_created_at" ON "lesson_progress"("created_at");
CREATE INDEX IF NOT EXISTS "idx_quizzes_created_at" ON "quizzes"("created_at");
CREATE INDEX IF NOT EXISTS "idx_quiz_attempts_created_at" ON "quiz_attempts"("created_at");

