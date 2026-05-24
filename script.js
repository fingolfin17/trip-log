const STORAGE_KEY = "trip-log-items";

const tripDialog = document.querySelector("#tripDialog");
const tripForm = document.querySelector("#tripForm");
const tripList = document.querySelector("#tripList");
const emptyState = document.querySelector("#emptyState");
const formTitle = document.querySelector("#formTitle");
const submitButton = document.querySelector("#submitButton");
const totalTrips = document.querySelector("#totalTrips");
const trainTrips = document.querySelector("#trainTrips");
const flightTrips = document.querySelector("#flightTrips");
const roadTrips = document.querySelector("#roadTrips");
const totalDistance = document.querySelector("#totalDistance");
const totalDuration = document.querySelector("#totalDuration");
const filterButtons = document.querySelectorAll(".filter-button");
const yearSelect = document.querySelector("#yearSelect");
const tripTypeSelect = document.querySelector("#tripTypeSelect");
const numberField = document.querySelector("#numberField");
const airlineField = document.querySelector("#airlineField");
const aircraftField = document.querySelector("#aircraftField");
const seatField = document.querySelector("#seatField");
const departureTimeField = document.querySelector("#departureTimeField");
const departureTimeLabel = document.querySelector("#departureTimeLabel");
const departureTimeInput = document.querySelector("#departureTimeInput");
const arrivalTimeField = document.querySelector("#arrivalTimeField");
const importButton = document.querySelector("#importButton");
const importFileInput = document.querySelector("#importFileInput");
const exportButton = document.querySelector("#exportButton");
const mapStatus = document.querySelector("#mapStatus");
const tripMap = document.querySelector("#tripMap");
const heatStatus = document.querySelector("#heatStatus");
const heatMapElement = document.querySelector("#heatMap");
const viewTabs = document.querySelectorAll(".view-tab");
const listView = document.querySelector("#listView");
const mapView = document.querySelector("#mapView");
const heatView = document.querySelector("#heatView");
const statsView = document.querySelector("#statsView");
const airlinePanel = document.querySelector("#airlinePanel");
const aircraftPanel = document.querySelector("#aircraftPanel");
const cityPanel = document.querySelector("#cityPanel");
const airportPanel = document.querySelector("#airportPanel");
const stationPanel = document.querySelector("#stationPanel");
const highlightStats = document.querySelector("#highlightStats");
const yearlyStats = document.querySelector("#yearlyStats");
const airlineStats = document.querySelector("#airlineStats");
const aircraftStats = document.querySelector("#aircraftStats");
const cityStats = document.querySelector("#cityStats");
const airportStats = document.querySelector("#airportStats");
const stationStats = document.querySelector("#stationStats");

let trips = loadTrips();
let currentFilter = "all";
let currentYear = "all";
let editingTripId = null;
let map = null;
let geocoder = null;
let mapOverlays = [];
let heatMap = null;
let heatOverlays = [];
let currentView = "list";
let routeMapRenderVersion = 0;
let heatMapRenderVersion = 0;
let isMapSdkLoading = false;
const AMAP_SCRIPT_URL =
  "https://webapi.amap.com/maps?v=2.0&key=57bb674d2f2ab6dc4441501427a9983b&plugin=AMap.Geocoder";
const locationCache = new Map();
const LOCATION_OVERRIDES = [
  { keywords: ["首尔", "仁川"], coords: [126.978, 37.5665] },
  { keywords: ["新加坡", "樟宜"], coords: [103.8198, 1.3521] },
  { keywords: ["东京", "成田", "羽田"], coords: [139.6917, 35.6895] },
  { keywords: ["大阪", "关西"], coords: [135.5023, 34.6937] },
  { keywords: ["新宿"], coords: [139.7003, 35.6895] },
  { keywords: ["上诹访", "上諏訪"], coords: [138.1169, 36.0466] },
  { keywords: ["下诹访", "下諏訪"], coords: [138.0841, 36.0712] },
  { keywords: ["松本"], coords: [137.9643, 36.2308] },
  { keywords: ["盐尻", "鹽尻"], coords: [137.9475, 36.1140] },
  { keywords: ["名古屋"], coords: [136.8816, 35.1708] },
  { keywords: ["京都"], coords: [135.7587, 34.9858] },
  { keywords: ["奈良"], coords: [135.8190, 34.6807] },
  { keywords: ["天王寺"], coords: [135.5142, 34.6464] },
  { keywords: ["曼谷", "素万那普", "廊曼"], coords: [100.5018, 13.7563] },
  { keywords: ["吉隆坡"], coords: [101.6869, 3.139] },
  { keywords: ["台北", "桃园"], coords: [121.5654, 25.033] },
  { keywords: ["普吉", "普吉国际机场"], coords: [98.3169, 8.1132] },
  { keywords: ["新山", "士乃", "苏丹依斯迈"], coords: [103.6696, 1.6413] },
  { keywords: ["长沙南", "长沙南站"], coords: [113.0686, 28.1496] },
  { keywords: ["韶山南", "韶山南站"], coords: [112.5805, 27.9347] },
  { keywords: ["乌镇", "Wuzhen"], coords: [120.4904, 30.7450] },
  { keywords: ["长春站"], coords: [125.3181889, 43.9086583] },
  { keywords: ["吉林市", "吉林"], coords: [126.5494, 43.8378] },
  { keywords: ["华山北站"], coords: [110.0934083, 34.5837056] },
  { keywords: ["青海湖", "Qinghai Lake"], coords: [100.2435, 36.8966] },
  { keywords: ["大理凤仪", "大理机场"], coords: [100.3181, 25.6494] },
  { keywords: ["伦敦希思罗", "希思罗"], coords: [-0.4543, 51.47] },
  { keywords: ["比利时列日国际机场", "列日国际机场"], coords: [5.4432, 50.6374] },
  { keywords: ["列日", "Liège", "Liege"], coords: [5.5718, 50.6326] },
  { keywords: ["圣地亚哥国际机场", "SAN"], coords: [-117.1933, 32.7338] },
  { keywords: ["米兰马尔彭萨", "马尔彭萨"], coords: [8.7231, 45.6306] },
  { keywords: ["法兰克福", "Frankfurt"], coords: [8.6821, 50.1109] },
  { keywords: ["海德堡", "Heidelberg"], coords: [8.6724, 49.3988] },
  { keywords: ["慕尼黑", "Munich", "München"], coords: [11.5755, 48.1374] },
  { keywords: ["因斯布鲁克", "Innsbruck"], coords: [11.3945, 47.2627] },
  { keywords: ["威尼斯", "Venice", "Venezia"], coords: [12.3155, 45.4408] },
  { keywords: ["佛罗伦萨", "Florence", "Firenze"], coords: [11.2558, 43.7696] },
  { keywords: ["都灵", "Turin", "Torino"], coords: [7.6869, 45.0703] },
  { keywords: ["罗马", "Rome", "Roma"], coords: [12.4964, 41.9028] },
  { keywords: ["米兰", "Milan", "Milano"], coords: [9.1900, 45.4642] },
  { keywords: ["库尔", "Chur"], coords: [9.5320, 46.8508] },
  { keywords: ["安德马特", "Andermatt"], coords: [8.5935, 46.6356] },
  { keywords: ["茨韦西门", "Zweisimmen"], coords: [7.3741, 46.5540] },
  { keywords: ["蒙特勒", "Montreux"], coords: [6.9106, 46.4312] },
  { keywords: ["洛桑", "Lausanne"], coords: [6.6323, 46.5197] },
  { keywords: ["日内瓦", "Geneva", "Genève"], coords: [6.1432, 46.2044] },
  { keywords: ["阿讷西", "Annecy"], coords: [6.1294, 45.8992] },
  { keywords: ["摩纳哥", "Monaco"], coords: [7.4246, 43.7384] },
  { keywords: ["尼斯", "Nice"], coords: [7.2619, 43.7102] },
  { keywords: ["凡尔赛", "Versailles"], coords: [2.1301, 48.8014] },
  { keywords: ["巴黎", "Paris"], coords: [2.3522, 48.8566] },
  { keywords: ["布鲁塞尔", "Brussels", "Bruxelles"], coords: [4.3517, 50.8503] },
  { keywords: ["巨石阵", "Stonehenge"], coords: [-1.8262, 51.1789] },
  { keywords: ["牛津", "Oxford"], coords: [-1.2577, 51.7520] },
  { keywords: ["斯特拉特福", "Stratford-upon-Avon", "Stratford upon Avon"], coords: [-1.7083, 52.1917] },
  { keywords: ["曼彻斯特", "Manchester"], coords: [-2.2426, 53.4808] },
  { keywords: ["温德米尔", "Windermere"], coords: [-2.9071, 54.3809] },
  { keywords: ["爱丁堡", "Edinburgh"], coords: [-3.1883, 55.9533] },
  { keywords: ["约克", "York"], coords: [-1.0873, 53.9590] },
  { keywords: ["剑桥", "Cambridge"], coords: [0.1218, 52.2053] },
  { keywords: ["伦敦", "London"], coords: [-0.1276, 51.5072] },
  { keywords: ["图尔库", "Turku"], coords: [22.2666, 60.4518] },
  { keywords: ["斯德哥尔摩", "Stockholm"], coords: [18.0686, 59.3293] },
  { keywords: ["卡尔斯塔德", "Karlstad"], coords: [13.5115, 59.3793] },
  { keywords: ["奥斯陆", "Oslo"], coords: [10.7522, 59.9139] },
  { keywords: ["松恩峡湾", "Sognefjord"], coords: [6.4160, 61.1021] },
  { keywords: ["哈当厄尔峡湾", "Hardangerfjord"], coords: [6.5457, 60.0691] },
  { keywords: ["哥德堡", "Gothenburg", "Göteborg"], coords: [11.9746, 57.7089] },
  { keywords: ["赫尔辛基万塔", "万塔机场"], coords: [24.9633, 60.3172] },
  { keywords: ["赫尔辛基", "Helsinki"], coords: [24.9384, 60.1699] },
  { keywords: ["莫斯科伏努科沃", "伏努科沃"], coords: [37.2615, 55.5915] },
  { keywords: ["莫斯科谢列梅捷沃", "谢列梅捷沃"], coords: [37.4146, 55.9726] },
  { keywords: ["莫斯科", "Moscow"], coords: [37.6173, 55.7558] },
  { keywords: ["圣彼得堡", "Saint Petersburg", "St Petersburg", "St. Petersburg"], coords: [30.3351, 59.9343] },
  { keywords: ["Luzern", "Lucerne", "卢塞恩", "琉森"], coords: [8.3093, 47.0502] },
  { keywords: ["Interlaken", "因特拉肯"], coords: [7.8664, 46.6839] },
  { keywords: ["哥本哈根国际机场", "哥本哈根机场"], coords: [12.656, 55.6181] },
  { keywords: ["哥本哈根", "Copenhagen", "København"], coords: [12.5683, 55.6761] },
  { keywords: ["比利时列日机场", "列日机场"], coords: [5.4432, 50.6374] },
  { keywords: ["洛杉矶国际机场"], coords: [-118.4085, 33.9416] },
  { keywords: ["丹佛国际机场"], coords: [-104.6737, 39.8561] },
  { keywords: ["丹佛", "Denver"], coords: [-104.9903, 39.7392] },
  { keywords: ["卡斯特", "Custer"], coords: [-103.5988, 43.7667] },
  { keywords: ["拉什莫尔山", "Mount Rushmore", "Mt Rushmore"], coords: [-103.4591, 43.8791] },
  { keywords: ["黄石公园", "Yellowstone"], coords: [-110.5885, 44.4280] },
  { keywords: ["盐湖城", "Salt Lake City"], coords: [-111.8910, 40.7608] },
  { keywords: ["拉斯维加斯", "Las Vegas"], coords: [-115.1398, 36.1699] },
  { keywords: ["科罗拉多大峡谷", "Grand Canyon", "大峡谷"], coords: [-112.1401, 36.0544] },
  { keywords: ["圣塔芭芭拉", "圣巴巴拉", "Santa Barbara"], coords: [-119.6982, 34.4208] },
  { keywords: ["旧金山", "San Francisco"], coords: [-122.4194, 37.7749] },
  { keywords: ["优胜美地", "Yosemite"], coords: [-119.5383, 37.8651] },
  { keywords: ["圣地亚哥", "圣迭戈", "San Diego"], coords: [-117.1611, 32.7157] },
  { keywords: ["纽约", "New York", "NYC"], coords: [-74.0060, 40.7128] },
  { keywords: ["费城", "Philadelphia"], coords: [-75.1652, 39.9526] },
  { keywords: ["华盛顿", "Washington DC", "Washington, DC"], coords: [-77.0369, 38.9072] },
  { keywords: ["尼亚加拉大瀑布", "Niagara Falls"], coords: [-79.0747, 43.0962] },
  { keywords: ["波士顿", "Boston"], coords: [-71.0589, 42.3601] },
  { keywords: ["博尔德", "Boulder"], coords: [-105.2705, 40.0150] },
  { keywords: ["奥兰多国际机场"], coords: [-81.3081, 28.4312] },
  { keywords: ["纽约纽瓦克国际机场", "纽瓦克国际机场"], coords: [-74.1745, 40.6895] },
  { keywords: ["纽约拉瓜迪亚机场", "拉瓜迪亚机场"], coords: [-73.874, 40.7769] },
  { keywords: ["圣迭戈国际机场"], coords: [-117.1933, 32.7338] },
];
const CITY_NORMALIZATION_RULES = [
  { city: "北京", keywords: ["北京", "大兴", "首都"] },
  { city: "上海", keywords: ["上海", "浦东", "虹桥"] },
  { city: "成都", keywords: ["成都", "双流", "天府"] },
  { city: "杭州", keywords: ["杭州", "萧山"] },
  { city: "西安", keywords: ["西安", "咸阳"] },
  { city: "重庆", keywords: ["重庆", "江北"] },
  { city: "长沙", keywords: ["长沙", "黄花", "长沙南"] },
  { city: "深圳", keywords: ["深圳", "深圳北"] },
  { city: "广州", keywords: ["广州", "广州南", "白云"] },
  { city: "香港", keywords: ["香港", "西九龙"] },
  { city: "乌镇", keywords: ["乌镇", "Wuzhen"] },
  { city: "武汉", keywords: ["武汉", "天河"] },
  { city: "南京", keywords: ["南京", "禄口"] },
  { city: "昆明", keywords: ["昆明", "长水"] },
  { city: "厦门", keywords: ["厦门", "高崎"] },
  { city: "福州", keywords: ["福州", "长乐"] },
  { city: "青岛", keywords: ["青岛", "胶东"] },
  { city: "济南", keywords: ["济南", "遥墙"] },
  { city: "天津", keywords: ["天津", "滨海"] },
  { city: "郑州", keywords: ["郑州", "新郑"] },
  { city: "沈阳", keywords: ["沈阳", "桃仙"] },
  { city: "大连", keywords: ["大连", "周水子"] },
  { city: "哈尔滨", keywords: ["哈尔滨", "太平"] },
  { city: "长春", keywords: ["长春", "龙嘉"] },
  { city: "吉林", keywords: ["吉林市", "吉林"] },
  { city: "贵阳", keywords: ["贵阳", "龙洞堡"] },
  { city: "南宁", keywords: ["南宁", "吴圩"] },
  { city: "海口", keywords: ["海口", "美兰"] },
  { city: "三亚", keywords: ["三亚", "凤凰"] },
  { city: "乌鲁木齐", keywords: ["乌鲁木齐", "地窝堡"] },
  { city: "兰州", keywords: ["兰州", "中川"] },
  { city: "银川", keywords: ["银川", "河东"] },
  { city: "西宁", keywords: ["西宁", "曹家堡"] },
  { city: "青海湖", keywords: ["青海湖", "Qinghai Lake"] },
  { city: "呼和浩特", keywords: ["呼和浩特", "白塔"] },
  { city: "石家庄", keywords: ["石家庄", "正定"] },
  { city: "恩施", keywords: ["恩施", "许家坪"] },
  { city: "泉州", keywords: ["泉州", "晋江"] },
  { city: "太原", keywords: ["太原", "武宿"] },
  { city: "合肥", keywords: ["合肥", "新桥"] },
  { city: "拉萨", keywords: ["拉萨", "贡嘎"] },
  { city: "丽江", keywords: ["丽江", "三义"] },
  { city: "林芝", keywords: ["林芝", "米林"] },
  { city: "黔江", keywords: ["黔江", "武陵山"] },
  { city: "岳阳", keywords: ["岳阳", "三荷"] },
  { city: "运城", keywords: ["运城", "盐湖"] },
  { city: "珠海", keywords: ["珠海", "金湾"] },
  { city: "首尔", keywords: ["首尔", "仁川"] },
  { city: "新加坡", keywords: ["新加坡", "樟宜"] },
  { city: "东京", keywords: ["东京", "成田", "羽田", "新宿"] },
  { city: "诹访", keywords: ["上诹访", "下诹访", "上諏訪", "下諏訪"] },
  { city: "松本", keywords: ["松本"] },
  { city: "盐尻", keywords: ["盐尻", "鹽尻"] },
  { city: "名古屋", keywords: ["名古屋"] },
  { city: "京都", keywords: ["京都"] },
  { city: "奈良", keywords: ["奈良"] },
  { city: "大阪", keywords: ["大阪", "关西", "天王寺"] },
  { city: "曼谷", keywords: ["曼谷", "素万那普", "廊曼"] },
  { city: "吉隆坡", keywords: ["吉隆坡"] },
  { city: "台北", keywords: ["台北", "桃园"] },
  { city: "普吉", keywords: ["普吉"] },
  { city: "新山", keywords: ["新山", "士乃", "苏丹依斯迈"] },
  { city: "韶山", keywords: ["韶山"] },
  { city: "大理", keywords: ["大理", "凤仪"] },
  { city: "伦敦", keywords: ["伦敦", "希思罗"] },
  { city: "列日", keywords: ["列日", "Liège", "Liege"] },
  { city: "圣地亚哥", keywords: ["圣地亚哥", "圣迭戈", "San Diego", "SAN"] },
  { city: "法兰克福", keywords: ["法兰克福", "Frankfurt"] },
  { city: "海德堡", keywords: ["海德堡", "Heidelberg"] },
  { city: "慕尼黑", keywords: ["慕尼黑", "Munich", "München"] },
  { city: "因斯布鲁克", keywords: ["因斯布鲁克", "Innsbruck"] },
  { city: "威尼斯", keywords: ["威尼斯", "Venice", "Venezia"] },
  { city: "佛罗伦萨", keywords: ["佛罗伦萨", "Florence", "Firenze"] },
  { city: "都灵", keywords: ["都灵", "Turin", "Torino"] },
  { city: "罗马", keywords: ["罗马", "Rome", "Roma"] },
  { city: "米兰", keywords: ["米兰", "马尔彭萨", "Milan", "Milano"] },
  { city: "库尔", keywords: ["库尔", "Chur"] },
  { city: "安德马特", keywords: ["安德马特", "Andermatt"] },
  { city: "茨韦西门", keywords: ["茨韦西门", "Zweisimmen"] },
  { city: "蒙特勒", keywords: ["蒙特勒", "Montreux"] },
  { city: "洛桑", keywords: ["洛桑", "Lausanne"] },
  { city: "日内瓦", keywords: ["日内瓦", "Geneva", "Genève"] },
  { city: "阿讷西", keywords: ["阿讷西", "Annecy"] },
  { city: "摩纳哥", keywords: ["摩纳哥", "Monaco"] },
  { city: "尼斯", keywords: ["尼斯", "Nice"] },
  { city: "凡尔赛", keywords: ["凡尔赛", "Versailles"] },
  { city: "巴黎", keywords: ["巴黎", "Paris"] },
  { city: "布鲁塞尔", keywords: ["布鲁塞尔", "Brussels", "Bruxelles"] },
  { city: "索尔兹伯里", keywords: ["巨石阵", "Stonehenge", "索尔兹伯里", "Salisbury"] },
  { city: "牛津", keywords: ["牛津", "Oxford"] },
  { city: "斯特拉特福", keywords: ["斯特拉特福", "Stratford-upon-Avon", "Stratford upon Avon"] },
  { city: "曼彻斯特", keywords: ["曼彻斯特", "Manchester"] },
  { city: "温德米尔", keywords: ["温德米尔", "Windermere"] },
  { city: "爱丁堡", keywords: ["爱丁堡", "Edinburgh"] },
  { city: "约克", keywords: ["约克", "York"] },
  { city: "剑桥", keywords: ["剑桥", "Cambridge"] },
  { city: "伦敦", keywords: ["伦敦", "London"] },
  { city: "赫尔辛基", keywords: ["赫尔辛基", "Helsinki", "万塔"] },
  { city: "图尔库", keywords: ["图尔库", "Turku"] },
  { city: "斯德哥尔摩", keywords: ["斯德哥尔摩", "Stockholm"] },
  { city: "卡尔斯塔德", keywords: ["卡尔斯塔德", "Karlstad"] },
  { city: "奥斯陆", keywords: ["奥斯陆", "Oslo"] },
  { city: "弗洛姆", keywords: ["松恩峡湾", "Sognefjord", "弗洛姆", "Flåm", "Flam"] },
  { city: "奥达", keywords: ["哈当厄尔峡湾", "Hardangerfjord", "奥达", "Odda"] },
  { city: "哥德堡", keywords: ["哥德堡", "Gothenburg", "Göteborg"] },
  { city: "哥本哈根", keywords: ["哥本哈根", "Copenhagen", "København"] },
  { city: "赫尔辛基", keywords: ["赫尔辛基", "万塔"] },
  { city: "莫斯科", keywords: ["莫斯科", "伏努科沃", "谢列梅捷沃"] },
  { city: "圣彼得堡", keywords: ["圣彼得堡", "Saint Petersburg", "St Petersburg", "St. Petersburg"] },
  { city: "卢塞恩", keywords: ["Luzern", "Lucerne", "卢塞恩", "琉森"] },
  { city: "因特拉肯", keywords: ["Interlaken", "因特拉肯"] },
  { city: "哥本哈根", keywords: ["哥本哈根"] },
  { city: "洛杉矶", keywords: ["洛杉矶"] },
  { city: "丹佛", keywords: ["丹佛", "Denver"] },
  { city: "卡斯特", keywords: ["卡斯特", "Custer", "拉什莫尔山", "Mount Rushmore", "Mt Rushmore"] },
  { city: "黄石国家公园", keywords: ["黄石公园", "Yellowstone"] },
  { city: "盐湖城", keywords: ["盐湖城", "Salt Lake City"] },
  { city: "拉斯维加斯", keywords: ["拉斯维加斯", "Las Vegas"] },
  { city: "大峡谷国家公园", keywords: ["科罗拉多大峡谷", "Grand Canyon", "大峡谷"] },
  { city: "圣塔芭芭拉", keywords: ["圣塔芭芭拉", "圣巴巴拉", "Santa Barbara"] },
  { city: "旧金山", keywords: ["旧金山", "San Francisco"] },
  { city: "优胜美地国家公园", keywords: ["优胜美地", "Yosemite"] },
  { city: "费城", keywords: ["费城", "Philadelphia"] },
  { city: "华盛顿", keywords: ["华盛顿", "Washington DC", "Washington, DC"] },
  { city: "尼亚加拉瀑布城", keywords: ["尼亚加拉大瀑布", "Niagara Falls"] },
  { city: "波士顿", keywords: ["波士顿", "Boston"] },
  { city: "博尔德", keywords: ["博尔德", "Boulder"] },
  { city: "奥兰多", keywords: ["奥兰多"] },
  { city: "纽约", keywords: ["纽约", "纽瓦克", "拉瓜迪亚"] },
];

document.querySelector("#openFormButton").addEventListener("click", () => {
  resetFormMode();
  tripDialog.showModal();
});

document.querySelector("#closeFormButton").addEventListener("click", () => {
  tripDialog.close();
  resetFormMode();
});

exportButton.addEventListener("click", () => {
  exportTripsToCsv();
});

importButton.addEventListener("click", () => {
  importFileInput.click();
});

importFileInput.addEventListener("change", async () => {
  const [file] = importFileInput.files;

  if (!file) {
    return;
  }

  try {
    const importedTrips = parseTripsCsv(await file.text());
    const addedCount = mergeImportedTrips(importedTrips);
    saveTrips();
    render();
    window.alert(`导入完成：新增 ${addedCount} 条行程。`);
  } catch (error) {
    window.alert(error.message);
  } finally {
    importFileInput.value = "";
  }
});

tripTypeSelect.addEventListener("change", () => {
  syncTripTypeFields();
});

tripForm.addEventListener("submit", () => {
  const formData = new FormData(tripForm);
  const tripType = normalizeTripType(formData.get("type"));
  const tripValues = {
    type: tripType,
    date: formData.get("date"),
    from: formData.get("from").trim(),
    to: formData.get("to").trim(),
    number: tripType === "road" ? "" : formData.get("number").trim(),
    airline: formData.get("airline").trim(),
    aircraft: formData.get("aircraft").trim(),
    seat: tripType === "road" ? "" : formData.get("seat").trim(),
    companions: formData.get("companions").trim(),
    departureTime: tripType === "road" ? "" : formData.get("departureTime"),
    arrivalTime:
      tripType === "road"
        ? String(Math.round((Number(formData.get("departureTime")) || 0) * 60))
        : formData.get("arrivalTime"),
    distance: Number(formData.get("distance")) || 0,
    note: formData.get("note").trim(),
  };

  if (editingTripId) {
    trips = trips.map((trip) =>
      trip.id === editingTripId ? { ...trip, ...tripValues } : trip
    );
  } else {
    trips = [{ id: crypto.randomUUID(), ...tripValues }, ...trips];
  }

  saveTrips();
  tripForm.reset();
  resetFormMode();
  render();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    render();
  });
});

yearSelect.addEventListener("change", () => {
  currentYear = yearSelect.value;
  render();
});

viewTabs.forEach((button) => {
  button.addEventListener("click", () => {
    currentView = button.dataset.view;
    viewTabs.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    renderActiveView();
  });
});

tripList.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  const tripId = button.dataset.id;

  if (button.dataset.action === "edit") {
    openEditDialog(tripId);
  }

  if (button.dataset.action === "delete") {
    deleteTrip(tripId);
  }
});

function loadTrips() {
  const rawTrips = localStorage.getItem(STORAGE_KEY);
  return rawTrips ? JSON.parse(rawTrips).map(normalizeTripRecord) : [];
}

function saveTrips() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
}

function normalizeTripRecord(trip) {
  return {
    ...trip,
    type: normalizeTripType(trip.type),
  };
}

function normalizeTripType(type) {
  if (type === "火车") {
    return "train";
  }

  if (type === "飞机") {
    return "flight";
  }

  if (type === "自驾/巴士" || type === "自驾" || type === "巴士") {
    return "road";
  }

  return type;
}

function getTripType(trip) {
  const normalizedType = normalizeTripType(trip.type);

  if (normalizedType === "train" || normalizedType === "flight" || normalizedType === "road") {
    return normalizedType;
  }

  const number = String(trip.number || "").trim().toUpperCase();
  const hasFlightFields = Boolean(trip.airline || trip.aircraft);
  const looksLikeTrainNumber = /^[GDCZTKLSY]\d+/i.test(number);

  if (!hasFlightFields && looksLikeTrainNumber) {
    return "train";
  }

  return "flight";
}

function getTripTypeLabel(type) {
  if (type === "train") {
    return "火车";
  }

  if (type === "flight") {
    return "飞机";
  }

  if (type === "road") {
    return "自驾/巴士";
  }

  return "其他";
}

function render() {
  renderYearOptions();
  renderStats();
  renderTrips();
  renderAnalytics();
  renderMap();
  renderHeatMap();
}

function renderStats() {
  const visibleTrips = getVisibleTrips();

  totalTrips.textContent = visibleTrips.length;
  trainTrips.textContent = visibleTrips.filter((trip) => getTripType(trip) === "train").length;
  flightTrips.textContent = visibleTrips.filter((trip) => getTripType(trip) === "flight").length;
  roadTrips.textContent = visibleTrips.filter((trip) => getTripType(trip) === "road").length;
  totalDistance.textContent = `${formatDistance(
    visibleTrips.reduce((sum, trip) => sum + (Number(trip.distance) || 0), 0)
  )} km`;
  totalDuration.textContent = formatDuration(
    visibleTrips.reduce((sum, trip) => sum + getTripDurationMinutes(trip), 0)
  );
}

function renderTrips() {
  const visibleTrips = getVisibleTrips();

  tripList.innerHTML = visibleTrips.map(createTripCard).join("");
  emptyState.hidden = visibleTrips.length > 0;
}

function renderYearOptions() {
  const relevantTrips =
    currentFilter === "all"
      ? trips
      : trips.filter((trip) => getTripType(trip) === currentFilter);
  const years = [...new Set(relevantTrips.map((trip) => trip.date.slice(0, 4)))]
    .filter(Boolean)
    .sort()
    .reverse();

  const options = [
    '<option value="all">全部年份</option>',
    ...years.map((year) => `<option value="${year}">${year}年</option>`),
  ];

  yearSelect.innerHTML = options.join("");

  if (currentYear !== "all" && years.includes(currentYear)) {
    yearSelect.value = currentYear;
  } else {
    currentYear = "all";
    yearSelect.value = "all";
  }
}

function getVisibleTrips() {
  return trips
    .filter((trip) => {
      const matchesType = currentFilter === "all" || getTripType(trip) === currentFilter;
      const matchesYear = currentYear === "all" || trip.date.startsWith(currentYear);

      return matchesType && matchesYear;
    })
    .sort(compareTripsByNewest);
}

function createTripCard(trip) {
  const tripType = getTripType(trip);
  const typeLabel = getTripTypeLabel(tripType);
  const formattedDate = formatTripDate(trip.date);
  const displayFrom = formatDisplayLocation(trip.from, tripType);
  const displayTo = formatDisplayLocation(trip.to, tripType);
  const durationMinutes = getTripDurationMinutes(trip);
  const timeText =
    tripType === "road" && trip.arrivalTime
      ? `总时长 ${formatDuration(Number(trip.arrivalTime) || 0)}`
      : trip.departureTime && trip.arrivalTime
      ? `${trip.departureTime} - ${trip.arrivalTime}`
      : trip.departureTime || trip.arrivalTime || "未填写时间";
  const extraDetails = [
    trip.distance ? `里程 ${formatDistance(trip.distance)} km` : "",
    durationMinutes ? `时长 ${formatDuration(durationMinutes)}` : "",
    trip.seat ? `座位 ${escapeHtml(trip.seat)}` : "",
    trip.companions ? `同行 ${escapeHtml(trip.companions)}` : "",
  ].filter(Boolean);
  const extraText = extraDetails.length
    ? `<div class="trip-extra">${extraDetails
        .map((detail) => `<span>${detail}</span>`)
        .join("")}</div>`
    : "";
  const noteText = trip.note ? `<p class="trip-note">${escapeHtml(trip.note)}</p>` : "";

  return `
    <article class="trip-card ${tripType} ${getAircraftMaker(trip.aircraft)}">
      <div class="trip-card-layout">
        <div class="trip-date" aria-label="${escapeHtml(trip.date)}">
          <span class="trip-date-month">${formattedDate.monthLabel}</span>
          <span class="trip-date-day">${formattedDate.day}</span>
        </div>
        <div>
          <div class="trip-card-header">
            <div>
              <div class="trip-service">
                ${
                  tripType === "flight" && trip.airline
                    ? `<p class="trip-airline">${escapeHtml(trip.airline)}</p>`
                    : ""
                }
                ${
                  trip.number
                    ? `<p class="trip-number">${escapeHtml(trip.number)}</p>`
                    : ""
                }
              </div>
              <h3 class="trip-route">${escapeHtml(displayFrom)} -> ${escapeHtml(displayTo)}</h3>
            </div>
            <span class="trip-badge ${tripType}">${typeLabel}</span>
          </div>
          <p class="trip-meta">${timeText}</p>
          ${extraText}
          ${noteText}
          <div class="trip-actions">
            <button class="text-button" data-action="edit" data-id="${trip.id}">编辑</button>
            <button class="text-button danger" data-action="delete" data-id="${trip.id}">删除</button>
          </div>
        </div>
      </div>
    </article>
  `;
}

function openEditDialog(tripId) {
  const trip = trips.find((item) => item.id === tripId);

  if (!trip) {
    return;
  }

  editingTripId = tripId;
  formTitle.textContent = "编辑行程";
  submitButton.textContent = "保存修改";
  tripForm.elements.type.value = getTripType(trip);
  syncTripTypeFields();
  tripForm.elements.date.value = trip.date;
  tripForm.elements.from.value = trip.from;
  tripForm.elements.to.value = trip.to;
  tripForm.elements.number.value = trip.number;
  tripForm.elements.airline.value = trip.airline || "";
  tripForm.elements.aircraft.value = trip.aircraft || "";
  tripForm.elements.seat.value = trip.seat || "";
  tripForm.elements.companions.value = trip.companions || "";
  tripForm.elements.departureTime.value = trip.departureTime;
  tripForm.elements.arrivalTime.value = trip.arrivalTime;
  tripForm.elements.distance.value = trip.distance || "";
  tripForm.elements.note.value = trip.note;
  if (getTripType(trip) === "road") {
    departureTimeInput.value = trip.arrivalTime
      ? String((Number(trip.arrivalTime) || 0) / 60)
      : "";
  }
  tripDialog.showModal();
}

function deleteTrip(tripId) {
  const confirmed = window.confirm("确定删除这条行程吗？");

  if (!confirmed) {
    return;
  }

  trips = trips.filter((trip) => trip.id !== tripId);
  saveTrips();
  render();
}

function resetFormMode() {
  editingTripId = null;
  formTitle.textContent = "新增行程";
  submitButton.textContent = "保存";
  syncTripTypeFields();
}

function formatMonth(month) {
  const [year, monthNumber] = month.split("-");
  return `${year}年${Number(monthNumber)}月`;
}

function getTripDurationMinutes(trip) {
  if (getTripType(trip) === "road") {
    return Number(trip.arrivalTime) || 0;
  }

  if (!trip.departureTime || !trip.arrivalTime) {
    return 0;
  }

  const [departureHour, departureMinute] = trip.departureTime.split(":").map(Number);
  const [arrivalHour, arrivalMinute] = trip.arrivalTime.split(":").map(Number);
  const departure = departureHour * 60 + departureMinute;
  let arrival = arrivalHour * 60 + arrivalMinute;

  if (arrival < departure) {
    arrival += 24 * 60;
  }

  return arrival - departure;
}

function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return `${hours}h ${remainingMinutes}m`;
}

function syncTripTypeFields() {
  const isFlight = tripTypeSelect.value === "flight";
  const isRoad = tripTypeSelect.value === "road";
  numberField.classList.toggle("is-hidden", isRoad);
  airlineField.classList.toggle("is-hidden", !isFlight);
  aircraftField.classList.toggle("is-hidden", !isFlight);
  seatField.classList.toggle("is-hidden", isRoad);
  arrivalTimeField.classList.toggle("is-hidden", isRoad);
  departureTimeLabel.textContent = isRoad ? "总时长（小时）" : "出发时间";
  departureTimeInput.type = isRoad ? "number" : "time";
  departureTimeInput.min = isRoad ? "0" : "";
  departureTimeInput.step = isRoad ? "0.1" : "";
  departureTimeInput.placeholder = isRoad ? "例如：1.5" : "";

  if (!isFlight) {
    tripForm.elements.airline.value = "";
    tripForm.elements.aircraft.value = "";
  }

  if (isRoad) {
    tripForm.elements.number.value = "";
    tripForm.elements.seat.value = "";
    tripForm.elements.arrivalTime.value = "";
  }
}

function exportTripsToCsv() {
  const headers = [
    "行程类型",
    "日期",
    "出发地",
    "到达地",
    "车次或航班号",
    "航空公司",
    "机型",
    "座位号",
    "同行人",
    "出发时间",
    "到达时间",
    "里程（公里）",
    "备注",
  ];

  const rows = trips.map((trip) => [
    getTripTypeLabel(getTripType(trip)),
    trip.date,
    trip.from,
    trip.to,
    trip.number || "",
    trip.airline || "",
    trip.aircraft || "",
    trip.seat || "",
    trip.companions || "",
    trip.departureTime || "",
    trip.arrivalTime || "",
    trip.distance || "",
    trip.note || "",
  ]);

  const csvContent = [headers, ...rows]
    .map((row) => row.map(formatCsvCell).join(","))
    .join("\n");
  const csvBlob = new Blob(["\uFEFF", csvContent], {
    type: "text/csv;charset=utf-8;",
  });
  const downloadUrl = URL.createObjectURL(csvBlob);
  const link = document.createElement("a");

  link.href = downloadUrl;
  link.download = `trip-log-${getTodayString()}.csv`;
  link.click();
  URL.revokeObjectURL(downloadUrl);
}

function parseTripsCsv(csvText) {
  const rows = parseCsvRows(csvText.replace(/^\uFEFF/, ""));
  const [headers, ...dataRows] = rows;
  const expectedHeaders = [
    "行程类型",
    "日期",
    "出发地",
    "到达地",
    "车次或航班号",
    "航空公司",
    "机型",
    "座位号",
    "同行人",
    "出发时间",
    "到达时间",
    "里程（公里）",
    "备注",
  ];

  if (!headers || headers.join("|") !== expectedHeaders.join("|")) {
    throw new Error("导入失败：CSV 表头与当前格式不一致。");
  }

  return dataRows
    .filter((row) => row.some((cell) => cell))
    .map((row) => ({
      id: crypto.randomUUID(),
      type: normalizeTripType(row[0]),
      date: row[1],
      from: row[2],
      to: row[3],
      number: row[4],
      airline: row[5],
      aircraft: row[6],
      seat: row[7],
      companions: row[8],
      departureTime: row[9],
      arrivalTime: row[10],
      distance: Number(row[11]) || 0,
      note: row[12],
    }))
    .filter((trip) => trip.date && trip.from && trip.to);
}

function parseCsvRows(csvText) {
  const rows = [];
  let row = [];
  let cell = "";
  let isQuoted = false;

  for (let index = 0; index < csvText.length; index += 1) {
    const char = csvText[index];
    const nextChar = csvText[index + 1];

    if (char === '"' && isQuoted && nextChar === '"') {
      cell += '"';
      index += 1;
      continue;
    }

    if (char === '"') {
      isQuoted = !isQuoted;
      continue;
    }

    if (char === "," && !isQuoted) {
      row.push(cell);
      cell = "";
      continue;
    }

    if ((char === "\n" || char === "\r") && !isQuoted) {
      if (char === "\r" && nextChar === "\n") {
        index += 1;
      }

      row.push(cell);

      if (row.some((value) => value)) {
        rows.push(row);
      }

      row = [];
      cell = "";
      continue;
    }

    cell += char;
  }

  if (cell || row.length) {
    row.push(cell);
    rows.push(row);
  }

  return rows;
}

function mergeImportedTrips(importedTrips) {
  const existingKeys = new Set(trips.map(createTripMergeKey));
  const newTrips = importedTrips.filter((trip) => {
    const key = createTripMergeKey(trip);

    if (existingKeys.has(key)) {
      return false;
    }

    existingKeys.add(key);
    return true;
  });

  trips = [...newTrips, ...trips];
  return newTrips.length;
}

function createTripMergeKey(trip) {
  return [
    getTripType(trip),
    trip.date,
    trip.from,
    trip.to,
    trip.number,
    trip.departureTime,
    trip.arrivalTime,
  ].join("|");
}

function formatCsvCell(value) {
  const text = String(value ?? "");
  return `"${text.replaceAll('"', '""')}"`;
}

function getTodayString() {
  return new Date().toISOString().slice(0, 10);
}

function formatDistance(value) {
  return Number(value).toLocaleString("zh-CN");
}

function compareTripsByNewest(a, b) {
  const firstDate = `${a.date || ""}T${a.departureTime || "00:00"}`;
  const secondDate = `${b.date || ""}T${b.departureTime || "00:00"}`;
  return secondDate.localeCompare(firstDate);
}

function formatTripDate(date) {
  const [year, month, day] = date.split("-");
  return {
    monthLabel: `${year}.${Number(month)}`,
    day: Number(day),
  };
}

function formatDisplayLocation(location, type) {
  if (type !== "flight") {
    return location;
  }

  return location.replaceAll("国际机场", "").replaceAll("机场", "").trim();
}

function normalizeCityName(location) {
  if (!location) {
    return "";
  }

  const cleanedLocation = location
    .replaceAll("国际机场", "")
    .replaceAll("机场", "")
    .replaceAll("高铁站", "")
    .replaceAll("火车站", "")
    .replaceAll("站", "")
    .trim();
  const normalizedLocation = cleanedLocation.toLowerCase();

  const rule = CITY_NORMALIZATION_RULES.find(({ keywords }) =>
    keywords.some((keyword) => normalizedLocation.includes(keyword.toLowerCase()))
  );

  if (rule) {
    return rule.city;
  }

  return cleanedLocation
    .replace(/(东|西|南|北)$/, "")
    .trim();
}

function getAircraftMaker(aircraft) {
  if (!aircraft) {
    return "";
  }

  const normalized = aircraft.toUpperCase();

  if (
    normalized.startsWith("A3") ||
    normalized.startsWith("A2") ||
    normalized.includes("AIRBUS")
  ) {
    return "airbus";
  }

  if (
    normalized.startsWith("B7") ||
    normalized.includes("BOEING")
  ) {
    return "boeing";
  }

  if (
    normalized.startsWith("E1") ||
    normalized.startsWith("ERJ") ||
    normalized.includes("EMBRAER")
  ) {
    return "embraer";
  }

  if (normalized.includes("CRJ") || normalized.includes("BOMBARDIER")) {
    return "bombardier";
  }

  if (
    normalized.includes("C919") ||
    normalized.includes("ARJ21") ||
    normalized.includes("COMAC") ||
    aircraft.includes("中国商飞")
  ) {
    return "comac";
  }

  return "";
}

function initializeMap() {
  if (!window.AMap) {
    mapStatus.textContent = "地图加载失败，请检查网络或高德配置。";
    heatStatus.textContent = "地图加载失败，请检查网络或高德配置。";
    return;
  }

  map = new AMap.Map(tripMap, {
    zoom: 4,
    viewMode: "2D",
    mapStyle: "amap://styles/dark",
  });
  geocoder = new AMap.Geocoder();
  mapStatus.textContent = "地图已就绪。";
  heatMap = new AMap.Map(heatMapElement, {
    zoom: 4,
    viewMode: "2D",
    mapStyle: "amap://styles/dark",
  });
  heatStatus.textContent = "地图已就绪。";
  renderMap();
  renderHeatMap();
}

function ensureMapSdkLoaded() {
  if (map && heatMap) {
    if (currentView === "map") {
      map.resize();
      renderMap();
    }

    if (currentView === "heat") {
      heatMap.resize();
      renderHeatMap();
    }

    return;
  }

  if (window.AMap) {
    initializeMap();
    return;
  }

  if (isMapSdkLoading) {
    return;
  }

  isMapSdkLoading = true;
  mapStatus.textContent = "正在加载地图...";
  heatStatus.textContent = "正在加载地图...";

  const script = document.createElement("script");
  script.src = AMAP_SCRIPT_URL;
  script.async = true;
  script.onload = () => {
    isMapSdkLoading = false;
    initializeMap();
  };
  script.onerror = () => {
    isMapSdkLoading = false;
    mapStatus.textContent = "地图加载失败，请检查网络或高德配置。";
    heatStatus.textContent = "地图加载失败，请检查网络或高德配置。";
  };

  document.head.appendChild(script);
}

async function renderMap() {
  if (!map || !geocoder) {
    return;
  }

  const currentRenderVersion = ++routeMapRenderVersion;
  const visibleTrips = getVisibleTrips();
  clearMapOverlays();

  if (!visibleTrips.length) {
    mapStatus.textContent =
      currentYear === "all"
        ? "当前筛选下暂无可显示的行程。"
        : `当前筛选下暂无可显示的行程（${currentYear} 年）。`;
    return;
  }

  const routes = await Promise.all(
    visibleTrips.map(async (trip) => {
      const [fromLocation, toLocation] = await Promise.all([
        geocodeTripLocation(trip, trip.from),
        geocodeTripLocation(trip, trip.to),
      ]);

      return fromLocation && toLocation
        ? { trip, fromLocation, toLocation }
        : null;
    })
  );

  const validRoutes = routes.filter(Boolean);
  const failedRouteCount = routes.length - validRoutes.length;

  if (currentRenderVersion !== routeMapRenderVersion) {
    return;
  }

  if (!validRoutes.length) {
    mapStatus.textContent = "还没有可绘制的路线，请检查地点名称是否足够明确。";
    return;
  }

  const routeCounts = countDuplicateRoutes(validRoutes);
  const routeUsage = new Map();

  validRoutes.forEach(({ trip, fromLocation, toLocation }) => {
    const color = getRouteColor(getTripType(trip));
    const routeKey = getRouteKey(trip, fromLocation, toLocation);
    const routeIndex = routeUsage.get(routeKey) || 0;
    routeUsage.set(routeKey, routeIndex + 1);
    const lines = createCurvedRouteLines(
      trip,
      fromLocation,
      toLocation,
      color,
      routeIndex,
      routeCounts.get(routeKey) || 1
    );
    const fromMarker = new AMap.CircleMarker({
      center: fromLocation,
      radius: 4,
      strokeWeight: 0,
      fillColor: color,
      fillOpacity: 1,
    });

    map.add([...lines, fromMarker]);
    mapOverlays.push(...lines, fromMarker);
  });

  map.setFitView(mapOverlays);
  mapStatus.textContent = formatMapStatus(
    `已显示 ${validRoutes.length} 条路线`,
    failedRouteCount ? `${failedRouteCount} 条路线未能识别地点` : ""
  );
}

function renderActiveView() {
  listView.classList.toggle("is-hidden", currentView !== "list");
  mapView.classList.toggle("is-hidden", currentView !== "map");
  heatView.classList.toggle("is-hidden", currentView !== "heat");
  statsView.classList.toggle("is-hidden", currentView !== "stats");

  if (currentView === "map") {
    ensureMapSdkLoaded();
  }

  if (currentView === "heat") {
    ensureMapSdkLoaded();
  }
}

function renderAnalytics() {
  const visibleTrips = getVisibleTrips();
  const flights = visibleTrips.filter((trip) => getTripType(trip) === "flight");
  const trains = visibleTrips.filter((trip) => getTripType(trip) === "train");
  const isTrainOnly = currentFilter === "train";
  const isRoadOnly = currentFilter === "road";
  const shouldHideFlightPanels = isTrainOnly || isRoadOnly;

  renderHighlights(visibleTrips, flights);
  renderYearlyStats(visibleTrips);
  renderRanking(airlineStats, flights.map((trip) => trip.airline).filter(Boolean));
  renderRanking(aircraftStats, flights.map((trip) => trip.aircraft).filter(Boolean));
  renderRanking(
    cityStats,
    visibleTrips
      .flatMap((trip) => [trip.from, trip.to])
      .map(normalizeCityName)
      .filter(Boolean)
  );
  renderRanking(
    airportStats,
    flights.flatMap((trip) => [trip.from, trip.to]).filter(Boolean)
  );
  renderRanking(
    stationStats,
    trains.flatMap((trip) => [trip.from, trip.to]).filter(Boolean)
  );

  airlinePanel.classList.toggle("is-hidden", shouldHideFlightPanels);
  aircraftPanel.classList.toggle("is-hidden", shouldHideFlightPanels);
  airportPanel.classList.toggle("is-hidden", shouldHideFlightPanels);
  stationPanel.classList.toggle("is-hidden", !isTrainOnly);
  cityPanel.classList.toggle("analytics-panel-wide", shouldHideFlightPanels);
}

function renderHighlights(visibleTrips, flights) {
  const longestTrip = visibleTrips.reduce(
    (result, trip) =>
      Number(trip.distance || 0) > Number(result.distance || 0) ? trip : result,
    {}
  );
  const topRoute = getTopValue(
    visibleTrips.map((trip) => `${formatDisplayLocation(trip.from, getTripType(trip))} -> ${formatDisplayLocation(trip.to, getTripType(trip))}`)
  );
  const topAirline = getTopValue(flights.map((trip) => trip.airline).filter(Boolean));
  const cities = new Set(
    visibleTrips
      .flatMap((trip) => [trip.from, trip.to])
      .map(normalizeCityName)
      .filter(Boolean)
  );
  const highlights = [
    { label: "去过城市", value: `${cities.size}` },
    {
      label: "最常路线",
      value: topRoute ? `${topRoute.name} (${topRoute.count})` : "暂无",
    },
    {
      label: "最长行程",
      value: longestTrip.id
        ? `${formatDisplayLocation(longestTrip.from, getTripType(longestTrip))} -> ${formatDisplayLocation(longestTrip.to, getTripType(longestTrip))} · ${formatDistance(longestTrip.distance)} km`
        : "暂无",
    },
    { label: "常用航司", value: topAirline ? `${topAirline.name} (${topAirline.count})` : "暂无" },
  ];

  highlightStats.innerHTML = `
    <div class="highlight-grid">
      ${highlights
        .map(
          (item) => `
            <div class="highlight-item">
              <span>${item.label}</span>
              <strong>${escapeHtml(item.value)}</strong>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function renderYearlyStats(visibleTrips) {
  const yearCounts = visibleTrips.reduce((result, trip) => {
    const year = trip.date ? trip.date.slice(0, 4) : "";

    if (year) {
      result.set(year, (result.get(year) || 0) + 1);
    }

    return result;
  }, new Map());
  const rows = [...yearCounts.entries()].sort((a, b) => a[0].localeCompare(b[0]));

  if (!rows.length) {
    yearlyStats.innerHTML = '<p class="ranking-empty">暂无数据</p>';
    return;
  }

  const maxCount = Math.max(...rows.map(([, count]) => count));
  yearlyStats.innerHTML = `
    <div class="yearly-bars">
      ${rows
        .map(
          ([year, count]) => `
            <div class="yearly-row">
              <span>${year}</span>
              <div class="yearly-track" aria-hidden="true">
                <i style="width: ${(count / maxCount) * 100}%"></i>
              </div>
              <strong>${count}</strong>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function getTopValue(values) {
  const counts = values.reduce((result, value) => {
    if (value) {
      result.set(value, (result.get(value) || 0) + 1);
    }

    return result;
  }, new Map());
  const [topValue] = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

  return topValue ? { name: topValue[0], count: topValue[1] } : null;
}

function formatMapStatus(primaryText, secondaryText = "") {
  const parts = [primaryText, getFilterSummary(), secondaryText].filter(Boolean);
  return parts.join(" · ");
}

function getFilterSummary() {
  const typeText = currentFilter === "all" ? "全部类型" : getTripTypeLabel(currentFilter);
  const yearText = currentYear === "all" ? "全部年份" : `${currentYear} 年`;
  return `${typeText} / ${yearText}`;
}

function getRouteColor(tripType) {
  if (tripType === "train") {
    return "#55b7ff";
  }

  if (tripType === "road") {
    return "#34d399";
  }

  return "#ffffff";
}

function renderRanking(container, values) {
  const counts = values.reduce((result, value) => {
    result.set(value, (result.get(value) || 0) + 1);
    return result;
  }, new Map());
  const rows = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

  if (!rows.length) {
    container.innerHTML = '<p class="ranking-empty">暂无数据</p>';
    return;
  }

  const maxCount = rows[0][1];

  container.innerHTML = `
    <div class="ranking-list">
      ${rows
        .map(
          ([name, count]) => `
            <div class="ranking-row">
              <div class="ranking-copy">
                <span class="ranking-name">${escapeHtml(name)}</span>
                <span class="ranking-count">${count}</span>
              </div>
              <div class="ranking-bar" aria-hidden="true">
                <span style="width: ${(count / maxCount) * 100}%"></span>
              </div>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function clearMapOverlays() {
  if (mapOverlays.length) {
    map.remove(mapOverlays);
    mapOverlays = [];
  }
}

async function renderHeatMap() {
  if (!heatMap || !geocoder) {
    return;
  }

  const currentRenderVersion = ++heatMapRenderVersion;
  const visibleTrips = getVisibleTrips();
  clearHeatOverlays();

  if (!visibleTrips.length) {
    heatStatus.textContent =
      currentYear === "all"
        ? "当前筛选下暂无可显示的地点。"
        : `当前筛选下暂无可显示的地点（${currentYear} 年）。`;
    return;
  }

  const locations = await Promise.all(
    visibleTrips.flatMap((trip) => [
      geocodeTripLocation(trip, trip.from),
      geocodeTripLocation(trip, trip.to),
    ])
  );

  if (currentRenderVersion !== heatMapRenderVersion) {
    return;
  }

  const validLocations = locations.filter(Boolean);

  if (!validLocations.length) {
    heatStatus.textContent = "还没有可显示的热点，请检查地点名称是否足够明确。";
    return;
  }

  renderHeatDots(heatMap, heatOverlays, validLocations);
  heatMap.setFitView(heatOverlays);
  heatStatus.textContent = formatMapStatus(`已显示 ${validLocations.length} 个地点记录`);
}

function clearHeatOverlays() {
  if (heatOverlays.length) {
    heatMap.remove(heatOverlays);
    heatOverlays = [];
  }
}

function geocodeAddress(address) {
  if (!address) {
    return Promise.resolve(null);
  }

  const override = findLocationOverride(address);

  if (override) {
    const [lng, lat] = override;
    return Promise.resolve(new AMap.LngLat(lng, lat));
  }

  if (locationCache.has(address)) {
    return Promise.resolve(locationCache.get(address));
  }

  return new Promise((resolve) => {
    geocoder.getLocation(address, (status, result) => {
      const location =
        status === "complete" && result.geocodes.length
          ? result.geocodes[0].location
          : null;

      if (location) {
        locationCache.set(address, location);
      }

      resolve(location);
    });
  });
}

function geocodeTripLocation(trip, address) {
  return geocodeAddress(formatGeocodeQuery(address, getTripType(trip)));
}

function formatGeocodeQuery(address, tripType) {
  if (!address || tripType !== "train") {
    return address;
  }

  if (address.includes("站")) {
    return address;
  }

  return `${address}站`;
}

function findLocationOverride(address) {
  const normalizedAddress = address.toLowerCase();
  const match = LOCATION_OVERRIDES.find(({ keywords }) =>
    keywords.some((keyword) => normalizedAddress.includes(keyword.toLowerCase()))
  );

  return match ? match.coords : null;
}

function renderHeatDots(targetMap, overlayStore, locations) {
  const destinationMap = new Map();

  locations.forEach((location) => {
    const key = `${location.lng}-${location.lat}`;
    const existing = destinationMap.get(key);

    if (existing) {
      existing.count += 1;
      return;
    }

    destinationMap.set(key, {
      location,
      count: 1,
    });
  });

  const maxCount = Math.max(...[...destinationMap.values()].map((item) => item.count));

  destinationMap.forEach(({ location, count }) => {
    const intensity = maxCount > 1 ? Math.sqrt((count - 1) / (maxCount - 1)) : 0;
    const halo = new AMap.CircleMarker({
      center: location,
      radius: 12 + intensity * 24,
      strokeWeight: 0,
      fillColor: interpolateHeatColor(intensity),
      fillOpacity: 0.18 + intensity * 0.18,
      zIndex: 18,
    });
    const marker = new AMap.CircleMarker({
      center: location,
      radius: 6 + intensity * 14,
      strokeWeight: 0,
      fillColor: interpolateHeatColor(intensity),
      fillOpacity: 0.9,
      zIndex: 20,
    });

    targetMap.add([halo, marker]);
    overlayStore.push(halo, marker);
  });
}

function createFlightPath(fromLocation, toLocation) {
  const specialRoute = createSpecialFlightPath(fromLocation, toLocation);

  if (specialRoute) {
    return specialRoute;
  }

  const start = [fromLocation.lng, fromLocation.lat];
  const end = [toLocation.lng, toLocation.lat];
  let adjustedEndLng = end[0];

  if (Math.abs(end[0] - start[0]) > 180) {
    adjustedEndLng += end[0] > start[0] ? -360 : 360;
  }

  const midpoint = [(start[0] + adjustedEndLng) / 2, (start[1] + end[1]) / 2];
  const dx = adjustedEndLng - start[0];
  const dy = end[1] - start[1];
  const distance = Math.hypot(dx, dy);
  const curveStrength = Math.min(Math.max(distance * 0.08, 1), 10);
  const normal = distance ? [-dy / distance, dx / distance] : [0, 0];
  const controlPoint = [
    midpoint[0] + normal[0] * curveStrength,
    midpoint[1] + normal[1] * curveStrength,
  ];
  const points = [];

  for (let index = 0; index <= 32; index += 1) {
    const t = index / 32;
    const oneMinusT = 1 - t;
    let lng =
      oneMinusT * oneMinusT * start[0] +
      2 * oneMinusT * t * controlPoint[0] +
      t * t * adjustedEndLng;
    const lat =
      oneMinusT * oneMinusT * start[1] +
      2 * oneMinusT * t * controlPoint[1] +
      t * t * end[1];

    if (lng > 180) {
      lng -= 360;
    }

    if (lng < -180) {
      lng += 360;
    }

    points.push([lng, lat]);
  }

  return points;
}

function createCurvedRouteLines(trip, fromLocation, toLocation, color, routeIndex, routeCount) {
  const specialRoute =
    getTripType(trip) === "flight"
      ? createSpecialFlightSegments(fromLocation, toLocation)
      : null;

  if (specialRoute) {
    return specialRoute.map((path) => createRouteLine(path, color));
  }

  return [
    createRouteLine(
      createStableCurvedFlightPath(fromLocation, toLocation, routeIndex, routeCount),
      color
    ),
  ];
}

function createRouteLine(path, color) {
  return new AMap.Polyline({
    path,
    strokeColor: color,
    strokeWeight: 1.8,
    strokeOpacity: 0.72,
    showDir: true,
  });
}

function createStableCurvedFlightPath(fromLocation, toLocation, routeIndex, routeCount) {
  const start = [fromLocation.lng, fromLocation.lat];
  const end = [toLocation.lng, toLocation.lat];
  const midpoint = [(start[0] + end[0]) / 2, (start[1] + end[1]) / 2];
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const distance = Math.hypot(dx, dy);
  const baseCurveStrength = Math.min(Math.max(distance * 0.08, 0.6), 6);
  const centeredIndex = routeIndex - (routeCount - 1) / 2;
  const spread = routeCount > 1 ? centeredIndex * 0.5 : 0;
  const curveStrength = baseCurveStrength + spread;
  const normal = distance ? [-dy / distance, dx / distance] : [0, 0];
  const controlPoint = [
    midpoint[0] + normal[0] * curveStrength,
    midpoint[1] + normal[1] * curveStrength,
  ];
  const points = [];

  for (let index = 0; index <= 24; index += 1) {
    const t = index / 24;
    const oneMinusT = 1 - t;
    const lng =
      oneMinusT * oneMinusT * start[0] +
      2 * oneMinusT * t * controlPoint[0] +
      t * t * end[0];
    const lat =
      oneMinusT * oneMinusT * start[1] +
      2 * oneMinusT * t * controlPoint[1] +
      t * t * end[1];

    points.push([lng, lat]);
  }

  return points;
}

function countDuplicateRoutes(routes) {
  return routes.reduce((counts, { trip, fromLocation, toLocation }) => {
    const key = getRouteKey(trip, fromLocation, toLocation);
    counts.set(key, (counts.get(key) || 0) + 1);

    return counts;
  }, new Map());
}

function getRouteKey(trip, fromLocation, toLocation) {
  return `${getTripType(trip)}:${fromLocation.lng},${fromLocation.lat}->${toLocation.lng},${toLocation.lat}`;
}

function createSpecialFlightSegments(fromLocation, toLocation) {
  const start = [fromLocation.lng, fromLocation.lat];
  const end = [toLocation.lng, toLocation.lat];
  const isShanghai = (location) =>
    location[0] > 120 && location[0] < 123 && location[1] > 30 && location[1] < 32;
  const isLosAngeles = (location) =>
    location[0] < -117 && location[0] > -120 && location[1] > 33 && location[1] < 35;

  if (
    (isShanghai(start) && isLosAngeles(end)) ||
    (isLosAngeles(start) && isShanghai(end))
  ) {
    const route =
      isShanghai(start)
        ? [
            start,
            [135, 39],
            [150, 46],
            [170, 53],
            [179.9, 56],
          ]
        : [
            start,
            [-125, 48],
            [-145, 56],
            [-165, 57],
            [-179.9, 56],
          ];
    const secondSegment =
      isShanghai(start)
        ? [
            [-179.9, 57],
            [-165, 57],
            [-145, 56],
            [-125, 48],
            end,
          ]
        : [
            [179.9, 53],
            [170, 53],
            [150, 46],
            [135, 39],
            end,
          ];

    return [route, secondSegment];
  }

  return null;
}

function interpolateHeatColor(intensity) {
  const start = [58, 184, 92];
  const end = [239, 68, 68];
  const color = start.map((value, index) =>
    Math.round(value + (end[index] - value) * intensity)
  );

  return `rgb(${color.join(", ")})`;
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

syncTripTypeFields();
render();
renderActiveView();
