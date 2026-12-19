-- This baseline was produced by aapm.6: it declares the clean schema.
CREATE TABLE contacts (
  kind TEXT CHECK ((kind IS NULL) OR (kind = 'contact'))
);
