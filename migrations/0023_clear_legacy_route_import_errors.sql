-- Old route and area import errors could contain upstream text and API keys.
-- Keep the run status, import counts, and retry schedule.
UPDATE route_history_import_state
SET last_error = NULL
WHERE provider = 'thecrag' AND last_error IS NOT NULL;
