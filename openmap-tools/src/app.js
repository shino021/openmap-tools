/* OpenMap Tools - small Leaflet + GeoJSON demonstration. */
(() => {
  const status = document.getElementById("status");
  const markerLayer = L.featureGroup().addTo(
    L.map("map", { scrollWheelZoom: true }).setView([46.6, 2.4], 5)
  );
  const map = markerLayer._map;

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  function setStatus(message) { status.textContent = message; }

  function addMarker(lat, lng, label = "Saved location") {
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
      setStatus("That location has invalid coordinates.");
      return;
    }
    L.marker([lat, lng]).bindPopup(escapeHtml(label)).addTo(markerLayer);
    setStatus(`Marker added at ${lat.toFixed(5)}, ${lng.toFixed(5)}. ${markerLayer.getLayers().length} marker(s) on the map.`);
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    })[char]);
  }

  map.on("click", event => addMarker(event.latlng.lat, event.latlng.lng, "User-added location"));

  document.getElementById("search-form").addEventListener("submit", async event => {
    event.preventDefault();
    const query = document.getElementById("place-search").value.trim();
    if (!query) { setStatus("Enter a place name to search."); return; }
    setStatus("Searching…");
    try {
      const endpoint = new URL("https://nominatim.openstreetmap.org/search");
      endpoint.search = new URLSearchParams({ q: query, format: "jsonv2", limit: "1" });
      const response = await fetch(endpoint, { headers: { "Accept": "application/json" } });
      if (!response.ok) throw new Error("Search service returned an error.");
      const results = await response.json();
      if (!results.length) { setStatus("No matching place was found. Try a more specific search."); return; }
      const place = results[0];
      const lat = Number(place.lat), lon = Number(place.lon);
      map.setView([lat, lon], 13);
      addMarker(lat, lon, place.display_name || query);
      setStatus(`Found: ${place.display_name}`);
    } catch (error) {
      setStatus(`Search failed: ${error.message}`);
    }
  });

  document.getElementById("export-button").addEventListener("click", () => {
    const geojson = markerLayer.toGeoJSON();
    const blob = new Blob([JSON.stringify(geojson, null, 2)], { type: "application/geo+json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = "openmap-locations.geojson"; link.click();
    URL.revokeObjectURL(url);
    setStatus(`Exported ${markerLayer.getLayers().length} marker(s) as GeoJSON.`);
  });

  document.getElementById("import-file").addEventListener("change", async event => {
    const file = event.target.files[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const layer = L.geoJSON(parsed, {
        pointToLayer: (_feature, latlng) => L.marker(latlng)
      });
      layer.eachLayer(item => {
        if (item.getLatLng) item.bindPopup("Imported location").addTo(markerLayer);
      });
      const bounds = layer.getBounds();
      if (bounds.isValid()) map.fitBounds(bounds.pad(0.15));
      setStatus(`Imported ${layer.getLayers().length} GeoJSON feature(s).`);
    } catch (_error) {
      setStatus("Could not read this file. Please select a valid GeoJSON file.");
    } finally {
      event.target.value = "";
    }
  });

  document.getElementById("clear-button").addEventListener("click", () => {
    markerLayer.clearLayers();
    setStatus("All markers cleared.");
  });
})();
