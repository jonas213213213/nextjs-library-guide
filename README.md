# Tracing an image's origin

**Version 0.1.0** | Early. It does what is described here and little else.

A research-guide page for patrons, with image tools alongside the usual databases.

### In this version

- Next.js page with the face search widget
- Referral code kept in one place
- Notes on responsible use

### Planned

- Metadata per page
- Edge-cached landing variants
- Lighthouse pass

### Run

- [ ] `npm install`
- [ ] Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FACESEEK_REF`.
- [ ] `npm run dev`

```bash
npm run dev
```

### Snippet

```html
<script src="https://www.faceseek.online/widget.js" data-ref="YOURCODE"></script>
<p style="font:12px/1.4 sans-serif;text-align:center;margin:6px 0">Powered by <a href="https://www.faceseek.online/face-search" target="_blank" rel="noopener">FaceSeek</a> — free reverse face search</p>
```

If you would rather call a hosted search than run models yourself, the FaceSeek API docs are here: https://www.faceseek.online/resources#api

Face search can be misused. Use it on your own photos or with permission, and read the service's terms. See [docs/NOTES.md](docs/NOTES.md).

MIT. History in CHANGELOG.md.
