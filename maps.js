/* =====================================================================
   THIS IS THE ONLY FILE YOU NEED TO EDIT.
   Keep the commas, quotes and brackets exactly as they are.
   ===================================================================== */

window.SITE = {
  name: "Benson Clark B. Dagalea",
  role: "Geodetic Engineering student and GIS mapper, Visayas State University",
  headline: "I turn survey, satellite and open data into clear, accurate maps.",
  intro: [
    "I make hazard, land cover, coastal and location maps for research, coursework and thesis clients, working from Baybay City, Leyte. I'm open to commissions from students, researchers and local governments."
  ],
  facts: ["Based in Baybay City, Leyte", "BS Geodetic Engineering, expected July 2027", "Licensure exam, September 2027", "DOST-SEI scholar"],

  /* The five steps in "How a map gets made" */
  process: [
    { title: "Collect", text: "Field surveys, satellite imagery and open or agency data.", tools: ["GNSS", "Sentinel-2", "OpenStreetMap", "KoboToolbox"] },
    { title: "Process", text: "Clean, georeference and bring every layer into one coordinate system.", tools: ["QGIS", "Google Earth Engine", "ESA SNAP", "WebODM"] },
    { title: "Analyze", text: "Classification, hazard and multi-criteria analysis, land cover projection.", tools: ["PostGIS", "Python", "GeoSOS-FLUS", "PLUS"] },
    { title: "Design", text: "Layout, legend, scale and sources arranged for the person reading it.", tools: ["QGIS layouts", "AutoCAD Civil 3D"] },
    { title: "Deliver", text: "Print-ready maps, interactive web maps and the data behind them.", tools: ["PDF and PNG", "uMap", "Web maps"] }
  ],

  aboutLine: "Field survey training, university GIS work and freelance cartography, alongside four years of open mapping leadership.",
  experience: [
    { when: "Jun to Jul 2026", role: "On-the-job trainee, surveying", org: "SMARTGeo Surveying and Geomatics and ISRAEL J.A. Surveying and Services", place: "Metro Manila, Cavite, Pampanga and Davao City",
      points: ["Topographic, as-built and relocation surveys", "Static GNSS surveys", "240 hours of field and office work"] },
    { when: "Feb 2026", role: "GIS Operator (short-term)", org: "Physical Plant Office, Visayas State University", place: "Baybay City" },
    { when: "Aug 2025 to now", role: "Freelance GIS and cartography", org: "Independent", place: "Baybay City",
      points: ["Study area and location maps for thesis students", "Hazard, land cover and research maps with proper layout, legend and sources"] },
    { when: "2023 to 2026", role: "Open mapping leadership", org: "Viscan YouthMappers, Visayas State University",
      points: ["Vice President for Internal Affairs (2023 to 2024), President (2024 to 2025), Committee Head (2025 to 2026)", "Organized VisGESC 2026 at VSU in April 2026"] },
    { when: "2022 to 2023", role: "Student leadership", org: "Visayas State University",
      points: ["President, NSTP-CWTS", "Treasurer, League of Science Majors"] },
    { when: "2022 to 2027", role: "BS Geodetic Engineering", org: "Visayas State University", place: "Baybay City",
      points: ["DOST-SEI Junior Level Science Scholarship scholar", "Expected graduation July 2027"] }
  ],
  highlights: [
    "Seagrass remote-sensing research note submitted to the Philippine Journal of Science (2026)",
    "Built a bathymetric survey boat prototype with an ESP32, sonar, GPS and SD logging (2026)",
    "Designed and delivered a GIS hazard-mapping lecture for nursing students (2026)",
    "Participant, 3rd International Remote Sensing and Data Analytics Research Symposium, ISenseDATA 2026"
  ],
  credentials: [
    "Career Service Professional eligibility (CSC, 2025)",
    "Open Mapping Guru (Open Mapping Hub Asia Pacific and HOT)",
    "Disaster Risk Reduction Youth Ambassador (Mapakalamidad.ph)",
    "Training: Using UAS and Cloud Computing for Resilient Communities (HELP.NGO and DroneDeploy, 2026)"
  ],
  toolGroups: [
    { name: "GIS and analysis", tools: ["QGIS", "PostGIS and PostgreSQL", "Python"] },
    { name: "Remote sensing", tools: ["Google Earth Engine", "ESA SNAP", "GeoSOS-FLUS", "PLUS"] },
    { name: "Survey and CAD", tools: ["AutoCAD Civil 3D", "LAMS e-SurveyPlan", "WebODM"] },
    { name: "Field, web and hardware", tools: ["KoboToolbox", "HOT Tasking Manager", "uMap", "ESP32 prototyping"] }
  ],
  services: [
    { title: "Thesis and research maps", text: "Study area, location, land cover, hazard and suitability maps with proper layout, legend, scale and sources." },
    { title: "Remote sensing and analysis", text: "Satellite image processing, classification, change detection, land cover projection and multi-criteria analysis." },
    { title: "Web maps and field data", text: "Interactive web maps, uMap and Tasking Manager projects, KoboToolbox forms and PostGIS databases." }
  ],
  /* The checklist next to your email */
  brief: ["Study area, or a pin on Google Maps", "What the map is for and who will read it", "Data you already have, if any", "Size, format and deadline"],
  contactText: "Tell me what the map is for, who will read it and when you need it. I'll reply with a plan and a timeline.",
  email: "bensonclarkdagalea@gmail.com",
  location: "Baybay City, Leyte, Philippines. Working with clients anywhere in the country.",
  links: [
    // { label: "LinkedIn", url: "https://www.linkedin.com/in/your-name" },
    // { label: "Facebook", url: "https://facebook.com/your-page" },
    // { label: "GitHub", url: "https://github.com/your-name" }
  ]
};

/* ---------- YOUR MAPS (newest year shows first) ----------
   To add a map: copy one block, paste it below, change the text.
   Fields you leave out are simply not shown.
   coords: [latitude, longitude] puts the map on the Philippines map at the top.
   Copy them from Google Maps (right-click a spot). Leave it out for national maps. */
window.MAPS = [
  {
    title: "Remote Sensing-Based Map of Seagrass Extent and Condition Via Water-Adjusted Vegetation Index (WAVI) in Cuatro Islas, Leyte",
    coords: [10.47, 124.68],
    year: 2026,
    category: "Coursework",
    image: "images/remote-sensing-based-map-of-seagrass-extent-and-co.jpg",
    data: "Sentinel-2 Imagery",
    crs: "EPSG:32651",
    tools: "QGIS, GEE"
  },
  {
    title: "Seismic Hazard Susceptibility Map of Ormoc City, Leyte (2025)",
    coords: [11.01, 124.61],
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
    coords: [10.79, 124.94],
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
    coords: [14.62, 120.58],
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
    coords: [10.745, 124.795],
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
    coords: [14.6, 121.0],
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
    coords: [10.62, 124.87],
    year: 2026,
    category: "Location Map",
    image: "images/pagbanganan-river-basin-location-map.jpg",
    description: "The Pagbanganan River Basin in Baybay City, Leyte, with its stream network and elevation from 0 to 1,000 m.",
    data: "5 m iFSAR DEM, OpenStreetMap (2022), NAMRIA (2023), Bing Satellite",
    crs: "WGS 84"
  },
  {
    title: "Map of Sitio Kagang and Sitio Tapusok, Brgy. Guadalupe (Utod), Baybay City",
    coords: [10.738, 124.792],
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
    coords: [14.1, 121.49],
    year: 2026,
    category: "Location Map",
    image: "images/taytay-falls-vicinity-map.jpg",
    description: "Taytay Falls and the Taytay Barangay Hall within the barangays and waterways of Majayjay, Laguna.",
    data: "GADM",
    crs: "UTM Zone 51N, WGS 84"
  },
  {
    title: "Geographical Map of Cathedral Cave in the Municipality of Hindang, Leyte",
    coords: [10.43, 124.73],
    year: 2026,
    category: "Location Map",
    image: "images/cathedral-cave-hindang.jpg",
    description: "Location of Cathedral Cave within the Municipality of Hindang, Province of Leyte."
  },
  {
    title: "Landslide Susceptibility Map of Barangay Buaya, Abuyog, Leyte",
    coords: [10.7, 125.09],
    year: 2026,
    category: "Location Map",
    image: "images/buaya-landslide-susceptibility.jpg",
    description: "Moderate, high and very high rain-induced landslide susceptibility within Barangay Buaya.",
    data: "1:10,000 rain-induced landslide susceptibility map, MGB-DENR, via Geoportal Philippines (NAMRIA)",
    crs: "WGS 84"
  },
  {
    title: "Map of Selected Towns in Northwestern Leyte, Eastern Visayas",
    coords: [10.95, 124.62],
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
      coords: [11.07, 124.7],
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
      coords: [10.75, 124.82],
      image: "images/challenge/day05.jpg",
      description: "What can be seen from the VSU Lower Main Gate compared with the summit of Mt. Pangasugan."
    },
    {
      day: 6,
      title: "Baybay City from Coarse to Fine Resolution",
      coords: [10.68, 124.8],
      image: "images/challenge/day06.gif",
      description: "Satellite imagery of Baybay City sharpening from coarse to fine pixels."
    },
    {
      day: 7,
      title: "Within Walking Reach",
      coords: [10.745, 124.795],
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
      coords: [10.62, 124.87],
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
      coords: [14.6, 121.0],
      image: "images/challenge/day13.gif",
      description: "Animated road network of Metro Manila."
    },
    {
      day: 14,
      title: "Map / Territory: Visayas State University, Baybay City, Leyte",
      coords: [10.745, 124.795],
      image: "images/challenge/day14.jpg",
      description: "OSM building footprints and roads laid over aerial imagery of the VSU campus, showing where the map meets the territory.",
      data: "OpenStreetMap contributors, DGE"
    }
  ]
};
