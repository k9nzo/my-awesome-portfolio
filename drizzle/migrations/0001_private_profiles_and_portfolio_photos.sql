DROP POLICY IF EXISTS "Profiles are viewable by everyone" ON public.profiles;
CREATE POLICY "Users read their own full profile" ON public.profiles FOR SELECT TO authenticated USING (id = (SELECT auth.uid()));
REVOKE SELECT ON public.profiles FROM anon;
GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;

CREATE OR REPLACE FUNCTION public.get_marketplace_names(profile_ids uuid[])
RETURNS TABLE(id uuid, display_name text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
 SELECT p.id, p.display_name FROM public.profiles p
 WHERE p.id = ANY(profile_ids)
 AND (
   p.id = auth.uid()
   OR EXISTS (SELECT 1 FROM public.listings l WHERE l.user_id = p.id AND l.status = 'active')
   OR EXISTS (SELECT 1 FROM public.conversations c WHERE
     (c.buyer_id = auth.uid() AND c.seller_id = p.id)
     OR (c.seller_id = auth.uid() AND c.buyer_id = p.id))
 );
$$;
REVOKE ALL ON FUNCTION public.get_marketplace_names(uuid[]) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_marketplace_names(uuid[]) TO anon, authenticated, service_role;

DROP POLICY IF EXISTS "Read website photos" ON storage.objects;
CREATE POLICY "Owner reads stored portfolio photos" ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'portfolio-photos' AND public.is_portfolio_owner() AND owner_id = (SELECT auth.uid()::text));