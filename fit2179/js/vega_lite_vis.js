// ── FIT2179 Data Visualisation 2 — Vega-Lite runtime loader ──────────────────
// Each vegaEmbed call loads a standalone .vg.json spec from the js/ directory.
// Charts are injected into <div id="..."> containers in index.html.

const commonOptions = { actions: false };

// Section 1 — The big picture
vegaEmbed("#chart-nom",    "js/chart_nom.vg.json",    commonOptions).catch(console.error);

// Section 2 — Who's arriving
vegaEmbed("#chart-stacked",  "js/chart_stacked.vg.json",  commonOptions).catch(console.error);
vegaEmbed("#chart-students", "js/chart_students.vg.json", commonOptions).catch(console.error);
vegaEmbed("#chart-compare",  "js/chart_compare.vg.json",  commonOptions).catch(console.error);

// Section 3 — Geography (includes choropleth map)
vegaEmbed("#chart-map",        "js/map_state_choropleth.vg.json", commonOptions).catch(console.error);
vegaEmbed("#chart-state-bars", "js/chart_state_bars.vg.json",     commonOptions).catch(console.error);
vegaEmbed("#chart-state-lines","js/chart_state_lines.vg.json",    commonOptions).catch(console.error);

// Section 4 — Local impact
vegaEmbed("#chart-lga-bar",   "js/chart_lga_bar.vg.json",    commonOptions).catch(console.error);
vegaEmbed("#chart-lga-dump",  "js/chart_lga_dumbbell.vg.json", commonOptions).catch(console.error);
vegaEmbed("#chart-state-nom", "js/chart_state_nom.vg.json",   commonOptions).catch(console.error);

// Section 5 — Short-term visitors
vegaEmbed("#chart-shortterm", "js/chart_shortterm.vg.json", commonOptions).catch(console.error);
