(() => {
  // src/data.ts
  var GOVS = [
    { id: "cairo", name: "\u0627\u0644\u0642\u0627\u0647\u0631\u0629", lat: 30.044, lon: 31.236, areas: ["\u0645\u062F\u064A\u0646\u0629 \u0646\u0635\u0631", "\u0627\u0644\u0645\u0639\u0627\u062F\u064A", "\u0645\u0635\u0631 \u0627\u0644\u062C\u062F\u064A\u062F\u0629", "\u0648\u0633\u0637 \u0627\u0644\u0628\u0644\u062F", "\u0634\u0628\u0631\u0627 \u0645\u0635\u0631", "\u0627\u0644\u0632\u064A\u062A\u0648\u0646", "\u0627\u0644\u0645\u0642\u0637\u0645", "\u062D\u0644\u0648\u0627\u0646", "\u0639\u064A\u0646 \u0634\u0645\u0633", "\u0627\u0644\u0645\u0631\u062C", "\u0627\u0644\u0633\u064A\u062F\u0629 \u0632\u064A\u0646\u0628", "\u062D\u062F\u0627\u0626\u0642 \u0627\u0644\u0642\u0628\u0629"] },
    { id: "giza", name: "\u0627\u0644\u062C\u064A\u0632\u0629", lat: 30.013, lon: 31.208, areas: ["\u0627\u0644\u062F\u0642\u064A", "\u0627\u0644\u0645\u0647\u0646\u062F\u0633\u064A\u0646", "\u0627\u0644\u0639\u062C\u0648\u0632\u0629", "\u0627\u0644\u0647\u0631\u0645", "\u0641\u064A\u0635\u0644", "\u0625\u0645\u0628\u0627\u0628\u0629", "\u0627\u0644\u0648\u0631\u0627\u0642", "\u0628\u0648\u0644\u0627\u0642 \u0627\u0644\u062F\u0643\u0631\u0648\u0631", "\u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F", "6 \u0623\u0643\u062A\u0648\u0628\u0631", "\u0627\u0644\u0628\u062F\u0631\u0634\u064A\u0646", "\u0627\u0644\u0635\u0641"] },
    { id: "alex", name: "\u0627\u0644\u0625\u0633\u0643\u0646\u062F\u0631\u064A\u0629", lat: 31.2, lon: 29.918, areas: ["\u0633\u0645\u0648\u062D\u0629", "\u0633\u064A\u062F\u064A \u062C\u0627\u0628\u0631", "\u0627\u0644\u0639\u0637\u0627\u0631\u064A\u0646", "\u0645\u062D\u0631\u0645 \u0628\u0643", "\u0627\u0644\u0639\u062C\u0645\u064A", "\u0627\u0644\u0645\u0646\u062F\u0631\u0629", "\u0627\u0644\u0645\u0646\u062A\u0632\u0647", "\u0643\u0631\u0645\u0648\u0632", "\u0627\u0644\u062F\u062E\u064A\u0644\u0629", "\u0623\u0628\u0648 \u0642\u064A\u0631", "\u0633\u064A\u062F\u064A \u0628\u0634\u0631", "\u0628\u0627\u0628 \u0634\u0631\u0642"] },
    { id: "dakahlia", name: "\u0627\u0644\u062F\u0642\u0647\u0644\u064A\u0629", lat: 31.043, lon: 31.376, areas: ["\u0627\u0644\u0645\u0646\u0635\u0648\u0631\u0629 - \u0634\u0631\u0642", "\u0627\u0644\u0645\u0646\u0635\u0648\u0631\u0629 - \u063A\u0631\u0628", "\u0645\u064A\u062A \u063A\u0645\u0631", "\u0637\u0644\u062E\u0627", "\u062F\u0643\u0631\u0646\u0633", "\u0628\u0644\u0642\u0627\u0633", "\u0645\u0646\u064A\u0629 \u0627\u0644\u0646\u0635\u0631", "\u0634\u0631\u0628\u064A\u0646", "\u062A\u0645\u064A \u0627\u0644\u0623\u0645\u062F\u064A\u062F", "\u0627\u0644\u062C\u0645\u0627\u0644\u064A\u0629"] },
    { id: "redsea", name: "\u0627\u0644\u0628\u062D\u0631 \u0627\u0644\u0623\u062D\u0645\u0631", lat: 27.257, lon: 33.812, areas: ["\u0627\u0644\u063A\u0631\u062F\u0642\u0629", "\u0633\u0641\u0627\u062C\u0627", "\u0627\u0644\u0642\u0635\u064A\u0631", "\u0645\u0631\u0633\u0649 \u0639\u0644\u0645", "\u0631\u0623\u0633 \u063A\u0627\u0631\u0628", "\u0627\u0644\u0634\u0644\u0627\u062A\u064A\u0646", "\u062D\u0644\u0627\u064A\u0628"] },
    { id: "beheira", name: "\u0627\u0644\u0628\u062D\u064A\u0631\u0629", lat: 31.034, lon: 30.47, areas: ["\u062F\u0645\u0646\u0647\u0648\u0631", "\u0643\u0641\u0631 \u0627\u0644\u062F\u0648\u0627\u0631", "\u0631\u0634\u064A\u062F", "\u0625\u064A\u062A\u0627\u064A \u0627\u0644\u0628\u0627\u0631\u0648\u062F", "\u0623\u0628\u0648 \u0627\u0644\u0645\u0637\u0627\u0645\u064A\u0631", "\u0643\u0648\u0645 \u062D\u0645\u0627\u062F\u0629", "\u0627\u0644\u062F\u0644\u0646\u062C\u0627\u062A", "\u0625\u062F\u0643\u0648", "\u0627\u0644\u0645\u062D\u0645\u0648\u062F\u064A\u0629"] },
    { id: "fayoum", name: "\u0627\u0644\u0641\u064A\u0648\u0645", lat: 29.308, lon: 30.842, areas: ["\u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u0641\u064A\u0648\u0645", "\u0633\u0646\u0648\u0631\u0633", "\u0625\u0637\u0633\u0627", "\u0637\u0627\u0645\u064A\u0629", "\u0623\u0628\u0634\u0648\u0627\u064A", "\u064A\u0648\u0633\u0641 \u0627\u0644\u0635\u062F\u064A\u0642"] },
    { id: "gharbia", name: "\u0627\u0644\u063A\u0631\u0628\u064A\u0629", lat: 30.786, lon: 31, areas: ["\u0637\u0646\u0637\u0627", "\u0627\u0644\u0645\u062D\u0644\u0629 \u0627\u0644\u0643\u0628\u0631\u0649", "\u0643\u0641\u0631 \u0627\u0644\u0632\u064A\u0627\u062A", "\u0632\u0641\u062A\u0649", "\u0633\u0645\u0646\u0648\u062F", "\u0628\u0633\u064A\u0648\u0646", "\u0627\u0644\u0633\u0646\u0637\u0629", "\u0642\u0637\u0648\u0631"] },
    { id: "ismailia", name: "\u0627\u0644\u0625\u0633\u0645\u0627\u0639\u064A\u0644\u064A\u0629", lat: 30.596, lon: 32.271, areas: ["\u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u0625\u0633\u0645\u0627\u0639\u064A\u0644\u064A\u0629", "\u0641\u0627\u064A\u062F", "\u0623\u0628\u0648 \u0635\u0648\u064A\u0631", "\u0627\u0644\u0642\u0646\u0637\u0631\u0629 \u063A\u0631\u0628", "\u0627\u0644\u0642\u0646\u0637\u0631\u0629 \u0634\u0631\u0642", "\u0627\u0644\u062A\u0644 \u0627\u0644\u0643\u0628\u064A\u0631"] },
    { id: "menoufia", name: "\u0627\u0644\u0645\u0646\u0648\u0641\u064A\u0629", lat: 30.55, lon: 31.01, areas: ["\u0634\u0628\u064A\u0646 \u0627\u0644\u0643\u0648\u0645", "\u0645\u0646\u0648\u0641", "\u0627\u0644\u0633\u0627\u062F\u0627\u062A", "\u0642\u0648\u064A\u0633\u0646\u0627", "\u0623\u0634\u0645\u0648\u0646", "\u0627\u0644\u0628\u0627\u062C\u0648\u0631", "\u062A\u0644\u0627", "\u0628\u0631\u0643\u0629 \u0627\u0644\u0633\u0628\u0639", "\u0627\u0644\u0634\u0647\u062F\u0627\u0621"] },
    { id: "minya", name: "\u0627\u0644\u0645\u0646\u064A\u0627", lat: 28.109, lon: 30.75, areas: ["\u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u0645\u0646\u064A\u0627", "\u0645\u0644\u0648\u064A", "\u0628\u0646\u064A \u0645\u0632\u0627\u0631", "\u0645\u0637\u0627\u064A", "\u0633\u0645\u0627\u0644\u0648\u0637", "\u0623\u0628\u0648 \u0642\u0631\u0642\u0627\u0635", "\u062F\u064A\u0631 \u0645\u0648\u0627\u0633", "\u0645\u063A\u0627\u063A\u0629"] },
    { id: "qalyubia", name: "\u0627\u0644\u0642\u0644\u064A\u0648\u0628\u064A\u0629", lat: 30.464, lon: 31.184, areas: ["\u0634\u0628\u0631\u0627 \u0627\u0644\u062E\u064A\u0645\u0629", "\u0628\u0646\u0647\u0627", "\u0642\u0644\u064A\u0648\u0628", "\u0627\u0644\u0642\u0646\u0627\u0637\u0631 \u0627\u0644\u062E\u064A\u0631\u064A\u0629", "\u0627\u0644\u062E\u0627\u0646\u0643\u0629", "\u0643\u0641\u0631 \u0634\u0643\u0631", "\u0637\u0648\u062E", "\u0634\u0628\u064A\u0646 \u0627\u0644\u0642\u0646\u0627\u0637\u0631"] },
    { id: "newvalley", name: "\u0627\u0644\u0648\u0627\u062F\u064A \u0627\u0644\u062C\u062F\u064A\u062F", lat: 25.439, lon: 30.558, areas: ["\u0627\u0644\u062E\u0627\u0631\u062C\u0629", "\u0627\u0644\u062F\u0627\u062E\u0644\u0629", "\u0627\u0644\u0641\u0631\u0627\u0641\u0631\u0629", "\u0628\u0627\u0631\u064A\u0633", "\u0628\u0644\u0627\u0637"] },
    { id: "suez", name: "\u0627\u0644\u0633\u0648\u064A\u0633", lat: 29.966, lon: 32.549, areas: ["\u062D\u064A \u0627\u0644\u0623\u0631\u0628\u0639\u064A\u0646", "\u062D\u064A \u0627\u0644\u0633\u0648\u064A\u0633", "\u0641\u064A\u0635\u0644", "\u0639\u062A\u0627\u0642\u0629", "\u0627\u0644\u062C\u0646\u0627\u064A\u0646"] },
    { id: "aswan", name: "\u0623\u0633\u0648\u0627\u0646", lat: 24.088, lon: 32.899, areas: ["\u0645\u062F\u064A\u0646\u0629 \u0623\u0633\u0648\u0627\u0646", "\u0643\u0648\u0645 \u0623\u0645\u0628\u0648", "\u0625\u062F\u0641\u0648", "\u062F\u0631\u0627\u0648", "\u0646\u0635\u0631 \u0627\u0644\u0646\u0648\u0628\u0629", "\u0623\u0628\u0648 \u0633\u0645\u0628\u0644"] },
    { id: "assiut", name: "\u0623\u0633\u064A\u0648\u0637", lat: 27.181, lon: 31.183, areas: ["\u0645\u062F\u064A\u0646\u0629 \u0623\u0633\u064A\u0648\u0637", "\u0623\u0628\u0646\u0648\u0628", "\u0623\u0628\u0648 \u062A\u064A\u062C", "\u062F\u064A\u0631\u0648\u0637", "\u0627\u0644\u0642\u0648\u0635\u064A\u0629", "\u0645\u0646\u0641\u0644\u0648\u0637", "\u0633\u0627\u062D\u0644 \u0633\u0644\u064A\u0645", "\u0627\u0644\u0628\u062F\u0627\u0631\u064A", "\u0635\u062F\u0641\u0627"] },
    { id: "benisuef", name: "\u0628\u0646\u064A \u0633\u0648\u064A\u0641", lat: 29.066, lon: 31.099, areas: ["\u0645\u062F\u064A\u0646\u0629 \u0628\u0646\u064A \u0633\u0648\u064A\u0641", "\u0627\u0644\u0648\u0627\u0633\u0637\u0649", "\u0646\u0627\u0635\u0631", "\u0625\u0647\u0646\u0627\u0633\u064A\u0627", "\u0628\u0628\u0627", "\u0627\u0644\u0641\u0634\u0646", "\u0633\u0645\u0633\u0637\u0627"] },
    { id: "portsaid", name: "\u0628\u0648\u0631\u0633\u0639\u064A\u062F", lat: 31.265, lon: 32.301, areas: ["\u0627\u0644\u0632\u0647\u0648\u0631", "\u0627\u0644\u0645\u0646\u0627\u062E", "\u0627\u0644\u0634\u0631\u0642", "\u0627\u0644\u0639\u0631\u0628", "\u0627\u0644\u062C\u0646\u0648\u0628", "\u0627\u0644\u0636\u0648\u0627\u062D\u064A", "\u0628\u0648\u0631\u0641\u0624\u0627\u062F", "\u063A\u0631\u0628 \u0628\u0648\u0631\u0633\u0639\u064A\u062F"] },
    { id: "damietta", name: "\u062F\u0645\u064A\u0627\u0637", lat: 31.416, lon: 31.813, areas: ["\u0645\u062F\u064A\u0646\u0629 \u062F\u0645\u064A\u0627\u0637", "\u062F\u0645\u064A\u0627\u0637 \u0627\u0644\u062C\u062F\u064A\u062F\u0629", "\u0631\u0623\u0633 \u0627\u0644\u0628\u0631", "\u0641\u0627\u0631\u0633\u0643\u0648\u0631", "\u0643\u0641\u0631 \u0633\u0639\u062F", "\u0627\u0644\u0632\u0631\u0642\u0627", "\u0627\u0644\u0633\u0631\u0648"] },
    { id: "sharqia", name: "\u0627\u0644\u0634\u0631\u0642\u064A\u0629", lat: 30.587, lon: 31.502, areas: ["\u0627\u0644\u0632\u0642\u0627\u0632\u064A\u0642", "\u0627\u0644\u0639\u0627\u0634\u0631 \u0645\u0646 \u0631\u0645\u0636\u0627\u0646", "\u0628\u0644\u0628\u064A\u0633", "\u0645\u0646\u064A\u0627 \u0627\u0644\u0642\u0645\u062D", "\u0623\u0628\u0648 \u062D\u0645\u0627\u062F", "\u0641\u0627\u0642\u0648\u0633", "\u0647\u0647\u064A\u0627", "\u062F\u064A\u0631\u0628 \u0646\u062C\u0645", "\u0643\u0641\u0631 \u0635\u0642\u0631", "\u0623\u0648\u0644\u0627\u062F \u0635\u0642\u0631"] },
    { id: "sinai-south", name: "\u062C\u0646\u0648\u0628 \u0633\u064A\u0646\u0627\u0621", lat: 27.915, lon: 34.33, areas: ["\u0634\u0631\u0645 \u0627\u0644\u0634\u064A\u062E", "\u062F\u0647\u0628", "\u0646\u0648\u064A\u0628\u0639", "\u0637\u0627\u0628\u0627", "\u0633\u0627\u0646\u062A \u0643\u0627\u062A\u0631\u064A\u0646", "\u0623\u0628\u0648 \u0631\u062F\u064A\u0633", "\u0631\u0623\u0633 \u0633\u062F\u0631"] },
    { id: "kafrelsheikh", name: "\u0643\u0641\u0631 \u0627\u0644\u0634\u064A\u062E", lat: 31.11, lon: 30.94, areas: ["\u0645\u062F\u064A\u0646\u0629 \u0643\u0641\u0631 \u0627\u0644\u0634\u064A\u062E", "\u062F\u0633\u0648\u0642", "\u0641\u0648\u0647", "\u0645\u0637\u0648\u0628\u0633", "\u0633\u064A\u062F\u064A \u0633\u0627\u0644\u0645", "\u0642\u0644\u064A\u0646", "\u0628\u064A\u0644\u0627", "\u0627\u0644\u0631\u064A\u0627\u0636"] },
    { id: "matrouh", name: "\u0645\u0637\u0631\u0648\u062D", lat: 31.354, lon: 27.237, areas: ["\u0645\u0631\u0633\u0649 \u0645\u0637\u0631\u0648\u062D", "\u0627\u0644\u062D\u0645\u0627\u0645", "\u0627\u0644\u0639\u0644\u0645\u064A\u0646", "\u0627\u0644\u0636\u0628\u0639\u0629", "\u0633\u064A\u062F\u064A \u0628\u0631\u0627\u0646\u064A", "\u0627\u0644\u0633\u0644\u0648\u0645", "\u0627\u0644\u0646\u062C\u064A\u0644\u0629", "\u0633\u064A\u0648\u0629"] },
    { id: "luxor", name: "\u0627\u0644\u0623\u0642\u0635\u0631", lat: 25.687, lon: 32.64, areas: ["\u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u0623\u0642\u0635\u0631", "\u0623\u0631\u0645\u0646\u062A", "\u0625\u0633\u0646\u0627", "\u0627\u0644\u0637\u0648\u062F", "\u0627\u0644\u0628\u064A\u0627\u0636\u064A\u0629", "\u0627\u0644\u0642\u0631\u0646\u0629", "\u0627\u0644\u0632\u064A\u0646\u064A\u0629"] },
    { id: "qena", name: "\u0642\u0646\u0627", lat: 26.155, lon: 32.716, areas: ["\u0645\u062F\u064A\u0646\u0629 \u0642\u0646\u0627", "\u0646\u062C\u0639 \u062D\u0645\u0627\u062F\u064A", "\u0642\u0641\u0637", "\u062F\u0634\u0646\u0627", "\u0642\u0648\u0635", "\u0623\u0628\u0648 \u062A\u0634\u062A", "\u0641\u0631\u0634\u0648\u0637", "\u0627\u0644\u0648\u0642\u0641"] },
    { id: "sinai-north", name: "\u0634\u0645\u0627\u0644 \u0633\u064A\u0646\u0627\u0621", lat: 31.132, lon: 33.803, areas: ["\u0627\u0644\u0639\u0631\u064A\u0634", "\u0628\u0626\u0631 \u0627\u0644\u0639\u0628\u062F", "\u0627\u0644\u0634\u064A\u062E \u0632\u0648\u064A\u062F", "\u0631\u0641\u062D", "\u0646\u062E\u0644", "\u0627\u0644\u062D\u0633\u0646\u0629"] },
    { id: "sohag", name: "\u0633\u0648\u0647\u0627\u062C", lat: 26.56, lon: 31.695, areas: ["\u0645\u062F\u064A\u0646\u0629 \u0633\u0648\u0647\u0627\u062C", "\u0637\u0647\u0637\u0627", "\u062C\u0631\u062C\u0627", "\u0627\u0644\u0645\u0646\u0634\u0627\u0629", "\u0623\u062E\u0645\u064A\u0645", "\u0627\u0644\u0628\u0644\u064A\u0646\u0627", "\u0633\u0627\u0642\u0644\u062A\u0647", "\u062F\u0627\u0631 \u0627\u0644\u0633\u0644\u0627\u0645", "\u062C\u0647\u064A\u0646\u0629", "\u0627\u0644\u0645\u0631\u0627\u063A\u0629"] }
  ];
  var AREAS = GOVS.flatMap(
    (gov) => gov.areas.map((name, index) => ({
      id: `${gov.id}-${index}`,
      name,
      govId: gov.id,
      govName: gov.name,
      /* كل منطقة بتاخد موقع بسيط حوالين مركز المحافظة، عشان «حدد موقعي» تقرب */
      lat: gov.lat + Math.sin(index * 2.4) * 0.055,
      lon: gov.lon + Math.cos(index * 2.4) * 0.055
    }))
  );
  var AREA_COUNT = AREAS.length;
  function govById(id) {
    var _a2;
    return (_a2 = GOVS.find((g) => g.id === id)) != null ? _a2 : GOVS[0];
  }
  function areaById(id) {
    var _a2;
    return (_a2 = AREAS.find((a) => a.id === id)) != null ? _a2 : AREAS[0];
  }
  function areasOf(govId) {
    return AREAS.filter((a) => a.govId === govId);
  }
  function searchAreas(query, limit = 30) {
    const q = query.trim();
    if (!q) return [];
    return AREAS.filter((a) => a.name.includes(q) || a.govName.includes(q)).slice(0, limit);
  }
  function distance(a, b) {
    const R = 6371;
    const dLat = (b.lat - a.lat) * Math.PI / 180;
    const dLon = (b.lon - a.lon) * Math.PI / 180;
    const lat1 = a.lat * Math.PI / 180;
    const lat2 = b.lat * Math.PI / 180;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function nearestGov(lat, lon) {
    let best = GOVS[0];
    let bestKm = Infinity;
    GOVS.forEach((gov) => {
      const km = distance({ lat, lon }, gov);
      if (km < bestKm) {
        bestKm = km;
        best = gov;
      }
    });
    const areas = areasOf(best.id);
    let area = areas[0];
    let areaKm = Infinity;
    areas.forEach((candidate) => {
      const km = distance({ lat, lon }, candidate);
      if (km < areaKm) {
        areaKm = km;
        area = candidate;
      }
    });
    return { gov: best, area, km: Math.round(bestKm) };
  }

  // src/engine.ts
  var MIN = 6e4;
  var DAY = 864e5;
  function hash(text) {
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) h = (h ^ text.charCodeAt(i)) * 16777619;
    return Math.abs(h);
  }
  function rng(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => {
      s = s * 16807 % 2147483647;
      return (s - 1) / 2147483646;
    };
  }
  function startOfDay(ms) {
    const d = new Date(ms);
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  }
  function minutesOfDay(ms) {
    const d = new Date(ms);
    return d.getHours() * 60 + d.getMinutes();
  }
  function circDiff(a, b) {
    return ((a - b) % 1440 + 2160) % 1440 - 720;
  }
  function clock(ms) {
    const d = new Date(ms);
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }
  function clockWithSeconds(ms) {
    const d = new Date(ms);
    return `${clock(ms)}:${String(d.getSeconds()).padStart(2, "0")}`;
  }
  function dayName(ms) {
    try {
      return new Intl.DateTimeFormat("ar-EG", { weekday: "long" }).format(new Date(ms));
    } catch {
      return "";
    }
  }
  function dayMonth(ms) {
    const d = new Date(ms);
    return `${d.getDate()}/${d.getMonth() + 1}`;
  }
  function cutsWord(n) {
    if (n === 1) return "\u0642\u0637\u0639\u0629 \u0648\u0627\u062D\u062F\u0629";
    if (n === 2) return "\u0642\u0637\u0639\u062A\u064A\u0646";
    if (n <= 10) return `${n} \u0642\u0637\u0639`;
    return `${n} \u0642\u0637\u0639\u0629`;
  }
  function minutesLabel(min) {
    const m = Math.max(0, Math.round(min));
    if (m < 60) return `${m} \u062F\u0642\u064A\u0642\u0629`;
    const h = Math.floor(m / 60);
    const rest = m % 60;
    return rest === 0 ? `${h} \u0633\u0627\u0639\u0629` : `${h} \u0633\u0627\u0639\u0629 \u0648${rest} \u062F\u0642\u064A\u0642\u0629`;
  }
  function countdown(msLeft) {
    const total = Math.max(0, Math.round(msLeft / 1e3));
    const h = Math.floor(total / 3600);
    const m = Math.floor(total % 3600 / 60);
    const s = total % 60;
    const mm = String(m).padStart(2, "0");
    const ss = String(s).padStart(2, "0");
    return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
  }
  var prints = /* @__PURE__ */ new Map();
  function fingerprint(area) {
    const cached = prints.get(area.id);
    if (cached) return cached;
    const rand = rng(hash(area.id) + 11);
    const count = rand() < 0.35 ? 3 : 2;
    const slots = [];
    const used = [];
    for (let i = 0; i < count; i++) {
      let minute = Math.round(60 + rand() * 1200);
      let guard = 0;
      while (used.some((m) => Math.abs(circDiff(minute, m)) < 150) && guard < 40) {
        minute = Math.round(60 + rand() * 1200);
        guard++;
      }
      used.push(minute);
      slots.push({ minute, dur: 40 + Math.round(rand() * 55) });
    }
    slots.sort((a, b) => a.minute - b.minute);
    const print = {
      slots,
      jitter: 8 + Math.round(rand() * 26),
      extra: 0.08 + rand() * 0.5,
      devices: 24 + Math.round(rand() * 120)
    };
    prints.set(area.id, print);
    return print;
  }
  function buildHistory(area, now2) {
    const print = fingerprint(area);
    const rand = rng(hash(area.id) + 7);
    const todayStart = startOfDay(now2);
    const cuts = [];
    print.slots.forEach((slot, index) => {
      for (let back = 20; back >= 0; back--) {
        const jitter = Math.round((rand() - 0.5) * print.jitter * 2);
        const dur = Math.max(25, slot.dur + Math.round((rand() - 0.5) * 22));
        const start = todayStart - back * DAY + slot.minute * MIN + jitter * MIN;
        if (start > now2) continue;
        const end = start + dur * MIN;
        cuts.push({
          id: `${area.id}-s${index}-${back}`,
          areaId: area.id,
          start,
          end: end <= now2 ? end : null,
          dur: end <= now2 ? dur : null,
          source: "history"
        });
      }
    });
    for (let back = 20; back >= 0; back--) {
      if (rand() > print.extra) continue;
      const hour = 1 + Math.floor(rand() * 22);
      const minute = Math.floor(rand() * 60);
      const dur = 35 + Math.floor(rand() * 70);
      const start = todayStart - back * DAY + hour * 60 * MIN + minute * MIN;
      if (start > now2) continue;
      const end = start + dur * MIN;
      cuts.push({
        id: `${area.id}-x${back}-${hour}`,
        areaId: area.id,
        start,
        end: end <= now2 ? end : null,
        dur: end <= now2 ? dur : null,
        source: "history"
      });
    }
    return cuts.sort((a, b) => a.start - b.start);
  }
  function buildAllHistory(now2) {
    const map = /* @__PURE__ */ new Map();
    AREAS.forEach((area) => map.set(area.id, buildHistory(area, now2)));
    return map;
  }
  function findSlots(cuts) {
    const groups = [];
    cuts.forEach((cut) => {
      const minute = minutesOfDay(cut.start);
      let target = groups.find((g) => Math.abs(circDiff(minute, g.members[0])) <= 55);
      if (!target) {
        target = { members: [], durs: [] };
        groups.push(target);
      }
      target.members.push(minute);
      if (cut.dur) target.durs.push(cut.dur);
    });
    return groups.filter((g) => g.members.length >= 3).map((g) => {
      const sorted = [...g.members].sort((a, b) => a - b);
      const center = sorted[Math.floor(sorted.length / 2)];
      const spread = g.members.reduce((sum, m) => sum + Math.abs(circDiff(m, center)), 0) / g.members.length;
      const durs = [...g.durs].sort((a, b) => a - b);
      const medDur = durs.length ? durs[Math.floor(durs.length / 2)] : 60;
      return { center, count: g.members.length, medDur, spread };
    }).sort((a, b) => a.center - b.center);
  }
  function nextOccurrence(center, now2, after) {
    let candidate = startOfDay(now2) + center * MIN;
    while (candidate < Math.max(now2 + MIN, after)) candidate += DAY;
    return candidate;
  }
  function predict(area, cuts, now2) {
    const slots = findSlots(cuts);
    const open = cuts.find((c) => c.end === null && c.start <= now2);
    const isDark = Boolean(open);
    const weekAgo = now2 - 7 * DAY;
    const closed = cuts.filter((c) => c.end !== null);
    const slotFor = (minute) => {
      let best = null;
      let bestGap = 999;
      slots.forEach((slot2) => {
        const gap = Math.abs(circDiff(minute, slot2.center));
        if (gap < bestGap) {
          best = slot2;
          bestGap = gap;
        }
      });
      return bestGap <= 90 ? best : null;
    };
    const openSlot = open ? slotFor(minutesOfDay(open.start)) : null;
    const medDur = openSlot ? openSlot.medDur : slots.length ? slots[0].medDur : 60;
    const expectedReturn = open ? open.start + medDur * MIN : null;
    let nextAt = Infinity;
    let chosen = null;
    slots.forEach((slot2) => {
      const at = nextOccurrence(slot2.center, now2, expectedReturn != null ? expectedReturn : now2);
      if (at < nextAt) {
        nextAt = at;
        chosen = slot2;
      }
    });
    const slot = chosen;
    const winPad = slot ? Math.max(8, Math.round(slot.spread) + 4) : 15;
    let conf = 0;
    if (slot) {
      const consistency = Math.max(0, Math.min(1, 1 - slot.spread / 42));
      const sample = Math.min(25, slot.count * 1.3);
      const recent = closed.some(
        (c) => c.start > now2 - 2 * DAY && Math.abs(circDiff(minutesOfDay(c.start), slot.center)) <= 55
      ) ? 10 : 0;
      conf = Math.round(Math.min(96, 34 + sample + consistency * 26 + recent));
    }
    let hits = 0;
    let attempts = 0;
    closed.forEach((cut, index) => {
      if (index < 6) return;
      const before = closed.slice(0, index);
      const prior = findSlots(before);
      if (!prior.length) return;
      let near = null;
      let gap = 999;
      prior.forEach((p) => {
        const g = Math.abs(circDiff(minutesOfDay(cut.start), p.center));
        if (g < gap) {
          gap = g;
          near = p;
        }
      });
      if (gap > 70) return;
      const tolerance = Math.max(10, Math.round(near.spread) + 6);
      attempts++;
      if (gap <= tolerance) hits++;
    });
    const hourly = Array.from(
      { length: 24 },
      (_, hour) => cuts.filter((c) => c.start > weekAgo && new Date(c.start).getHours() === hour).length
    );
    return {
      nextAt,
      winFrom: nextAt - winPad * MIN,
      winTo: nextAt + winPad * MIN,
      conf,
      medDur: slot ? slot.medDur : 60,
      basedOn: slot ? slot.count : 0,
      accuracy: attempts ? Math.round(hits / attempts * 100) : 0,
      accuracySamples: attempts,
      cuts7: cuts.filter((c) => c.start > weekAgo).length,
      minutes7: Math.round(
        cuts.filter((c) => c.start > weekAgo).reduce((sum, c) => {
          var _a2;
          return sum + ((_a2 = c.dur) != null ? _a2 : (now2 - c.start) / MIN);
        }, 0)
      ),
      isDark,
      darkSince: open ? open.start : null,
      expectedReturn,
      hourly
    };
  }
  function areaStats(area, cuts, now2) {
    const weekAgo = now2 - 7 * DAY;
    const week = cuts.filter((c) => c.start > weekAgo);
    const closed = week.filter((c) => c.dur !== null);
    const minutes = week.reduce((sum, c) => {
      var _a2;
      return sum + ((_a2 = c.dur) != null ? _a2 : Math.max(0, (now2 - c.start) / MIN));
    }, 0);
    const byHour = Array.from({ length: 24 }, (_, hour) => cuts.filter((c) => new Date(c.start).getHours() === hour).length);
    return {
      area,
      cuts7: week.length,
      minutes7: Math.round(minutes),
      avgDur: closed.length ? Math.round(closed.reduce((s, c) => {
        var _a2;
        return s + ((_a2 = c.dur) != null ? _a2 : 0);
      }, 0) / closed.length) : 0,
      worstHour: byHour.indexOf(Math.max(...byHour)),
      isDark: cuts.some((c) => c.end === null && c.start <= now2)
    };
  }
  var TECH = [
    { name: "TypeScript + esbuild", role: "اللغة: كود واحد بيتحوّل لملف JavaScript واحد حوالي ١١٠ كيلوبايت، من غير مكتبات وقت التشغيل" },
    { name: "HTML / CSS / JavaScript", role: "الواجهة اللي بتفتح على الموبايل، بخطوط النظام العربية واتجاه RTL" },
    { name: "Web App Manifest + Service Worker", role: "تثبيت التطبيق على الشاشة والفتح من غير إنترنت" },
    { name: "Web Notifications + Vibration", role: "تنبيه قبل القطع بنص ساعة وتنبيه رجوع النور" },
    { name: "Geolocation API", role: "زر «حدد موقعي» يختار أقرب محافظة ومنطقة بمسافة هافرساين" },
    { name: "Supabase (PostgreSQL + PostgREST)", role: "قاعدة بيانات البلاغات والتأكيدات والتوقعات بواجهة REST جاهزة" },
    { name: "Row Level Security", role: "مفتاح المتصفح يقرأ ويضيف بس، مفيش تعديل ولا حذف" },
    { name: "localStorage", role: "المنطقة المختارة والبلاغات ومعرّف الجهاز اللي بيتحسب بيه التأكيد" },
    { name: "SVG مرسوم بالكود", role: "رسوم لوحة شركة الكهرباء" },
    { name: "GitHub Pages + Render (نسخة احتياطية)", role: "استضافة ملفات التطبيق على HTTPS" }
  ];

  // src/app.ts
  var _a;
  var API = ((_a = window.FANOUS_API) != null ? _a : "").replace(/\/$/, "");
  var RELAY = "https://niphouglkjbmgknorulq.supabase.co";
  var RELAY_KEY = "sb_publishable_POskqXhLugUoFpqTUlkm7Q_lrra65Cg";
  var APP_URL = "https://aserabdelaal.github.io/fanous-eg/";
  var CONFIRM_NEEDED = 2;
  var PRED_LEAD_MIN = 30;
  var SYNC_ON = Boolean(API) || Boolean(RELAY);
  var store = {
    get(key, fallback) {
      try {
        const raw = window.localStorage.getItem(`fanous:${key}`);
        return raw == null ? fallback : JSON.parse(raw);
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem(`fanous:${key}`, JSON.stringify(value));
      } catch {
      }
    }
  };
  var DEVICE = (() => {
    let id = store.get("device", "");
    if (!id) {
      id = `d-${Math.random().toString(36).slice(2, 9)}${Date.now().toString(36).slice(-4)}`;
      store.set("device", id);
    }
    return id;
  })();
  var state = {
    govId: store.get("gov", "portsaid"),
    areaId: store.get("area", "portsaid-0"),
    tab: "home",
    query: "",
    alertOn: store.get("alert", true),
    streetAlertOn: store.get("street", true),
    level: store.get("level", "street"),
    flash: null,
    broadcast: null,
    canInstall: false,
    geo: { status: "idle" },
    notifyState: ""
  };
  var now = Date.now();
  var history = buildAllHistory(now);
  var reports = store.get("reports", []).map((r) => ({ ...r, source: "report" }));
  var flags = store.get("flags", []);
  var preds = store.get("preds", []);
  var predHits = store.get("hits", []);
  var accuracy = { tested: 0, hits: 0, rate: 0, avgErr: 0, total: 0 };
  var deferredPrompt = null;
  var host = null;
  var alertedFor = 0;
  var reportSeq = 0;
  var VERSION = "v5.0";
  var flashTimer = 0;
  var predictCache = /* @__PURE__ */ new Map();
  function esc(value) {
    return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function currentArea() {
    return areaById(state.areaId);
  }
  function cutsFor(areaId) {
    var _a2;
    const own = reports.filter((r) => r.areaId === areaId).slice().sort((a, b) => a.start - b.start);
    if (dataMode(areaId) === "real") return own;
    const base = (_a2 = history.get(areaId)) != null ? _a2 : [];
    if (!own.length) return base;
    const cleaned = base.filter(
      (cut) => !own.some((report) => {
        var _a3;
        if (report.end == null) return cut.end === null;
        const reportEnd = report.end;
        return cut.start < reportEnd && ((_a3 = cut.end) != null ? _a3 : Number.MAX_SAFE_INTEGER) > report.start;
      })
    );
    return [...cleaned, ...own].sort((a, b) => a.start - b.start);
  }
  function predictionFor(areaId) {
    const minute = Math.floor(now / MIN);
    const key = `${areaId}:${minute}:${reportSeq}`;
    const cached = predictCache.get(areaId);
    if (cached && cached.key === key) return cached.value;
    const value = predict(areaById(areaId), cutsFor(areaId), now);
    const openNow = darkNow(areaId);
    if (openNow) {
      value.isDark = true;
      value.darkSince = openNow.start;
      value.expectedReturn = openNow.start + (value.medDur || 60) * MIN;
    } else if (value.isDark) {
      value.isDark = false;
      value.darkSince = null;
      value.expectedReturn = null;
    }
    predictCache.set(areaId, { key, value });
    return value;
  }
  function reportKeyOf(report) {
    return `${report.areaId}:${report.start}`;
  }
  function flagsOf(key) {
    return flags.filter((f) => f.key === key);
  }
  function confirmCount(key) {
    const seen = /* @__PURE__ */ new Set();
    flagsOf(key).forEach((f) => {
      if (f.verdict === "confirm") seen.add(f.deviceId);
    });
    return seen.size;
  }
  function wrongCount(key) {
    const seen = /* @__PURE__ */ new Set();
    flagsOf(key).forEach((f) => {
      if (f.verdict === "wrong") seen.add(f.deviceId);
    });
    return seen.size;
  }
  function myFlag(key) {
    return flags.find((f) => f.key === key && f.deviceId === DEVICE) || null;
  }
  function levelOf(report) {
    return report.level === "building" ? "building" : "street";
  }
  function reportConfirmed(report) {
    if (levelOf(report) === "building") return false;
    const key = reportKeyOf(report);
    const yes = confirmCount(key);
    return yes >= CONFIRM_NEEDED && yes > wrongCount(key);
  }
  function realReports(areaId) {
    return reports.filter((r) => r.areaId === areaId).slice().sort((a, b) => a.start - b.start);
  }
  function dataMode(areaId) {
    const own = realReports(areaId);
    if (!own.length) return "demo";
    return findSlots(own).length ? "real" : "partial";
  }
  function modeLabel(areaId) {
    const mode = dataMode(areaId);
    const n = realReports(areaId).length;
    if (mode === "real") return `\u0628\u064A\u0627\u0646\u0627\u062A \u062D\u0642\u064A\u0642\u064A\u0629 \xB7 ${n} \u0628\u0644\u0627\u063A`;
    if (mode === "partial") return `\u0628\u0644\u0627\u063A\u0627\u062A \u062D\u0642\u064A\u0642\u064A\u0629 (${n}) \xB7 \u0627\u0644\u062A\u0648\u0642\u0639 \u0644\u0633\u0647 \u062A\u062C\u0631\u064A\u0628\u064A`;
    return "\u0628\u064A\u0627\u0646\u0627\u062A \u062A\u062C\u0631\u064A\u0628\u064A\u0629";
  }
  function darkNow(areaId) {
    const own = realReports(areaId);
    const open = own.find((r) => r.end === null && r.start <= now && reportConfirmed(r));
    if (open) return open;
    const back = own.filter((r) => r.end !== null && r.end > now - 3 * 60 * MIN && reportConfirmed(r));
    if (back.length) return null;
    if (dataMode(areaId) === "real") return null;
    const demo = (history.get(areaId) || []).filter((c) => c.end === null && c.start <= now);
    return demo.length ? demo[demo.length - 1] : null;
  }
  function computeAccuracy() {
    const map = /* @__PURE__ */ new Map();
    predHits.forEach((h) => map.set(`${h.areaId}:${h.predictedAt}`, h));
    const list = [...map.values()];
    const tested = list.length;
    const good = list.filter((h) => Math.abs(h.errorMin) <= (h.windowMin || 15)).length;
    const avgErr = tested ? Math.round(list.reduce((sum, h) => sum + Math.abs(h.errorMin), 0) / tested) : 0;
    const total = new Set(preds.map((x) => `${x.areaId}:${x.predictedAt}`)).size;
    return { tested, hits: good, rate: tested ? Math.round(good / tested * 100) : 0, avgErr, total };
  }
  function recordPrediction(areaId) {
    const p = predictionFor(areaId);
    if (!isFinite(p.nextAt)) return;
    if (p.nextAt - now < PRED_LEAD_MIN * MIN) return;
    const key = `${areaId}:${p.nextAt}`;
    if (preds.some((x) => `${x.areaId}:${x.predictedAt}` === key)) return;
    const entry = {
      areaId,
      predictedAt: p.nextAt,
      madeAt: now,
      windowMin: Math.max(5, Math.round((p.winTo - p.nextAt) / MIN)),
      deviceId: DEVICE
    };
    preds = [...preds, entry];
    store.set("preds", preds);
    accuracy = computeAccuracy();
    void postPrediction(entry);
  }
  function recordHit(areaId, actualAt) {
    const done = new Set(predHits.map((h) => `${h.areaId}:${h.predictedAt}`));
    const near = preds.filter((p) => p.areaId === areaId && !done.has(`${p.areaId}:${p.predictedAt}`)).filter((p) => actualAt >= p.predictedAt - 90 * MIN && actualAt <= p.predictedAt + 90 * MIN).sort((a, b) => Math.abs(actualAt - a.predictedAt) - Math.abs(actualAt - b.predictedAt));
    if (!near.length) return;
    const p = near[0];
    const entry = {
      areaId,
      predictedAt: p.predictedAt,
      actualAt,
      errorMin: Math.round((actualAt - p.predictedAt) / MIN),
      windowMin: p.windowMin || 15,
      deviceId: DEVICE
    };
    predHits = [...predHits, entry];
    store.set("hits", predHits);
    accuracy = computeAccuracy();
    void postHit(entry);
  }
  function addFlag(report, verdict, level) {
    const key = reportKeyOf(report);
    const flag = {
      key,
      areaId: report.areaId,
      startedAt: report.start,
      deviceId: DEVICE,
      level: level || levelOf(report),
      verdict,
      at: now
    };
    flags = myFlag(key) ? flags.map((f) => f.key === key && f.deviceId === DEVICE ? flag : f) : [...flags, flag];
    store.set("flags", flags);
    reportSeq++;
    void pushFlag(flag);
  }
  function confirmReport(id) {
    const report = reports.find((r) => r.id === id);
    if (!report) return;
    if (myFlag(reportKeyOf(report))) {
      flash("\u0627\u0646\u062A \u0623\u0643\u062F\u062A \u0627\u0644\u0628\u0644\u0627\u063A \u062F\u0647 \u0642\u0628\u0644 \u0643\u062F\u0647.");
      return;
    }
    addFlag(report, "confirm", levelOf(report));
    const yes = confirmCount(reportKeyOf(report));
    flash(yes >= CONFIRM_NEEDED ? "\u0627\u0644\u0628\u0644\u0627\u063A \u0627\u062A\u0623\u0643\u062F \u0645\u0646 \u0623\u0643\u062A\u0631 \u0645\u0646 \u062C\u0647\u0627\u0632 \u0648\u0628\u0642\u0649 \u0645\u062D\u0633\u0648\u0628." : `\u0627\u0644\u0628\u0644\u0627\u063A \u0628\u0642\u0649 \u0639\u0644\u064A\u0647 ${yes} \u062A\u0623\u0643\u064A\u062F. \u0645\u062D\u062A\u0627\u062C ${CONFIRM_NEEDED} \u0642\u0628\u0644 \u0645\u0627 \u064A\u062A\u062D\u0633\u0628.`);
    paint();
  }
  function disputeReport(id) {
    const report = reports.find((r) => r.id === id);
    if (!report) return;
    addFlag(report, "wrong", levelOf(report));
    flash("\u0627\u062A\u0633\u062C\u0644 \u0625\u0646 \u0627\u0644\u0628\u0644\u0627\u063A \u0645\u0634 \u0635\u062D. \u0644\u0648 \u0627\u0644\u062A\u0635\u062D\u064A\u062D\u0627\u062A \u0628\u0642\u062A \u0623\u0643\u062A\u0631 \u0645\u0646 \u0627\u0644\u062A\u0623\u0643\u064A\u062F\u0627\u062A\u060C \u0627\u0644\u0628\u0644\u0627\u063A \u0645\u0634 \u0628\u064A\u062A\u062D\u0633\u0628.");
    paint();
  }
  function shareApp() {
    const text = `\u0641\u0627\u0646\u0648\u0633 \u0628\u064A\u0642\u0648\u0644\u0643 \u0627\u0644\u0642\u0637\u0639\u0629 \u0627\u0644\u062C\u0627\u064A\u0629 \u0641\u064A \u0645\u0646\u0637\u0642\u062A\u0643 \u0642\u0628\u0644\u0647\u0627 \u0628\u0646\u0635 \u0633\u0627\u0639\u0629. \u0627\u0641\u062A\u062D \u0627\u0644\u0644\u064A\u0646\u0643 \u0648\u0623\u0636\u0641\u0647 \u0639\u0644\u0649 \u0634\u0627\u0634\u062A\u0643: ${APP_URL}`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    try {
      window.open(url, "_blank");
    } catch {
      window.location.href = url;
    }
    flash("\u0627\u0644\u0644\u064A\u0646\u0643 \u062C\u0627\u0647\u0632 \u0641\u064A \u0648\u0627\u062A\u0633\u0627\u0628. \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u062C\u064A\u0631\u0627\u0646 \u0648\u0627\u0628\u0639\u062A\u0647.");
  }
  function flash(message) {
    state.flash = message;
    window.clearTimeout(flashTimer);
    flashTimer = window.setTimeout(() => {
      state.flash = null;
      paint();
    }, 5e3);
    paint();
  }
  function vibrate(pattern) {
    try {
      if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") navigator.vibrate(pattern);
    } catch {
    }
  }
  async function fireNotify(title, body2) {
    var _a2;
    if (typeof Notification === "undefined") return false;
    if (Notification.permission !== "granted") return false;
    const options = {
      body: body2,
      icon: "icons/icon-192.png",
      badge: "icons/icon-192.png",
      tag: "fanous-alert",
      lang: "ar",
      dir: "rtl",
      vibrate: [90, 60, 90]
    };
    try {
      const registration = await ((_a2 = navigator.serviceWorker) == null ? void 0 : _a2.getRegistration());
      if (registration) {
        await registration.showNotification(title, options);
        return true;
      }
      new Notification(title, options);
      return true;
    } catch {
      return false;
    }
  }
  function lantern(lit) {
    return `<svg class="fanous-lantern ${lit ? "is-lit" : ""}" viewBox="0 0 40 56" aria-hidden="true" focusable="false">
<path d="M20 2v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
<path d="M11 9h18l2 4H9z" fill="currentColor" opacity="0.9"/>
<path d="M12 13h16l3 27a8 8 0 0 1-8 8h-6a8 8 0 0 1-8-8z" fill="currentColor" opacity="0.14" stroke="currentColor" stroke-width="1.2"/>
<path d="M20 20c3.6 4.4 5.4 7 5.4 9.6a5.4 5.4 0 0 1-10.8 0c0-2.6 1.8-5.2 5.4-9.6z" fill="currentColor"/>
<path d="M14 50h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
  }
  function dot(on) {
    return `<span class="fanous-dot ${on ? "is-on" : "is-off"}" aria-hidden="true"></span>`;
  }
  function meter(value, tone, label) {
    return `<div class="fanous-meter is-${tone}" role="img" aria-label="${esc(label)}"><span style="width:${Math.max(
      2,
      Math.min(100, value)
    )}%"></span></div>`;
  }
  function toggle(on, act, label) {
    return `<button type="button" role="switch" aria-checked="${on}" aria-label="${esc(
      label
    )}" class="fanous-toggle ${on ? "is-on" : ""}" data-act="${act}"><span class="fanous-toggle-knob"></span></button>`;
  }
  function section(label, hint, body2) {
    return `<section class="fanous-section"><div class="fanous-section-head"><h2 class="fanous-section-title">${esc(
      label
    )}</h2>${hint ? `<span class="fanous-section-hint">${esc(hint)}</span>` : ""}</div>${body2}</section>`;
  }
  function hoursChart(hourly, peak, scale = 44) {
    const max = Math.max(1, ...hourly);
    return `<div class="fanous-hours">${hourly.map(
      (value, hour) => `<div class="fanous-hour"><span class="fanous-hour-bar ${hour === peak ? "is-peak" : ""}" style="height:${6 + value / max * scale}px"></span><span class="fanous-hour-label ${hour % 6 === 0 ? "is-shown" : ""}">${hour % 6 === 0 ? hour : ""}</span></div>`
    ).join("")}</div>`;
  }
  function header() {
    var _a2;
    const gov = govById(state.govId);
    const area = currentArea();
    const tabs = [
      { id: "home", label: "\u0645\u0646\u0637\u0642\u062A\u064A" },
      { id: "areas", label: "\u0627\u0644\u0645\u0646\u0627\u0637\u0642" },
      { id: "company", label: "\u0627\u0644\u0634\u0631\u0643\u0629" },
      { id: "about", label: "\u0627\u0644\u0645\u0634\u0631\u0648\u0639" }
    ];
    const geoLine = state.geo.status === "asking" ? "\u0628\u0646\u062F\u0648\u0631 \u0639\u0644\u0649 \u0645\u0648\u0642\u0639\u0643\u2026" : state.geo.status === "done" || state.geo.status === "failed" ? (_a2 = state.geo.message) != null ? _a2 : "" : "";
    return `<header class="fanous-brand">
    <div class="fanous-brand-mark">${lantern(true)}</div>
    <div class="fanous-brand-text">
        <h1>\u0641\u0627\u0646\u0648\u0633</h1>
        <p class="fanous-lede">\u0628\u064A\u0642\u0648\u0644\u0643 \u0627\u0644\u0642\u0637\u0639\u0629 \u0627\u0644\u062C\u0627\u064A\u0629 \u0641\u064A \u0645\u0646\u0637\u0642\u062A\u0643 \u0627\u0645\u062A\u0649\u060C \u0648\u064A\u0646\u0628\u0647\u0643 \u0642\u0628\u0644\u0647\u0627 \u0628\u0646\u0635 \u0633\u0627\u0639\u0629. \u0627\u0644\u062A\u0648\u0642\u0639 \u0645\u062D\u0633\u0648\u0628 \u0645\u0646 \u0633\u062C\u0644 \u0642\u0637\u0639 \u0627\u0644\u0645\u0646\u0637\u0642\u0629\u060C \u0645\u0634 \u062A\u0646\u0628\u0624 \u0631\u0633\u0645\u064A \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629.</p>
    </div>
</header>
<div class="fanous-picker">
    <label class="fanous-field">
        <span>\u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629</span>
        <select data-act="gov" aria-label="\u0627\u062E\u062A\u0631 \u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629">${GOVS.map(
      (item) => `<option value="${item.id}" ${item.id === gov.id ? "selected" : ""}>${esc(item.name)}</option>`
    ).join("")}</select>
    </label>
    <div class="fanous-field fanous-field-area">
        <span>\u0627\u0644\u0645\u0646\u0637\u0642\u0629</span>
        <strong>${esc(area.name)}</strong>
    </div>
    <button type="button" class="fanous-locate" data-act="locate">\u062D\u062F\u062F \u0645\u0648\u0642\u0639\u064A</button>
</div>
<div class="fanous-search">
    <input type="search" data-act="search" value="${esc(state.query)}" placeholder="\u062F\u0648\u0651\u0631 \u0639\u0644\u0649 \u0645\u0646\u0637\u0642\u0629\u2026 \u0645\u062B\u0627\u0644: \u0627\u0644\u0645\u0639\u0627\u062F\u064A \u0623\u0648 \u0627\u0644\u0645\u0646\u0635\u0648\u0631\u0629" aria-label="\u0627\u0628\u062D\u062B \u0639\u0646 \u0645\u0646\u0637\u0642\u0629" />
    <span class="fanous-search-count">${AREA_COUNT} \u0645\u0646\u0637\u0642\u0629 \u0641\u064A ${GOVS.length} \u0645\u062D\u0627\u0641\u0638\u0629</span>
</div>
${geoLine ? `<div class="fanous-geo">${esc(geoLine)}</div>` : ""}
<nav class="fanous-tabs" aria-label="\u0623\u0642\u0633\u0627\u0645 \u0641\u0627\u0646\u0648\u0633">${tabs.map(
      (tab) => `<button type="button" data-act="tab" data-tab="${tab.id}" ${state.tab === tab.id ? 'aria-current="page"' : ""}>${tab.label}</button>`
    ).join("")}</nav>
${state.flash ? `<div class="fanous-flash" role="status">${esc(state.flash)}</div>` : ""}`;
  }
  function searchResults() {
    if (!state.query.trim()) return "";
    const results = searchAreas(state.query, 24);
    if (!results.length) {
      return section("\u0646\u062A\u064A\u062C\u0629 \u0627\u0644\u0628\u062D\u062B", "\u0645\u0641\u064A\u0634", `<div class="fanous-note">\u0645\u0641\u064A\u0634 \u0645\u0646\u0637\u0642\u0629 \u0628\u0627\u0644\u0627\u0633\u0645 \u062F\u0647. \u062C\u0631\u0651\u0628 \u0627\u0633\u0645 \u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629\u060C \u0623\u0648 \u0627\u062E\u062A\u0627\u0631\u0647\u0627 \u0645\u0646 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0641\u0648\u0642.</div>`);
    }
    return section(
      "\u0646\u062A\u064A\u062C\u0629 \u0627\u0644\u0628\u062D\u062B",
      `${results.length} \u0645\u0646\u0637\u0642\u0629`,
      `<div class="fanous-area-list">${results.map((area) => {
        var _a2;
        const p = predictionFor(area.id);
        return `<button type="button" class="fanous-area-row ${p.isDark ? "is-dark" : ""}" data-act="pick" data-area="${area.id}">
                <div class="fanous-area-main"><span class="fanous-area-name">${dot(!p.isDark)}${esc(area.name)}</span><span class="fanous-area-city">${esc(
          area.govName
        )}</span></div>
                <div class="fanous-area-status ${p.isDark ? "is-off" : "is-on"}">${p.isDark ? `\u0642\u0627\u0637\u0639 \u0628\u0642\u0627\u0644\u0647 ${minutesLabel((now - ((_a2 = p.darkSince) != null ? _a2 : now)) / MIN)}` : "\u0627\u0644\u0646\u0648\u0631 \u0634\u063A\u0627\u0644"}</div>
                <div class="fanous-area-numbers">
                    <div><span class="fanous-k">\u0627\u0644\u062C\u0627\u064A\u0629</span><strong>${clock(p.nextAt)}</strong></div>
                    <div><span class="fanous-k">\u062B\u0642\u0629</span><strong>${p.conf}%</strong></div>
                </div>
            </button>`;
      }).join("")}</div>`
    );
  }
  function accuracyCard() {
    const a = accuracy;
    const hint = a.tested ? `${a.tested} \u062A\u0648\u0642\u0639 \u0627\u062A\u0623\u0643\u062F \u0645\u0646 ${a.total} \u0645\u0633\u062C\u0644` : `${a.total} \u062A\u0648\u0642\u0639 \u0645\u0633\u062C\u0644 \xB7 0 \u0627\u062A\u0623\u0643\u062F`;
    const body = a.tested ? `<div class="fanous-big"><span class="fanous-big-value">${a.rate}%</span><span class="fanous-big-label">\u0645\u0646 \u0627\u0644\u062A\u0648\u0642\u0639\u0627\u062A \u0637\u0627\u0628\u0642\u062A \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0644\u064A \u062D\u0635\u0644</span></div>
    <div class="fanous-facts"><div><span>\u062A\u0648\u0642\u0639\u0627\u062A \u0627\u062A\u0623\u0643\u062F\u062A</span><strong>${a.tested}</strong></div><div><span>\u0645\u062A\u0648\u0633\u0637 \u0641\u0631\u0642 \u0627\u0644\u062A\u0648\u0642\u064A\u062A</span><strong>${a.avgErr} \u062F\u0642\u064A\u0642\u0629</strong></div><div><span>\u062A\u0648\u0642\u0639\u0627\u062A \u0645\u0633\u062C\u0644\u0629</span><strong>${a.total}</strong></div></div>
    <div class="fanous-caption">\u0627\u0644\u062A\u0648\u0642\u0639 \u0628\u064A\u062A\u062D\u0633\u0628 \u0635\u062D \u0644\u0648 \u0627\u0644\u0642\u0637\u0639 \u062D\u0635\u0644 \u062C\u0648\u0647 \u0627\u0644\u0646\u0627\u0641\u0630\u0629 \u0627\u0644\u0644\u064A \u0642\u0627\u0644\u0647\u0627. \u0628\u0646\u062D\u0633\u0628 \u0628\u0633 \u0627\u0644\u062A\u0648\u0642\u0639\u0627\u062A \u0627\u0644\u0644\u064A \u0627\u062A\u0633\u062C\u0644\u062A \u0642\u0628\u0644 \u0648\u0642\u062A\u0647\u0627 \u0628\u0646\u0635 \u0633\u0627\u0639\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644\u060C \u0648\u0627\u0644\u0644\u064A \u0628\u0639\u062F\u0647\u0627 \u062D\u0635\u0644 \u0642\u0637\u0639 \u0641\u0639\u0644\u064A \u062D\u062F \u0628\u0644\u0651\u063A \u0639\u0646\u0647 \u0641\u064A \u0646\u0641\u0633 \u0627\u0644\u0645\u0646\u0637\u0642\u0629.</div>` : `<div class="fanous-big"><span class="fanous-big-value">\u2014</span><span class="fanous-big-label">\u0644\u0633\u0647 \u0645\u0641\u064A\u0634 \u062A\u0648\u0642\u0639 \u0627\u062A\u0623\u0643\u062F</span></div>
    <div class="fanous-facts"><div><span>\u062A\u0648\u0642\u0639\u0627\u062A \u0645\u0633\u062C\u0644\u0629</span><strong>${a.total}</strong></div><div><span>\u0627\u062A\u0623\u0643\u062F \u0645\u0646\u0647\u0627</span><strong>0</strong></div></div>
    <div class="fanous-caption">\u0627\u0644\u0631\u0642\u0645 \u0645\u0634 \u0628\u064A\u062A\u062D\u0633\u0628 \u0645\u0646 \u063A\u064A\u0631 \u062A\u0627\u0631\u064A\u062E. \u0627\u0644\u062A\u0648\u0642\u0639 \u0628\u064A\u062A\u062D\u0633\u0628 \u0644\u0645\u0627 \u064A\u062A\u0633\u062C\u0644 \u0642\u0628\u0644 \u0648\u0642\u062A\u0647 \u0628\u0646\u0635 \u0633\u0627\u0639\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u064A\u062D\u0635\u0644 \u0642\u0637\u0639 \u0641\u0639\u0644\u064A \u062D\u062F \u0628\u0644\u0651\u063A \u0639\u0646\u0647 \u0641\u064A \u0646\u0641\u0633 \u0627\u0644\u0645\u0646\u0637\u0642\u0629. \u0623\u0648\u0644 \u0645\u0627 \u064A\u062D\u0635\u0644 \u062F\u0647\u060C \u0627\u0644\u0646\u0633\u0628\u0629 \u0648\u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u0641\u0631\u0642 \u0647\u064A\u0638\u0647\u0631\u0648\u0627 \u0647\u0646\u0627.</div>`;
    return section("\u062F\u0642\u0629 \u0627\u0644\u062A\u0648\u0642\u0639", hint, `<div class="fanous-card">${body}</div>`);
  }
  function home() {
    var _a2, _b;
    const area = currentArea();
    const p = predictionFor(area.id);
    const mode = dataMode(area.id);
    const pending = realReports(area.id).filter((r) => r.end === null && !reportConfirmed(r));
    recordPrediction(area.id);
    const soon = p.nextAt - now;
    const within = !p.isDark && soon <= 30 * MIN;
    const elapsed = p.isDark && p.darkSince ? (now - p.darkSince) / MIN : 0;
    const span = p.isDark && p.expectedReturn && p.darkSince ? (p.expectedReturn - p.darkSince) / MIN : 1;
    const recent = cutsFor(area.id).filter((c) => c.end !== null && c.start <= now).slice(-6).reverse();
    const peakHour = p.hourly.indexOf(Math.max(...p.hourly));
    const print = fingerprint(area);
    const feed = feedFor(area);
    const statusCard = `<section class="fanous-card ${p.isDark ? "is-dark" : "is-live"}">
    <div class="fanous-status-top">${lantern(!p.isDark)}<div><div class="fanous-eyebrow">${esc(area.name)} \xB7 ${esc(
      area.govName
    )} <span class="fanous-chip is-${mode}">${esc(modeLabel(area.id))}</span></div><div class="fanous-status ${p.isDark ? "is-off" : "is-on"}">${p.isDark ? "\u0627\u0644\u0646\u0648\u0631 \u0642\u0627\u0637\u0639" : "\u0627\u0644\u0646\u0648\u0631 \u0634\u063A\u0627\u0644"}</div></div></div>
    ${p.isDark ? `<div class="fanous-big"><span class="fanous-big-value">${countdown(
      ((_a2 = p.expectedReturn) != null ? _a2 : now) - now
    )}</span><span class="fanous-big-label">\u0641\u0627\u0636\u0644 \u0639\u0644\u0649 \u0627\u0644\u0631\u062C\u0648\u0639 \u0627\u0644\u0645\u062A\u0648\u0642\u0639</span></div>
        <div class="fanous-progress">${meter(elapsed / Math.max(1, span) * 100, "red", "\u0648\u0642\u062A \u0627\u0644\u0642\u0637\u0639\u0629")}
        <div class="fanous-caption">${elapsed < 1 ? "\u0642\u0627\u0637\u0639 \u0645\u0646 \u062F\u0642\u064A\u0642\u0629" : `\u0642\u0627\u0637\u0639 \u0628\u0642\u0627\u0644\u0647 ${minutesLabel(elapsed)}`}\u060C \u0648\u0627\u0644\u0645\u062A\u0648\u0642\u0639 \u0625\u0646\u0647 \u064A\u0631\u062C\u0639 ${clock((_b = p.expectedReturn) != null ? _b : now)}.</div></div>` : `<div class="fanous-big"><span class="fanous-big-value">${clock(p.nextAt)}</span><span class="fanous-big-label">\u0627\u0644\u0642\u0637\u0639\u0629 \u0627\u0644\u062C\u0627\u064A\u0629 \u0627\u0644\u0645\u062A\u0648\u0642\u0639\u0629</span><span class="fanous-countdown">\u0641\u0627\u0636\u0644 <bdi data-tick="countdown">${countdown(
      soon
    )}</bdi></span></div>
        <div class="fanous-caption">\u0627\u0644\u0646\u0627\u0641\u0630\u0629 \u0627\u0644\u0645\u062A\u0648\u0642\u0639\u0629 \u0628\u064A\u0646 ${clock(p.winFrom)} \u0648${clock(p.winTo)}. \u0627\u0644\u0645\u062F\u0629 \u0627\u0644\u0645\u0639\u062A\u0627\u062F\u0629 ${minutesLabel(
      p.medDur
    )}.</div>`}
    <div class="fanous-conf"><div class="fanous-conf-head"><span>\u062B\u0642\u0629 \u0627\u0644\u062A\u0648\u0642\u0639 ${mode === "real" ? '<span class="fanous-tag is-ok">\u0645\u0646 \u0628\u0644\u0627\u063A\u0627\u062A \u062D\u0642\u064A\u0642\u064A\u0629</span>' : '<span class="fanous-tag is-wait">\u0645\u0646 \u0627\u0644\u0633\u062C\u0644 \u0627\u0644\u062A\u062C\u0631\u064A\u0628\u064A</span>'}</span><strong>${p.conf}%</strong></div>
    ${meter(p.conf, "teal", `\u062B\u0642\u0629 ${p.conf}%`)}
    <div class="fanous-caption">\u0645\u0628\u0646\u064A \u0639\u0644\u0649 ${cutsWord(p.basedOn)} \u0641\u064A \u0646\u0641\u0633 \u0627\u0644\u0646\u0627\u0641\u0630\u0629\u060C \u0648\u0627\u062E\u062A\u0628\u0627\u0631 \u0631\u062C\u0639\u064A \u0639\u0644\u0649 \u0646\u0641\u0633 \u0627\u0644\u0633\u062C\u0644 \u0637\u0627\u0628\u0642 \u0627\u0644\u0648\u0627\u0642\u0639 \u0641\u064A ${p.accuracy}% \u0645\u0646 \u0622\u062E\u0631 ${cutsWord(
      p.accuracySamples
    )}.</div></div>
    ${pending.length ? `<div class="fanous-wait">\u0641\u064A\u0647 ${pending.length} \u0628\u0644\u0627\u063A \u0642\u0637\u0639 \u0644\u0633\u0647 \u0645\u0633\u062A\u0646\u064A \u062A\u0623\u0643\u064A\u062F \u0645\u0646 \u062C\u0647\u0627\u0632 \u062A\u0627\u0646\u064A. \u0645\u0634 \u0628\u064A\u062A\u062D\u0633\u0628 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0642\u0628\u0644 \u0643\u062F\u0647.</div>` : ""}
    <div class="fanous-level"><span>\u0627\u0644\u0628\u0644\u0627\u063A \u0639\u0646:</span>
        <button type="button" class="${state.level === "street" ? "is-on" : ""}" data-act="level" data-level="street">\u0627\u0644\u0634\u0627\u0631\u0639 \u0643\u0644\u0647</button>
        <button type="button" class="${state.level === "building" ? "is-on" : ""}" data-act="level" data-level="building">\u0639\u0645\u0627\u0631\u062A\u064A \u0628\u0633</button>
    </div>
    <div class="fanous-actions">
        <button type="button" class="fanous-btn is-cut" data-act="cut">\u0627\u0644\u0646\u0648\u0631 \u0642\u0637\u0639</button>
        <button type="button" class="fanous-btn is-back" data-act="back">\u0627\u0644\u0646\u0648\u0631 \u0631\u062C\u0639</button>
    </div>
</section>`;
    const alertCard = `<div class="fanous-alert ${within && state.alertOn ? "is-live" : ""}">
    <div class="fanous-alert-text">${!state.alertOn ? "\u0627\u0644\u062A\u0646\u0628\u064A\u0647 \u0642\u0628\u0644 \u0627\u0644\u0642\u0637\u0639 \u0645\u0642\u0641\u0648\u0644." : p.isDark ? "\u0627\u0644\u062A\u0646\u0628\u064A\u0647 \u0634\u063A\u0627\u0644. \u0623\u0648\u0644 \u0645\u0627 \u0627\u0644\u0646\u0648\u0631 \u064A\u0631\u062C\u0639\u060C \u0628\u0646\u062D\u0633\u0628 \u0627\u0644\u0642\u0637\u0639\u0629 \u0627\u0644\u062C\u0627\u064A\u0629 \u0648\u0646\u0646\u0628\u0647\u0643 \u0642\u0628\u0644\u0647\u0627 \u0628\u0646\u0635 \u0633\u0627\u0639\u0629." : within ? `\u0627\u0644\u0642\u0637\u0639\u0629 \u0645\u062A\u0648\u0642\u0639\u0629 \u0643\u0645\u0627\u0646 ${countdown(soon)} \u2014 \u0627\u0644\u062A\u0646\u0628\u064A\u0647 \u0647\u064A\u0636\u0631\u0628 \u062F\u0644\u0648\u0642\u062A\u064A\u060C \u0648\u0642\u0628\u0644\u0647\u0627 \u0628\u0646\u0635 \u0633\u0627\u0639\u0629.` : `\u0627\u0644\u062A\u0646\u0628\u064A\u0647 \u0634\u063A\u0627\u0644. \u0647\u064A\u0636\u0631\u0628 \u0642\u0628\u0644 ${clock(p.nextAt)} \u0628\u0646\u0635 \u0633\u0627\u0639\u0629\u060C \u064A\u0639\u0646\u064A ${clock(p.nextAt - 30 * MIN)}.`}</div>
    <div class="fanous-alert-side">${toggle(state.alertOn, "toggle-alert", "\u062A\u0646\u0628\u064A\u0647 \u0642\u0628\u0644 \u0627\u0644\u0642\u0637\u0639 \u0628\u0646\u0635 \u0633\u0627\u0639\u0629")}</div>
</div>`;
    const installCard = installSection();
    const streetCard = `<section class="fanous-card">
    <div class="fanous-card-head"><h3>\u0642\u0646\u0627\u0629 \u0627\u0644\u0645\u0646\u0637\u0642\u0629</h3>${toggle(state.streetAlertOn, "toggle-street", "\u062A\u0646\u0628\u064A\u0647\u0627\u062A \u0627\u0644\u0645\u0646\u0637\u0642\u0629")}</div>
    <div class="fanous-caption">${esc(area.name)} \xB7 ${print.devices} \u062C\u0647\u0627\u0632 \u0645\u062A\u0633\u062C\u0644 \xB7 ${esc(area.govName)}</div>
    ${state.broadcast && state.broadcast.areaId === area.id ? deliveryBlock(state.broadcast.count, state.broadcast.at) : `<div class="fanous-note">\u0644\u0645\u0627 \u0627\u0644\u0646\u0648\u0631 \u064A\u0631\u062C\u0639 \u0641\u064A \u0645\u0646\u0637\u0642\u062A\u0643\u060C \u0643\u0644 \u062C\u0647\u0627\u0632 \u0645\u062A\u0633\u062C\u0644 \u0641\u064A \u0646\u0641\u0633 \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0628\u064A\u0648\u0635\u0644\u0647 \u062A\u0646\u0628\u064A\u0647 \u2014 \u0645\u0646 \u063A\u064A\u0631 \u0645\u0627 \u062D\u062F \u064A\u0641\u062A\u062D \u0627\u0644\u062A\u0637\u0628\u064A\u0642. \u062F\u0648\u0633 \xAB\u0627\u0644\u0646\u0648\u0631 \u0631\u062C\u0639\xBB \u0648\u0634\u0648\u0641 \u0627\u0644\u062A\u0646\u0628\u064A\u0647 \u0648\u0647\u0648 \u0628\u064A\u062A\u0648\u0632\u0639.</div>`}
</section>`;
    const historyBlock = section(
      "\u0633\u062C\u0644 \u0627\u0644\u0642\u0637\u0639",
      `${p.cuts7} \u0642\u0637\u0639\u0629 \u0641\u064A 7 \u0623\u064A\u0627\u0645 \xB7 ${minutesLabel(p.minutes7)}`,
      `<div class="fanous-history">${recent.map(
        (cut) => {
          var _a3, _b2;
          return `<div class="fanous-history-row"><div class="fanous-history-top"><span class="fanous-history-day">${dayName(
            cut.start
          )} ${dayMonth(cut.start)}</span><strong>${minutesLabel((_a3 = cut.dur) != null ? _a3 : 0)}</strong></div><span class="fanous-history-time">\u0645\u0646 ${clock(
            cut.start
          )} \u0644\u0640 ${clock((_b2 = cut.end) != null ? _b2 : cut.start)}</span></div>`;
        }
      ).join("")}</div>
    ${hoursChart(p.hourly, peakHour)}
    <div class="fanous-caption">\u0627\u0644\u0642\u0637\u0639 \u0639\u0644\u0649 \u0645\u062F\u0627\u0631 \u0627\u0644\u064A\u0648\u0645 \u0641\u064A ${esc(area.name)}. \u0623\u0637\u0648\u0644 \u0639\u0645\u0648\u062F \u0647\u0648 \u0627\u0644\u0633\u0627\u0639\u0629 ${String(peakHour).padStart(2, "0")}:00.</div>`
    );
    const feedBlock = section(
      "\u0622\u062E\u0631 \u0627\u0644\u0628\u0644\u0627\u063A\u0627\u062A",
      esc(area.govName),
      `<div class="fanous-feed">${feed.map((item) => feedRow(item)).join("")}</div><div class="fanous-caption">${SYNC_ON ? "\u0628\u0644\u0627\u063A\u0627\u062A \u0643\u0644 \u0627\u0644\u0623\u062C\u0647\u0632\u0629 \u0628\u062A\u0648\u0635\u0644 \u0647\u0646\u0627 \u0643\u0644 \u0662\u0660 \u062B\u0627\u0646\u064A\u0629. \u0628\u0644\u0627\u063A\u0643 \u0645\u062D\u0641\u0648\u0638 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643 \u0643\u0645\u0627\u0646." : "\u0627\u0644\u0628\u0644\u0627\u063A\u0627\u062A \u0647\u0646\u0627 \u0645\u062D\u0641\u0648\u0638\u0629 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643\u060C \u0648\u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0644\u064A \u0639\u0644\u0649 \u0633\u064A\u0631\u0641\u0631 \u0628\u062A\u0648\u0635\u0644 \u0644\u0643\u0644 \u0627\u0644\u0623\u062C\u0647\u0632\u0629 \u0641\u064A \u0646\u0641\u0633 \u0627\u0644\u0645\u0646\u0637\u0642\u0629."}</div>`
    );
    const shareCard = `<section class="fanous-card"><div class="fanous-card-head"><h3>\u0634\u0627\u0631\u0643 \u0641\u0627\u0646\u0648\u0633 \u0645\u0639 \u062C\u064A\u0631\u0627\u0646\u0643</h3></div>
    <div class="fanous-note">\u0643\u0644 \u062C\u0647\u0627\u0632 \u062C\u062F\u064A\u062F \u0641\u064A \u0645\u0646\u0637\u0642\u062A\u0643 \u0628\u064A\u062E\u0644\u064A \u0627\u0644\u0628\u0644\u0627\u063A\u0627\u062A \u0623\u062F\u0642\u060C \u0648\u0627\u0644\u062A\u0648\u0642\u0639 \u064A\u062A\u062D\u0648\u0644 \u0645\u0646 \u0633\u062C\u0644 \u062A\u062C\u0631\u064A\u0628\u064A \u0644\u0628\u0644\u0627\u063A\u0627\u062A \u062D\u0642\u064A\u0642\u064A\u0629.</div>
    <div class="fanous-actions is-tight"><button type="button" class="fanous-btn is-ghost" data-act="share">\u0627\u0628\u0639\u062A \u0627\u0644\u0644\u064A\u0646\u0643 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628</button></div>
</section>`;
    return `${searchResults()}
<div class="fanous-home"><div class="fanous-col">${statusCard}${accuracyCard()}${alertCard}${installCard}${streetCard}${shareCard}</div>
<div class="fanous-col">${historyBlock}${feedBlock}</div></div>`;
  }
  function deliveryBlock(count, at) {
    return `<div class="fanous-delivery"><div class="fanous-delivery-head"><span>\u062A\u0646\u0628\u064A\u0647 \u0627\u0644\u0631\u062C\u0648\u0639 \u0627\u062A\u0633\u0644\u0651\u0645 \u0644\u0640 ${count} \u062C\u0647\u0627\u0632</span><span class="fanous-delivery-time">${clock(
      at
    )}</span></div><div class="fanous-devices">${Array.from({ length: 18 }, () => `<span class="is-on"></span>`).join(
      ""
    )}</div><div class="fanous-caption">\u0643\u0644 \u062C\u0647\u0627\u0632 \u0645\u062A\u0633\u062C\u0644 \u0641\u064A \u0646\u0641\u0633 \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0648\u0635\u0644\u0647 \u0625\u0646 \u0627\u0644\u0646\u0648\u0631 \u0631\u062C\u0639.</div></div>`;
  }
  function installSection() {
    const supported = typeof navigator !== "undefined" && "serviceWorker" in navigator;
    const standalone = typeof window !== "undefined" && (window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true);
    const note = state.notifyState;
    const body2 = standalone ? `<div class="fanous-note">\u0641\u0627\u0646\u0648\u0633 \u0645\u0641\u062A\u0648\u062D \u0643\u062A\u0637\u0628\u064A\u0642 \u0639\u0644\u0649 \u0634\u0627\u0634\u062A\u0643. \u0627\u0644\u062A\u0646\u0628\u064A\u0647\u0627\u062A \u0628\u062A\u0634\u062A\u063A\u0644 \u0645\u0646 \u0647\u0646\u0627.</div>` : state.canInstall ? `<button type="button" class="fanous-btn is-install" data-act="install">\u0623\u0636\u0641 \u0641\u0627\u0646\u0648\u0633 \u0639\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629</button>
           <div class="fanous-caption">\u0647\u064A\u062A\u0641\u062A\u062D \u0628\u0639\u062F\u0647\u0627 \u0639\u0644\u0649 \u0637\u0648\u0644 \u0645\u0646 \u063A\u064A\u0631 \u0634\u0631\u064A\u0637 \u0627\u0644\u0645\u062A\u0635\u0641\u062D\u060C \u0628\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u0623\u064A\u0642\u0648\u0646\u0629.</div>` : `<div class="fanous-note">\u0645\u0646 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u062A\u0635\u0641\u062D: \xAB\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629\xBB. \u0628\u0639\u062F\u0647\u0627 \u0628\u064A\u0641\u062A\u062D \u0641\u0627\u0646\u0648\u0633 \u0643\u062A\u0637\u0628\u064A\u0642 \u0645\u0633\u062A\u0642\u0644 \u0628\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u0623\u064A\u0642\u0648\u0646\u0629.${supported ? "" : " \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u062F\u0647 \u0645\u0634 \u0628\u064A\u062F\u0639\u0645 \u0627\u0644\u062A\u062B\u0628\u064A\u062A."}</div>`;
    return `<section class="fanous-card"><div class="fanous-card-head"><h3>\u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0648\u0627\u0644\u062A\u0646\u0628\u064A\u0647\u0627\u062A</h3></div>
    ${body2}
    <div class="fanous-actions is-tight">
        <button type="button" class="fanous-btn is-ghost" data-act="notify-test">\u062C\u0631\u0651\u0628 \u062A\u0646\u0628\u064A\u0647 \u062D\u0642\u064A\u0642\u064A</button>
    </div>
    ${note ? `<div class="fanous-caption">${esc(note)}</div>` : ""}
</section>`;
  }
  function feedFor(area) {
    const mine = reports.filter((r) => r.areaId === area.id).slice(-6).reverse().map((r) => {
      const key = reportKeyOf(r);
      const mineFlag = myFlag(key);
      const own = String(r.id).indexOf("r-") === 0;
      return {
        id: r.id,
        at: r.start,
        mine: own,
        level: levelOf(r),
        yes: confirmCount(key),
        no: wrongCount(key),
        confirmed: reportConfirmed(r),
        canConfirm: !mineFlag,
        canDispute: !mineFlag || mineFlag.verdict !== "wrong",
        text: `${own ? "\u0628\u0644\u0627\u063A\u0643" : "\u0628\u0644\u0627\u063A"}${r.end ? `: \u0627\u0644\u0646\u0648\u0631 \u0631\u062C\u0639 \u0641\u064A ${area.name} \u0628\u0639\u062F ${minutesLabel(r.dur || 0)}` : `: \u0627\u0644\u0646\u0648\u0631 \u0642\u0637\u0639 \u0641\u064A ${area.name}`}`
      };
    });
    const neighbours = [];
    areasOf(area.govId).forEach((other) => {
      if (other.id === area.id) return;
      const closed = cutsFor(other.id).filter((c) => c.end !== null && c.start <= now);
      const last = closed[closed.length - 1];
      if (!last) return;
      neighbours.push({
        id: `n-${other.id}`,
        at: last.start,
        mine: false,
        level: "demo",
        yes: 0,
        no: 0,
        confirmed: false,
        canConfirm: false,
        canDispute: false,
        text: `${other.name}: \u0627\u0644\u0646\u0648\u0631 \u0642\u0637\u0639 \u0627\u0644\u0633\u0627\u0639\u0629 ${clock(last.start)} \u0648\u0631\u062C\u0639 \u0628\u0639\u062F ${minutesLabel(last.dur || 0)}`
      });
    });
    return [...mine, ...neighbours].sort((a, b) => b.at - a.at).slice(0, 8);
  }
  function feedRow(item) {
    const levelChip = item.level === "building" ? '<span class="fanous-tag is-building">\u0639\u0645\u0627\u0631\u0629</span>' : item.level === "street" ? '<span class="fanous-tag">\u0634\u0627\u0631\u0639</span>' : "";
    const stateChip = item.level === "demo" ? "" : item.confirmed ? `<span class="fanous-tag is-ok">\u0645\u0624\u0643\u062F ${item.yes}</span>` : `<span class="fanous-tag is-wait">${item.yes} \u0645\u0646 ${CONFIRM_NEEDED}</span>`;
    const actions = item.level === "demo" ? "" : `<span class="fanous-feed-acts">${item.canConfirm ? `<button type="button" class="fanous-mini" data-act="confirm" data-id="${item.id}">\u0623\u0643\u0651\u062F</button>` : ""}${item.canDispute ? `<button type="button" class="fanous-mini is-wrong" data-act="wrong" data-id="${item.id}">\u0645\u0634 \u0635\u062D</button>` : ""}</span>`;
    return `<div class="fanous-feed-row ${item.mine ? "is-mine" : ""}"><span class="fanous-feed-time">${clock(item.at)}</span><span class="fanous-feed-text">${esc(item.text)} ${levelChip}${stateChip}</span>${actions}</div>`;
  }
  function areasView() {
    const gov = govById(state.govId);
    const rows = areasOf(gov.id).map((area) => ({ area, p: predictionFor(area.id) }));
    const dark = rows.filter((row) => row.p.isDark).length;
    const byConf = [...rows].sort((a, b) => b.p.conf - a.p.conf);
    const top = byConf[0];
    const low = byConf[byConf.length - 1];
    const list = `<div class="fanous-area-list">${rows.map(
      ({ area, p }) => {
        var _a2;
        return `<button type="button" class="fanous-area-row ${p.isDark ? "is-dark" : ""}" data-act="pick" data-area="${area.id}">
        <div class="fanous-area-main"><span class="fanous-area-name">${dot(!p.isDark)}${esc(area.name)}</span><span class="fanous-area-city">${esc(
          gov.name
        )} \xB7 ${esc(modeLabel(area.id))}</span></div>
        <div class="fanous-area-status ${p.isDark ? "is-off" : "is-on"}">${p.isDark ? `\u0642\u0627\u0637\u0639 \u0628\u0642\u0627\u0644\u0647 ${minutesLabel((now - ((_a2 = p.darkSince) != null ? _a2 : now)) / MIN)}` : "\u0627\u0644\u0646\u0648\u0631 \u0634\u063A\u0627\u0644"}</div>
        <div class="fanous-area-numbers"><div><span class="fanous-k">\u0627\u0644\u062C\u0627\u064A\u0629</span><strong>${clock(
          p.nextAt
        )}</strong></div><div><span class="fanous-k">\u0641\u0627\u0636\u0644</span><strong data-tick="row-${area.id}">${countdown(
          p.nextAt - now
        )}</strong></div><div><span class="fanous-k">\u062B\u0642\u0629</span><strong>${p.conf}%</strong></div></div>
        <div class="fanous-area-foot"><span>${p.cuts7} \u0642\u0637\u0639\u0629 \u0641\u064A 7 \u0623\u064A\u0627\u0645</span><span>${minutesLabel(p.minutes7)} \u0642\u0637\u0639</span></div>
    </button>`;
      }
    ).join("")}</div>`;
    return `${searchResults()}
${section(`\u0645\u0646\u0627\u0637\u0642 ${gov.name}`, `${dark} \u0645\u0646 ${rows.length} \u0642\u0627\u0637\u0639\u064A\u0646 \u062F\u0644\u0648\u0642\u062A\u064A`, list)}
${section(
      "\u0627\u0644\u0641\u0631\u0642 \u0628\u064A\u0646 \u0627\u0644\u0645\u0646\u0627\u0637\u0642",
      "\u0645\u0646 \u0646\u0641\u0633 \u0627\u0644\u0633\u062C\u0644",
      `<div class="fanous-note">\u0623\u0648\u0636\u062D \u062A\u0648\u0642\u0639 \u0639\u0646\u062F ${esc(top.area.name)} \u0628\u062B\u0642\u0629 ${top.p.conf}%\u060C \u0648\u0623\u0642\u0644\u0647\u0627 \u0639\u0646\u062F ${esc(
        low.area.name
      )} \u0628\u062B\u0642\u0629 ${low.p.conf}%. \u0627\u0644\u0641\u0631\u0642 \u0645\u0634 \u0641\u064A \u0639\u062F\u062F \u0627\u0644\u0628\u0644\u0627\u063A\u0627\u062A\u060C \u0627\u0644\u0641\u0631\u0642 \u0641\u064A \u0627\u0646\u062A\u0638\u0627\u0645 \u0645\u0648\u0627\u0639\u064A\u062F \u0627\u0644\u0642\u0637\u0639: \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0644\u064A \u0628\u062A\u062A\u0642\u0637\u0639 \u0641\u064A \u0646\u0641\u0633 \u0627\u0644\u0646\u0627\u0641\u0630\u0629 \u0643\u0644 \u064A\u0648\u0645 \u062A\u0648\u0642\u0639\u0647\u0627 \u064A\u0628\u0642\u0649 \u0623\u062F\u0642.</div>`
    )}
${section(
      "\u0643\u0644 \u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0627\u062A",
      `${GOVS.length} \u0645\u062D\u0627\u0641\u0638\u0629 \xB7 ${AREA_COUNT} \u0645\u0646\u0637\u0642\u0629`,
      `<div class="fanous-gov-grid">${GOVS.map((item) => {
        const own = areasOf(item.id).map((area) => predictionFor(area.id));
        const off = own.filter((p) => p.isDark).length;
        return `<button type="button" class="fanous-gov ${item.id === gov.id ? "is-selected" : ""}" data-act="gov-pick" data-gov="${item.id}"><strong>${esc(item.name)}</strong><span>${own.length} \u0645\u0646\u0637\u0642\u0629 \xB7 ${off} \u0642\u0627\u0637\u0639</span></button>`;
      }).join("")}</div>`
    )}`;
  }
  function companyView() {
    const gov = govById(state.govId);
    const areas = areasOf(gov.id);
    const stats = areas.map((area) => areaStats(area, cutsFor(area.id), now));
    const sorted = [...stats].sort((a, b) => b.minutes7 - a.minutes7);
    const max = Math.max(1, ...stats.map((s) => s.minutes7));
    const totalCuts = stats.reduce((sum, s) => sum + s.cuts7, 0);
    const totalMin = stats.reduce((sum, s) => sum + s.minutes7, 0);
    const dark = stats.filter((s) => s.isDark).length;
    const weekly = Array.from(
      { length: 24 },
      (_, hour) => areas.reduce(
        (sum, area) => sum + cutsFor(area.id).filter((c) => c.start > now - 7 * DAY && new Date(c.start).getHours() === hour).length,
        0
      )
    );
    const peak = weekly.indexOf(Math.max(...weekly));
    const national = nationalRanking();
    return `${searchResults()}
${section(
      `\u0644\u0648\u062D\u0629 \u0634\u0631\u0643\u0629 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621 \xB7 ${gov.name}`,
      "\u0622\u062E\u0631 7 \u0623\u064A\u0627\u0645",
      `<div class="fanous-stats">
    <div class="fanous-stat is-amber"><strong>${totalCuts}</strong><span>\u0642\u0637\u0639\u0629 \u0645\u0633\u062C\u0644\u0629</span></div>
    <div class="fanous-stat is-red"><strong>${Math.round(totalMin / 60)} \u0633\u0627\u0639\u0629</strong><span>\u0625\u062C\u0645\u0627\u0644\u064A \u0648\u0642\u062A \u0627\u0644\u0642\u0637\u0639</span></div>
    <div class="fanous-stat is-teal"><strong>${dark} \u0645\u0646 ${areas.length}</strong><span>\u0645\u0646\u0627\u0637\u0642 \u0642\u0627\u0637\u0639\u0629 \u062F\u0644\u0648\u0642\u062A\u064A</span></div>
</div>`
    )}
${section(
      "\u0623\u0643\u062A\u0631 \u0645\u0646\u0627\u0637\u0642 \u0628\u062A\u062A\u0642\u0637\u0639",
      "\u0628\u0627\u0644\u062F\u0642\u0627\u064A\u0642 \u0641\u064A 7 \u0623\u064A\u0627\u0645",
      `<div class="fanous-bars">${sorted.map(
        (row) => `<div class="fanous-bar-row"><div class="fanous-bar-head"><span>${esc(row.area.name)}</span><strong>${minutesLabel(
          row.minutes7
        )}</strong></div><div class="fanous-bar-track"><span style="width:${Math.max(
          3,
          row.minutes7 / max * 100
        )}%"></span></div><div class="fanous-bar-foot">${row.cuts7} \u0642\u0637\u0639\u0629 \xB7 \u0645\u062A\u0648\u0633\u0637 ${row.avgDur} \u062F\u0642\u064A\u0642\u0629 \xB7 \u0623\u0633\u0648\u0623 \u0633\u0627\u0639\u0629 ${String(
          row.worstHour
        ).padStart(2, "0")}:00</div></div>`
      ).join("")}</div>`
    )}
${section(
      "\u0627\u0644\u0642\u0637\u0639 \u0639\u0644\u0649 \u0645\u062F\u0627\u0631 \u0627\u0644\u064A\u0648\u0645",
      `\u0627\u0644\u0630\u0631\u0648\u0629 ${String(peak).padStart(2, "0")}:00`,
      `${hoursChart(weekly, peak, 56)}<div class="fanous-caption">\u0639\u062F\u062F \u0627\u0644\u0628\u0644\u0627\u063A\u0627\u062A \u0627\u0644\u0645\u0633\u062C\u0644\u0629 \u0641\u064A \u0643\u0644 \u0633\u0627\u0639\u0629 \u0639\u0644\u0649 \u0645\u062F\u0627\u0631 \u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u0641\u064A ${esc(gov.name)}.</div>`
    )}
${section(
      "\u062C\u062F\u0648\u0644 \u0627\u0644\u0645\u0646\u0627\u0637\u0642",
      "\u064A\u0635\u0644\u062D \u0644\u0644\u062A\u0635\u062F\u064A\u0631",
      `<div class="fanous-table"><div class="fanous-tr is-head"><span>\u0627\u0644\u0645\u0646\u0637\u0642\u0629</span><span>\u0642\u0637\u0639</span><span>\u0645\u062A\u0648\u0633\u0637</span><span>\u0627\u0644\u062D\u0627\u0644\u0629</span></div>${sorted.map(
        (row) => `<div class="fanous-tr"><span class="fanous-td-name">${esc(row.area.name)}</span><span>${row.cuts7}</span><span>${row.avgDur} \u062F</span><span class="${row.isDark ? "fanous-bad" : "fanous-good"}">${row.isDark ? "\u0642\u0627\u0637\u0639" : "\u0634\u063A\u0627\u0644"}</span></div>`
      ).join("")}</div>`
    )}
${section(
      "\u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0627\u062A",
      "\u0627\u0644\u0623\u0643\u062A\u0631 \u0642\u0637\u0639\u064B\u0627 \u0641\u064A \u0627\u0644\u062C\u0645\u0647\u0648\u0631\u064A\u0629",
      `<div class="fanous-bars">${national.map(
        (row) => `<div class="fanous-bar-row"><div class="fanous-bar-head"><span>${esc(row.name)}</span><strong>${minutesLabel(
          row.minutes7
        )}</strong></div><div class="fanous-bar-track"><span style="width:${Math.max(
          3,
          row.minutes7 / Math.max(1, national[0].minutes7) * 100
        )}%"></span></div><div class="fanous-bar-foot">${row.areas} \u0645\u0646\u0637\u0642\u0629 \xB7 ${row.cuts7} \u0642\u0637\u0639\u0629 \xB7 ${row.dark} \u0642\u0627\u0637\u0639 \u062F\u0644\u0648\u0642\u062A\u064A</div></div>`
      ).join("")}</div>`
    )}
${section(
      "\u0627\u0644\u0644\u064A \u0627\u0644\u0644\u0648\u062D\u0629 \u0628\u062A\u0642\u0648\u0644\u0647",
      "",
      `<div class="fanous-note">${esc(sorted[0].area.name)} \u0644\u0648\u062D\u062F\u0647\u0627 \u0639\u0644\u064A\u0647\u0627 ${Math.round(
        sorted[0].minutes7 / Math.max(1, totalMin) * 100
      )}% \u0645\u0646 \u0648\u0642\u062A \u0627\u0644\u0642\u0637\u0639 \u0641\u064A ${esc(gov.name)}\u060C \u0648\u0623\u0642\u0644 \u0645\u0646\u0637\u0642\u0629 ${esc(sorted[sorted.length - 1].area.name)}. \u0644\u0648 \u0627\u0644\u0634\u0631\u0643\u0629 \u0639\u0627\u064A\u0632\u0629 \u062A\u0628\u062F\u0623 \u0628\u0635\u064A\u0627\u0646\u0629 \u0648\u0627\u062D\u062F\u0629\u060C \u062A\u0628\u062F\u0623 \u0628\u0627\u0644\u0623\u0648\u0644.</div>`
    )}`;
  }
  var nationalCache = null;
  function nationalRanking() {
    const key = Math.floor(now / (10 * MIN));
    if (nationalCache && nationalCache.key === key) return nationalCache.rows;
    const rows = GOVS.map((gov) => {
      const areas = areasOf(gov.id);
      let minutes7 = 0;
      let cuts7 = 0;
      let dark = 0;
      areas.forEach((area) => {
        const stat = areaStats(area, cutsFor(area.id), now);
        minutes7 += stat.minutes7;
        cuts7 += stat.cuts7;
        if (stat.isDark) dark++;
      });
      return { id: gov.id, name: gov.name, minutes7, cuts7, areas: areas.length, dark };
    }).sort((a, b) => b.minutes7 - a.minutes7).slice(0, 8);
    nationalCache = { key, rows };
    return rows;
  }
  function aboutView() {
    const area = currentArea();
    const sample = predictionFor(area.id);
    const steps = [
      { t: "\u062A\u0641\u062A\u062D", d: "\u0645\u0646 \u063A\u064A\u0631 \u062A\u0637\u0628\u064A\u0642 \u0648\u0645\u0646 \u063A\u064A\u0631 \u062A\u0633\u062C\u064A\u0644. \u062A\u062E\u062A\u0627\u0631 \u0645\u062D\u0627\u0641\u0638\u062A\u0643 \u0648\u0645\u0646\u0637\u0642\u062A\u0643\u060C \u0623\u0648 \u062A\u062F\u0648\u0633 \xAB\u062D\u062F\u062F \u0645\u0648\u0642\u0639\u064A\xBB." },
      { t: "\u062A\u0628\u0644\u0651\u063A", d: "\u0628\u0632\u0631\u0627\u0631 \u0648\u0627\u062D\u062F \u0644\u0645\u0627 \u0627\u0644\u0646\u0648\u0631 \u064A\u0642\u0637\u0639 \u0623\u0648 \u064A\u0631\u062C\u0639." },
      { t: "\u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0643\u0644\u0647\u0627 \u062A\u0639\u0631\u0641", d: "\u0644\u0645\u0627 \u0627\u0644\u0646\u0648\u0631 \u064A\u0631\u062C\u0639\u060C \u0643\u0644 \u062C\u0647\u0627\u0632 \u0645\u062A\u0633\u062C\u0644 \u0641\u064A \u0646\u0641\u0633 \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0628\u064A\u0648\u0635\u0644\u0647 \u062A\u0646\u0628\u064A\u0647\u060C \u0648\u0627\u0644\u062A\u0648\u0642\u0639 \u0628\u064A\u062A\u062D\u062F\u062B \u0639\u0644\u0649 \u0637\u0648\u0644." }
    ];
    const engine = [
      { t: "\u064A\u0633\u062C\u0644", d: "\u0643\u0644 \u0628\u0644\u0627\u063A \u0628\u064A\u062A\u062D\u0648\u0644 \u0644\u0648\u0642\u062A \u0628\u062F\u0627\u064A\u0629 \u0648\u0645\u062F\u0629\u060C \u0648\u064A\u062A\u062E\u0632\u0646 \u0641\u064A \u0633\u062C\u0644 \u0627\u0644\u0645\u0646\u0637\u0642\u0629." },
      { t: "\u064A\u062C\u0645\u0639", d: "\u0627\u0644\u0633\u062C\u0644 \u0628\u064A\u062A\u062C\u0645\u0639 \u0641\u064A \u0646\u0648\u0627\u0641\u0630 \u0645\u062A\u0643\u0631\u0631\u0629: \u0646\u0641\u0633 \u0627\u0644\u0645\u064A\u0639\u0627\u062F \u0643\u0644 \u064A\u0648\u0645 \u0628\u0641\u0627\u0631\u0642 \u0628\u0633\u064A\u0637." },
      { t: "\u064A\u062A\u0648\u0642\u0639", d: "\u0627\u0644\u0646\u0627\u0641\u0630\u0629 \u0627\u0644\u062C\u0627\u064A\u0629 \u0628\u062A\u062A\u062D\u0648\u0644 \u0644\u062A\u0648\u0642\u064A\u062A \u0648\u0645\u062F\u0629 \u0645\u062A\u0648\u0642\u0639\u0629\u060C \u0648\u0627\u0644\u062B\u0642\u0629 \u0628\u062A\u0637\u0644\u0639 \u0645\u0646 \u0639\u062F\u062F \u0627\u0644\u0645\u0631\u0627\u062A \u0648\u0627\u0646\u062A\u0638\u0627\u0645\u0647\u0627." },
      { t: "\u064A\u062E\u062A\u0628\u0631 \u0646\u0641\u0633\u0647", d: "\u064A\u062A\u0648\u0642\u0639 \u0643\u0644 \u0642\u0637\u0639\u0629 \u0642\u062F\u064A\u0645\u0629 \u0645\u0646 \u0627\u0644\u0644\u064A \u0642\u0628\u0644\u0647\u0627 \u0628\u0633\u060C \u0648\u064A\u062D\u0633\u0628 \u0646\u0633\u0628\u0629 \u0627\u0644\u0644\u064A \u0637\u0627\u0628\u0642\u062A." }
    ];
    return `${searchResults()}
${section(
      "\u0625\u0632\u0627\u064A \u0641\u0627\u0646\u0648\u0633 \u0628\u064A\u0634\u062A\u063A\u0644",
      "",
      `<div class="fanous-steps">${steps.map((step, index) => `<div class="fanous-step"><span class="fanous-step-n">${index + 1}</span><p><strong>${esc(
        step.t
      )}</strong> ${esc(step.d)}</p></div>`).join("")}</div>`
    )}
${section(
      "\u0625\u0632\u0627\u064A \u0628\u064A\u062D\u0633\u0628 \u0627\u0644\u0642\u0637\u0639\u0629 \u0627\u0644\u062C\u0627\u064A\u0629",
      "\u0645\u0646 \u063A\u064A\u0631 \u062A\u0646\u0628\u0624 \u0631\u0633\u0645\u064A",
      `<div class="fanous-steps">${engine.map((step, index) => `<div class="fanous-step"><span class="fanous-step-n">${index + 1}</span><p><strong>${esc(
        step.t
      )}</strong> ${esc(step.d)}</p></div>`).join("")}</div>
    <div class="fanous-note">\u0641\u064A ${esc(area.name)} \u062F\u0644\u0648\u0642\u062A\u064A: \u0627\u0644\u062A\u0648\u0642\u0639 \u0645\u0628\u0646\u064A \u0639\u0644\u0649 ${cutsWord(sample.basedOn)} \u0641\u064A \u0646\u0641\u0633 \u0627\u0644\u0646\u0627\u0641\u0630\u0629\u060C \u0648\u0637\u0627\u0628\u0642 \u0627\u0644\u0648\u0627\u0642\u0639 \u0641\u064A ${sample.accuracy}% \u0645\u0646 \u0622\u062E\u0631 ${cutsWord(sample.accuracySamples)}.</div>`
    )}
${section(
      "\u0627\u0644\u062A\u063A\u0637\u064A\u0629",
      `${GOVS.length} \u0645\u062D\u0627\u0641\u0638\u0629 \xB7 ${AREA_COUNT} \u0645\u0646\u0637\u0642\u0629`,
      `<div class="fanous-note">\u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0628\u064A\u063A\u0637\u064A \u0645\u062D\u0627\u0641\u0638\u0627\u062A \u0645\u0635\u0631 \u0627\u0644\u064027 \u0648\u0645\u0646\u0627\u0637\u0642\u0647\u0627. \u062A\u062E\u062A\u0627\u0631 \u0645\u062D\u0627\u0641\u0638\u062A\u0643 \u0645\u0646 \u0627\u0644\u0642\u0627\u0626\u0645\u0629\u060C \u0623\u0648 \u062A\u062F\u0648\u0633 \xAB\u062D\u062F\u062F \u0645\u0648\u0642\u0639\u064A\xBB \u0641\u064A\u062E\u062A\u0627\u0631 \u0623\u0642\u0631\u0628 \u0645\u062D\u0627\u0641\u0638\u0629 \u0648\u0645\u0646\u0637\u0642\u0629 \u0644\u064A\u0643\u060C \u0623\u0648 \u062A\u062F\u0648\u0651\u0631 \u0628\u0627\u0633\u0645 \u0627\u0644\u0645\u0646\u0637\u0642\u0629. \u0643\u0644 \u0645\u0646\u0637\u0642\u0629 \u0644\u064A\u0647\u0627 \u0633\u062C\u0644 \u0642\u0637\u0639 \u0648\u062A\u0648\u0642\u0639 \u0648\u0639\u062F\u0627\u062F \u0648\u0628\u0644\u0627\u063A\u0627\u062A \u0645\u0633\u062A\u0642\u0644\u0629.</div>`
    )}
${section(
      "\u0625\u064A\u0647 \u0627\u0644\u062D\u0642\u064A\u0642\u064A \u0648\u0625\u064A\u0647 \u0627\u0644\u062A\u062C\u0631\u064A\u0628\u064A",
      "",
      `<div class="fanous-panel">\u0643\u0644 \u0645\u0646\u0637\u0642\u0629 \u0645\u0643\u062A\u0648\u0628 \u062C\u0646\u0628\u0647\u0627 \u0628\u064A\u0627\u0646\u0627\u062A\u0647\u0627 \u062C\u0627\u064A\u0629 \u0645\u0646 \u0641\u064A\u0646: \xAB\u0628\u064A\u0627\u0646\u0627\u062A \u062A\u062C\u0631\u064A\u0628\u064A\u0629\xBB \u064A\u0639\u0646\u064A \u0633\u062C\u0644 \u0645\u0648\u0644\u0651\u062F \u0644\u0644\u0639\u0631\u0636 \u0648\u0645\u0641\u064A\u0634 \u0628\u0644\u0627\u063A\u0627\u062A \u062D\u0642\u064A\u0642\u064A\u0629 \u0641\u064A\u0647\u0627. \xAB\u0628\u0644\u0627\u063A\u0627\u062A \u062D\u0642\u064A\u0642\u064A\u0629\xBB \u064A\u0639\u0646\u064A \u0641\u064A\u0647 \u0628\u0644\u0627\u063A\u0627\u062A \u0645\u0646 \u0623\u062C\u0647\u0632\u0629 \u062D\u0642\u064A\u0642\u064A\u0629. \u0644\u0645\u0627 \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u064A\u0628\u0642\u0649 \u0641\u064A\u0647\u0627 3 \u0628\u0644\u0627\u063A\u0627\u062A \u062D\u0642\u064A\u0642\u064A\u0629 \u0639\u0644\u0649 \u0646\u0641\u0633 \u0627\u0644\u0645\u064A\u0639\u0627\u062F\u060C \u0627\u0644\u062A\u0648\u0642\u0639 \u0628\u064A\u062A\u062D\u0633\u0628 \u0645\u0646 \u0627\u0644\u0628\u0644\u0627\u063A\u0627\u062A \u062F\u064A \u0628\u0633\u060C \u0648\u0627\u0644\u0633\u062C\u0644 \u0627\u0644\u062A\u062C\u0631\u064A\u0628\u064A \u0628\u064A\u062A\u0634\u0627\u0644. \u0623\u0639\u062F\u0627\u062F \u0627\u0644\u0623\u062C\u0647\u0632\u0629 \u0641\u064A \u0642\u0646\u0627\u0629 \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u0639\u0634\u0627\u0646 \u062A\u0634\u0648\u0641 \u0634\u0643\u0644 \u0627\u0644\u062A\u0648\u0635\u064A\u0644.</div>`
    )}
${section(
      "\u0625\u0632\u0627\u064A \u0628\u0646\u062A\u0623\u0643\u062F \u0625\u0646 \u0627\u0644\u062A\u0648\u0642\u0639 \u0635\u062D",
      `${accuracy.tested} \u062A\u0648\u0642\u0639 \u0627\u062A\u0623\u0643\u062F`,
      `<div class="fanous-panel">\u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0628\u064A\u0633\u062C\u0644 \u0643\u0644 \u062A\u0648\u0642\u0639 \u0628\u064A\u0639\u0645\u0644\u0647: \u0627\u0644\u0645\u0646\u0637\u0642\u0629\u060C \u0627\u0644\u0648\u0642\u062A \u0627\u0644\u0645\u062A\u0648\u0642\u0639\u060C \u0648\u0627\u0644\u0646\u0627\u0641\u0630\u0629. \u0644\u0645\u0627 \u062D\u062F \u064A\u0628\u0644\u0651\u063A \u0625\u0646 \u0627\u0644\u0646\u0648\u0631 \u0642\u0637\u0639\u060C \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0628\u064A\u0642\u0627\u0631\u0646 \u0627\u0644\u0628\u0644\u0627\u063A \u0628\u0623\u0642\u0631\u0628 \u062A\u0648\u0642\u0639 \u0645\u0633\u062C\u0644 \u0648\u064A\u062D\u0633\u0628 \u0627\u0644\u0641\u0631\u0642 \u0628\u0627\u0644\u062F\u0642\u0627\u064A\u0642. \u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0628\u062A\u0639\u0631\u0636 \u0646\u0633\u0628\u0629 \u0627\u0644\u062A\u0648\u0642\u0639\u0627\u062A \u0627\u0644\u0644\u064A \u0637\u0627\u0628\u0642\u062A\u060C \u0648\u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u0641\u0631\u0642\u060C \u0648\u0639\u062F\u062F \u0627\u0644\u062A\u0648\u0642\u0639\u0627\u062A \u0627\u0644\u0644\u064A \u0627\u062A\u0623\u0643\u062F\u062A \u0641\u0639\u0644\u0627\u064B\u060C \u0648\u0627\u0644\u0631\u0642\u0645 \u0645\u0634 \u0628\u064A\u0638\u0647\u0631 \u0642\u0628\u0644 \u0645\u0627 \u064A\u0628\u0642\u0649 \u0641\u064A\u0647 \u062A\u0648\u0642\u0639\u0627\u062A \u062D\u0642\u064A\u0642\u064A\u0629 \u0627\u062A\u0627\u062E\u062A\u0628\u0631\u062A. \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0645\u062D\u0641\u0648\u0638\u0629 \u0641\u064A \u062C\u062F\u0648\u0644 \u0645\u0634\u062A\u0631\u0643 \u0639\u0644\u0649 \u0627\u0644\u0633\u064A\u0631\u0641\u0631 \u0639\u0634\u0627\u0646 \u062A\u062A\u062C\u0645\u0639 \u0645\u0646 \u0643\u0644 \u0627\u0644\u0623\u062C\u0647\u0632\u0629.</div>`
    )}
${section(
      "\u0625\u0632\u0627\u064A \u0627\u0644\u0628\u0644\u0627\u063A \u0628\u064A\u062A\u0623\u0643\u062F",
      "\u0628\u0644\u0627\u063A \u0648\u0627\u062D\u062F \u0645\u0634 \u062F\u0644\u064A\u0644",
      `<div class="fanous-panel">\u0628\u0644\u0627\u063A \u0627\u0644\u0642\u0637\u0639 \u0645\u062D\u062A\u0627\u062C \u062A\u0623\u0643\u064A\u062F \u0645\u0646 \u062C\u0647\u0627\u0632\u064A\u0646 \u0645\u062E\u062A\u0644\u0641\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0642\u0628\u0644 \u0645\u0627 \u064A\u062A\u062D\u0633\u0628 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0637\u0642\u0629. \u0627\u0644\u0644\u064A \u0628\u064A\u0628\u0644\u0651\u063A \u0628\u064A\u0639\u0631\u0641 \u064A\u0639\u0645\u0644 \u062A\u0635\u062D\u064A\u062D \xAB\u0645\u0634 \u0635\u062D\xBB\u060C \u0648\u0627\u0644\u0628\u0644\u0627\u063A \u0627\u0644\u0644\u064A \u0639\u0644\u064A\u0647 \u062A\u0635\u062D\u064A\u062D\u0627\u062A \u0623\u0643\u062A\u0631 \u0645\u0646 \u0627\u0644\u062A\u0623\u0643\u064A\u062F\u0627\u062A \u0645\u0634 \u0628\u064A\u062A\u062D\u0633\u0628. \u0648\u0628\u0644\u0627\u063A \xAB\u0639\u0645\u0627\u0631\u062A\u064A \u0628\u0633\xBB \u0628\u064A\u062A\u0639\u0631\u0636 \u0641\u064A \u0627\u0644\u0633\u062C\u0644 \u0644\u0643\u0646\u0647 \u0645\u0634 \u0628\u064A\u063A\u064A\u0651\u0631 \u062D\u0627\u0644\u0629 \u0627\u0644\u0634\u0627\u0631\u0639 \u0643\u0644\u0647.</div>`
    )}
${section(
      "\u0627\u0644\u0628\u0631\u0627\u0645\u062C \u0648\u0627\u0644\u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u0629",
      "\u0643\u0644\u0647\u0627 \u0645\u062C\u0627\u0646\u064A\u0629",
      `<div class="fanous-tech">${TECH.map(
        (item) => `<div class="fanous-tech-row"><div><strong dir="ltr">${esc(item.name)}</strong><span>${esc(item.role)}</span></div><span class="fanous-free">\u0645\u062C\u0627\u0646\u064A</span></div>`
      ).join("")}</div>`
    )}
${section(
      "\u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0645\u0634\u0631\u0648\u0639",
      "",
      `<div class="fanous-facts"><div><span>\u0627\u0644\u0645\u062C\u0627\u0644</span><strong>\u0645\u0648\u0647\u0628\u0629 \u062A\u0642\u0646\u064A\u0629</strong></div><div><span>\u0627\u0644\u0641\u0626\u0629 \u0627\u0644\u0639\u0645\u0631\u064A\u0629</span><strong>15 \u0625\u0644\u0649 45 \u0633\u0646\u0629</strong></div><div><span>\u0641\u0631\u064A\u0642 \u0627\u0644\u0639\u0645\u0644</span><strong>\u0637\u0627\u0644\u0628 \u0648\u0627\u062D\u062F + \u0645\u0634\u0631\u0641</strong></div><div><span>\u0627\u0644\u062C\u0647\u0629</span><strong>\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u0634\u0628\u0627\u0628 \u0648\u0627\u0644\u0631\u064A\u0627\u0636\u0629</strong></div></div>`
    )}`;
  }
  function tabFromHash() {
    const raw = (window.location.hash || "").replace("#", "").trim();
    if (raw === "areas" || raw === "company" || raw === "about" || raw === "home") return raw;
    return "home";
  }
  function body() {
    if (state.tab === "areas") return areasView();
    if (state.tab === "company") return companyView();
    if (state.tab === "about") return aboutView();
    return home();
  }
  function paint() {
    if (!host) return;
    host.innerHTML = `<div class="fanous-page"><div class="fanous-app">${header()}${body()}<footer class="fanous-foot">\u0627\u0644\u0633\u0627\u0639\u0629 \u062F\u0644\u0648\u0642\u062A\u064A <bdi data-tick="clock">${clockWithSeconds(
      now
    )}</bdi> \xB7 \u0643\u0644 \u0631\u0642\u0645 \u0641\u064A \u0627\u0644\u0635\u0641\u062D\u0629 \u0628\u064A\u062A\u062D\u0633\u0628 \u0645\u0646 \u0633\u062C\u0644 \u0627\u0644\u0642\u0637\u0639 \u0644\u062D\u0638\u0629 \u0645\u0627 \u0628\u062A\u0641\u062A\u062D\u0647\u0627.</footer></div></div>`;
  }
  function tick() {
    now = Date.now();
    if (!host) return;
    host.querySelectorAll("[data-tick]").forEach((el) => {
      var _a2;
      const kind = (_a2 = el.dataset.tick) != null ? _a2 : "";
      if (kind === "clock") el.textContent = clockWithSeconds(now);
      else if (kind === "countdown") {
        const p = predictionFor(state.areaId);
        el.textContent = countdown(p.nextAt - now);
      } else if (kind.startsWith("row-")) {
        const areaId = kind.slice(4);
        const p = predictionFor(areaId);
        el.textContent = countdown(p.nextAt - now);
      }
    });
    checkAlert();
  }
  function checkAlert() {
    if (!state.alertOn) return;
    const p = predictionFor(state.areaId);
    if (p.isDark) return;
    const left = p.nextAt - now;
    if (left > 0 && left <= 30 * MIN && alertedFor !== p.nextAt) {
      alertedFor = p.nextAt;
      const area = currentArea();
      void fireNotify(`\u0641\u0627\u0646\u0648\u0633 \xB7 ${area.name}`, `\u0627\u0644\u0646\u0648\u0631 \u0628\u064A\u062A\u0642\u0637\u0639 \u0643\u0645\u0627\u0646 ${Math.round(left / MIN)} \u062F\u0642\u064A\u0642\u0629. \u0627\u0644\u0645\u062A\u0648\u0642\u0639 ${clock(p.nextAt)}.`);
      vibrate([90, 60, 90]);
    }
  }
  function selectArea(areaId) {
    state.areaId = areaId;
    const area = areaById(areaId);
    state.govId = area.govId;
    store.set("area", areaId);
    store.set("gov", area.govId);
    state.query = "";
    state.broadcast = null;
    state.tab = "home";
    try {
      window.history.replaceState(null, "", "#");
    } catch {
    }
    paint();
  }
  function reportCut() {
    const area = currentArea();
    const open = reports.find((r) => r.areaId === area.id && r.end === null);
    if (open) {
      flash("\u0645\u0633\u062C\u0644 \u0625\u0646 \u0627\u0644\u0646\u0648\u0631 \u0642\u0627\u0637\u0639 \u0641\u064A \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u062F\u064A \u0623\u0635\u0644\u0627\u064B. \u062F\u0648\u0633 \xAB\u0627\u0644\u0646\u0648\u0631 \u0631\u062C\u0639\xBB \u0644\u0645\u0627 \u064A\u0631\u062C\u0639.");
      return;
    }
    const level = state.level === "building" ? "building" : "street";
    const entry = { id: `r-${now}`, areaId: area.id, start: now, end: null, dur: null, source: "report", level };
    reports = [...reports, entry];
    reportSeq++;
    store.set("reports", reports);
    state.broadcast = null;
    void pushReport(entry);
    addFlag(entry, "confirm", level);
    recordHit(area.id, now);
    flash(level === "building" ? "\u0627\u062A\u0633\u062C\u0644 \u0628\u0644\u0627\u063A \u0642\u0637\u0639 \u0641\u064A \u0639\u0645\u0627\u0631\u062A\u0643. \u0628\u0644\u0627\u063A \u0627\u0644\u0639\u0645\u0627\u0631\u0629 \u0645\u0634 \u0628\u064A\u062A\u062D\u0633\u0628 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0643\u0644\u0647\u0627\u060C \u0648\u0645\u062D\u062A\u0627\u062C \u062A\u0623\u0643\u064A\u062F \u0645\u0646 \u062C\u0647\u0627\u0632 \u062A\u0627\u0646\u064A." : `\u0627\u062A\u0633\u062C\u0644 \u0628\u0644\u0627\u063A\u0643 \u0641\u064A ${area.name}. \u0645\u062D\u062A\u0627\u062C \u062A\u0623\u0643\u064A\u062F \u0645\u0646 \u062C\u0647\u0627\u0632 \u062A\u0627\u0646\u064A \u0641\u064A \u0646\u0641\u0633 \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0642\u0628\u0644 \u0645\u0627 \u064A\u062A\u062D\u0633\u0628 \u0639\u0644\u0649 \u0627\u0644\u062D\u064A.`);
    vibrate(60);
    paint();
  }
  function reportBack() {
    const area = currentArea();
    const open = reports.find((r) => r.areaId === area.id && r.end === null);
    if (!open) {
      flash("\u0645\u0641\u064A\u0634 \u0628\u0644\u0627\u063A \u0642\u0637\u0639 \u0645\u0633\u062C\u0644 \u0641\u064A \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u062F\u064A. \u0633\u062C\u0651\u0644 \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0623\u0648\u0644.");
      return;
    }
    const dur = Math.max(1, Math.round((now - open.start) / MIN));
    reports = reports.map((r) => r.id === open.id ? { ...r, end: now, dur } : r);
    reportSeq++;
    store.set("reports", reports);
    const print = fingerprint(area);
    state.broadcast = { areaId: area.id, count: print.devices, at: now };
    void pushReport({ ...open, end: now, dur });
    void fireNotify(`\u0641\u0627\u0646\u0648\u0633 \xB7 ${area.name}`, `\u0627\u0644\u0646\u0648\u0631 \u0631\u062C\u0639. \u0627\u062A\u0628\u0639\u062A \u062A\u0646\u0628\u064A\u0647 \u0644\u0640 ${print.devices} \u062C\u0647\u0627\u0632 \u0641\u064A \u0646\u0641\u0633 \u0627\u0644\u0645\u0646\u0637\u0642\u0629.`);
    flash(`\u0627\u0644\u0646\u0648\u0631 \u0631\u062C\u0639. \u0627\u062A\u0628\u0639\u062A \u062A\u0646\u0628\u064A\u0647 \u0644\u0640 ${print.devices} \u062C\u0647\u0627\u0632 \u0641\u064A ${area.name}.`);
    vibrate([90, 50, 90]);
    paint();
  }
  async function pushReport(entry) {
    try {
      if (API) {
        await fetch(`${API}/reports`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            areaId: entry.areaId,
            start: entry.start,
            end: entry.end,
            dur: entry.dur,
            level: levelOf(entry)
          })
        });
      } else {
        await fetch(`${RELAY}/rest/v1/reports`, {
          method: "POST",
          headers: {
            "content-type": "application/json",
            apikey: RELAY_KEY,
            Authorization: `Bearer ${RELAY_KEY}`,
            Prefer: "return=minimal"
          },
          body: JSON.stringify([
            {
              area_id: entry.areaId,
              started_at: entry.start,
              ended_at: entry.end,
              dur_min: entry.dur,
              level: levelOf(entry),
              report_key: reportKeyOf(entry)
            }
          ])
        });
      }
    } catch {
    }
  }
  async function postPrediction(entry) {
    if (!RELAY) return;
    try {
      await fetch(`${RELAY}/rest/v1/predictions?on_conflict=area_id,predicted_at`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          apikey: RELAY_KEY,
          Authorization: `Bearer ${RELAY_KEY}`,
          Prefer: "resolution=ignore-duplicates,return=minimal"
        },
        body: JSON.stringify([
          {
            area_id: entry.areaId,
            predicted_at: entry.predictedAt,
            made_at: entry.madeAt,
            window_min: entry.windowMin,
            device_id: entry.deviceId
          }
        ])
      });
    } catch {
    }
  }
  async function postHit(entry) {
    if (!RELAY) return;
    try {
      await fetch(`${RELAY}/rest/v1/prediction_hits?on_conflict=area_id,predicted_at`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          apikey: RELAY_KEY,
          Authorization: `Bearer ${RELAY_KEY}`,
          Prefer: "resolution=ignore-duplicates,return=minimal"
        },
        body: JSON.stringify([
          {
            area_id: entry.areaId,
            predicted_at: entry.predictedAt,
            actual_at: entry.actualAt,
            error_min: entry.errorMin,
            window_min: entry.windowMin,
            device_id: entry.deviceId
          }
        ])
      });
    } catch {
    }
  }
  async function pushFlag(flag) {
    if (!RELAY) return;
    try {
      await fetch(`${RELAY}/rest/v1/report_flags?on_conflict=report_key,device_id`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          apikey: RELAY_KEY,
          Authorization: `Bearer ${RELAY_KEY}`,
          Prefer: "resolution=ignore-duplicates,return=minimal"
        },
        body: JSON.stringify([
          {
            report_key: flag.key,
            area_id: flag.areaId,
            started_at: flag.startedAt,
            device_id: flag.deviceId,
            level: flag.level,
            verdict: flag.verdict
          }
        ])
      });
    } catch {
    }
  }
  function locate() {
    if (state.geo.status === "asking") return;
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      state.geo = { status: "failed", message: "\u0627\u0644\u0645\u062A\u0635\u0641\u062D \u062F\u0647 \u0645\u0634 \u0628\u064A\u062F\u0639\u0645 \u062A\u062D\u062F\u064A\u062F \u0627\u0644\u0645\u0648\u0642\u0639. \u0627\u062E\u062A\u0627\u0631 \u0645\u062D\u0627\u0641\u0638\u062A\u0643 \u0645\u0646 \u0627\u0644\u0642\u0627\u0626\u0645\u0629." };
      paint();
      return;
    }
    state.geo = { status: "asking" };
    paint();
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const match = nearestGov(position.coords.latitude, position.coords.longitude);
        state.govId = match.gov.id;
        state.areaId = match.area.id;
        store.set("gov", match.gov.id);
        store.set("area", match.area.id);
        state.geo = {
          status: "done",
          message: `\u0623\u0642\u0631\u0628 \u0645\u062D\u0627\u0641\u0638\u0629 \u0644\u0645\u0648\u0642\u0639\u0643: ${match.gov.name} (\u0639\u0644\u0649 \u0628\u0639\u062F ${match.km} \u0643\u0645). \u0627\u062E\u062A\u0631\u0646\u0627 ${match.area.name} \u2014 \u063A\u064A\u0651\u0631\u0647\u0627 \u0645\u0646 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0644\u0648 \u0645\u0634 \u0647\u064A.`
        };
        state.tab = "home";
        paint();
      },
      () => {
        state.geo = { status: "failed", message: "\u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0631\u0641\u0636 \u062A\u062D\u062F\u064A\u062F \u0627\u0644\u0645\u0648\u0642\u0639. \u0627\u062E\u062A\u0627\u0631 \u0645\u062D\u0627\u0641\u0638\u062A\u0643 \u0645\u0646 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0623\u0648 \u062F\u0648\u0651\u0631 \u0628\u0627\u0633\u0645 \u0627\u0644\u0645\u0646\u0637\u0642\u0629." };
        paint();
      },
      { timeout: 9e3, maximumAge: 6e4 }
    );
  }
  async function askNotify() {
    if (typeof Notification === "undefined") {
      state.notifyState = "\u0627\u0644\u0645\u062A\u0635\u0641\u062D \u062F\u0647 \u0645\u0634 \u0628\u064A\u062F\u0639\u0645 \u0627\u0644\u062A\u0646\u0628\u064A\u0647\u0627\u062A. \u0627\u0644\u062A\u0646\u0628\u064A\u0647 \u0647\u064A\u0641\u0636\u0644 \u064A\u0638\u0647\u0631 \u062C\u0648\u0647 \u0627\u0644\u0635\u0641\u062D\u0629.";
      paint();
      return;
    }
    if (Notification.permission === "granted") {
      const ok = await fireNotify("\u0641\u0627\u0646\u0648\u0633", "\u062F\u0647 \u062A\u0646\u0628\u064A\u0647 \u062A\u062C\u0631\u064A\u0628\u064A. \u0644\u0648 \u0648\u0635\u0644\u0643\u060C \u064A\u0628\u0642\u0649 \u0627\u0644\u062A\u0646\u0628\u064A\u0647\u0627\u062A \u0634\u063A\u0627\u0644\u0629 \u0639\u0644\u0649 \u062A\u0644\u064A\u0641\u0648\u0646\u0643.");
      state.notifyState = ok ? "\u0627\u0644\u062A\u0646\u0628\u064A\u0647\u0627\u062A \u0634\u063A\u0627\u0644\u0629 \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632 \u062F\u0647." : "\u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0645\u0646\u0639 \u0627\u0644\u062A\u0646\u0628\u064A\u0647. \u062C\u0631\u0651\u0628 \u0645\u0646 \u0646\u0633\u062E\u0629 \u0645\u062B\u0628\u062A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629.";
      paint();
      return;
    }
    const permission = await Notification.requestPermission();
    state.notifyState = permission === "granted" ? "\u0627\u0644\u062A\u0646\u0628\u064A\u0647\u0627\u062A \u0627\u062A\u0641\u0639\u0651\u0644\u062A. \u0647\u062A\u0648\u0635\u0644\u0643 \u0642\u0628\u0644 \u0627\u0644\u0642\u0637\u0639 \u0628\u0646\u0635 \u0633\u0627\u0639\u0629." : "\u0627\u0644\u062A\u0646\u0628\u064A\u0647 \u0645\u0642\u0641\u0648\u0644 \u0645\u0646 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0645\u062A\u0635\u0641\u062D. \u062A\u0642\u062F\u0631 \u062A\u0641\u062A\u062D\u0647 \u0645\u0646 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0645\u0648\u0642\u0639.";
    paint();
  }
  function bind(root) {
    root.addEventListener("click", (event) => {
      var _a2, _b, _c;
      const target = event.target.closest("[data-act]");
      if (!target) return;
      const act = target.dataset.act;
      if (act === "tab") {
        state.tab = (_a2 = target.dataset.tab) != null ? _a2 : "home";
        try {
          window.history.replaceState(null, "", state.tab === "home" ? "#" : `#${state.tab}`);
        } catch {
        }
        paint();
      } else if (act === "pick") {
        selectArea((_b = target.dataset.area) != null ? _b : state.areaId);
      } else if (act === "gov-pick") {
        state.govId = (_c = target.dataset.gov) != null ? _c : state.govId;
        store.set("gov", state.govId);
        const first = areasOf(state.govId)[0];
        if (first) {
          state.areaId = first.id;
          store.set("area", first.id);
        }
        state.tab = "home";
        try {
          window.history.replaceState(null, "", "#");
        } catch {
        }
        paint();
      } else if (act === "cut") {
        reportCut();
      } else if (act === "back") {
        reportBack();
      } else if (act === "toggle-alert") {
        state.alertOn = !state.alertOn;
        store.set("alert", state.alertOn);
        if (state.alertOn) vibrate([80, 60, 80]);
        paint();
      } else if (act === "toggle-street") {
        state.streetAlertOn = !state.streetAlertOn;
        store.set("street", state.streetAlertOn);
        paint();
      } else if (act === "locate") {
        locate();
      } else if (act === "install") {
        void install();
      } else if (act === "notify-test") {
        void askNotify();
      } else if (act === "confirm") {
        confirmReport(target.dataset.id || "");
      } else if (act === "wrong") {
        disputeReport(target.dataset.id || "");
      } else if (act === "share") {
        shareApp();
      } else if (act === "level") {
        state.level = target.dataset.level === "building" ? "building" : "street";
        store.set("level", state.level);
        paint();
      }
    });
    root.addEventListener("input", (event) => {
      const target = event.target;
      if (target.dataset.act !== "search") return;
      state.query = target.value;
      const caret = target.selectionStart;
      paint();
      const next = root.querySelector('[data-act="search"]');
      if (next) {
        next.focus();
        if (caret != null) next.setSelectionRange(caret, caret);
      }
    });
    root.addEventListener("change", (event) => {
      const target = event.target;
      if (target.dataset.act !== "gov") return;
      const value = target.value;
      state.govId = value;
      store.set("gov", value);
      const first = areasOf(value)[0];
      if (first) {
        state.areaId = first.id;
        store.set("area", first.id);
      }
      state.query = "";
      paint();
    });
  }
  async function install() {
    if (!deferredPrompt) return;
    try {
      await deferredPrompt.prompt();
      await deferredPrompt.userChoice;
    } catch {
    }
    deferredPrompt = null;
    state.canInstall = false;
    paint();
  }
  function mount(element2) {
    host = element2;
    window.FANOUS_VERSION = VERSION;
    state.tab = tabFromHash();
    window.addEventListener("hashchange", () => {
      const next = tabFromHash();
      if (next !== state.tab) {
        state.tab = next;
        paint();
      }
    });
    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredPrompt = event;
      state.canInstall = true;
      paint();
    });
    window.addEventListener("appinstalled", () => {
      state.canInstall = false;
      state.notifyState = "\u0641\u0627\u0646\u0648\u0633 \u0627\u062A\u0636\u0627\u0641 \u0639\u0644\u0649 \u0634\u0627\u0634\u062A\u0643.";
      paint();
    });
    accuracy = computeAccuracy();
    bind(element2);
    paint();
    recordPrediction(state.areaId);
    window.setInterval(tick, 1e3);
    if (SYNC_ON) {
      window.setInterval(pullFeed, 2e4);
      void pullFeed();
    }
  }
  async function pullFeed() {
    if (!SYNC_ON) return;
    try {
      let rows = [];
      if (API) {
        const response = await fetch(`${API}/reports`, { cache: "no-store" });
        if (!response.ok) return;
        rows = await response.json();
      } else {
        const response = await fetch(
          `${RELAY}/rest/v1/reports?select=area_id,started_at,ended_at,dur_min,level&order=started_at.desc&limit=400`,
          { cache: "no-store", headers: { apikey: RELAY_KEY, Authorization: `Bearer ${RELAY_KEY}` } }
        );
        if (!response.ok) return;
        const raw = await response.json();
        rows = raw.map((row) => ({
          areaId: row.area_id,
          start: row.started_at,
          end: row.ended_at,
          dur: row.dur_min,
          level: row.level || "street"
        }));
      }
      const known = new Set(reports.map((r) => `${r.areaId}:${r.start}`));
      let added = false;
      rows.forEach((row) => {
        const key = `${row.areaId}:${row.start}`;
        if (known.has(key)) return;
        reports = [...reports, { ...row, id: `s-${key}`, source: "report" }];
        reportSeq++;
        added = true;
      });
      if (added) {
        store.set("reports", reports);
        paint();
      }
      await pullFlags();
      await pullStats();
    } catch {
    }
  }
  async function pullFlags() {
    if (!RELAY) return;
    try {
      const response = await fetch(
        `${RELAY}/rest/v1/report_flags?select=report_key,area_id,started_at,device_id,level,verdict&order=created_at.desc&limit=800`,
        { cache: "no-store", headers: { apikey: RELAY_KEY, Authorization: `Bearer ${RELAY_KEY}` } }
      );
      if (!response.ok) return;
      const rows = await response.json();
      const seen = new Set();
      const merged = [];
      rows.forEach((row) => {
        const key = `${row.report_key}|${row.device_id}`;
        if (seen.has(key)) return;
        seen.add(key);
        merged.push({
          key: row.report_key,
          areaId: row.area_id,
          startedAt: row.started_at,
          deviceId: row.device_id,
          level: row.level || "street",
          verdict: row.verdict,
          at: 0
        });
      });
      flags.forEach((f) => {
        const key = `${f.key}|${f.deviceId}`;
        if (seen.has(key)) return;
        seen.add(key);
        merged.push(f);
      });
      const changed = merged.length !== flags.length;
      flags = merged;
      store.set("flags", flags);
      if (changed) {
        reportSeq++;
        paint();
      }
    } catch {
    }
  }
  async function pullStats() {
    if (!RELAY) return;
    try {
      const [pr, hi] = await Promise.all([
        fetch(`${RELAY}/rest/v1/predictions?select=area_id,predicted_at,made_at,window_min&order=made_at.desc&limit=1000`, {
          cache: "no-store",
          headers: { apikey: RELAY_KEY, Authorization: `Bearer ${RELAY_KEY}` }
        }),
        fetch(`${RELAY}/rest/v1/prediction_hits?select=area_id,predicted_at,actual_at,error_min,window_min&order=created_at.desc&limit=1000`, {
          cache: "no-store",
          headers: { apikey: RELAY_KEY, Authorization: `Bearer ${RELAY_KEY}` }
        })
      ]);
      if (pr.ok) {
        const rows = await pr.json();
        const map = new Map(preds.map((x) => [`${x.areaId}:${x.predictedAt}`, x]));
        rows.forEach((row) => {
          const key = `${row.area_id}:${row.predicted_at}`;
          if (map.has(key)) return;
          map.set(key, {
            areaId: row.area_id,
            predictedAt: row.predicted_at,
            madeAt: row.made_at,
            windowMin: row.window_min || 15,
            deviceId: ""
          });
        });
        preds = [...map.values()];
        store.set("preds", preds);
      }
      if (hi.ok) {
        const rows = await hi.json();
        const map = new Map(predHits.map((h) => [`${h.areaId}:${h.predictedAt}`, h]));
        rows.forEach((row) => {
          const key = `${row.area_id}:${row.predicted_at}`;
          if (map.has(key)) return;
          map.set(key, {
            areaId: row.area_id,
            predictedAt: row.predicted_at,
            actualAt: row.actual_at,
            errorMin: row.error_min,
            windowMin: row.window_min || 15,
            deviceId: ""
          });
        });
        predHits = [...map.values()];
        store.set("hits", predHits);
      }
      const next = computeAccuracy();
      const changed = next.tested !== accuracy.tested || next.total !== accuracy.total;
      accuracy = next;
      if (changed) paint();
    } catch {
    }
  }

  // web/entry.ts
  var element = document.getElementById("root");
  if (element) mount(element);
})();
