const foodData = {
  // ======== 水果 ========
  "橘子": {
    canEat: true,
    reason: "橘子含維生素C，適量可吃，但避免過量以免造成腸胃不適。",
    sources: [
      "https://circles.bwfoce.org/",
      "https://litomon.com/blog/foods-dog-should-avoid/"
    ]
  },
  "蘋果": {
    canEat: true,
    reason: "蘋果富含纖維與維生素，去籽後可安全食用。",
    sources: ["https://circles.bwfoce.org/"]
  },
  "葡萄": {
    canEat: false,
    reason: "葡萄及葡萄乾會導致急性腎衰竭，務必禁止食用。",
    sources: [
      "https://www.fda.gov/animal-veterinary/",
      "https://www.aspca.org/"
    ]
  },

  // ======== 蔬菜 ========
  "紅蘿蔔": {
    canEat: true,
    reason: "紅蘿蔔低熱量、富含膳食纖維與維生素A，適合當零食。",
    sources: ["https://circles.bwfoce.org/"]
  },
  "洋蔥": {
    canEat: false,
    reason: "洋蔥會破壞狗狗紅血球，引發溶血性貧血，嚴格禁止。",
    sources: [
      "https://www.aspca.org/",
      "https://www.fda.gov/animal-veterinary/"
    ]
  },

  // ======== 肉類 ========
  "雞肉": {
    canEat: true,
    reason: "雞肉是優質蛋白質來源，需煮熟且不加調味。",
    sources: ["https://circles.bwfoce.org/"]
  },
  "豬肉": {
    canEat: true,
    reason: "豬肉可吃但需完全煮熟，避免寄生蟲問題。",
    sources: ["https://circles.bwfoce.org/"]
  },

  "螃蟹": {
    canEat: true,
    reason: "徹底煮熟以殺死寄生蟲和細菌，去除所有硬殼和尖刺，且不添加任何調味料。",
    sources: ["https://litomon.com/"]
  },  

    "蝦子": {
    canEat: true,
    reason: "徹底煮熟以殺死寄生蟲和細菌，去除所有硬殼和尖刺，且不添加任何調味料",
    sources: ["https://litomon.com/"]
  },

  // ======== 堅果（你新增的 6 種） ========
  "花生": {
    canEat: true,
    reason: "選擇天然未加工、不含鹽的花生，少量餵食即可。",
    sources: [
      "https://circles.bwfoce.org/",
      "https://litomon.com/blog/"
    ]
  },
  "腰果": {
    canEat: true,
    reason: "熟透無鹽腰果可食用，脂肪高需少量。",
    sources: ["https://litomon.com/"]
  },
  "芝麻": {
    canEat: true,
    reason: "芝麻富含鈣質，可少量添加於食物中。",
    sources: ["https://litomon.com/"]
  },
  "杏仁": {
    canEat: true,
    reason: "需磨碎後少量餵食，避免噎到。",
    sources: ["https://litomon.com/"]
  },
  "栗子": {
    canEat: true,
    reason: "未調味、去殼後可少量餵食。",
    sources: ["https://litomon.com/"]
  },
  "開心果": {
    canEat: true,
    reason: "需去殼並磨碎，避免高脂肪攝取過量。",
    sources: ["https://litomon.com/"]
  },

  

  // ======== 常見危險食物 ========
  "巧克力": {
    canEat: false,
    reason: "含可可鹼，會引發中毒與心臟問題，嚴禁食用。",
    sources: [
      "https://www.fda.gov/",
      "https://www.aspca.org/"
    ]
  },
  "酒精": {
    canEat: false,
    reason: "酒精會導致中毒、呼吸抑制，務必禁止。",
    sources: ["https://www.aspca.org/"]
  },
  "咖啡": {
    canEat: false,
    reason: "咖啡因會引起心率增加、震顫甚至死亡。",
    sources: ["https://www.aspca.org/"]
  },

  "夏威夷豆": {
    canEat: false,
    reason: "對狗狗是有毒的，吃過量可能會出現嘔吐、體溫過熱、身體無力。",
    sources: ["https://www.aspca.org/"]
  },

  "核桃": {
    canEat: false,
    reason: "外層容易產生白白的黴素，會造成癲癬、嘔吐、腹瀉、躁動等。尤其黑核桃含有有毒物質，避免食用。",
    sources: ["https://www.aspca.org/"]
  },

};

// === 查詢功能 ===
function checkFood() {
  const food = document.getElementById("foodInput").value.trim();
  const resultBox = document.getElementById("result");

  if (!foodData[food]) {
    resultBox.innerHTML = `❗ 抱歉！目前查不到，請重新輸入`;
    return;
  }

  const item = foodData[food];
  const can = item.canEat ? "🟢 可以吃" : "🔴 不能吃";

  resultBox.innerHTML =
    `食物：${food}\n狀態：${can}\n\n原因：${item.reason}\n\n📚 文獻來源：\n- ${item.sources.join("\n- ")}`;
}

// ==============================
//  年齡建議：依體型 + 年齡
// ==============================

function getLifeStage(size, age) {
  if (size === "small") {
    if (age < 1) return "幼犬期：需要高蛋白與 DHA 支持腦部發育。";
    if (age < 7) return "成年期：維持體重、牙齒與皮膚健康。";
    if (age < 12) return "熟齡犬：開始補充關節保健、Omega-3。";
    return "老犬：注意關節、腎臟與心臟保健。";
  }

  if (size === "medium") {
    if (age < 1) return "幼犬期：需均衡蛋白質與鈣磷比例。";
    if (age < 6) return "成年期：保持活動量與體態管理。";
    if (age < 10) return "熟齡犬：可開始補充關節與心血管保健。";
    return "老犬：注意心臟與腎臟功能。";
  }

  if (size === "large") {
    if (age < 1.5) return "幼犬期：避免過高鈣質以免骨骼問題。";
    if (age < 5) return "成年期：維持肌肉量並保護關節。";
    if (age < 8) return "熟齡犬：增加 Omega-3 與關節保健。";
    return "老犬：注意關節、心臟及免疫力維持。";
  }

  return "資料不足。";
}

function checkAge() {
  const size = document.getElementById("dogSize").value;
  const age = parseFloat(document.getElementById("dogAge").value);

  const resultBox = document.getElementById("result");

  if (!size) {
    resultBox.innerHTML = "❗ 請先選擇狗狗體型。";
    return;
  }
  if (isNaN(age)) {
    resultBox.innerHTML = "❗ 請輸入狗狗年齡（數字）。";
    return;
  }

  const suggestion = getLifeStage(size, age);

  resultBox.innerHTML =
    `🐶 狗狗體型：${size === "small" ? "小型犬" : size === "medium" ? "中型犬" : "大型犬"}
年齡：${age} 歲

📘 健康建議：
${suggestion}

（參考：Royal Canin、Hapet 健康指南）`;
}

