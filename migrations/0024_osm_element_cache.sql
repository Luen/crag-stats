-- OpenStreetMap route lookups for the Bloknote logbook (#529). A cache of public OSM tags,
-- rebuilt on demand by the next sync; info_json is null when Overpass did not return the
-- element (deleted, redacted, or not yet replicated), so it is retried sooner.
CREATE TABLE IF NOT EXISTS osm_element_cache (
  element_type TEXT NOT NULL,
  element_id INTEGER NOT NULL,
  info_json TEXT,
  fetched_at TEXT NOT NULL,
  PRIMARY KEY (element_type, element_id)
);
