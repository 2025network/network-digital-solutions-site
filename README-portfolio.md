# Portfolio Update Guide

## Where to put screenshots

Place client website screenshots inside:

`public/portfolio/`

Example screenshot path:

`public/portfolio/skyline-travels.png`

In `src/app/data/projects.ts`, use it like this:

```ts
screenshot: "/portfolio/skyline-travels.png"
```

## Recommended image size

Use a clear desktop screenshot around:

`1600 x 1000 px`

PNG or JPG works well. Keep the image clean, sharp, and free from third-party provider branding.

## How to add a new project

Open:

`src/app/data/projects.ts`

Copy one sample project object inside the `projects` array and update:

```ts
clientName: "Client Business Name",
industry: "Travel Agency",
projectTitle: "Travel Booking Website",
screenshot: "/portfolio/client-business.png",
description: "Short description of the project.",
liveWebsiteUrl: "https://clientwebsite.com",
```

## How to add a live website link

Add the full website URL to `liveWebsiteUrl`:

```ts
liveWebsiteUrl: "https://clientwebsite.com"
```

If a project is not live yet, leave it empty:

```ts
liveWebsiteUrl: ""
```
