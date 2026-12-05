'use strict';

const CONFIG = {
  defaultArea: '13108',
  areas: Object.fromEntries([
    ['13101', '千代田区', 139.767, 35.681],
    ['13102', '中央区', 139.772, 35.671],
    ['13103', '港区', 139.752, 35.658],
    ['13104', '新宿区', 139.704, 35.694],
    ['13105', '文京区', 139.752, 35.708],
    ['13106', '台東区', 139.780, 35.713],
    ['13107', '墨田区', 139.802, 35.711],
    ['13108', '江東区', 139.817, 35.673],
    ['13109', '品川区', 139.730, 35.610],
    ['13110', '目黒区', 139.698, 35.641],
    ['13111', '大田区', 139.716, 35.561],
    ['13112', '世田谷区', 139.653, 35.646],
    ['13113', '渋谷区', 139.702, 35.664],
    ['13114', '中野区', 139.663, 35.707],
    ['13115', '杉並区', 139.636, 35.699],
    ['13116', '豊島区', 139.717, 35.732],
    ['13117', '北区', 139.734, 35.753],
    ['13118', '荒川区', 139.783, 35.736],
    ['13119', '板橋区', 139.709, 35.751],
    ['13120', '練馬区', 139.652, 35.736],
    ['13121', '足立区', 139.805, 35.775],
    ['13122', '葛飾区', 139.847, 35.743],
    ['13123', '江戸川区', 139.868, 35.707],
  ].map(([code, name, lon, lat]) => {
    const tileUrl = lod => `https://api.plateauview.mlit.go.jp/datacatalog/3dtiles/${code}-bldg-${lod}-latest/tileset.json`;
    return [code, { name, lon, lat, tiles: { lod1: tileUrl('lod1'), lod2: tileUrl('lod2') } }];
  })),
  stations: [
    ['東京駅', 139.767, 35.681, '13101'],
    ['有楽町駅', 139.763, 35.675, '13101'],
    ['秋葉原駅', 139.774, 35.698, '13101'],
    ['神田駅', 139.771, 35.692, '13101'],
    ['銀座駅', 139.764, 35.671, '13102'],
    ['日本橋駅', 139.774, 35.682, '13102'],
    ['新橋駅', 139.759, 35.666, '13103'],
    ['品川駅', 139.739, 35.628, '13103'],
    ['浜松町駅', 139.757, 35.655, '13103'],
    ['六本木駅', 139.731, 35.663, '13103'],
    ['新宿駅', 139.700, 35.690, '13104'],
    ['高田馬場駅', 139.704, 35.713, '13104'],
    ['後楽園駅', 139.753, 35.708, '13105'],
    ['御茶ノ水駅', 139.765, 35.699, '13105'],
    ['上野駅', 139.777, 35.714, '13106'],
    ['浅草駅', 139.798, 35.712, '13106'],
    ['錦糸町駅', 139.814, 35.697, '13107'],
    ['両国駅', 139.794, 35.696, '13107'],
    ['押上駅', 139.813, 35.710, '13107'],
    ['豊洲駅', 139.795, 35.655, '13108'],
    ['門前仲町駅', 139.796, 35.672, '13108'],
    ['大井町駅', 139.735, 35.606, '13109'],
    ['五反田駅', 139.724, 35.626, '13109'],
    ['目黒駅', 139.716, 35.634, '13110'],
    ['蒲田駅', 139.716, 35.562, '13111'],
    ['三軒茶屋駅', 139.671, 35.643, '13112'],
    ['下北沢駅', 139.667, 35.661, '13112'],
    ['渋谷駅', 139.702, 35.659, '13113'],
    ['原宿駅', 139.702, 35.670, '13113'],
    ['恵比寿駅', 139.710, 35.647, '13113'],
    ['中野駅', 139.666, 35.706, '13114'],
    ['高円寺駅', 139.650, 35.705, '13115'],
    ['荻窪駅', 139.620, 35.704, '13115'],
    ['池袋駅', 139.711, 35.730, '13116'],
    ['大塚駅', 139.728, 35.732, '13116'],
    ['赤羽駅', 139.721, 35.778, '13117'],
    ['王子駅', 139.738, 35.752, '13117'],
    ['日暮里駅', 139.771, 35.728, '13118'],
    ['町屋駅', 139.782, 35.742, '13118'],
    ['板橋駅', 139.719, 35.746, '13119'],
    ['練馬駅', 139.654, 35.737, '13120'],
    ['石神井公園駅', 139.607, 35.743, '13120'],
    ['北千住駅', 139.805, 35.749, '13121'],
    ['綾瀬駅', 139.825, 35.762, '13121'],
    ['亀有駅', 139.847, 35.766, '13122'],
    ['新小岩駅', 139.857, 35.717, '13123'],
    ['葛西駅', 139.873, 35.664, '13123'],
  ].map(([name, lon, lat, area]) => ({ name, lon, lat, area })),
  imagery: {
    photo: 'https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg',
    std: 'https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png',
  },
  forecast: 'https://api.open-meteo.com/v1/forecast',
  timezone: 'Asia/Tokyo',
  screenError: { lod1: 16, lod2: 32 },
  layers: {
    temperature_2m: { title: '気温', unit: '℃', max: 35, stops: [[-5, '#2166c7'], [10, '#7ec8e3'], [20, '#a8d08d'], [28, '#f4a259'], [35, '#d64545']] },
    precipitation_probability: { title: '降水確率', unit: '%', max: 100, stops: [[0, '#cfd4d8'], [30, '#8fc1e9'], [60, '#3a7bd5'], [90, '#123a7d']] },
  },
};

const byId = id => document.getElementById(id);
const checked = name => document.querySelector(`input[name="${name}"]:checked`).value;
const area = () => CONFIG.areas[byId('area').value];
const hourlyFields = [...Object.keys(CONFIG.layers), 'precipitation'];
let viewer, tileset, hourly, weatherRequest;
let tileVersion = 0;
let particles, tour, baseImagery;
let heightStyle;

function changeBasemap() {
  const brightness = baseImagery?.brightness ?? 1;
  if (baseImagery) viewer.imageryLayers.remove(baseImagery);
  baseImagery = viewer.imageryLayers.addImageryProvider(new Cesium.UrlTemplateImageryProvider({
    url: CONFIG.imagery[checked('basemap')], maximumLevel: 18, credit: '地理院タイル（国土地理院）',
  }));
  baseImagery.brightness = brightness;
}

function mapFocus() {
  const { camera, canvas, scene } = viewer;
  const center = new Cesium.Cartesian2(canvas.clientWidth / 2, canvas.clientHeight / 2);
  return camera.pickEllipsoid(center, scene.globe.ellipsoid) ?? Cesium.Cartesian3.fromDegrees(area().lon, area().lat);
}

function stopTour() {
  if (!tour) return;
  tour.unsubscribe();
  tour = undefined;
  viewer.camera.lookAtTransform(Cesium.Matrix4.IDENTITY);
  byId('tour').textContent = 'カメラツアー開始';
}

function zoomBy(factor) {
  stopTour();
  if (!viewer) return;
  const { camera, scene } = viewer;
  const focus = mapFocus();
  const distance = Cesium.Cartesian3.distance(camera.positionWC, focus);
  if (!distance) return;
  const range = Cesium.Math.clamp(distance * factor, 30, 30000);
  const destination = Cesium.Cartesian3.lerp(focus, camera.positionWC, range / distance, new Cesium.Cartesian3());
  const ellipsoid = scene.globe.ellipsoid;
  const location = ellipsoid.cartesianToCartographic(destination);
  if (location.height < 2) {
    location.height = 2;
    ellipsoid.cartographicToCartesian(location, destination);
  }
  camera.flyTo({ destination, duration: .4, orientation: { heading: camera.heading, pitch: camera.pitch, roll: camera.roll } });
}

function areaViewOffset() {
  return new Cesium.HeadingPitchRange(0, Cesium.Math.toRadians(-30), 5200);
}

function homeView() {
  stopTour();
  if (!viewer) return;
  const center = Cesium.Cartesian3.fromDegrees(area().lon, area().lat);
  viewer.camera.flyToBoundingSphere(new Cesium.BoundingSphere(center, 0), {
    offset: areaViewOffset(), duration: .8,
  });
}

function toggleTour() {
  if (tour) return stopTour();
  const { camera } = viewer;
  camera.cancelFlight();
  const target = mapFocus();
  const offset = new Cesium.HeadingPitchRange(camera.heading, Cesium.Math.clamp(camera.pitch, Cesium.Math.toRadians(-80), Cesium.Math.toRadians(-5)),
    Math.max(10, Cesium.Cartesian3.distance(camera.positionWC, target)));
  let previous = performance.now();
  tour = { unsubscribe: viewer.clock.onTick.addEventListener(() => {
    const now = performance.now();
    offset.heading += Cesium.Math.toRadians(4) * Math.min((now - previous) / 1000, 0.1);
    previous = now;
    camera.lookAt(target, offset);
  }) };
  byId('tour').textContent = 'ツアー停止';
}

function precipitationEffect(amount, probability, temperature) {
  if (!Number.isFinite(temperature) || !(amount > 0 || probability >= 30)) return;
  const level = amount >= 5 ? 3 : amount >= 1 || probability >= 70 ? 2 : 1;
  return { snow: temperature <= 2, level };
}

function setParticles(effect) {
  if (particles && effect && effect.snow === particles.snow && effect.level === particles.level) return;
  if (particles) {
    particles.unsubscribe();
    viewer.scene.primitives.remove(particles.collection);
    particles = undefined;
  }
  if (!effect) return;
  const { snow, level } = effect;
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 16;
  const brush = sprite.getContext('2d');
  brush.fillStyle = snow ? 'rgba(255,255,255,.95)' : 'rgba(184,217,246,.8)';
  if (snow) {
    brush.beginPath();
    brush.arc(8, 8, 7, 0, 2 * Math.PI);
    brush.fill();
  } else brush.fillRect(4, 0, 8, 16);
  const collection = viewer.scene.primitives.add(new Cesium.BillboardCollection({ scene: viewer.scene }));
  const drops = [];
  const count = level * (matchMedia('(max-width: 680px)').matches ? 80 : 160);
  for (let index = 0; index < count; index++) {
    const billboard = collection.add({ width: snow ? 3 : 2, height: snow ? 3 : 10 });
    billboard.setImage('precipitation', sprite);
    drops.push({ billboard, east: Math.random() - 0.5, north: Math.random() - 0.5, height: Math.random(), phase: Math.random() * 2 * Math.PI });
  }
  const position = new Cesium.Cartesian3();
  let previous = performance.now(), elapsed = 0;
  const unsubscribe = viewer.scene.preRender.addEventListener(() => {
    const now = performance.now();
    const seconds = Math.min((now - previous) / 1000, 0.1);
    previous = now;
    elapsed += seconds;
    const focus = mapFocus();
    const span = Cesium.Math.clamp(Cesium.Cartesian3.distance(viewer.camera.positionWC, focus), 80, 8000);
    collection.modelMatrix = Cesium.Transforms.eastNorthUpToFixedFrame(focus);
    for (const drop of drops) {
      drop.height -= seconds * (snow ? 0.045 : 0.24) * (1 + level / 4);
      if (drop.height < 0) drop.height += 1;
      position.x = span * (drop.east + (snow ? 0.008 * Math.sin(elapsed + drop.phase) : 0));
      position.y = span * drop.north;
      position.z = span * 0.32 * drop.height;
      drop.billboard.position = position;
    }
  });
  particles = { snow, level, collection, unsubscribe };
}

function updateWeatherScene(mode, index) {
  if (!viewer) return 1;
  const time = CONFIG.layers[mode] && hourly ? Date.parse(hourly.time[index] + '+09:00') : NaN;
  const enabled = Number.isFinite(time);
  viewer.shadows = enabled;
  viewer.scene.globe.enableLighting = enabled;
  viewer.clock.currentTime = enabled ? Cesium.JulianDate.fromDate(new Date(time)) : Cesium.JulianDate.now();
  viewer.clock.shouldAnimate = !enabled;
  setParticles(enabled && precipitationEffect(hourly.precipitation[index], hourly.precipitation_probability[index], hourly.temperature_2m[index]));
  if (!enabled) return 1;
  const sun = Cesium.Simon1994PlanetaryPositions.computeSunPositionInEarthInertialFrame(viewer.clock.currentTime);
  const rotation = Cesium.Transforms.computeIcrfToFixedMatrix(viewer.clock.currentTime) ?? Cesium.Transforms.computeTemeToPseudoFixedMatrix(viewer.clock.currentTime);
  Cesium.Matrix3.multiplyByVector(rotation, sun, sun);
  const up = Cesium.Cartesian3.fromDegrees(area().lon, area().lat);
  viewer.scene.globe.ellipsoid.geodeticSurfaceNormal(up, up);
  const elevation = Cesium.Cartesian3.dot(up, Cesium.Cartesian3.normalize(sun, sun));
  return 0.35 + 0.65 * Cesium.Math.clamp((elevation + 0.1) / 0.2, 0, 1);
}

// 凡例と同じ停止点でRGBを線形補間する。範囲外は端の色に固定。
function interpolate(value, stops) {
  if (value <= stops[0][0]) return stops[0][1];
  for (let index = 1; index < stops.length; index++) {
    const [upper, end] = stops[index];
    if (value > upper) continue;
    const [lower, start] = stops[index - 1];
    const ratio = (value - lower) / (upper - lower);
    return '#' + [1, 3, 5].map(offset => {
      const channel = color => parseInt(color.slice(offset, offset + 2), 16);
      return Math.round(channel(start) + ratio * (channel(end) - channel(start))).toString(16).padStart(2, '0');
    }).join('');
  }
  return stops[stops.length - 1][1];
}

function buildingStyle(active, layer, value, brightness) {
  if (active) return new Cesium.Cesium3DTileStyle({
    color: `color('${interpolate(value, layer.stops)}') * vec4(${brightness}, ${brightness}, ${brightness}, 1.0)`,
  });
  if (checked('lod') !== 'lod1') return undefined;
  return heightStyle ??= new Cesium.Cesium3DTileStyle({
    defines: { height: "Number(${feature['bldg:measuredHeight']})" },
    color: { conditions: [
      ['${height} >= 150', "color('#7288ad')"],
      ['${height} >= 100', "color('#8ba1c0')"],
      ['${height} >= 60', "color('#a7b8cb')"],
      ['${height} >= 35', "color('#bfc9cd')"],
      ['${height} >= 20', "color('#d5cbb8')"],
      ['${height} >= 10', "color('#e2d2b4')"],
      ['true', "color('#ecdcbf')"],
    ] },
  });
}

function renderForecast() {
  const index = Number(byId('hour').value);
  const time = hourly?.time[index]?.replace('T', ' ') ?? '—';
  byId('timestamp').textContent = time;
  byId('hour').setAttribute('aria-valuetext', `${time} 日本時間`);
  for (const [key, output] of [['temperature_2m', 'temp'], ['precipitation_probability', 'rain']]) {
    const value = hourly?.[key][index];
    byId(output).textContent = Number.isFinite(value) ? `${value} ${CONFIG.layers[key].unit}` : '—';
  }
  const precipitation = hourly?.precipitation[index];
  byId('precipitation').textContent = Number.isFinite(precipitation) ? `${precipitation} mm` : '—';
  const mode = checked('mode');
  const layer = CONFIG.layers[mode];
  const value = hourly?.[mode]?.[index];
  const active = Boolean(layer && Number.isFinite(value));
  const brightness = updateWeatherScene(mode, index);
  if (baseImagery) baseImagery.brightness = brightness;
  if (tileset) tileset.style = buildingStyle(active, layer, value, brightness);
  byId('legend').hidden = !active;
  if (!active) return;
  const min = layer.stops[0][0];
  const colors = layer.stops.map(([point, color]) => `${color} ${(point - min) * 100 / (layer.max - min)}%`);
  byId('gradient').style.background = `linear-gradient(to right, ${colors.join(', ')})`;
  byId('legend-title').textContent = `天気マップ · ${layer.title}`;
  byId('low').textContent = min + layer.unit;
  byId('high').textContent = layer.max + layer.unit;
}

async function loadWeather() {
  weatherRequest?.abort();
  const request = weatherRequest = new AbortController();
  const timer = setTimeout(() => request.abort(), 18000);
  hourly = undefined;
  const slider = byId('hour');
  slider.disabled = true;
  slider.max = slider.value = 0;
  const modes = document.querySelectorAll('input[name="mode"]:not([value="normal"])');
  modes.forEach(input => { input.disabled = true; });
  renderForecast();
  byId('weather-status').textContent = '予報を取得中…';
  try {
    const query = new URLSearchParams({ latitude: area().lat, longitude: area().lon,
      hourly: hourlyFields.join(','), forecast_days: 3, timezone: CONFIG.timezone });
    const response = await fetch(`${CONFIG.forecast}?${query}`, { signal: request.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = (await response.json()).hourly;
    if (request !== weatherRequest) return;
    if (!Array.isArray(data?.time) || !data.time.length || !data.time.every(time => typeof time === 'string') ||
        !hourlyFields.every(key => Array.isArray(data[key]) && data[key].length === data.time.length && data[key].some(Number.isFinite))) throw new Error('Invalid hourly forecast');
    hourly = data;
    slider.max = data.time.length - 1;
    // APIの時刻はオフセットなしの日本時間。端末のタイムゾーンに依存させない。
    const now = Date.now();
    slider.value = Math.max(0, data.time.filter(time => Date.parse(time + '+09:00') <= now).length - 1);
    slider.disabled = false;
    modes.forEach(input => { input.disabled = false; });
    byId('weather-status').textContent = '';
  } catch (error) {
    if (request !== weatherRequest) return;
    document.querySelector('input[value="normal"]').checked = true;
    byId('weather-status').textContent = '予報を取得できませんでした。通常表示に戻しました。';
  } finally { clearTimeout(timer); }
  renderForecast();
}

function showProperties(position) {
  let feature;
  if (particles) particles.collection.show = false;
  try { feature = viewer.scene.pick(position); }
  finally { if (particles) particles.collection.show = true; }
  const panel = byId('attributes');
  panel.hidden = !feature || typeof feature.getPropertyIds !== 'function';
  if (panel.hidden) return;
  const list = byId('properties');
  list.replaceChildren();
  for (const key of feature.getPropertyIds()) {
    const value = feature.getProperty(key);
    if (value == null || value === '') continue;
    const name = document.createElement('dt');
    name.textContent = key;
    const content = document.createElement('dd');
    content.textContent = typeof value === 'object' ? JSON.stringify(value) : String(value);
    list.append(name, content);
  }
  byId('empty').hidden = list.childElementCount !== 0;
}

async function loadTiles() {
  if (!viewer) return;
  const version = ++tileVersion;
  const lod = checked('lod');
  if (tileset) viewer.scene.primitives.remove(tileset);
  tileset = undefined;
  byId('attributes').hidden = true;
  const status = byId('tile-status');
  status.textContent = `${area().name} ${lod.toUpperCase()} 読み込み中…`;
  try {
    const next = await Cesium.Cesium3DTileset.fromUrl(area().tiles[lod], {
      maximumScreenSpaceError: CONFIG.screenError[lod], colorBlendMode: Cesium.Cesium3DTileColorBlendMode.REPLACE,
    });
    // 切替前の遅い応答を地図に追加しない。
    if (version !== tileVersion) { next.destroy(); return; }
    let failed = false;
    next.initialTilesLoaded.addEventListener(() => { if (version === tileVersion && !failed) status.textContent = ''; });
    next.tileFailed.addEventListener(() => {
      failed = true;
      if (version === tileVersion) status.textContent = '一部の建物タイルを取得できませんでした。';
    });
    tileset = viewer.scene.primitives.add(next);
    tileset.shadows = Cesium.ShadowMode.ENABLED;
    renderForecast();
  } catch (error) {
    if (version === tileVersion) status.textContent = '建物を読み込めませんでした。エリアまたはLODを切り替えて再試行してください。';
  }
}

function changeArea(station) {
  stopTour();
  if (station) {
    byId('area').value = station.area;
    viewer?.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(station.lon, station.lat, 1200),
      orientation: { heading: 0, pitch: Cesium.Math.toRadians(-45), roll: 0 },
    });
  } else if (viewer) {
    viewer.camera.cancelFlight();
    viewer.camera.lookAt(Cesium.Cartesian3.fromDegrees(area().lon, area().lat), areaViewOffset());
    viewer.camera.lookAtTransform(Cesium.Matrix4.IDENTITY);
  }
  loadTiles();
  loadWeather();
}

function init() {
  for (const [id, config] of Object.entries(CONFIG.areas)) byId('area').add(new Option(config.name, id));
  byId('area').value = CONFIG.defaultArea;
  for (const station of CONFIG.stations) byId('stations').append(new Option(station.name, station.name));
  byId('controls').open = !matchMedia('(max-width: 680px)').matches;
  try {
    viewer = new Cesium.Viewer('viewer', {
      baseLayer: false, baseLayerPicker: false, terrainProvider: new Cesium.EllipsoidTerrainProvider(),
      geocoder: false, timeline: false, animation: false, homeButton: false, sceneModePicker: false,
      navigationHelpButton: false, fullscreenButton: false, infoBox: false, selectionIndicator: false,
    });
    const controller = viewer.scene.screenSpaceCameraController;
    const gestures = Cesium.CameraEventType;
    controller.rotateEventTypes = gestures.LEFT_DRAG;
    controller.zoomEventTypes = [gestures.RIGHT_DRAG, gestures.WHEEL, gestures.PINCH];
    byId('controls').addEventListener('toggle', () => viewer.resize());
    viewer.shadows = true;
    viewer.scene.skyAtmosphere.show = true;
    viewer.scene.fog.enabled = true;
    viewer.scene.fog.density = 0.00018;
    viewer.scene.globe.showGroundAtmosphere = true;
    viewer.scene.postProcessStages.fxaa.enabled = true;
    // 大規模な3D Tilesでは負荷と描画の乱れを避けるため、アンビエントオクルージョンは使わない。
    viewer.shadowMap.enabled = true;
    viewer.clock.shouldAnimate = false;
    viewer.canvas.addEventListener('pointerdown', stopTour, true);
    viewer.canvas.addEventListener('wheel', stopTour, { capture: true, passive: true });
    byId('tour').addEventListener('click', toggleTour);
    byId('zoom-in').addEventListener('click', () => zoomBy(.55));
    byId('zoom-out').addEventListener('click', () => zoomBy(1.8));
    byId('home-view').addEventListener('click', homeView);
    byId('tour').disabled = false;
    changeBasemap();
    document.querySelectorAll('input[name="basemap"]').forEach(input => input.addEventListener('change', changeBasemap));
    viewer.screenSpaceEventHandler.setInputAction(event => showProperties(event.position), Cesium.ScreenSpaceEventType.LEFT_CLICK);
  } catch (error) { byId('tile-status').textContent = '3D地図を初期化できませんでした。接続とWebGL対応を確認してください。'; }
  byId('area').addEventListener('change', () => {
    byId('station').value = '';
    changeArea();
  });
  byId('station').addEventListener('input', event => {
    if (event.isComposing) return;
    const station = CONFIG.stations.find(candidate => candidate.name === event.target.value);
    if (station) changeArea(station);
  });
  document.querySelectorAll('input[name="lod"]').forEach(input => input.addEventListener('change', loadTiles));
  document.querySelectorAll('input[name="mode"]').forEach(input => input.addEventListener('change', renderForecast));
  byId('hour').addEventListener('input', renderForecast);
  byId('close').addEventListener('click', () => { byId('attributes').hidden = true; });
  changeArea();
}

init();
