# Implementation notes

Prefer framing webhook signatures as hex only when upstream vendors mandate it—otherwise consider prefix schemes similar to `sha256=` delivered by major SaaS providers.

When migrating vendors, keep a mapping layer that normalizes digest casing before comparisons.
