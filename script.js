const screenTrack = document.getElementById("screenTrack");
const dotRail = document.getElementById("dotRail");
const screens = Array.from(document.querySelectorAll(".screen"));
const questionSections = Array.from(document.querySelectorAll(".screen--question"));
const stepCurrent = document.getElementById("stepCurrent");
const stepTotal = document.getElementById("stepTotal");
const navBack = document.getElementById("navBack");
const gestureHint = document.getElementById("gestureHint");
const toast = document.getElementById("toast");
const loadingScreen = document.getElementById("loadingScreen");
const loadingBar = document.getElementById("loadingBar");
const loadingText = document.getElementById("loadingText");

const resultTitle = document.getElementById("resultTitle");
const resultBadge = document.getElementById("resultBadge");
const resultTagline = document.getElementById("resultTagline");
const resultBody = document.getElementById("resultBody");
const resultSolution = document.getElementById("resultSolution");
const shareLine = document.getElementById("shareLine");
const brandScheme = document.getElementById("brandScheme");
const scoreList = document.getElementById("scoreList");

const officialLinks = {
  home: "https://www.gotokeep.com/",
  appIntro: "https://www.gotokeep.com/appIntro"
};

const personaOrder = ["night", "busy", "ritual", "pressure", "company", "burst"];

const personaMeta = {
  night: {
    shortName: "熬夜拖延型",
    name: "熬夜拖延型",
    punchline: "你的运动卡点：总把开始交给明天",
    body: "你不是不想练，只是每次都把“今晚”让给了疲惫。与其等状态刚刚好，不如先给自己一个更轻的启动按钮。",
    solution: "10 分钟低门槛唤醒训练",
    share: "我测出来是「熬夜拖延型」，原来不是我不想动，是开始太难。"
  },
  busy: {
    shortName: "忙碌失控型",
    name: "忙碌失控型",
    punchline: "你的运动卡点：生活太满，运动总被排到最后",
    body: "你缺的不是意志力，而是一个能塞进日常缝隙里的开始。把训练缩短、压实，才更容易留在你的生活里。",
    solution: "15 分钟碎片化燃脂训练",
    share: "我测出来是「忙碌失控型」，需要的不是更狠，而是更能塞进日程里的开始。"
  },
  ritual: {
    shortName: "仪式感过剩型",
    name: "仪式感过剩型",
    punchline: "你的运动卡点：总想等条件完美再开始",
    body: "你以为开始要很正式，其实开始只要先动一下。没有健身房、没有完整装备，也不妨碍今天先练这一轮。",
    solution: "宿舍小空间跟练课程",
    share: "我测出来是「仪式感过剩型」，原来不用等条件完美，也可以先开始。"
  },
  pressure: {
    shortName: "强度劝退型",
    name: "强度劝退型",
    punchline: "你的运动卡点：一想到太累，就先被自己劝退",
    body: "你需要的不是更猛的训练，而是一个不会把你吓退的开始节奏。先从新手友好的低压课程切入，反而更容易坚持。",
    solution: "新手渐进燃脂课程",
    share: "我测出来是「强度劝退型」，对我来说先开始比一上来练狠更重要。"
  },
  company: {
    shortName: "陪伴驱动型",
    name: "陪伴驱动型",
    punchline: "你的运动卡点：自己练总没方向，需要有人带你进入状态",
    body: "你不是做不到，而是很难独自把流程撑起来。有人提醒、有人带练、有人给节奏时，你会更容易真的开始。",
    solution: "教练带练陪伴课程",
    share: "我测出来是「陪伴驱动型」，有人带着练，我才更容易真的开始。"
  },
  burst: {
    shortName: "三分钟热度型",
    name: "三分钟热度型",
    punchline: "你的运动卡点：不是开始不了，是很难继续",
    body: "你不是做不到，只是需要更轻一点的节奏。有人陪着打卡、把成就感拆小一点，往往比硬撑更适合你。",
    solution: "打卡型陪伴训练计划",
    share: "我测出来是「三分钟热度型」，我需要的是能让我继续下去的节奏。"
  }
};

const questionBank = [
  {
    title: "你最常在什么时候想运动，却最后没开始？",
    caption: "你的“想开始”，通常卡在第一步。",
    options: [
      { text: "晚上回到宿舍 / 房间后", scores: { night: 2, pressure: 1 } },
      { text: "周末本来有空的时候", scores: { busy: 2, burst: 1 } },
      { text: "早上想早起的时候", scores: { ritual: 2, pressure: 1 } },
      { text: "其实我几乎每天都会想一下", scores: { burst: 2, company: 1 } }
    ]
  },
  {
    title: "每次没开始，最像你的理由是？",
    caption: "很多放弃，不是因为不想，是因为门槛太高。",
    options: [
      { text: "太累了，今天算了", scores: { night: 1, pressure: 2 } },
      { text: "太晚了，明天再说", scores: { night: 2 } },
      { text: "要练就认真练，今天条件不够", scores: { ritual: 2 } },
      { text: "只练十几分钟，好像也没什么用", scores: { burst: 1, busy: 1, ritual: 1 } }
    ]
  },
  {
    title: "如果现在立刻开始，你最希望训练是这样的：",
    caption: "你需要的，不一定是更狠的计划，而是更容易开始的方式。",
    options: [
      { text: "时间短一点，别太占精力", scores: { busy: 2, night: 1 } },
      { text: "动作简单一点，不想太复杂", scores: { pressure: 2 } },
      { text: "安静一点，宿舍也能练", scores: { ritual: 2 } },
      { text: "有人带着练，不想自己安排", scores: { company: 2, burst: 1 } }
    ]
  },
  {
    title: "你打开运动 App 又关掉时，最像你的原因是？",
    caption: "开始失败，有时就发生在第一眼的犹豫里。",
    options: [
      { text: "课程太多，不知道先点哪个", scores: { company: 2 } },
      { text: "看到时长太久，先算了", scores: { busy: 2, pressure: 1 } },
      { text: "总觉得今天状态配不上完整训练", scores: { ritual: 2 } },
      { text: "想着等会儿再打开，后来就忘了", scores: { night: 2, burst: 1 } }
    ]
  },
  {
    title: "如果朋友说“我们一起练”，你最可能的反应是？",
    caption: "有些人的开始按钮，本来就更适合被别人按下。",
    options: [
      { text: "有人带就更愿意动起来", scores: { company: 2 } },
      { text: "只要别太久，我可以试试", scores: { busy: 2 } },
      { text: "我怕跟不上强度", scores: { pressure: 2 } },
      { text: "我还是想等环境更合适一点", scores: { ritual: 2 } }
    ]
  },
  {
    title: "对你来说，“开始运动”最难的第一步是什么？",
    caption: "真正的阻力，常常藏在最前面那一步。",
    options: [
      { text: "准备流程太多，换衣服铺垫子就想放弃", scores: { ritual: 2 } },
      { text: "决定练什么这件事本身就很累", scores: { company: 2 } },
      { text: "要从日程里腾出时间很困难", scores: { busy: 2 } },
      { text: "想到要出汗变累，就先退缩了", scores: { pressure: 2 } }
    ]
  },
  {
    title: "哪句最像你和运动的关系？",
    caption: "有时候，一句话就能暴露真正的卡点。",
    options: [
      { text: "今晚忙完再练", scores: { night: 2 } },
      { text: "这周太满了，下周再说", scores: { busy: 2 } },
      { text: "等我把计划想完整一点", scores: { ritual: 2, company: 1 } },
      { text: "开头还行，但总是练不了几天", scores: { burst: 2 } }
    ]
  },
  {
    title: "如果今天只练 8 分钟，你最真实的想法是？",
    caption: "你对“短时间训练”的看法，会影响你能不能启动。",
    options: [
      { text: "可以，短一点更容易开始", scores: { busy: 2 } },
      { text: "感觉不完整，不如改天正式练", scores: { ritual: 2 } },
      { text: "只要有人带我，我愿意试", scores: { company: 2 } },
      { text: "怕练了也很累，还是算了", scores: { pressure: 2, night: 1 } }
    ]
  },
  {
    title: "你更容易在哪一步退出运动计划？",
    caption: "很多人不是输在不会练，而是输在太容易退场。",
    options: [
      { text: "打开课程页就开始挑来挑去", scores: { company: 2 } },
      { text: "看到训练超过 20 分钟就退出", scores: { busy: 2 } },
      { text: "想到强度和酸痛感就不想开始", scores: { pressure: 2 } },
      { text: "前两天还行，第三天就断掉", scores: { burst: 2 } }
    ]
  },
  {
    title: "如果 Keep 先帮你解决一个问题，你最想要哪种帮助？",
    caption: "真正有效的方案，不是更复杂，而是先解决你眼前的难点。",
    options: [
      { text: "帮我把训练塞进碎片时间里", scores: { busy: 2 } },
      { text: "帮我降低强度门槛，不要一开始就太难", scores: { pressure: 2 } },
      { text: "帮我把步骤安排好，别让我自己想", scores: { company: 2 } },
      { text: "帮我建立能坚持下去的节奏", scores: { burst: 2, night: 1 } }
    ]
  },
  {
    title: "当你说“今天先不练了”，最像你的真实原因是？",
    caption: "拖延背后，通常都有更具体的心理理由。",
    options: [
      { text: "已经太晚了，今天就放过自己", scores: { night: 2 } },
      { text: "事情太多，运动只能排后面", scores: { busy: 2 } },
      { text: "今天环境一般，练了也不理想", scores: { ritual: 2 } },
      { text: "我知道自己可能也坚持不了多久", scores: { burst: 2 } }
    ]
  },
  {
    title: "你更需要哪种开始提醒？",
    caption: "不是所有人都靠意志力启动，有些人更需要外部触发。",
    options: [
      { text: "一句“现在练 10 分钟就够了”", scores: { night: 1, busy: 1 } },
      { text: "一个新手友好的低强度选项", scores: { pressure: 2 } },
      { text: "一个不用思考、点开就能跟练的入口", scores: { company: 2 } },
      { text: "一个能帮我继续坚持的打卡反馈", scores: { burst: 2 } }
    ]
  }
];

const questionCount = questionSections.length;
const resultScreenIndex = questionCount + 1;
const brandScreenIndex = questionCount + 2;

stepTotal.textContent = `/${String(screens.length).padStart(2, "0")}`;
dotRail.innerHTML = screens.map((_, index) => `<span class="dot${index === 0 ? " is-active" : ""}"></span>`).join("");
const dots = Array.from(dotRail.querySelectorAll(".dot"));

const gestureCopy = [
  "上滑进入测试，下滑返回上一屏",
  ...Array.from({ length: questionCount }, () => "选择一个最像你的答案"),
  "上滑进入方案页，或点击按钮进入方案页",
  "下滑可回看结果，重新开始也可以"
];

let sampledQuestions = [];
let answerState = [];
let currentScreen = 0;
let resolvedPersona = personaOrder[0];
let toastTimer = null;
let touchStartY = 0;
let touchEndY = 0;
let answerLocked = false;
let loadingFinished = false;

function updateScreenState() {
  screens.forEach((screen, index) => {
    screen.classList.toggle("is-active", index === currentScreen);
  });

  screenTrack.style.transform = `translateY(-${currentScreen * 100}%)`;
  stepCurrent.textContent = String(currentScreen + 1).padStart(2, "0");

  dots.forEach((dot, index) => {
    dot.classList.toggle("is-active", index === currentScreen);
  });

  navBack.classList.toggle("is-visible", currentScreen > 0);
  gestureHint.textContent = gestureCopy[currentScreen];
}

function getOptionButtons() {
  return Array.from(document.querySelectorAll(".option-card"));
}

function getScoreItems() {
  return Array.from(document.querySelectorAll(".score-item"));
}

function shuffle(array) {
  const cloned = [...array];

  for (let index = cloned.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [cloned[index], cloned[randomIndex]] = [cloned[randomIndex], cloned[index]];
  }

  return cloned;
}

function pickQuestions() {
  return shuffle(questionBank).slice(0, questionCount);
}

function createScoreList() {
  scoreList.innerHTML = personaOrder
    .map((personaKey) => {
      const persona = personaMeta[personaKey];

      return `
        <div class="score-item" data-persona="${personaKey}">
          <div class="score-item__meta">
            <span>${persona.shortName}</span>
            <strong data-score-value>0%</strong>
          </div>
          <div class="score-item__track"><span data-score-fill></span></div>
        </div>
      `;
    })
    .join("");
}

function renderQuestionScreens() {
  sampledQuestions.forEach((question, questionIndex) => {
    const section = questionSections[questionIndex];
    const meta = section.querySelector("[data-question-meta]");
    const title = section.querySelector("[data-question-title]");
    const caption = section.querySelector("[data-question-caption]");
    const options = section.querySelector("[data-question-options]");

    meta.textContent = `问题 ${questionIndex + 1} / ${questionCount}`;
    title.textContent = question.title;
    caption.textContent = question.caption;
    options.innerHTML = question.options
      .map(
        (option, optionIndex) => `
          <button class="option-card" type="button" data-question="${questionIndex}" data-option="${optionIndex}">
            <span class="option-key">${String.fromCharCode(65 + optionIndex)}</span>
            <span class="option-text">${option.text}</span>
          </button>
        `
      )
      .join("");
  });
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2200);
}

function goToScreen(index) {
  const nextIndex = Math.max(0, Math.min(index, screens.length - 1));
  currentScreen = nextIndex;
  updateScreenState();
}

function setIdleResult() {
  resultBadge.textContent = "你的运动卡点人格";
  resultTitle.textContent = "等待生成中";
  resultTagline.textContent = `完成 ${questionCount} 道题后，这里会生成你的专属卡点画像。`;
  resultBody.textContent = "题库会随机抽取 4 道题，帮你更贴近真实状态地找到开始障碍。";
  resultSolution.textContent = "完成测试后解锁你的开始方式";
  shareLine.textContent = "题库随机抽取 4 道题，看看这次会抽到哪 4 题";
  brandScheme.textContent = "完成测试后生成专属开始方案";
}

function hydrateResult(personaKey) {
  const persona = personaMeta[personaKey];
  resultBadge.textContent = "你的运动卡点人格";
  resultTitle.textContent = persona.name;
  resultTagline.textContent = persona.punchline;
  resultBody.textContent = persona.body;
  resultSolution.textContent = persona.solution;
  shareLine.textContent = persona.share;
  brandScheme.textContent = persona.solution;
}

function computeTotals() {
  const totals = Object.fromEntries(personaOrder.map((personaKey) => [personaKey, 0]));

  answerState.forEach((answerIndex, questionIndex) => {
    if (answerIndex === null) {
      return;
    }

    const option = sampledQuestions[questionIndex].options[answerIndex];
    Object.entries(option.scores).forEach(([personaKey, score]) => {
      totals[personaKey] += score;
    });
  });

  return totals;
}

function hydrateScoreBoard(totals, winningKey) {
  const maxValue = Math.max(...Object.values(totals), 1);

  getScoreItems().forEach((item) => {
    const personaKey = item.dataset.persona;
    const raw = totals[personaKey] || 0;
    const percentage = Math.round((raw / maxValue) * 100);
    const fill = item.querySelector("[data-score-fill]");
    const value = item.querySelector("[data-score-value]");

    item.classList.toggle("is-leading", personaKey === winningKey && raw > 0);
    fill.style.width = `${percentage}%`;
    value.textContent = `${percentage}%`;
  });
}

function restoreSelections() {
  getOptionButtons().forEach((button) => {
    const questionIndex = Number(button.dataset.question);
    const optionIndex = Number(button.dataset.option);
    button.classList.toggle("is-selected", answerState[questionIndex] === optionIndex);
  });
}

function resetQuiz() {
  sampledQuestions = pickQuestions();
  answerState = Array(questionCount).fill(null);
  resolvedPersona = personaOrder[0];
  answerLocked = false;
  renderQuestionScreens();
  setIdleResult();
  hydrateScoreBoard(computeTotals(), "");
  goToScreen(0);
}

function chooseByLatestSignal(leftKey, rightKey) {
  for (let questionIndex = answerState.length - 1; questionIndex >= 0; questionIndex -= 1) {
    const answerIndex = answerState[questionIndex];

    if (answerIndex === null) {
      continue;
    }

    const bundle = sampledQuestions[questionIndex].options[answerIndex].scores;
    const leftScore = bundle[leftKey] || 0;
    const rightScore = bundle[rightKey] || 0;

    if (leftScore !== rightScore) {
      return leftScore > rightScore ? leftKey : rightKey;
    }
  }

  return personaOrder.indexOf(leftKey) < personaOrder.indexOf(rightKey) ? leftKey : rightKey;
}

function computeResult() {
  const totals = computeTotals();

  return personaOrder.reduce((bestKey, currentKey) => {
    if (totals[currentKey] > totals[bestKey]) {
      return currentKey;
    }

    if (totals[currentKey] === totals[bestKey]) {
      return chooseByLatestSignal(bestKey, currentKey);
    }

    return bestKey;
  }, personaOrder[0]);
}

function handleAnswerSelection(button) {
  if (answerLocked) {
    return;
  }

  const questionIndex = Number(button.dataset.question);
  const optionIndex = Number(button.dataset.option);
  answerState[questionIndex] = optionIndex;
  answerLocked = true;

  getOptionButtons()
    .filter((item) => Number(item.dataset.question) === questionIndex)
    .forEach((item) => item.classList.remove("is-selected"));

  button.classList.add("is-selected");

  if (typeof navigator.vibrate === "function") {
    navigator.vibrate(18);
  }

  window.setTimeout(() => {
    if (questionIndex === questionCount - 1) {
      const totals = computeTotals();
      resolvedPersona = computeResult();
      hydrateResult(resolvedPersona);
      hydrateScoreBoard(totals, resolvedPersona);
      goToScreen(resultScreenIndex);
      answerLocked = false;
      return;
    }

    goToScreen(questionIndex + 2);
    answerLocked = false;
  }, 240);
}

async function shareResult() {
  const persona = personaMeta[resolvedPersona];
  const message = `${persona.share} 适合我的开始方式：${persona.solution} ${officialLinks.appIntro}`;

  if (navigator.share) {
    try {
      await navigator.share({
        title: "你的运动卡点测试",
        text: message
      });
      return;
    } catch (error) {
      if (error && error.name === "AbortError") {
        return;
      }
    }
  }

  try {
    await navigator.clipboard.writeText(message);
    showToast("结果文案已复制，可以直接发给朋友。");
  } catch (_error) {
    showToast("当前环境不支持直接分享，可在课堂演示里接入海报或分享链路。");
  }
}

function handleAction(action) {
  if (action === "start") {
    goToScreen(1);
    return;
  }

  if (action === "solution") {
    goToScreen(brandScreenIndex);
    return;
  }

  if (action === "restart") {
    resetQuiz();
    showToast("题库已重新抽取 4 道题，可以重新测试。");
    return;
  }

  if (action === "launch") {
    window.open(officialLinks.appIntro, "_blank", "noopener,noreferrer");
    showToast("正在打开 Keep 官方 App 介绍页。");
    return;
  }

  if (action === "share") {
    shareResult();
  }
}

document.addEventListener("click", (event) => {
  const option = event.target.closest(".option-card");
  if (option) {
    handleAnswerSelection(option);
    return;
  }

  const actionButton = event.target.closest("[data-action]");
  if (actionButton) {
    handleAction(actionButton.dataset.action);
  }
});

navBack.addEventListener("click", () => {
  if (currentScreen === 0) {
    return;
  }

  goToScreen(currentScreen - 1);
  restoreSelections();
});

document.addEventListener(
  "touchstart",
  (event) => {
    touchStartY = event.changedTouches[0].clientY;
  },
  { passive: true }
);

document.addEventListener(
  "touchend",
  (event) => {
    touchEndY = event.changedTouches[0].clientY;
    const deltaY = touchEndY - touchStartY;

    if (deltaY < -64 && currentScreen === 0) {
      goToScreen(1);
      return;
    }

    if (deltaY < -64 && currentScreen === resultScreenIndex) {
      goToScreen(brandScreenIndex);
      return;
    }

    if (deltaY > 64 && currentScreen > 0) {
      goToScreen(currentScreen - 1);
      restoreSelections();
    }
  },
  { passive: true }
);

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp" && currentScreen > 0) {
    event.preventDefault();
    goToScreen(currentScreen - 1);
    restoreSelections();
  }

  if ((event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") && currentScreen === 0) {
    event.preventDefault();
    goToScreen(1);
  }

  if ((event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") && currentScreen === resultScreenIndex) {
    event.preventDefault();
    goToScreen(brandScreenIndex);
  }
});

function finishLoading() {
  if (loadingFinished) {
    return;
  }

  loadingFinished = true;
  loadingBar.style.width = "100%";
  loadingText.textContent = "演示素材准备完成。";
  window.setTimeout(() => {
    loadingScreen.classList.add("is-hidden");
  }, 240);
}

function preloadPresentationAssets() {
  const assets = [
    "https://staticweb.keepcdn.com/staticShow/images/newhome/keep_logo-8479674405.png",
    "https://staticweb.keepcdn.com/staticShow/images/newhome/pic_banner_logo-fa842e9c43.png",
    "https://staticweb.keepcdn.com/staticShow/images/appintro/android_tv1-05a4505b4b.png",
    "https://ir.keep.com/images/about_img_en.jpg",
    "https://staticweb.keepcdn.com/staticShow/images/wechat-qr-429ecdac26.jpg"
  ];

  let completed = 0;
  const total = assets.length;
  const minReadyTimer = window.setTimeout(finishLoading, 2600);

  const updateProgress = () => {
    completed += 1;
    const ratio = Math.min(completed / total, 1);
    loadingBar.style.width = `${Math.round(ratio * 100)}%`;
    loadingText.textContent = ratio >= 1
      ? "演示素材准备完成。"
      : `正在加载官方素材与演示界面... ${Math.round(ratio * 100)}%`;

    if (completed === total) {
      clearTimeout(minReadyTimer);
      finishLoading();
    }
  };

  assets.forEach((src) => {
    const image = new Image();
    image.onload = updateProgress;
    image.onerror = updateProgress;
    image.src = src;
  });
}

createScoreList();
resetQuiz();
preloadPresentationAssets();
