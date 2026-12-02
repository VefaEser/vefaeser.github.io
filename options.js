/* options.js — Film Keşif Motoru frontend merkezi seçenekleri.
 * Kaynak: 02.12.2026 tarihli kaynak ZIP'i.
 * Bu dosya ayarları tanımlar. Mevcut frontend dosyalarının bu nesneyi
 * kullanması için ayrıca entegrasyon gerekir. İlk değerler mevcut HTML/JS
 * davranışını korur. Film yılı aralığı kesin olarak 1870–2070'tir.
 * Büyük taxonomy/sözlük listeleri burada kopyalanmaz; mevcut modüller sahip.
 */
(function (global) {
  "use strict";

  const OPTIONS = {
    meta: {
      configVersion: 1,
      defaultsPreserveCurrentBehavior: true,
      sourceSnapshot: "2026-12-02",
    },

    api: {
      environment: "test",
      baseUrl: "https://film-proxy-test.vercel.app",
      credentials: "include",
      environmentBaseUrls: {
        test: "https://film-proxy-test.vercel.app",
        production: "https://film-proxy.vercel.app",
      },
    },

    search: {
      targetCount: 10,
      maxPage: 500,
      maxIterations: 5,
      batchTimeoutMs: 30000,
      defaultSort: "tmdb_vote_average_desc",
      sortStrategies: ["tmdb_vote_average_desc"],
      scanCacheFirstDefault: true,
      candidateOrder: "descending_vote_average",
      matchingTargetPerBatch: 10,
    },

    filters: {
      numeric: {
        imdbMin: { min: 0, max: 10, step: 0.1, value: 0 },
        imdbMax: { min: 0, max: 10, step: 0.1, value: 10 },
        imdbVotesMin: { min: 0, max: null, step: 10, value: null, placeholder: "100" },
        tmdbVotesMin: { min: 0, max: null, step: 100, value: 0 },
        tmdbMin: { min: 0, max: 10, step: 0.1, value: 0 },
        tmdbMax: { min: 0, max: 10, step: 0.1, value: 10 },
        yearMin: { min: 1870, max: 2070, step: 1, value: null, placeholder: "1870" },
        yearMax: { min: 1870, max: 2070, step: 1, value: null, placeholder: "2070" },
        runtimeMin: { min: 0, max: null, step: 1, value: null, placeholder: "0" },
        runtimeMax: { min: 0, max: null, step: 1, value: null, placeholder: "—" },
        metascoreMin: { min: 0, max: 100, step: 1, value: null, placeholder: "0" },
        metascoreMax: { min: 0, max: 100, step: 1, value: null, placeholder: "100" },
        revenueMin: { min: 0, max: null, step: 100000, value: null, placeholder: "0" },
        revenueMax: { min: 0, max: null, step: 100000, value: null, placeholder: "—" },
        budgetMin: { min: 0, max: null, step: 100000, value: null, placeholder: "0" },
        budgetMax: { min: 0, max: null, step: 100000, value: null, placeholder: "—" },
        locationMin: { min: 0, max: null, step: 1, value: null, placeholder: "0" },
        locationMax: { min: 0, max: null, step: 1, value: null, placeholder: "—" },
        charMainMin: { min: 0, max: null, step: 1, value: null },
        charMainMax: { min: 0, max: null, step: 1, value: null },
        charSuppMin: { min: 0, max: null, step: 1, value: null },
        charSuppMax: { min: 0, max: null, step: 1, value: null },
        charExtraMin: { min: 0, max: null, step: 1, value: null },
        charExtraMax: { min: 0, max: null, step: 1, value: null },
      },

      ratios: {
        dayRatio: { min: 0, max: 100, step: 1, value: 50, enabledByDefault: false, enableControlId: "enableLight" },
        outdoorRatio: { min: 0, max: 100, step: 1, value: 50, enabledByDefault: false, enableControlId: "enablePlace" },
        dialogueDensity: { min: 0, max: 100, step: 1, value: 50, enabledByDefault: false, enableControlId: "enableDialogue" },
      },

      multiselect: {
        selectionStates: ["neutral", "include", "exclude"],
        conflictControlClass: "ms-conflict",
        includeConflictsDefault: false,
        searchInputMaxLength: 100,
        dynamicSearchMinChars: 1,
        dynamicSearchDebounceMs: 300,
        dynamicSearchTimeoutMs: 8000,
        dynamicSearchResultLimit: 12,
        dynamicSearchFields: ["director", "writers", "cast", "company", "keywords"],
        fields: [
          "genres", "subgenres", "tropes", "themes", "original_language",
          "production_countries", "director", "writers", "cast", "company",
          "keywords", "award", "award_nom", "rated", "watch_providers",
          "story_locations", "filming_locations", "story_period",
          "story_geography", "season", "character_traits", "aspect_ratio",
          "narrative_style", "narrative_pace", "production_category",
          "cinema_approach", "technical_style", "sound", "reality",
          "story_dimensions", "color_style",
        ],
        extraFields: ["sex_details"],
        languageOnlyOriginalDefault: false,
      },

      profileDataFields: [
        "adult", "original_work", "related_films", "related_films_detail",
        "location_mode", "location_count", "night_ratio", "indoor_ratio",
        "day_ratio", "dialogue_density", "color_ratio",
        "dialogue_density_subtitle", "family_content",
      ],
      defaults: {
        includeUnknown: false,
        excludeWatched: true,
        excludeWant: true,
        excludeWont: true,
        useAI: true,
        useWebResearch: true,
        scanCacheFirst: true,
      },
    },

    familyGuide: {
      intensityOptions: [
        ["none", "Hiç yok"],
        ["few", "Bir veya birkaç sahnede var"],
        ["side", "Yan konu (yoğun)"],
        ["main", "Ana konu (çok yoğun)"],
      ],
      approachOptions: [
        ["bad", "Kötü gösteriyor"],
        ["neutral", "Tarafsız kalıyor"],
        ["legit", "Meşrulaştırıyor"],
      ],
      propagandaTypes: ["lifestyle", "religious", "political", "ideological", "advertising"],
      freeTextMaxChars: 100,
    },

    controls: {
      searchQuery: { maxLength: 100 },
      multiselectSearch: { maxLength: 100 },
      streamingCustom: { maxLength: 500, rows: 2 },
      aiInstruction: { maxLength: 300, rows: 3 },
      includeUnknown: { checked: false },
      excludeWatched: { checked: true },
      excludeWant: { checked: true },
      excludeWont: { checked: true },
      useAI: { checked: true },
      useWebResearch: { checked: true },
      scanCacheFirst: { checked: true },
    },

    lists: {
      csvInputs: ["csvWatched1", "csvWatched2", "csvWatched3"],
      csvAccept: ".csv,text/csv",
      csvListTypes: ["watched", "want", "wont"],
      streamingCustomMaxChars: 500,
    },

    ai: {
      instructionMaxChars: 300,
      useAIDefault: true,
      useWebResearchDefault: true,
      scanCacheFirstDefault: true,
    },

    pagination: {
      defaultPageSize: 10,
      allowedPageSizes: [10, 20, 30, 50, 100],
      minPageSize: 10,
      maxPageSize: 100,
      pageSizeStep: 10,
    },

    ui: {
      searchQueryMaxChars: 100,
      multiSelectSearchMaxChars: 100,
      batchTimeoutMs: 30000,
      paletteCacheTtlMs: 30 * 60 * 1000,
      paletteMaxItems: 5,
      resultGalleryMaxImages: 20,
      resultArrayDisplayThreshold: 5,
      resultTextPreviewMaxChars: 120,
      resultObjectPreviewMaxChars: 40,
      notification: {
        successMs: 1800,
        errorMs: 4000,
        autoCloseMs: 8000,
      },
    },

    media: {
      posterPreferredMaxBytes: 20 * 1024,
      posterImageSize: "w342",
      profileImageSize: "w185",
    },
  };

  function deepFreeze(value) {
    if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
    Object.freeze(value);
    Object.keys(value).forEach(function (key) { deepFreeze(value[key]); });
    return value;
  }

  global.FILM_OPTIONS = deepFreeze(OPTIONS);

  // HTML input sınırları ve varsayılanları tek kaynaktan uygulanır.
  function applyNumericControls() {
    Object.entries(OPTIONS.filters.numeric).forEach(function ([id, config]) {
      const el = document.getElementById(id);
      if (!el) return;
      if (config.min != null) el.min = String(config.min);
      if (config.max != null) el.max = String(config.max);
      if (config.step != null) el.step = String(config.step);
      if (config.placeholder != null) el.placeholder = String(config.placeholder);
      if (config.value != null && el.value === "") el.value = String(config.value);
    });
    Object.entries(OPTIONS.filters.ratios).forEach(function ([id, config]) {
      const el = document.getElementById(id);
      if (!el) return;
      if (config.min != null) el.min = String(config.min);
      if (config.max != null) el.max = String(config.max);
      if (config.step != null) el.step = String(config.step);
    });
    const query = document.getElementById("searchQuery");
    if (query) query.maxLength = OPTIONS.controls.searchQuery.maxLength;
    const ai = document.getElementById("aiInstruction");
    if (ai) ai.maxLength = OPTIONS.controls.aiInstruction.maxLength;
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyNumericControls, { once: true });
  } else {
    applyNumericControls();
  }
})(window);
