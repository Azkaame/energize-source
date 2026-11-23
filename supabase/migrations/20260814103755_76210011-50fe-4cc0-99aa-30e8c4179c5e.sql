-- Guru dapat melihat progres semua murid
CREATE POLICY "Teachers can view all progress"
ON public.user_progress
FOR SELECT
TO authenticated
USING (private.has_role(auth.uid(), 'guru'::public.app_role));

-- Tabel penilaian guru untuk jawaban uraian
CREATE TABLE public.essay_grades (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  item_key text NOT NULL,
  score integer NOT NULL DEFAULT 0,
  feedback text NOT NULL DEFAULT '',
  graded_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (student_id, item_key)
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.essay_grades TO authenticated;
GRANT ALL ON public.essay_grades TO service_role;

ALTER TABLE public.essay_grades ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Students can view their own grades"
ON public.essay_grades
FOR SELECT
TO authenticated
USING (auth.uid() = student_id);

CREATE POLICY "Teachers can view all grades"
ON public.essay_grades
FOR SELECT
TO authenticated
USING (private.has_role(auth.uid(), 'guru'::public.app_role));

CREATE POLICY "Teachers can insert grades"
ON public.essay_grades
FOR INSERT
TO authenticated
WITH CHECK (private.has_role(auth.uid(), 'guru'::public.app_role) AND graded_by = auth.uid());

CREATE POLICY "Teachers can update grades"
ON public.essay_grades
FOR UPDATE
TO authenticated
USING (private.has_role(auth.uid(), 'guru'::public.app_role))
WITH CHECK (private.has_role(auth.uid(), 'guru'::public.app_role));

CREATE TRIGGER update_essay_grades_updated_at
BEFORE UPDATE ON public.essay_grades
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Validasi rentang nilai 0-100
ALTER TABLE public.essay_grades ADD CONSTRAINT essay_grades_score_range CHECK (score >= 0 AND score <= 100);