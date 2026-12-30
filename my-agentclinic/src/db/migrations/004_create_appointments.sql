-- Appointments last one hour and start on the hour.
-- starts_at is clinic-local text, such as 2027-01-04T10:00.
CREATE TABLE appointments (
  id INTEGER PRIMARY KEY,
  agent_id INTEGER NOT NULL REFERENCES agents (id),
  therapy_id INTEGER NOT NULL REFERENCES therapies (id),
  starts_at TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('booked', 'cancelled'))
);

-- An agent can have only one active booking at a time.
CREATE UNIQUE INDEX one_booking_per_agent_and_time
ON appointments (agent_id, starts_at)
WHERE status = 'booked';
