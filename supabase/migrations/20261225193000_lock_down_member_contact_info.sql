-- Lock down member contact info.
--
-- Before: the "Users view own profile" policy used USING (true), so any
-- signed-in account (and email sign-up is open) could read every member's
-- full name, email and phone number. Members may include athletes who are
-- minors, so this exposure has to go before the App Store launch.
--
-- After:
--   * A member can read only their own profile row.
--   * Officers with roster permission (and admins, via has_roster_permission)
--     can read all profiles, as the admin tools need.
--   * Other members can look up a display name only for people who are
--     offering a ride, through get_driver_names(). No email or phone.

DROP POLICY IF EXISTS "Users view own profile" ON public.profiles;

CREATE POLICY "Users view own profile"
  ON public.profiles FOR SELECT TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Roster managers view profiles"
  ON public.profiles FOR SELECT TO authenticated
  USING (public.has_roster_permission(auth.uid()));

-- Names of drivers with an active ride, for the rides screens.
CREATE OR REPLACE FUNCTION public.get_driver_names(_user_ids uuid[])
RETURNS TABLE (user_id uuid, full_name text)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT p.user_id, p.full_name
  FROM public.profiles p
  WHERE auth.uid() IS NOT NULL
    AND p.user_id = ANY(_user_ids)
    AND EXISTS (
      SELECT 1 FROM public.event_rides r
      WHERE r.driver_user_id = p.user_id
        AND r.status <> 'cancelled'
    );
$$;

REVOKE EXECUTE ON FUNCTION public.get_driver_names(uuid[]) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_driver_names(uuid[]) TO authenticated;
