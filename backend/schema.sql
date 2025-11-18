-- Database Schema for onl
-- Generated from catalog-based blueprint
-- Database: postgres

-- Table: courses
CREATE TABLE courses (
  id UUID PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  slug VARCHAR(255) NOT NULL UNIQUE,
  instructor_id UUID NOT NULL,
  category_id UUID,
  level VARCHAR(255) NOT NULL DEFAULT 'beginner',
  price VARCHAR(255) NOT NULL DEFAULT 0,
  thumbnail_url VARCHAR(255),
  preview_video_url VARCHAR(255),
  duration_minutes INTEGER,
  language VARCHAR(255) NOT NULL DEFAULT 'en',
  is_published BOOLEAN NOT NULL DEFAULT false,
  enrollment_count INTEGER NOT NULL DEFAULT 0,
  rating VARCHAR(255),
  published_at TIMESTAMP,
  created_at TIMESTAMP NOT NULL,
  updated_at TIMESTAMP NOT NULL
);

CREATE UNIQUE INDEX idx_courses_slug ON courses(slug);
CREATE INDEX idx_courses_instructor_id ON courses(instructor_id);
CREATE INDEX idx_courses_category_id ON courses(category_id);
CREATE INDEX idx_courses_is_published ON courses(is_published);
CREATE INDEX idx_courses_level ON courses(level);

-- Table: categories
CREATE TABLE categories (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  description TEXT,
  icon VARCHAR(255),
  parent_id UUID,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL,
  updated_at TIMESTAMP NOT NULL
);

CREATE UNIQUE INDEX idx_categories_slug ON categories(slug);
CREATE INDEX idx_categories_parent_id ON categories(parent_id);

-- Table: course_modules
CREATE TABLE course_modules (
  id UUID PRIMARY KEY,
  course_id UUID NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  display_order INTEGER NOT NULL,
  created_at TIMESTAMP NOT NULL,
  updated_at TIMESTAMP NOT NULL
);

CREATE INDEX idx_course_modules_course_id ON course_modules(course_id);
CREATE INDEX idx_course_modules_course_id_display_order ON course_modules(course_id, display_order);

-- Table: lessons
CREATE TABLE lessons (
  id UUID PRIMARY KEY,
  module_id UUID NOT NULL,
  title VARCHAR(255) NOT NULL,
  content TEXT,
  type VARCHAR(255) NOT NULL DEFAULT 'video',
  video_url VARCHAR(255),
  duration_minutes INTEGER,
  attachments JSONB,
  display_order INTEGER NOT NULL,
  is_preview BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP NOT NULL,
  updated_at TIMESTAMP NOT NULL
);

CREATE INDEX idx_lessons_module_id ON lessons(module_id);
CREATE INDEX idx_lessons_module_id_display_order ON lessons(module_id, display_order);
CREATE INDEX idx_lessons_type ON lessons(type);

-- Table: enrollments
CREATE TABLE enrollments (
  id UUID PRIMARY KEY,
  course_id UUID NOT NULL,
  student_id UUID NOT NULL,
  status VARCHAR(255) NOT NULL DEFAULT 'active',
  progress_percentage INTEGER NOT NULL DEFAULT 0,
  enrolled_at TIMESTAMP NOT NULL,
  completed_at TIMESTAMP,
  expires_at TIMESTAMP,
  created_at TIMESTAMP NOT NULL,
  updated_at TIMESTAMP NOT NULL
);

CREATE INDEX idx_enrollments_course_id ON enrollments(course_id);
CREATE INDEX idx_enrollments_student_id ON enrollments(student_id);
CREATE UNIQUE INDEX idx_enrollments_course_id_student_id ON enrollments(course_id, student_id);
CREATE INDEX idx_enrollments_status ON enrollments(status);

-- Table: lesson_progress
CREATE TABLE lesson_progress (
  id UUID PRIMARY KEY,
  lesson_id UUID NOT NULL,
  student_id UUID NOT NULL,
  is_completed BOOLEAN NOT NULL DEFAULT false,
  watch_time_seconds INTEGER NOT NULL DEFAULT 0,
  completed_at TIMESTAMP,
  created_at TIMESTAMP NOT NULL,
  updated_at TIMESTAMP NOT NULL
);

CREATE INDEX idx_lesson_progress_lesson_id ON lesson_progress(lesson_id);
CREATE INDEX idx_lesson_progress_student_id ON lesson_progress(student_id);
CREATE UNIQUE INDEX idx_lesson_progress_lesson_id_student_id ON lesson_progress(lesson_id, student_id);

-- Table: quizzes
CREATE TABLE quizzes (
  id UUID PRIMARY KEY,
  module_id UUID NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  passing_score INTEGER NOT NULL DEFAULT 70,
  time_limit_minutes INTEGER,
  questions JSONB NOT NULL,
  display_order INTEGER NOT NULL,
  created_at TIMESTAMP NOT NULL,
  updated_at TIMESTAMP NOT NULL
);

CREATE INDEX idx_quizzes_module_id ON quizzes(module_id);

-- Table: quiz_attempts
CREATE TABLE quiz_attempts (
  id UUID PRIMARY KEY,
  quiz_id UUID NOT NULL,
  student_id UUID NOT NULL,
  score INTEGER NOT NULL,
  answers JSONB NOT NULL,
  is_passed BOOLEAN NOT NULL DEFAULT false,
  started_at TIMESTAMP NOT NULL,
  completed_at TIMESTAMP,
  created_at TIMESTAMP NOT NULL
);

CREATE INDEX idx_quiz_attempts_quiz_id ON quiz_attempts(quiz_id);
CREATE INDEX idx_quiz_attempts_student_id ON quiz_attempts(student_id);
CREATE INDEX idx_quiz_attempts_quiz_id_student_id ON quiz_attempts(quiz_id, student_id);

-- Foreign Key Constraints
-- Foreign keys for courses
ALTER TABLE courses ADD CONSTRAINT fk_courses_category_id FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE;

-- Foreign keys for categories
ALTER TABLE categories ADD CONSTRAINT fk_categories_parent_id FOREIGN KEY (parent_id) REFERENCES categories(id) ON DELETE CASCADE;

-- Foreign keys for course_modules
ALTER TABLE course_modules ADD CONSTRAINT fk_course_modules_course_id FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE;

-- Foreign keys for lessons
ALTER TABLE lessons ADD CONSTRAINT fk_lessons_module_id FOREIGN KEY (module_id) REFERENCES course_modules(id) ON DELETE CASCADE;

-- Foreign keys for enrollments
ALTER TABLE enrollments ADD CONSTRAINT fk_enrollments_course_id FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE;

-- Foreign keys for lesson_progress
ALTER TABLE lesson_progress ADD CONSTRAINT fk_lesson_progress_lesson_id FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE;

-- Foreign keys for quizzes
ALTER TABLE quizzes ADD CONSTRAINT fk_quizzes_module_id FOREIGN KEY (module_id) REFERENCES course_modules(id) ON DELETE CASCADE;

-- Foreign keys for quiz_attempts
ALTER TABLE quiz_attempts ADD CONSTRAINT fk_quiz_attempts_quiz_id FOREIGN KEY (quiz_id) REFERENCES quizzes(id) ON DELETE CASCADE;

