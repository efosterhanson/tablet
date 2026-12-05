// Files needed by every possible study condition, including optional retry trials.
self.STUDY_CACHE_NAME = "jspsych-offline-v11";

self.STUDY_VIDEO_FILES = [
  "Ready.png", "YES.png", "NO.png", "age.m4v", "hello2.mp4",
  "play_for_real.mp4", "mem_intro.mp4", "thanksforplaying_audio.mp4", "warmup_end.mp4",
  "warmup_trial_correct_audio.mp3",

  // Background Knowledge
  "kind_sarca_A.mp4", "eco_sarca_A.mp4",
  "kind_sarca_B.mp4", "eco_sarca_B.mp4",
  "kind_sarca_grass.mp4", "eco_sarca_grass.mp4",
  ...["kangaroo", "tree"].flatMap((pair) => [
    `kind_glorp_${pair}.mp4`,
  ]),
  "eco_squirrel_tree.mp4", "eco_squirrel_kangroo.mp4",
  "kind_tree_ant.mp4", "kind_tree_human.mp4",
  "eco_tree_ant.mp4", "eco_tree_human.mp4",

  // Nature Connection Index
  "NCI_intro.mp4",
  ...[1, 2, 3, 4, 5, 6].map((number) => `NCI_Q${number}.png`),
  ...[1, 2, 3, 4].map((number) => `NCI_C${number}.png`),

  ...[1, 2].flatMap((v) => [
    `warmup_v${v}.mp4`, `warmup_redo_v${v}.mp4`,
    `ind_sarca_A_v${v}.m4v`,
    `ind_sarca_B_v${v}.m4v`,
    `glorp_v${v}.mp4`, `blap_v${v}.m4v`,
    `closenesstonature_affect_v${v}.m4v`,
    `practice_warmup_v${v}.mp4`,
    `practice_birds_fly_v${v}.m4v`,
    `practice_birds_fly_feedback_v${v}.mp4`,
    `practice_animals_lay_eggs_v${v}.m4v`,
    `practice_animals_lay_eggs_feedback_v${v}.mp4`,
    `practice_bird_car_v${v}.m4v`,
    `practice_bird_car_feedback_v${v}.mp4`,
    ...["tree_protect", "tree_important", "bug_protect", "bug_important"]
      .map((name) => `mor_${name}_v${v}.m4v`),
    `exp_time_v${v}.m4v`, `exp_books_shows_v${v}.m4v`, `area_v${v}.mp4`,
  ]),
].map((name) => `Tablet_Study1_Videos/${name}`);

self.STUDY_LOCAL_FILES = [
  "./", "index.html", "admin/", "admin/index.html", "manifest.json",
  "experiment.js", "admin/admin.js", "offline-assets.js",
  "icon-192.png", "icon-512.png", ...self.STUDY_VIDEO_FILES,
];

// Match the URLs actually loaded by index.html and admin/index.html.
self.STUDY_CDN_FILES = [
  "https://unpkg.com/jspsych@8.3.0/css/jspsych.css",
  "https://unpkg.com/jspsych@8.3.0/dist/index.browser.min.js",
  "https://unpkg.com/@jspsych/offline-storage@0.4.0/dist/index.browser.js",
  "https://unpkg.com/@jspsych/plugin-video-button-response@2.1.0/dist/index.browser.min.js",
  "https://unpkg.com/@jspsych-contrib/plugin-video-hotspots@1.1.0/dist/index.browser.min.js",
  "https://unpkg.com/jspsych@8",
  "https://unpkg.com/@jspsych/offline-storage@0.4.0",
];
