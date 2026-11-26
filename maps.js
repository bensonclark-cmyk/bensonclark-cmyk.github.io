/* =====================================================================
   THIS IS THE ONLY FILE YOU NEED TO EDIT.
   Keep the commas, quotes and brackets exactly as they are.
   ===================================================================== */

window.SITE = {
  name: "Benson Clark B. Dagalea",
  role: "Geodetic Engineering student and GIS mapper, Visayas State University",
  intro: [
    "I make hazard, land cover, coastal and survey maps using remote sensing, GIS and field data. Open to thesis and local government map commissions.",
    "Based in Baybay City, Leyte. Expected graduation July 2027, licensure exam September 2027."
  ],
  experience: [
    { when: "Jun to Jul 2026", what: "On-the-job training, 240 hours, at SMARTGeo Surveying and Geomatics and ISRAEL J.A. Surveying and Services. Topographic, as-built, relocation and static GNSS surveys in Metro Manila, Cavite, Pampanga and Davao City." },
    { when: "Feb 2026", what: "GIS Operator (short-term), VSU Physical Plant Office." },
    { when: "Aug 2025 to now", what: "Freelance GIS and cartography for thesis and local projects." },
    { when: "2023 to 2026", what: "Viscan YouthMappers: Vice President for Internal Affairs, then President, then Committee Head. Organizer of VisGESC 2026." },
    { when: "2022 to 2027", what: "BS Geodetic Engineering, Visayas State University. DOST-SEI JLSS scholar." }
  ],
  credentials: [
    "Career Service Professional eligibility (CSC, 2025)",
    "Open Mapping Guru (Open Mapping Hub Asia Pacific and HOT)",
    "Disaster Risk Reduction Youth Ambassador (Mapakalamidad.ph)",
    "Training: Using UAS and Cloud Computing for Resilient Communities (HELP.NGO and DroneDeploy, 2026)"
  ],
  tools: ["QGIS", "Google Earth Engine", "ESA SNAP", "WebODM", "PostGIS", "Python", "GeoSOS-FLUS", "PLUS", "AutoCAD Civil 3D", "KoboToolbox", "HOT Tasking Manager", "uMap"],
  services: [
    { title: "Thesis and research maps", text: "Study area, land cover, hazard and suitability maps with proper layout, legend, scale and sources." },
    { title: "Remote sensing and analysis", text: "Satellite image processing, change detection, land cover projection and multi-criteria analysis." },
    { title: "Web maps and field data", text: "uMap and Tasking Manager projects, KoboToolbox forms and PostGIS databases." }
  ],
  contactText: "Tell me what the map is for, who will read it and when you need it.",
  email: "bensonclarkdagalea@gmail.com",
  location: "Baybay City, Leyte, Philippines",
  links: [
    // { label: "LinkedIn", url: "https://www.linkedin.com/in/your-name" },
    // { label: "Facebook", url: "https://facebook.com/your-page" },
    // { label: "GitHub", url: "https://github.com/your-name" }
  ]
};

/* ---------- YOUR MAPS (newest year shows first) ----------
   To add a map: copy one block, paste it below, change the text.
   Fields you leave out are simply not shown. */
window.MAPS = [
  {
    title: "Remote Sensing-Based Map of Seagrass Extent and Condition Via Water-Adjusted Vegetation Index (WAVI) in Cuatro Islas, Leyte",
    year: 2026,
    category: "Coursework",
    image: "images/remote-sensing-based-map-of-seagrass-extent-and-co.jpg",
    data: "Sentinel-2 Imagery",
    crs: "EPSG:32651",
    tools: "QGIS, GEE"
  },
  {
    title: "Seismic Hazard Susceptibility Map of Ormoc City, Leyte (2025)",
    year: 2025,
    category: "Project",
    image: "images/seismic-hazard-susceptibility-map-of-ormoc-city-le.jpg",
    data: "PHIVOLCS, USGS, OSM, NOAA, GADM",
    crs: "EPSG:32651",
    tools: "QGIS"
  },
   ,
  {
    title: "Land Parcels Map of Poblacion Zone 1, Javier",
    year: 2026,
    category: "Coursework",
    data: "LGU Javier",
    tools: "QGIS, Netlify",
    link: "https://javier-parcels.netlify.app/",
    embed: "https://javier-parcels.netlify.app/"
  },
   ,
  {
    title: "Land Cover Classification Map of Orion, Bataan",
    year: 2026,
    category: "Project",
    images: [
      { src: "images/land-cover-classification-map-of-orion-bataan-1.jpg" },
      { src: "images/land-cover-classification-map-of-orion-bataan-2.jpg" },
      { src: "images/land-cover-classification-map-of-orion-bataan-3.jpg" }
    ],
    description: "This map shows land cover classification of Orion, Bataan using three (3) different classification algorithms.",
    data: "Sentinel-2 Imagery",
    tools: "QGIS"
  },
  {
    title: "Risk Assessment of Water Pipelines Exposed to Landslide Hazard and River Erosion in Visayas State University, Baybay",
    year: 2026,
    category: "Coursework",
    image: "images/vsu-water-pipeline-risk-assessment.jpg",
    description: "Sections of the VSU Main Campus water pipeline system exposed to landslide hazard and river erosion and expected to fail. Shows the combined result of the analysis, not which hazard affects each segment.",
    data: "VSU Physical Plant Office pipeline network, class laboratory data, SRTM 30 m DEM, OpenStreetMap, GADM",
    crs: "UTM Zone 51N, WGS 84",
    tools: "QGIS"
  },
  {
    title: "Spatial Distribution of Cetacean Stranding Cases in the Philippines (2017-2025)",
    year: 2026,
    category: "Project",
    images: [
      { src: "images/cetacean-stranding-philippines-1.jpg", caption: "All stranding cases by species, 2017 to 2025" },
      { src: "images/cetacean-stranding-philippines-2.jpg", caption: "Top five stranded cetacean species" }
    ],
    description: "Where cetacean strandings were recorded across the Philippines from 2017 to 2025, by species, with a second map of the five most frequently stranded species."
  },
  {
    title: "Lesion Prevalence by Region in the Philippines",
    year: 2026,
    category: "Project",
    images: [
      { src: "images/lesion-prevalence-by-region-1.jpg", caption: "Circulatory and vascular lesions" },
      { src: "images/lesion-prevalence-by-region-2.jpg", caption: "Inflammatory lesions" }
    ],
    description: "Regional prevalence of circulatory and vascular lesions and of inflammatory lesions, with unobserved regions shown in white."
  },
  {
    title: "Where the City Still Breathes: Map of the Remaining Vegetation in Metropolitan Manila",
    year: 2026,
    category: "Project",
    image: "images/metro-manila-remaining-vegetation.jpg",
    description: "Remaining vegetation across the National Capital Region from NDVI, with La Mesa Watershed as one of the largest green spaces left and the region's key water source.",
    data: "Sentinel-2 imagery (2024), NDVI via Google Earth Engine, GADM",
    crs: "EPSG:4326",
    tools: "Google Earth Engine"
  },
  {
    title: "Location Map of Pagbanganan River Basin",
    year: 2026,
    category: "Location Map",
    image: "images/pagbanganan-river-basin-location-map.jpg",
    description: "The Pagbanganan River Basin in Baybay City, Leyte, with its stream network and elevation from 0 to 1,000 m.",
    data: "5 m iFSAR DEM, OpenStreetMap (2022), NAMRIA (2023), Bing Satellite",
    crs: "WGS 84"
  },
  {
    title: "Map of Sitio Kagang and Sitio Tapusok, Brgy. Guadalupe (Utod), Baybay City",
    year: 2026,
    category: "Location Map",
    images: [
      { src: "images/sitio-kagang-tapusok-1.jpg", caption: "Satellite basemap version" },
      { src: "images/sitio-kagang-tapusok-2.jpg", caption: "Plain basemap version" }
    ],
    description: "Location of Sitio Kagang and Sitio Tapusok in Barangay Utod. Sitio boundaries were digitized from the barangay spot map and are indicative only.",
    data: "OpenStreetMap (buildings, roads and waterways)",
    crs: "EPSG:4326"
  },
  {
    title: "Localized Vicinity Map of Taytay Falls in Brgy. Taytay, Majayjay, Laguna",
    year: 2026,
    category: "Location Map",
    image: "images/taytay-falls-vicinity-map.jpg",
    description: "Taytay Falls and the Taytay Barangay Hall within the barangays and waterways of Majayjay, Laguna.",
    data: "GADM",
    crs: "UTM Zone 51N, WGS 84"
  },
  {
    title: "Geographical Map of Cathedral Cave in the Municipality of Hindang, Leyte",
    year: 2026,
    category: "Location Map",
    image: "images/cathedral-cave-hindang.jpg",
    description: "Location of Cathedral Cave within the Municipality of Hindang, Province of Leyte."
  },
  {
    title: "Landslide Susceptibility Map of Barangay Buaya, Abuyog, Leyte",
    year: 2026,
    category: "Location Map",
    image: "images/buaya-landslide-susceptibility.jpg",
    description: "Moderate, high and very high rain-induced landslide susceptibility within Barangay Buaya.",
    data: "1:10,000 rain-induced landslide susceptibility map, MGB-DENR, via Geoportal Philippines (NAMRIA)",
    crs: "WGS 84"
  },
  {
    title: "Map of Selected Towns in Northwestern Leyte, Eastern Visayas",
    year: 2026,
    category: "Location Map",
    image: "images/northwestern-leyte-towns.jpg",
    description: "Kananga, Ormoc City, Isabel, Merida, Albuera and Baybay City within the Province of Leyte."
  },
  // , { title: "...", year: 2025, category: "...", image: "images/...jpg", description: "...", data: "...", crs: "EPSG:...", tools: "...", link: "https://..." }
];

/* ---------- 30 DAY MAP CHALLENGE ----------
   Add one block to "days" for each finished day. */
window.CHALLENGE = {
  year: 2026,
  title: "30 Day Map Challenge",
  intro: "One map a day for November.",
  days: [
    {
      day: 1,
      title: "Seismic Pulse of the Philippines: Distribution of M4.5+ Earthquakes (2020-2026)",
      image: "images/challenge/day01.jpg",
      description: "Earthquakes of magnitude 4.5 and above from 2020 to 2026.",
      data: "USGS Earthquakes Hazards Program, NAMRIA",
      crs: "EPSG:32651",
      tools: "QGIS"
    },
    {
      day: 2,
      title: "Philippine Submarine Fiber-Optic Cable Network",
      image: "images/challenge/day02.jpg",
      description: "Submarine fiber-optic cable routes landing in and passing around the Philippines."
    },
    {
      day: 3,
      title: "Topographic Morphology of Lake Danao",
      image: "images/challenge/day03.jpg",
      description: "Surrounding terrain in 50 m contours (563 to 1,000 m) and lake depth up to 85.8 m. Lake surface of 139.83 ha.",
      data: "OpenStreetMap contributors, IfSAR 5 m DEM, de la Cruz et al. (2024) Philipp. J. Sci. 153(2)"
    },
    {
      day: 4,
      title: "The Philippines' Waterfall Hotspots",
      image: "images/challenge/day04.jpg",
      description: "Clusters of OSM-mapped waterfalls grouped with DBSCAN using a 15 km search radius. The largest cluster holds 85 waterfalls.",
      data: "OpenStreetMap contributors (ODbL), NAMRIA Administrative Boundaries"
    },
    {
      day: 5,
      title: "Intervisibility Lines of Sight: Viewshed Analysis of VSU and Mt. Pangasugan",
      image: "images/challenge/day05.jpg",
      description: "What can be seen from the VSU Lower Main Gate compared with the summit of Mt. Pangasugan."
    },
    {
      day: 6,
      title: "Baybay City from Coarse to Fine Resolution",
      image: "images/challenge/day06.gif",
      description: "Satellite imagery of Baybay City sharpening from coarse to fine pixels."
    },
    {
      day: 7,
      title: "Within Walking Reach",
      image: "images/challenge/day07.jpg",
      description: "Areas within a 10-minute walk from four starting points on the VSU campus: Upper Main Gate, Library, Market and Admin Building."
    },
    {
      day: 8,
      title: "Utopian Leyte: Multi-Hazard Safe Haven Index",
      image: "images/challenge/day08.jpg",
      description: "Safe zones on Leyte where elevation is 20 to 400 m, slope is under 15 degrees and the Leyte Fault is more than 1.5 km away.",
      data: "SRTM 30 m DEM (NASA, USGS), NAMRIA Administrative Boundaries, PHIVOLCS FaultFinder"
    },
    {
      day: 9,
      title: "Land Cover Change in the Pagbanganan River Basin",
      image: "images/challenge/day09.gif",
      description: "Urban, agricultural, forest and water cover across the Pagbanganan River Basin, Baybay City, shown as an animation."
    },
    {
      day: 10,
      title: "The Geography of AI",
      image: "images/challenge/day10.jpg",
      description: "A world map of 40 selected AI data centers and computing facilities across 6 inhabited continents. Made by prompting only.",
      data: "Epoch AI (2026), operator releases, independent facility reports, Natural Earth",
      crs: "Robinson"
    },
    {
      day: 11,
      title: "Average Urban Environmental Noise Levels by Country",
      image: "images/challenge/day11.jpg",
      description: "Which countries are the loudest, by average urban environmental noise in decibels.",
      data: "UNEP Frontiers Report, Worldwide Hearing Index, Natural Earth"
    },
    {
      day: 12,
      title: "Political Power: Contiguous Cartogram of Philippine Political Dynasties",
      image: "images/challenge/day12.jpg",
      description: "Provinces resized and colored by the strength of political dynasties.",
      data: "Ateneo School of Government (ASoG), PCIJ Dynasty Dataset, NAMRIA Boundaries"
    },
    {
      day: 13,
      title: "Metro Manila Road Network",
      image: "images/challenge/day13.gif",
      description: "Animated road network of Metro Manila."
    },
    {
      day: 14,
      title: "Map / Territory: Visayas State University, Baybay City, Leyte",
      image: "images/challenge/day14.jpg",
      description: "OSM building footprints and roads laid over aerial imagery of the VSU campus, showing where the map meets the territory.",
      data: "OpenStreetMap contributors, DGE"
    }
  ]
};
