CREATE TABLE public.teacher_materials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL DEFAULT '',
  summary text NOT NULL DEFAULT '',
  unit_slug text,
  published boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  blocks jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.teacher_materials TO authenticated;
GRANT ALL ON public.teacher_materials TO service_role;

ALTER TABLE public.teacher_materials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Students can view published materials"
ON public.teacher_materials FOR SELECT TO authenticated
USING (published = true);

CREATE POLICY "Teachers can view all materials"
ON public.teacher_materials FOR SELECT TO authenticated
USING (private.has_role(auth.uid(), 'guru'::public.app_role));

CREATE POLICY "Teachers can create materials"
ON public.teacher_materials FOR INSERT TO authenticated
WITH CHECK (private.has_role(auth.uid(), 'guru'::public.app_role) AND author_id = auth.uid());

CREATE POLICY "Teachers can update own materials"
ON public.teacher_materials FOR UPDATE TO authenticated
USING (private.has_role(auth.uid(), 'guru'::public.app_role) AND author_id = auth.uid())
WITH CHECK (private.has_role(auth.uid(), 'guru'::public.app_role) AND author_id = auth.uid());

CREATE POLICY "Teachers can delete own materials"
ON public.teacher_materials FOR DELETE TO authenticated
USING (private.has_role(auth.uid(), 'guru'::public.app_role) AND author_id = auth.uid());

CREATE TRIGGER update_teacher_materials_updated_at
BEFORE UPDATE ON public.teacher_materials
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();