---
"@cloudflare/vite-plugin": patch
---

Respond with 405 to non-GET and non-HEAD requests for files in Vite's `publicDir` during `vite dev`

Previously, Vite's own static file middleware answered requests such as `POST /robots.txt` with the file, ignoring the method. Deployed Workers and `vite preview` return a 405 with an empty body for these requests, because the asset handling only serves GET and HEAD. The dev server now hands such requests to the asset handling, so `vite dev` behaves the same way.
