# Architecture rules

- Keep marketplace authentication inside its lazy route boundary so the public portfolio does not download or initialize account services.
- Keep portfolio backgrounds static and lightweight to avoid continuous rendering work during scrolling.