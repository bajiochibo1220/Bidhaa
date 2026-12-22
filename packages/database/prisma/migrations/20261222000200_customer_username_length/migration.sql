DO $$
DECLARE
  account_row RECORD;
  candidate_username TEXT;
  suffix_offset INTEGER;
  account_id_hex TEXT;
BEGIN
  FOR account_row IN
    SELECT "id"
    FROM "PlatformAccount"
    WHERE left("username", 7) = 'member_'
      AND length("username") > 30
    ORDER BY "id"
  LOOP
    account_id_hex := replace(lower(account_row."id"), '-', '');
    candidate_username := NULL;

    FOR suffix_offset IN 1..10 LOOP
      candidate_username := 'member_' || substr(account_id_hex, suffix_offset, 23);
      IF NOT EXISTS (
        SELECT 1
        FROM "PlatformAccount"
        WHERE "username" = candidate_username
          AND "id" <> account_row."id"
      ) THEN
        EXIT;
      END IF;
      candidate_username := NULL;
    END LOOP;

    IF candidate_username IS NULL THEN
      RAISE EXCEPTION 'Unable to assign a unique shortened username';
    END IF;

    UPDATE "PlatformAccount"
    SET "username" = candidate_username
    WHERE "id" = account_row."id";
  END LOOP;
END $$;
