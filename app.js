const dictionary = [
  {
    word: "مهربانی",
    category: "احساس",
    meaning: "نرمی و محبت در رفتار با دیگران؛ نیک‌خواهی.",
    example: "مهربانی، جهان را جای بهتری می‌سازد.",
  },
  {
    word: "پگاه",
    category: "طبیعت",
    meaning: "آغاز صبح؛ زمانی که نخستین روشنایی روز پدیدار می‌شود.",
    example: "پگاه از خانه بیرون شدیم.",
  },
  {
    word: "آرامش",
    category: "احساس",
    meaning: "آسودگی خاطر و نبود تشویش و نگرانی.",
    example: "در سکوت کتاب‌خواندن، آرامش پیدا می‌کنم.",
  },
  {
    word: "همدلی",
    category: "زندگی",
    meaning: "درک احساس و وضعیت دیگران و شریک‌شدن در تجربهٔ آنان.",
    example: "همدلی، نخستین گام دوستی است.",
  },
  {
    word: "باران",
    category: "طبیعت",
    meaning: "قطره‌های آبی که از ابرها به زمین می‌بارند.",
    example: "باران نرم بهاری کوچه را تازه کرد.",
  },
  {
    word: "آرزو",
    category: "احساس",
    meaning: "خواسته و امیدی که انسان در دل می‌پرورد.",
    example: "آرزویش دیدن یک افغانستان آباد بود.",
  },
  {
    word: "دست‌رخ",
    category: "روزمره",
    meaning: "دستمالی برای پاک‌کردن دست و صورت.",
    example: "دست‌رخ را کنار دست‌شویی گذاشتم.",
  },
  {
    word: "دوستی",
    category: "زندگی",
    meaning: "پیوند صمیمانه و همراه با اعتماد میان آدم‌ها.",
    example: "دوستی با صداقت زنده می‌ماند.",
  },
  {
    word: "چاشت",
    category: "روزمره",
    meaning: "وعدهٔ غذایی میان صبح و شام؛ نان چاشت.",
    example: "امروز چاشت قابلی خوردیم.",
  },
  {
    word: "سپیده",
    category: "طبیعت",
    meaning: "روشنایی کم‌رنگی که پیش از طلوع آفتاب در آسمان دیده می‌شود.",
    example: "سپیده از پشت کوه‌ها پیدا شد.",
  },
  {
    word: "دلتنگی",
    category: "احساس",
    meaning: "احساس اندوه و کمبود در دوری از کسی یا چیزی.",
    example: "گاهی دلتنگی آدم را به گذشته می‌برد.",
  },
  {
    word: "همسایه",
    category: "زندگی",
    meaning: "کسی که خانه‌اش در نزدیکی خانهٔ دیگری باشد.",
    example: "همسایهٔ ما همیشه با لبخند سلام می‌کند.",
  },
];

const searchInput = document.querySelector("#searchInput");
const clearButton = document.querySelector("#clearSearch");
const wordGrid = document.querySelector("#wordGrid");
const resultCount = document.querySelector("#resultCount");
const totalWords = document.querySelector("#totalWords");
const filters = document.querySelector("#categoryFilters");
let activeCategory = "همه";

const normalize = (value) =>
  value
    .toLocaleLowerCase("fa")
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u200c/g, " ")
    .trim();

function renderWords() {
  const query = normalize(searchInput.value);
  document.body.classList.toggle("search-active", query.length > 0);
  const visibleWords = dictionary.filter((item) => {
    const categoryMatch =
      activeCategory === "همه" || item.category === activeCategory;
    const searchable = normalize(
      [item.word, item.meaning, item.example, item.category].join(" "),
    );
    return categoryMatch && (!query || searchable.includes(query));
  });

  resultCount.innerHTML = `${visibleWords.length} واژه <span>یافت شد</span>`;
  totalWords.textContent = dictionary.length;
  clearButton.classList.toggle("visible", searchInput.value.length > 0);

  if (!visibleWords.length) {
    wordGrid.innerHTML =
      '<div class="empty-state">واژه‌ای پیدا نشد؛ شکل دیگری از آن را جست‌وجو کن.</div>';
    return;
  }

  wordGrid.innerHTML = visibleWords
    .map(
      (item, index) => `
    <article class="word-card" style="animation-delay:${Math.min(index * 45, 270)}ms">
      <div class="word-card-head">
        <h3 class="word-name">${item.word}</h3>
        <span class="category-tag">${item.category}</span>
      </div>
      <p class="word-meaning">${item.meaning}</p>
      <div class="word-example"><b>نمونه</b> «${item.example}»</div>
    </article>
  `,
    )
    .join("");
}

searchInput.addEventListener("input", renderWords);
clearButton.addEventListener("click", () => {
  searchInput.value = "";
  activeCategory = "همه";
  filters
    .querySelectorAll(".filter-chip")
    .forEach((button) =>
      button.classList.toggle("active", button.dataset.category === "همه"),
    );
  renderWords();
  searchInput.focus();
});

filters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  filters
    .querySelectorAll(".filter-chip")
    .forEach((chip) => chip.classList.toggle("active", chip === button));
  renderWords();
});

document.addEventListener("keydown", (event) => {
  if (
    event.key === "/" &&
    !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)
  ) {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape" && document.activeElement === searchInput) {
    searchInput.value = "";
    activeCategory = "همه";
    filters
      .querySelectorAll(".filter-chip")
      .forEach((button) =>
        button.classList.toggle("active", button.dataset.category === "همه"),
      );
    renderWords();
  }
});

renderWords();
