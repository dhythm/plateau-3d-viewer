'use strict';

const CONFIG = {
  defaultArea: '13108',
  areas: {
    '13108': { name: '江東区', lon: 139.817, lat: 35.673, tiles: {
      lod1: 'https://api.plateauview.mlit.go.jp/datacatalog/3dtiles/13108-bldg-lod1-latest/tileset.json',
      lod2: 'https://api.plateauview.mlit.go.jp/datacatalog/3dtiles/13108-bldg-lod2-latest/tileset.json',
    } },
    '13101': { name: '千代田区', lon: 139.767, lat: 35.681, tiles: {
      lod1: 'https://api.plateauview.mlit.go.jp/datacatalog/3dtiles/13101-bldg-lod1-latest/tileset.json',
      lod2: 'https://api.plateauview.mlit.go.jp/datacatalog/3dtiles/13101-bldg-lod2-latest/tileset.json',
    } },
  },
  imagery: 'https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png',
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
let viewer, tileset, hourly, weatherRequest;
let tileVersion = 0;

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

function renderForecast() {
  const index = Number(byId('hour').value);
  const time = hourly?.time[index]?.replace('T', ' ') ?? '—';
  byId('timestamp').textContent = time;
  byId('hour').setAttribute('aria-valuetext', `${time} 日本時間`);
  for (const [key, output] of [['temperature_2m', 'temp'], ['precipitation_probability', 'rain']]) {
    const value = hourly?.[key][index];
    byId(output).textContent = Number.isFinite(value) ? `${value} ${CONFIG.layers[key].unit}` : '—';
  }
  const mode = checked('mode');
  const layer = CONFIG.layers[mode];
  const value = hourly?.[mode]?.[index];
  const active = Boolean(layer && Number.isFinite(value));
  if (tileset) tileset.style = active ? new Cesium.Cesium3DTileStyle({ color: `color('${interpolate(value, layer.stops)}')` }) : undefined;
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
      hourly: Object.keys(CONFIG.layers).join(','), forecast_days: 3, timezone: CONFIG.timezone });
    const response = await fetch(`${CONFIG.forecast}?${query}`, { signal: request.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = (await response.json()).hourly;
    if (request !== weatherRequest) return;
    if (!Array.isArray(data?.time) || !data.time.length || !data.time.every(time => typeof time === 'string') ||
        !Object.keys(CONFIG.layers).every(key => Array.isArray(data[key]) && data[key].length === data.time.length && data[key].some(Number.isFinite))) throw new Error('Invalid hourly forecast');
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
  const feature = viewer.scene.pick(position);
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
    renderForecast();
  } catch (error) {
    if (version === tileVersion) status.textContent = '建物を読み込めませんでした。エリアまたはLODを切り替えて再試行してください。';
  }
}

function changeArea() {
  if (viewer) {
    viewer.camera.lookAt(Cesium.Cartesian3.fromDegrees(area().lon, area().lat),
      new Cesium.HeadingPitchRange(0, Cesium.Math.toRadians(-42), 4200));
    viewer.camera.lookAtTransform(Cesium.Matrix4.IDENTITY);
  }
  loadTiles();
  loadWeather();
}

function init() {
  for (const [id, config] of Object.entries(CONFIG.areas)) byId('area').add(new Option(config.name, id));
  byId('area').value = CONFIG.defaultArea;
  byId('controls').open = !matchMedia('(max-width: 680px)').matches;
  try {
    viewer = new Cesium.Viewer('viewer', {
      baseLayer: false, baseLayerPicker: false, terrainProvider: new Cesium.EllipsoidTerrainProvider(),
      geocoder: false, timeline: false, animation: false, homeButton: false, sceneModePicker: false,
      navigationHelpButton: false, fullscreenButton: false, infoBox: false, selectionIndicator: false,
    });
    viewer.imageryLayers.addImageryProvider(new Cesium.UrlTemplateImageryProvider({ url: CONFIG.imagery, maximumLevel: 18, credit: '地理院タイル（国土地理院）' }));
    viewer.screenSpaceEventHandler.setInputAction(event => showProperties(event.position), Cesium.ScreenSpaceEventType.LEFT_CLICK);
  } catch (error) { byId('tile-status').textContent = '3D地図を初期化できませんでした。接続とWebGL対応を確認してください。'; }
  byId('area').addEventListener('change', changeArea);
  document.querySelectorAll('input[name="lod"]').forEach(input => input.addEventListener('change', loadTiles));
  document.querySelectorAll('input[name="mode"]').forEach(input => input.addEventListener('change', renderForecast));
  byId('hour').addEventListener('input', renderForecast);
  byId('close').addEventListener('click', () => { byId('attributes').hidden = true; });
  changeArea();
}

init();
