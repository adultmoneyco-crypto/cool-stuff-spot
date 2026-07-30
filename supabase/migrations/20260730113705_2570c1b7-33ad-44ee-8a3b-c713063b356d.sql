CREATE POLICY "Admins can upload review photos"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'review-photos' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete review photo files"
ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'review-photos' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can view review photo files"
ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'review-photos' AND public.has_role(auth.uid(), 'admin'));