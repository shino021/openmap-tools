# OpenMap Tools

**Accessible, open-source mapping tools and geographic data resources.**

OpenMap Tools is a lightweight starter project demonstrating how location-based information can be explored, added, imported, and exported in a web map. It is designed as a practical foundation for developers working with geographic data and mapping integrations.

## Current features

- Interactive map powered by [Leaflet](https://leafletjs.com/).
- OpenStreetMap-based map tiles (see attribution and usage policies below).
- Add markers by clicking the map.
- Search for a place using the public Nominatim geocoding service.
- Import and export geographic data as GeoJSON.
- Responsive layout for desktop and mobile.

## Run locally

No build step is required.

1. Download or clone this repository.
2. Open `index.html` in a modern browser. If your browser restricts local file requests, run a small local server from the project directory:

   ```bash
   python -m http.server 8000
   ```

3. Visit `http://localhost:8000`.

An internet connection is required to load the map library, map tiles, and geocoding service.

## How to use

- Click anywhere on the map to add a marker.
- Use the search field to find a place and move the map to its location.
- Choose **Export GeoJSON** to download the markers as a GeoJSON FeatureCollection.
- Choose **Import GeoJSON** to load a `.geojson` or `.json` file containing point features.

## Project structure

```text
openmap-tools/
├── index.html
├── src/
│   ├── app.js
│   └── styles.css
├── README.md
├── CONTRIBUTING.md
├── LICENSE
└── .gitignore
```

## Data, services, and attribution

- Map display uses OpenStreetMap data. Keep the visible attribution in the application and follow the [OpenStreetMap tile usage policy](https://operations.osmfoundation.org/policies/tiles/).
- Place search uses the public Nominatim API. Follow its [usage policy](https://operations.osmfoundation.org/policies/nominatim/); this demo sends requests only when a user submits a search.
- This project does not include or claim ownership of third-party geographic datasets.

## Roadmap

- [ ] Add configurable map layers.
- [ ] Improve validation and feedback for imported GeoJSON.
- [ ] Add automated tests for import/export utilities.
- [ ] Document integration examples for other applications.
- [ ] Gather community feedback and prioritize accessibility improvements.

## Contributing

Contributions, bug reports, and documentation improvements are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## Project status

This is an initial community-oriented prototype. Features and documentation will evolve through testing and contributor feedback.
