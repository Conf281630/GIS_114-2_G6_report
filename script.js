const regions = {
  island: {
    label: "全島",
    tone: "Main Island",
    map: "本島.jpg",
    detail: "本島_雙.jpg",
    description: "全島縣市圖與對應詳細資訊圖。",
    interpretation: [
      "從受影響公路總長面量圖可以看出，各縣市中以南投縣為最高、嘉義縣與臺東縣居次，臺中市、花蓮縣與高雄市再次。不過，這些受影響公路總長高的縣市中，也可以藉由雙變數面量圖看出不同的原因。",
      "首先是臺中市與嘉義縣。此二行政區在雙變數面量圖中呈現藍色，顯示災害影響總面積並不大。並且，它們境內的地形分布都接近一半山地、一半平坦，因此可以推測兩縣市的山區道路與災害區域重疊較高。若是搭配本研究針對中部、南部更加詳細的分析與解釋，便可以看出這些災害地區主要是臺中市的大梨山地區和嘉義縣的大阿里山地區。",
      "接著是南投縣、花蓮縣與高雄市。從雙變數面量圖可以看出，此三行政區皆有高災害影響區域，但是公路總長並非最多。這些縣市的災害區域中，崩塌地多位於深山之中，但是部分淺山地區容易受到將崩塌堆積物帶出的土石流所影響。並且，此三行政區境內皆有橫貫公路或是山區長程公路通過，如南投縣的中橫霧社支線和新中橫公路、花蓮縣的中橫公路和蘇花公路，以及高雄市的南橫公路。因此，也可以推論主要的受災路段位於以上提及的範圍。",
      "最後是臺東縣。儘管公路總長低，臺東縣的受影響公路總長非常高。這可能是因為臺東縣境內的公路與災害區域重疊程度較高，或是從雙變數面量圖可以看出的大災害影響面積覆蓋了較大比例的公路。這一點可以參考本研究對於東部的細節探討，尤其是臺東縣太麻里鄉南迴公路與災害區域高度重疊的討論。",
    ],
  },
  north: {
    label: "北部",
    tone: "Northern Taiwan",
    map: "北部.jpg",
    detail: "北部_雙.jpg",
    description: "北部區域放大圖與對應詳細資訊圖。",
    interpretation: [
      "首先，從左圖中可以見到，位處臺北盆地、桃園臺地、新竹沿海、蘭陽平原等較平坦地形的鄉鎮市區多為淺色，代表受影響公路總長短；右圖同樣可以看出，它們無論境內公路總長多寡，災害影響面積多較低。並且，從右圖也可以發現，北部地區大多數鄉鎮市區的災害影響面積皆為最低的類別，可以推測是由於北部山區較低、少且不常受到西南氣流及颱風等極端降雨事件影響，因此崩塌地與土石流潛勢溪流少。",
      "然而，儘管受影響公路總長較低，位於淺山地區的鄉鎮市區，如新竹縣關西鎮與新北市汐止區，仍可能因為公路較多、與面積和數量較少的災害區域重疊，導致受影響公路總長與完全位於平地的行政區相比較多。",
      "接著，從左圖中也可見到，偏向陽明山、雪山山脈與新竹丘陵等山區的鄉鎮市區顏色較深，其中以新竹縣尖石鄉為首。從雙變數面量圖中可以發現，新竹縣尖石鄉無論是災害面積或是公路總長皆居中，也可說災害面積在北部地區中略多。",
      "就地形而言，尖石鄉境內多為雪山山脈的山區，因此崩塌等土砂重力災害本就較其他平地行政區多。就公路的分布而言，尖石鄉境內多為聯絡山區部落的鄉道，如司馬庫斯、鎮西堡、泰崗、秀鑾等部落之間的道路。這些道路不僅本身長度較長，也因穿梭於山區而較易受到土石流與崩塌的影響。如此的重疊關係造成了較高的受影響公路總長。實際上，鄰近的桃園市復興區在雙變數面量圖中也是相同的類別，但是左圖中可以發現受影響公路總長較低，可能是因為災害區域與公路的重疊程度較新竹縣尖石鄉低。",
      "最後，要針對在北部的雙變數面量圖中，唯二災害影響面積在最高分類的鄉鎮市區，亦即宜蘭縣大同鄉與南澳鄉。首先，此二行政區境內多為山區，即雪山山脈與中央山脈，並且涵蓋了高山地區，如雪山地壘北側、南湖大山等。並且，如蘭陽溪、南澳溪等溪流周圍，也因為向源侵蝕和諸多崩塌地而存在土石流潛勢溪流。由於以上地形因素，導致災害面積較大。",
      "再者，大同鄉與南澳鄉分別有中橫宜蘭支線與蘇花公路兩條長距離的山區公路通過，因此不僅境內公路總長較高，也因為道路穿梭於山區而和災害區域重疊，而有略高的受影響公路總長。不過，南澳鄉相較之下受影響公路總長較低，可能是因為只涵蓋了一小部分的蘇花公路，但是大同鄉涵蓋了大半的中橫宜蘭支線加上一部份的北橫公路。",
    ],
  },
  central: {
    label: "中部",
    tone: "Central Taiwan",
    map: "中部.jpg",
    detail: "中部_雙.jpg",
    description: "中部區域放大圖與對應詳細資訊圖。",
    interpretation: [
      "首先，從左圖中可以見到，位處西側的鄉鎮市區多為淺色，代表受影響公路總長短；右圖同樣可以看出，它們無論境內公路總長多寡，災害影響面積多較低，這是由於中部的西側多為平原或臺地。",
      "接著，從左圖中也可見到，偏向東側山區的鄉鎮市區顏色較深，不過其導因各不相同，可以從右圖推斷。首先，將針對受影響公路總長最高的臺中市和平區進行討論。再者，將探討其他受影響公路總長次於和平區的鄉鎮市區，最後再討論其他值得注意的區域，如粉紅色的鄉鎮市區。",
      "臺中市和平區在雙變數面量圖中呈現紫色，代表境內災害面積大、公路總長略高。可以推測，因為中橫公路谷關至德基路段，不僅行經的地區在集集大地震中產生了許多崩塌地並導致給予了土石流產生所必要的堆積物，中橫本身也貢獻了相當的公路總長。並且，和平區的許多區域，是位於高山地區，如雪山以及南湖大山山區，同樣導致了高災害面積。最後，在分析的過程中，我們注意到梨山地區有不少大規模崩塌潛勢區，再加以通過該地區的中橫主線以及中橫宜蘭支線，也增加了受影響公路總長。",
      "其他受影響公路總長略遜於和平區者，如南投縣仁愛鄉及信義鄉，在雙變數面量圖中不論是災害影響面積或是公路總長，皆位於最高的分類。這是由於此二鄉境內多為山區，因此不但崩塌地多，穿梭山區的公路也較長，例如仁愛鄉的中橫霧社支線、省道臺十四線，以及信義鄉的新中橫公路。以上原因也造成兩者相鄰或重疊處較多，可以解釋左圖的現象。",
      "最後是在雙變數面量圖中呈現粉色的鄉鎮市區，即苗栗縣泰安鄉和南投縣水里鎮。儘管兩者在雙變數面量圖中分類相同，其在左圖的分級和實際的導因略有不同。",
      "苗栗縣泰安鄉雖然面積廣大、多位於山區，境內公路總長卻相當低，並且在分析中可以得知公路多未深入山區，因此受影響公路總長並沒有特別高。相形之下，鄰近的大湖鄉儘管在雙變數面量圖中呈現災害面積以及公路總長皆低，受影響公路總長卻較高，高於泰安鄉。這可能是因為大湖鄉的災害區域多位於丘陵地區，因此與公路重疊較多。",
      "另一方面，南投縣水里鎮面積較小，因此境內的公路總長較短。然而，從分析中得知，水里鄉境內一大區域為陳有蘭溪溪谷，該區域有許多土石流潛勢溪流，並且是新中橫公路水里玉山線及許多分支的鄉道所在，因此不僅災害面積較大，也因為災害區域與公路重疊多，導致受影響公路總長與鄰近且面積廣大的仁愛與信義鄉不相上下。",
    ],
  },
  south: {
    label: "南部",
    tone: "Southern Taiwan",
    map: "南部.jpg",
    detail: "南部_雙.jpg",
    description: "南部區域放大圖與對應詳細資訊圖。",
    interpretation: [
      "首先，從左圖中可以見到，位處西側的鄉鎮市區多為淺色，代表受影響公路總長短；右圖同樣可以看出，它們無論境內公路總長多寡，災害影響面積皆較低，這是由於南部地區的西南側為嘉南以及屏東平原。接著，從左圖中也可見到，偏向東側山區的鄉鎮市區顏色較深，其導因可以從雙變數面量圖以及行政區本身的特性推斷。",
      "以下將依序討論災害影響面積與公路總長皆較高的嘉義縣阿里山鄉和高雄縣桃源區、受影響公路總長較高的嘉義縣梅山鄉與高雄市六龜區，並將分別與阿里山鄉和桃源區合併討論，以及在雙變數面量圖中呈現粉紅色系的鄉鎮市區。",
      "先是嘉義縣阿里山鄉。災害面積方面，阿里山鄉位處阿里山山脈，境內多土石流潛勢溪流與崩塌地，因此災害面積較大。公路總長方面，阿里山鄉的公路總長在南部東側山區的鄉鎮市區中居冠，主要是因為阿里山地區有許多縣道、鄉道，還有省道阿里山公路通過，因此相較其他山地行政區有更多的公路，並且公路與災害區域重疊程度也因此較高。同樣的，鄰近的梅山鄉、竹崎鄉由於同處大阿里山地區，因此和阿里山鄉一樣，受影響公路總長高。",
      "接著是高雄市桃源區。災害面積方面，桃源區涵蓋廣大的中央山脈以及玉山山脈，並且山區在夏季直面強勁的西南氣流。以荖濃溪為首的諸多溪流流域內產生了許多大型崩塌地、形成土石流潛勢溪流，因此災害面積極大。並且，在八八風災之後此種情況加劇。就公路而言，桃源區內主要是南橫公路西段，此一長距離公路途經荖濃溪谷並蜿蜒於中央山脈深處，致使桃源區有相當長度的受影響公路。鄰近的六龜區也和桃源區有類似的情況，有荖濃溪流經、夾於兩山脈之間、迎西南季風，只是境內的山區面積較桃源區少、災害面積較低。不過，從受影響公路總長較高這一點也可以看出，六龜區內公路與災害區重疊程度可能較桃源區高。",
      "最後，是呈現粉色的高雄市茂林區與屏東縣霧臺鄉。此二行政區同樣迎西南季風且主要位於中央山脈，因此災害面積較大。不過，它們境內的公路總長較低，即使有受到災害影響總長度也不高，因此在左圖中並不如高雄市六龜區顯著。不過，值得注意的是，鄰近的屏東縣三地門鄉雖然公路總長和災害影響面積皆低，受影響公路總長卻偏高，可見公路與災害區域有相當程度的重疊。",
    ],
  },
  east: {
    label: "東部",
    tone: "Eastern Taiwan",
    map: "東部.jpg",
    detail: "東部_雙.jpg",
    description: "東部區域放大圖與對應詳細資訊圖。",
    interpretation: [
      "首先，從左圖中可以見到，東部地區受影響公路總長為零的鄉鎮市區極少，僅有三個。這是因為東部主要的地形為中央山脈與海岸山脈，即使是主要位處花東縱谷平原的行政區也多少會涵蓋到山區。接著，從右圖中可以發現，災害影響面積較高的行政區，境內皆多為中央山脈。相形之下，位處海岸山脈的行政區，災害影響面積皆低。",
      "以下將依序針對受影響公路總長高且在雙變數面量圖中災害面積與公路總長屬於最高分類的花蓮縣秀林鄉、在雙變數面量圖中呈現粉紅色系的鄉鎮市區、以及受影響公路總長居冠的臺東縣太麻里鄉做討論。",
      "先是花蓮縣秀林鄉。秀林鄉境內崇山峻嶺，包含大量三千公尺以上的高山與如太魯閣的峽谷。並且，因為四零三花蓮大地震，太魯閣山區與蘇花公路清水大山山區產生了大量的崩塌，也形成了土石流潛勢溪流。因此，秀林鄉境內的災害影響面積極大。並且，秀林鄉境內有中橫公路東段與蘇花公路南段兩條穿越山區的長途公路通過，因此公路總長和公路與災害區域重疊路段皆較多，可以解釋兩張圖中呈現的現象。其實，同樣有橫貫公路通過的臺東縣海端鄉，在兩張圖中有如規模縮小的花蓮縣秀林鄉，儘管公路總長與災害面積略遜一籌，重疊的程度可謂相當。",
      "接著是在雙變數面量圖中呈現粉色的花蓮縣萬榮鄉、卓溪鄉和臺東縣延平鄉、金峰鄉。以上行政區在左圖中，與縱谷內的行政區相比，受影響公路總長並沒有特別高。這可能是因為該區域內公路總長本就低所導致。不過，若是觀察原始資料以及衛星影像，便可發現以上行政區境內災害地區多位於深遠的山區，並且公路沒有深入山區，自然也不會和災害區域重疊。因此，除了公路總長較低之外，公路與災害地區重疊度低也是該現象的成因。",
      "最後是受影響公路總長居冠的臺東縣太麻里鄉。在雙變數面量圖中，位處沿海的太麻里鄉似乎與北方的縱谷鄉鎮相似，並無特別之處，但是在左圖中受影響公路總長卻極高。這是因為太麻里鄉境內狹長的地區中，有南迴公路通過和從南迴公路延伸的諸多產業道路存在，並且它們正好和諸多大規模崩塌潛勢區與土石流潛勢溪流影響區重疊。可以說，公路與災害地區重疊度高便是太麻里鄉受影響公路總長居冠的主因。",
    ],
  },
};

const workspace = document.querySelector(".workspace");
const homeRegionButtons = document.querySelectorAll("#home-panel [data-region]");
const tabButtons = document.querySelectorAll(".region-tabs button");
const backButton = document.querySelector("#back-button");
const regionMap = document.querySelector("#region-map");
const regionDetail = document.querySelector("#region-detail");
const regionMapCaption = document.querySelector("#region-map-caption");
const regionDetailCaption = document.querySelector("#region-detail-caption");
const regionWritingBody = document.querySelector("#region-writing-body");
const taiwanSvg = document.querySelector(".taiwan-svg");
const regionPaths = document.querySelectorAll(".region-path");
const regionHoverOverlay = document.querySelector(".region-hover-overlay");

function renderInterpretation(region) {
  regionWritingBody.innerHTML = "";
  region.interpretation.forEach((paragraph) => {
    const element = document.createElement("p");
    element.textContent = paragraph;
    regionWritingBody.append(element);
  });
}

function setActiveRegion(regionKey) {
  const region = regions[regionKey];

  if (!region) {
    return;
  }

  workspace.classList.add("is-detail");

  regionMap.src = region.map;
  regionMap.alt = `${region.label}分區放大圖`;
  regionMapCaption.textContent = `${region.label}分區放大圖`;

  regionDetail.src = region.detail;
  regionDetail.alt = `${region.label}詳細資訊圖`;
  regionDetailCaption.textContent = `${region.label}詳細資訊圖`;
  renderInterpretation(region);

  tabButtons.forEach((button) => {
    const isActive = button.dataset.region === regionKey;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.setActiveRegion = setActiveRegion;

function showRegionHover(regionPath) {
  if (!regionHoverOverlay) {
    return;
  }

  regionHoverOverlay.setAttribute("d", regionPath.getAttribute("d"));
  regionHoverOverlay.dataset.region = regionPath.dataset.region;
  regionHoverOverlay.classList.add("is-visible");
  taiwanSvg.classList.add("is-hovering");
  regionPaths.forEach((path) => {
    path.classList.toggle("is-current", path === regionPath);
  });
}

function clearRegionHover() {
  if (!regionHoverOverlay) {
    return;
  }

  regionHoverOverlay.classList.remove("is-visible");
  taiwanSvg.classList.remove("is-hovering");
  regionPaths.forEach((path) => {
    path.classList.remove("is-current");
  });
}

document.querySelector("#home-panel").addEventListener("click", (event) => {
  const regionButton = event.target.closest("[data-region]");

  if (!regionButton) {
    return;
  }

  setActiveRegion(regionButton.dataset.region);
});

homeRegionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveRegion(button.dataset.region);
  });

  button.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }

    event.preventDefault();
    setActiveRegion(button.dataset.region);
  });
});

regionPaths.forEach((path) => {
  path.addEventListener("pointerenter", () => {
    showRegionHover(path);
  });

  path.addEventListener("mouseover", () => {
    showRegionHover(path);
  });

  path.addEventListener("mouseenter", () => {
    showRegionHover(path);
  });

  path.addEventListener("focus", () => {
    showRegionHover(path);
  });

  path.addEventListener("pointerleave", () => {
    clearRegionHover();
  });

  path.addEventListener("mouseleave", () => {
    clearRegionHover();
  });

  path.addEventListener("blur", () => {
    clearRegionHover();
  });
});

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveRegion(button.dataset.region);
  });
});

backButton.addEventListener("click", () => {
  workspace.classList.remove("is-detail");
  tabButtons.forEach((button) => {
    button.classList.remove("is-active");
    button.setAttribute("aria-selected", "false");
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
});
