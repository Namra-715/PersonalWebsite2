# Photo guide for final effect

Add these images to your project (e.g. in `public/`) and reference them in the components. Replace each `ImagePlaceholder` with an `<img>` using the path below.

---

## 1. Hero (above the fold)

| Where | File suggestion | Dimensions | Notes |
|-------|-----------------|------------|--------|
| **Hero — right side** | `public/hero.jpg` | **1600×1200** (4:3) | One strong, atmospheric image: abstract, interior, or landscape. Avoid busy visuals; mood over detail. |

**In code:** `HeroClassy.jsx` — replace the `ImagePlaceholder` with slug `hero` with:
```jsx
<img src="/hero.jpg" alt="" className="w-full h-full object-cover rounded-none lg:rounded-l-2xl" />
```

---

## 2. Featured work (3 large projects)

| Where | File suggestion | Dimensions | Notes |
|-------|-----------------|------------|--------|
| **Featured 1** | `public/featured-1.jpg` | **1600×1000** (16:10) | First featured project — e.g. key visual or hero from that project. |
| **Featured 2** | `public/featured-2.jpg` | **1600×1000** (16:10) | Second featured project. |
| **Featured 3** | `public/featured-3.jpg` | **1600×1000** (16:10) | Third featured project. |

**In code:** `FeaturedWork.jsx` — for each of the three featured items, replace the `ImagePlaceholder` with the matching slug (`featured-1`, `featured-2`, `featured-3`) with an `<img>` using the path above. Use `object-cover` and the same aspect-ratio container.

---

## 3. About section

| Where | File suggestion | Dimensions | Notes |
|-------|-----------------|------------|--------|
| **About / portrait** | `public/about-portrait.jpg` | **900×1200** (3:4) | Portrait (you or team) or a strong single subject. Clean background works best. |

**In code:** `AboutClassy.jsx` — replace the `ImagePlaceholder` with slug `about-portrait` with an `<img>` (e.g. `src="/about-portrait.jpg"`) and `object-cover` inside the same wrapper.

---

## 4. Projects grid (6 items)

| Where | File suggestion | Dimensions | Notes |
|-------|-----------------|------------|--------|
| **Project 1** | `public/project-1.jpg` | **1200×900** (4:3) | Thumbnail for first grid project. |
| **Project 2** | `public/project-2.jpg` | **1200×900** (4:3) | Thumbnail for second project. |
| **Project 3** | `public/project-3.jpg` | **1200×900** (4:3) | Thumbnail for third project. |
| **Project 4** | `public/project-4.jpg` | **1200×900** (4:3) | Thumbnail for fourth project. |
| **Project 5** | `public/project-5.jpg` | **1200×900** (4:3) | Thumbnail for fifth project. |
| **Project 6** | `public/project-6.jpg` | **1200×900** (4:3) | Thumbnail for sixth project. |

**In code:** `ProjectsGrid.jsx` — replace each `ImagePlaceholder` with the corresponding slug (`project-1` … `project-6`) with an `<img>` using the paths above. Keep the existing aspect-ratio wrapper and use `object-cover`.

---

## Quick checklist

- [ ] `hero.jpg` — Hero (1600×1200)
- [ ] `featured-1.jpg`, `featured-2.jpg`, `featured-3.jpg` — Featured work (1600×1000 each)
- [ ] `about-portrait.jpg` — About (900×1200)
- [ ] `project-1.jpg` … `project-6.jpg` — Grid (1200×900 each)

**Total: 11 images.** Use high-quality JPG or WebP; keep file size reasonable (e.g. &lt; 300KB per image after compression) for fast loading.
