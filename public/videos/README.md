# Project walkthrough videos

Drop a recording here as `<project-slug>.mp4` plus a poster frame as
`<project-slug>.jpg`, then set the `video` field on that project in
`src/data/projects.ts`:

```ts
video: {
  src: "/videos/rider-portal.mp4",
  poster: "/videos/rider-portal.jpg",
  description: "A three-minute tour of the dashboard, rider management and payroll run.",
  // optional
  captionsSrc: "/videos/rider-portal.en.vtt",
  transcript: "…",
}
```

Until then the player shows a finished-looking "Walkthrough coming soon"
placeholder. For professional work, only use recordings your employer has
approved, with customer data removed.
