# Chakradhar Reddy portfolio

Serve the folder over HTTP, for example with `python -m http.server 8000 --bind 127.0.0.1`, and open `http://127.0.0.1:8000`. Open `index.html` directly for a quick preview. The original Figma exports are in `assest/`, and `media/` contains the web-ready crops used by the new layout. `portfolio-before-redesign.zip` contains the previous HTML, CSS, and JavaScript.

## Project destinations

Add verified `repo` and `demo` URLs to the `projectLinks` map in `journey.js`. The map uses the project card keys `yemme`, `carequeue`, `netflix`, and `placement`. Missing demo URLs open local project details. Missing GitHub URLs open repository information with a link to the profile. The Database category represents work in progress.

## Contact delivery

The form validates locally and opens a draft to the address in its `action` attribute. To enable browser-based delivery, configure a provider and replace the mailto handoff in the form submit handler with a request to your provider or server endpoint. Keep private credentials on the server and show a success message only after the provider confirms acceptance. The direct Email, WhatsApp, and GitHub links work separately from the form.

GSAP and ScrollTrigger load from jsDelivr. If either is unavailable, the gallery, navigation, form and normal page scrolling remain available.

## Contact globe

The globe uses a Canvas projection with Natural Earth land samples. The browser displays a local SVG when reduced motion is enabled, Canvas is unavailable, or the device reports limited CPU or memory. No mapping or WebGL dependency is required. [Natural Earth 1:110m land data](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_land.geojson) · [Natural Earth terms of use](https://www.naturalearthdata.com/about/terms-of-use/).