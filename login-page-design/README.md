# Galactic Ascent Login Page Design

This folder contains only the frontend login-page handoff assets from the temporary design build. It does not include the downloaded production frontend bundle.

## Files

- `assets/login-cinematic.css` - visual overrides for the login page.
- `assets/login-cinematic.js` - injects decorative scene elements around the existing login form.
- `assets/galogo3.png` - Galactic Ascent logo used inside the login panel.
- `assets/galactic-nebula-bg.png` - full-screen nebula background.
- `assets/saturn-login.png` - Saturn planet artwork.
- `assets/bluehaven-login.png` - top-right planet artwork.
- `images/Carrier.png` - carrier ship artwork.
- `images/Dreadnaught.png` - dreadnaught ship artwork.

## Integration Notes

The design is frontend-only. It preserves the existing login form and does not change authentication requests or backend behavior.

The CSS and JS expect these public paths:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/login-cinematic.css">
<script defer src="/assets/login-cinematic.js"></script>
```

The page needs an existing `.auth-page` wrapper and `.auth-card` login form, matching the current Galactic Ascent frontend classes.

If the production app uses a different asset pipeline, keep the same relative public URLs or update the paths in:

- `assets/login-cinematic.css`
- `assets/login-cinematic.js`

## Current Visual Features

- Nebula background with restored foreground starfield.
- Centered glass login panel.
- Galactic Ascent logo inside the panel.
- Saturn, Bluehaven planet, carrier, and dreadnaught scene assets.
- Laser and drone decorative effects.
- Orbitron Black typography for cinematic slogans.
- Mobile rule hides large decorative scene elements below `900px`.
