(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../tmp/pf-build-phaser-shim-oBl7ls/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-oBl7ls/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser8 = __toESM(require_phaser_global_shim());

  // src/data/cities.ts
  var START_LOCATION = {
    id: "long_island",
    name: "Long Island, NY",
    nx: 0.286,
    ny: 0.375
  };
  var CITY_OF_LEGENDS = {
    id: "city_of_legends",
    name: "The City of Legends",
    regionName: "Himalayan Mountains",
    nx: 0.785,
    ny: 0.472
  };
  var CITIES = [
    {
      id: "greenland",
      cityName: "Frostspire Haven",
      regionName: "Greenland",
      guardianName: "Yuki Yeti",
      guardianTitle: "Snow Yeti & Frost Giant Guardian",
      guardianScaleBoost: 0.96,
      greeting: "Brrr-illiant to meet you, Ellie! Welcome to Frostspire Haven! Five winter treasures got tucked away in our bustling snowy market. Pick an item on the right and search closely!",
      themeColor: 7657727,
      accentHex: "#38bdf8",
      mapNx: 0.382,
      mapNy: 0.148,
      lockNx: 0.422,
      lockNy: 0.255,
      bgKey: "bg_greenland",
      bgPath: "assets/backgrounds/city_greenland.png",
      guardianKey: "guardian_greenland",
      guardianPath: "assets/sprites/guardian_greenland.png",
      keySpriteKey: "key_greenland",
      keyPath: "assets/sprites/key_greenland.png",
      itemsSheetKey: "items_greenland",
      itemsSheetPath: "assets/sprites/items_greenland_4x2.png",
      townSheetKey: "town_greenland",
      townSheetPath: "assets/sprites/town_greenland_4x2.png",
      townSheetFrameSize: 512,
      photoKey: "photo_greenland",
      photoPath: "assets/scrapbook/photo_greenland.jpg",
      scrapbookCaption: "Cocoa & snowflake giggles with Yuki Yeti!",
      scrapbookMemory: "Shared warm mugs of cocoa and watched the aurora ribbons dance over Frostspire Haven with Yuki Yeti!",
      instrumentLabel: "Ice Bells",
      items: [
        { frame: 0, name: "Knit Mitten", nx: 0.125, ny: 0.445, scale: 0.056, angle: -28, tint: 14218239, alpha: 1, behindProp: true },
        { frame: 1, name: "Snowglobe", nx: 0.625, ny: 0.505, scale: 0.054, angle: 8, tint: 14742270, alpha: 1 },
        { frame: 2, name: "Pink Skate", nx: 0.335, ny: 0.785, scale: 0.056, angle: -22, tint: 14870768, alpha: 1 },
        { frame: 3, name: "Cocoa Mug", nx: 0.805, ny: 0.655, scale: 0.053, angle: 12, tint: 15857145, alpha: 1, behindProp: true },
        { frame: 4, name: "Ice Compass", nx: 0.745, ny: 0.245, scale: 0.053, angle: 34, tint: 13630206, alpha: 1 }
      ],
      props: [
        { frame: 4, nx: 0.19, ny: 0.68, scale: 1.05 },
        { frame: 5, nx: 0.83, ny: 0.68, scale: 0.85 },
        { frame: 6, nx: 0.1, ny: 0.48, scale: 1 },
        { frame: 7, nx: 0.78, ny: 0.84, scale: 1, flipX: true },
        { frame: 4, nx: 0.47, ny: 0.49, scale: 0.92, flipX: true },
        { frame: 5, nx: 0.26, ny: 0.54, scale: 0.8 },
        { frame: 6, nx: 0.93, ny: 0.73, scale: 1.05 },
        { frame: 7, nx: 0.15, ny: 0.86, scale: 0.95 },
        { frame: 5, nx: 0.65, ny: 0.62, scale: 0.74 },
        { frame: 6, nx: 0.57, ny: 0.36, scale: 0.76 }
      ],
      citizens: [
        { frame: 0, behavior: "vendor", path: [{ nx: 0.21, ny: 0.71 }], scale: 0.92 },
        { frame: 1, behavior: "stroll", path: [{ nx: 0.24, ny: 0.82 }, { nx: 0.42, ny: 0.74 }, { nx: 0.6, ny: 0.8 }], speed: 0.036, scale: 0.95 },
        { frame: 2, behavior: "chat", path: [{ nx: 0.69, ny: 0.62 }], scale: 0.88, flipX: true },
        { frame: 3, behavior: "stroll", path: [{ nx: 0.37, ny: 0.55 }, { nx: 0.54, ny: 0.49 }, { nx: 0.45, ny: 0.6 }], speed: 0.032, scale: 0.82 },
        { frame: 0, behavior: "chat", path: [{ nx: 0.73, ny: 0.62 }], scale: 0.88 },
        { frame: 1, behavior: "stroll", path: [{ nx: 0.16, ny: 0.56 }, { nx: 0.31, ny: 0.61 }], speed: 0.028, scale: 0.85 },
        { frame: 2, behavior: "stroll", path: [{ nx: 0.72, ny: 0.77 }, { nx: 0.88, ny: 0.79 }], speed: 0.03, scale: 0.95 },
        { frame: 3, behavior: "vendor", path: [{ nx: 0.53, ny: 0.75 }], scale: 0.9, flipX: true },
        { frame: 1, behavior: "stroll", path: [{ nx: 0.54, ny: 0.38 }, { nx: 0.7, ny: 0.38 }], speed: 0.026, scale: 0.72 }
      ]
    },
    {
      id: "canada",
      cityName: "Mapleleaf Hollow",
      regionName: "Canada",
      guardianName: "Bramblehorn",
      guardianTitle: "Antlered Forest Spirit",
      guardianScaleBoost: 0.98,
      greeting: "Sweet autumn greetings, Ellie! Welcome to Mapleleaf Hollow! Five woodland treasures tumbled into our bustling treehouse village. Pick an item on the right and look carefully!",
      themeColor: 16747084,
      accentHex: "#fb923c",
      mapNx: 0.228,
      mapNy: 0.245,
      lockNx: 0.422,
      lockNy: 0.365,
      bgKey: "bg_canada",
      bgPath: "assets/backgrounds/city_canada.png",
      guardianKey: "guardian_canada",
      guardianPath: "assets/sprites/guardian_canada.png",
      keySpriteKey: "key_canada",
      keyPath: "assets/sprites/key_canada.png",
      itemsSheetKey: "items_canada",
      itemsSheetPath: "assets/sprites/items_canada_4x2.png",
      townSheetKey: "town_canada",
      townSheetPath: "assets/sprites/town_canada_4x2.png",
      townSheetFrameSize: 512,
      photoKey: "photo_canada",
      photoPath: "assets/scrapbook/photo_canada.jpg",
      scrapbookCaption: "Maple leaf high-fives with Bramblehorn!",
      scrapbookMemory: "Made golden maple pancakes and explored cozy autumn treehouses with sweet Bramblehorn in Mapleleaf Hollow!",
      instrumentLabel: "Maple Marimba",
      items: [
        { frame: 0, name: "Syrup Jar", nx: 0.265, ny: 0.695, scale: 0.053, angle: -16, tint: 16701354, alpha: 1, behindProp: true },
        { frame: 1, name: "Plaid Beanie", nx: 0.145, ny: 0.235, scale: 0.055, angle: 18, tint: 16698058, alpha: 1 },
        { frame: 2, name: "Canoe Paddle", nx: 0.465, ny: 0.485, scale: 0.064, angle: 46, tint: 16639626, alpha: 1 },
        { frame: 3, name: "Pancakes", nx: 0.365, ny: 0.395, scale: 0.052, angle: -6, tint: 16772565, alpha: 1 },
        { frame: 4, name: "Acorn Bell", nx: 0.815, ny: 0.715, scale: 0.052, angle: 22, tint: 16701354, alpha: 1, behindProp: true }
      ],
      props: [
        { frame: 4, nx: 0.14, ny: 0.76, scale: 1 },
        { frame: 5, nx: 0.28, ny: 0.72, scale: 0.88 },
        { frame: 6, nx: 0.84, ny: 0.74, scale: 0.95 },
        { frame: 7, nx: 0.56, ny: 0.86, scale: 0.95 },
        { frame: 4, nx: 0.62, ny: 0.72, scale: 0.88, flipX: true },
        { frame: 5, nx: 0.43, ny: 0.81, scale: 0.92 },
        { frame: 6, nx: 0.1, ny: 0.57, scale: 0.9 },
        { frame: 7, nx: 0.92, ny: 0.61, scale: 0.88, flipX: true },
        { frame: 5, nx: 0.74, ny: 0.84, scale: 0.94, flipX: true },
        { frame: 6, nx: 0.35, ny: 0.52, scale: 0.75 }
      ],
      citizens: [
        { frame: 0, behavior: "vendor", path: [{ nx: 0.17, ny: 0.79 }], scale: 0.92 },
        { frame: 1, behavior: "stroll", path: [{ nx: 0.22, ny: 0.86 }, { nx: 0.48, ny: 0.77 }, { nx: 0.68, ny: 0.84 }], speed: 0.036, scale: 0.96 },
        { frame: 2, behavior: "chat", path: [{ nx: 0.38, ny: 0.64 }], scale: 0.88 },
        { frame: 3, behavior: "chat", path: [{ nx: 0.42, ny: 0.65 }], scale: 0.85, flipX: true },
        { frame: 0, behavior: "stroll", path: [{ nx: 0.56, ny: 0.66 }, { nx: 0.75, ny: 0.68 }], speed: 0.031, scale: 0.88 },
        { frame: 1, behavior: "stroll", path: [{ nx: 0.24, ny: 0.44 }, { nx: 0.42, ny: 0.42 }], speed: 0.028, scale: 0.76 },
        { frame: 2, behavior: "vendor", path: [{ nx: 0.69, ny: 0.64 }], scale: 0.88, flipX: true },
        { frame: 3, behavior: "stroll", path: [{ nx: 0.78, ny: 0.88 }, { nx: 0.91, ny: 0.8 }], speed: 0.033, scale: 0.95 },
        { frame: 2, behavior: "stroll", path: [{ nx: 0.58, ny: 0.28 }, { nx: 0.77, ny: 0.29 }], speed: 0.025, scale: 0.68 }
      ]
    },
    {
      id: "scotland",
      cityName: "Starloch Bay",
      regionName: "Scotland",
      guardianName: "Lochy",
      guardianTitle: "Lake Plesiosaur Guardian",
      guardianScaleBoost: 0.98,
      greeting: "Hullo, Ellie! Splash right into Starloch Bay! Five highland keepsakes hid amidst our busy bridges and tartan stalls. Pick one on the side and keep sharp eyes!",
      themeColor: 3725737,
      accentHex: "#2dd4bf",
      mapNx: 0.492,
      mapNy: 0.285,
      lockNx: 0.422,
      lockNy: 0.475,
      bgKey: "bg_scotland",
      bgPath: "assets/backgrounds/city_scotland.png",
      guardianKey: "guardian_scotland",
      guardianPath: "assets/sprites/guardian_scotland.png",
      keySpriteKey: "key_scotland",
      keyPath: "assets/sprites/key_scotland.png",
      itemsSheetKey: "items_scotland",
      itemsSheetPath: "assets/sprites/items_scotland_4x2.png",
      townSheetKey: "town_scotland",
      townSheetPath: "assets/sprites/town_scotland_4x2.png",
      townSheetFrameSize: 256,
      photoKey: "photo_scotland",
      photoPath: "assets/scrapbook/photo_scotland.jpg",
      scrapbookCaption: "Sunny lochside selfie with Lochy!",
      scrapbookMemory: "Skimmed pebbles across sparkling Starloch Bay while Lochy cheered proudly in his favorite tartan cap!",
      instrumentLabel: "Loch Ocarina",
      items: [
        { frame: 0, name: "Bagpipes", nx: 0.085, ny: 0.735, scale: 0.058, angle: -20, tint: 15324671, alpha: 1, behindProp: true },
        { frame: 1, name: "Heather Bouquet", nx: 0.265, ny: 0.605, scale: 0.056, angle: 24, tint: 14538494, alpha: 1 },
        { frame: 2, name: "Shortbread Tin", nx: 0.705, ny: 0.495, scale: 0.052, angle: -10, tint: 16708551, alpha: 1, behindProp: true },
        { frame: 3, name: "Spyglass", nx: 0.275, ny: 0.395, scale: 0.056, angle: 34, tint: 14742270, alpha: 1 },
        { frame: 4, name: "Loch Brooch", nx: 0.875, ny: 0.795, scale: 0.051, angle: -15, tint: 13433841, alpha: 1 }
      ],
      props: [
        { frame: 4, nx: 0.36, ny: 0.74, scale: 1.05 },
        { frame: 5, nx: 0.11, ny: 0.77, scale: 0.92 },
        { frame: 6, nx: 0.72, ny: 0.52, scale: 0.82 },
        { frame: 7, nx: 0.53, ny: 0.55, scale: 0.88 },
        { frame: 4, nx: 0.72, ny: 0.72, scale: 0.94, flipX: true },
        { frame: 5, nx: 0.61, ny: 0.64, scale: 0.88 },
        { frame: 6, nx: 0.21, ny: 0.86, scale: 1 },
        { frame: 7, nx: 0.91, ny: 0.85, scale: 0.94 },
        { frame: 5, nx: 0.46, ny: 0.46, scale: 0.74 },
        { frame: 6, nx: 0.14, ny: 0.58, scale: 0.86, flipX: true }
      ],
      citizens: [
        { frame: 0, behavior: "stroll", path: [{ nx: 0.25, ny: 0.41 }, { nx: 0.36, ny: 0.5 }, { nx: 0.48, ny: 0.58 }], speed: 0.036, scale: 0.84 },
        { frame: 1, behavior: "stroll", path: [{ nx: 0.32, ny: 0.79 }, { nx: 0.56, ny: 0.69 }, { nx: 0.76, ny: 0.75 }], speed: 0.04, scale: 0.94 },
        { frame: 2, behavior: "vendor", path: [{ nx: 0.39, ny: 0.76 }], scale: 0.95 },
        { frame: 3, behavior: "chat", path: [{ nx: 0.55, ny: 0.63 }], scale: 0.88 },
        { frame: 0, behavior: "chat", path: [{ nx: 0.59, ny: 0.63 }], scale: 0.88, flipX: true },
        { frame: 1, behavior: "stroll", path: [{ nx: 0.55, ny: 0.47 }, { nx: 0.67, ny: 0.38 }], speed: 0.03, scale: 0.74 },
        { frame: 2, behavior: "stroll", path: [{ nx: 0.73, ny: 0.66 }, { nx: 0.89, ny: 0.73 }], speed: 0.034, scale: 0.92 },
        { frame: 3, behavior: "vendor", path: [{ nx: 0.69, ny: 0.74 }], scale: 0.9, flipX: true },
        { frame: 2, behavior: "stroll", path: [{ nx: 0.14, ny: 0.68 }, { nx: 0.29, ny: 0.71 }], speed: 0.028, scale: 0.9 },
        { frame: 1, behavior: "stroll", path: [{ nx: 0.43, ny: 0.64 }, { nx: 0.48, ny: 0.86 }], speed: 0.033, scale: 0.92 }
      ]
    },
    {
      id: "atlantis",
      cityName: "Coralia Spire",
      regionName: "Atlantis",
      guardianName: "Marina",
      guardianTitle: "Coral Mermaid Guardian",
      guardianScaleBoost: 1,
      greeting: "Bubble-hello, Ellie! Welcome beneath the waves to Coralia Spire! Five ocean treasures drifted into our bustling coral bazaar. Select an item and search every reef!",
      themeColor: 16744118,
      accentHex: "#f472b6",
      mapNx: 0.376,
      mapNy: 0.488,
      lockNx: 0.422,
      lockNy: 0.585,
      bgKey: "bg_atlantis",
      bgPath: "assets/backgrounds/city_atlantis.png",
      guardianKey: "guardian_atlantis",
      guardianPath: "assets/sprites/guardian_atlantis.png",
      keySpriteKey: "key_atlantis",
      keyPath: "assets/sprites/key_atlantis.png",
      itemsSheetKey: "items_atlantis",
      itemsSheetPath: "assets/sprites/items_atlantis_4x2.png",
      townSheetKey: "town_atlantis",
      townSheetPath: "assets/sprites/town_atlantis_4x2.png",
      townSheetFrameSize: 512,
      photoKey: "photo_atlantis",
      photoPath: "assets/scrapbook/photo_atlantis.jpg",
      scrapbookCaption: "Bubble-wave smiles with Marina!",
      scrapbookMemory: "Swam past glowing pearl arches and danced among shimmering sea bubbles alongside Marina in Coralia Spire!",
      instrumentLabel: "Pearl Harp",
      items: [
        { frame: 0, name: "Conch Horn", nx: 0.415, ny: 0.495, scale: 0.055, angle: -26, tint: 16502760, alpha: 1 },
        { frame: 1, name: "Star Bottle", nx: 0.145, ny: 0.435, scale: 0.053, angle: 14, tint: 13630206, alpha: 1 },
        { frame: 2, name: "Trident Pin", nx: 0.795, ny: 0.565, scale: 0.058, angle: -32, tint: 10875900, alpha: 1, behindProp: true },
        { frame: 3, name: "Pearl Mirror", nx: 0.455, ny: 0.835, scale: 0.054, angle: 12, tint: 14742270, alpha: 1 },
        { frame: 4, name: "Seahorse Charm", nx: 0.915, ny: 0.685, scale: 0.055, angle: 18, tint: 10090212, alpha: 1, behindProp: true }
      ],
      props: [
        { frame: 4, nx: 0.9, ny: 0.73, scale: 0.96 },
        { frame: 5, nx: 0.52, ny: 0.64, scale: 0.92 },
        { frame: 6, nx: 0.82, ny: 0.59, scale: 0.85 },
        { frame: 7, nx: 0.11, ny: 0.79, scale: 1 },
        { frame: 4, nx: 0.25, ny: 0.85, scale: 0.94, flipX: true },
        { frame: 5, nx: 0.66, ny: 0.78, scale: 0.96, flipX: true },
        { frame: 6, nx: 0.31, ny: 0.61, scale: 0.84 },
        { frame: 7, nx: 0.74, ny: 0.44, scale: 0.82 },
        { frame: 4, nx: 0.58, ny: 0.45, scale: 0.8 },
        { frame: 6, nx: 0.18, ny: 0.66, scale: 0.88, flipX: true }
      ],
      citizens: [
        { frame: 0, behavior: "vendor", path: [{ nx: 0.55, ny: 0.66 }], scale: 0.9 },
        { frame: 1, behavior: "stroll", path: [{ nx: 0.34, ny: 0.68 }, { nx: 0.53, ny: 0.55 }, { nx: 0.72, ny: 0.49 }], speed: 0.034, scale: 0.86 },
        { frame: 2, behavior: "stroll", path: [{ nx: 0.52, ny: 0.81 }, { nx: 0.74, ny: 0.71 }], speed: 0.035, scale: 0.94 },
        { frame: 3, behavior: "vendor", path: [{ nx: 0.64, ny: 0.81 }], scale: 0.94, flipX: true },
        { frame: 0, behavior: "chat", path: [{ nx: 0.4, ny: 0.6 }], scale: 0.86 },
        { frame: 1, behavior: "chat", path: [{ nx: 0.44, ny: 0.6 }], scale: 0.84, flipX: true },
        { frame: 2, behavior: "stroll", path: [{ nx: 0.23, ny: 0.76 }, { nx: 0.38, ny: 0.86 }], speed: 0.031, scale: 0.95 },
        { frame: 3, behavior: "stroll", path: [{ nx: 0.71, ny: 0.36 }, { nx: 0.86, ny: 0.24 }], speed: 0.028, scale: 0.72 },
        { frame: 2, behavior: "stroll", path: [{ nx: 0.58, ny: 0.52 }, { nx: 0.74, ny: 0.62 }], speed: 0.03, scale: 0.86 }
      ]
    },
    {
      id: "machupicchu",
      cityName: "Sunfeather Terrace",
      regionName: "Machu Picchu",
      guardianName: "Inti Condor",
      guardianTitle: "Legendary Andean Condor",
      guardianScaleBoost: 0.94,
      greeting: "Soar high, Ellie! Welcome to Sunfeather Terrace in the clouds! Five radiant mountain relics hid among our bustling terraces and sun temples. Pick an item on the right!",
      themeColor: 16498468,
      accentHex: "#f59e0b",
      mapNx: 0.268,
      mapNy: 0.696,
      lockNx: 0.422,
      lockNy: 0.695,
      bgKey: "bg_machupicchu",
      bgPath: "assets/backgrounds/city_machupicchu.png",
      guardianKey: "guardian_machupicchu",
      guardianPath: "assets/sprites/guardian_machupicchu.png",
      keySpriteKey: "key_machupicchu",
      keyPath: "assets/sprites/key_machupicchu.png",
      itemsSheetKey: "items_machupicchu",
      itemsSheetPath: "assets/sprites/items_machupicchu_4x2.png",
      townSheetKey: "town_machupicchu",
      townSheetPath: "assets/sprites/town_machupicchu_4x2.png",
      townSheetFrameSize: 256,
      photoKey: "photo_machupicchu",
      photoPath: "assets/scrapbook/photo_machupicchu.jpg",
      scrapbookCaption: "Cloud-top cheers with Inti Condor!",
      scrapbookMemory: "Listened to golden panpipes echoing above the misty mountain terraces with proud Inti Condor!",
      instrumentLabel: "Sun Panflute",
      items: [
        { frame: 0, name: "Panpipes", nx: 0.215, ny: 0.715, scale: 0.055, angle: -22, tint: 16639626, alpha: 1, behindProp: true },
        { frame: 1, name: "Rainbow Pouch", nx: 0.585, ny: 0.245, scale: 0.053, angle: 14, tint: 16707722, alpha: 1 },
        { frame: 2, name: "Sun Medallion", nx: 0.835, ny: 0.255, scale: 0.052, angle: 0, tint: 16710083, alpha: 1 },
        { frame: 3, name: "Alpaca Toy", nx: 0.48, ny: 0.6, scale: 0.055, angle: -8, tint: 15531211, alpha: 1, behindProp: true },
        { frame: 4, name: "Condor Quill", nx: 0.775, ny: 0.815, scale: 0.058, angle: 36, tint: 13761253, alpha: 1 }
      ],
      props: [
        { frame: 4, nx: 0.47, ny: 0.79, scale: 1 },
        { frame: 5, nx: 0.23, ny: 0.74, scale: 0.88 },
        { frame: 6, nx: 0.52, ny: 0.62, scale: 0.86 },
        { frame: 7, nx: 0.88, ny: 0.86, scale: 0.98 },
        { frame: 4, nx: 0.68, ny: 0.67, scale: 0.92, flipX: true },
        { frame: 5, nx: 0.36, ny: 0.86, scale: 0.95 },
        { frame: 6, nx: 0.14, ny: 0.86, scale: 0.92 },
        { frame: 7, nx: 0.62, ny: 0.43, scale: 0.82 },
        { frame: 5, nx: 0.76, ny: 0.49, scale: 0.84, flipX: true },
        { frame: 7, nx: 0.1, ny: 0.56, scale: 0.84 }
      ],
      citizens: [
        { frame: 0, behavior: "vendor", path: [{ nx: 0.5, ny: 0.82 }], scale: 0.94 },
        { frame: 1, behavior: "stroll", path: [{ nx: 0.28, ny: 0.81 }, { nx: 0.44, ny: 0.72 }, { nx: 0.62, ny: 0.75 }], speed: 0.034, scale: 0.92 },
        { frame: 2, behavior: "stroll", path: [{ nx: 0.48, ny: 0.38 }, { nx: 0.7, ny: 0.31 }], speed: 0.044, scale: 0.74 },
        { frame: 3, behavior: "vendor", path: [{ nx: 0.65, ny: 0.69 }], scale: 0.9, flipX: true },
        { frame: 0, behavior: "chat", path: [{ nx: 0.54, ny: 0.67 }], scale: 0.86 },
        { frame: 1, behavior: "chat", path: [{ nx: 0.58, ny: 0.67 }], scale: 0.86, flipX: true },
        { frame: 2, behavior: "stroll", path: [{ nx: 0.14, ny: 0.65 }, { nx: 0.31, ny: 0.58 }], speed: 0.038, scale: 0.82 },
        { frame: 3, behavior: "stroll", path: [{ nx: 0.73, ny: 0.54 }, { nx: 0.87, ny: 0.62 }], speed: 0.029, scale: 0.85 },
        { frame: 0, behavior: "stroll", path: [{ nx: 0.6, ny: 0.89 }, { nx: 0.76, ny: 0.89 }], speed: 0.031, scale: 0.96 }
      ]
    },
    {
      id: "turkey",
      cityName: "Prism Cavern",
      regionName: "Turkey",
      guardianName: "Gemmy",
      guardianTitle: "Legendary Crystal Mole",
      guardianScaleBoost: 1,
      greeting: "Dig-a-ding, Ellie! Welcome to Prism Cavern Bazaar! Five sparkly bazaar curiosities hid among our lanterns, carpets, and crystals. Select an item and search closely!",
      themeColor: 12616956,
      accentHex: "#a855f7",
      mapNx: 0.595,
      mapNy: 0.415,
      lockNx: 0.578,
      lockNy: 0.255,
      bgKey: "bg_turkey",
      bgPath: "assets/backgrounds/city_turkey.png",
      guardianKey: "guardian_turkey",
      guardianPath: "assets/sprites/guardian_turkey.png",
      keySpriteKey: "key_turkey",
      keyPath: "assets/sprites/key_turkey.png",
      itemsSheetKey: "items_turkey",
      itemsSheetPath: "assets/sprites/items_turkey_4x2.png",
      townSheetKey: "town_turkey",
      townSheetPath: "assets/sprites/town_turkey_4x2.png",
      townSheetFrameSize: 512,
      photoKey: "photo_turkey",
      photoPath: "assets/scrapbook/photo_turkey.jpg",
      scrapbookCaption: "Sparkly crystal hunt with Gemmy!",
      scrapbookMemory: "Admired glowing mosaic lanterns and glittering amethyst geodes inside Prism Cavern with cheerful Gemmy!",
      instrumentLabel: "Crystal Pizzicato",
      items: [
        { frame: 0, name: "Mosaic Lamp", nx: 0.695, ny: 0.625, scale: 0.055, angle: 0, tint: 16708551, alpha: 1 },
        { frame: 1, name: "Balloon Charm", nx: 0.485, ny: 0.145, scale: 0.051, angle: -10, tint: 15984895, alpha: 1 },
        { frame: 2, name: "Tulip Tea Glass", nx: 0.295, ny: 0.815, scale: 0.051, angle: 8, tint: 16772565, alpha: 1, behindProp: true },
        { frame: 3, name: "Amethyst Geode", nx: 0.105, ny: 0.185, scale: 0.057, angle: -16, tint: 14202110, alpha: 1 },
        { frame: 4, name: "Azure Charm", nx: 0.885, ny: 0.525, scale: 0.049, angle: 18, tint: 14538494, alpha: 1 }
      ],
      props: [
        { frame: 4, nx: 0.16, ny: 0.78, scale: 1.02 },
        { frame: 5, nx: 0.45, ny: 0.69, scale: 0.9 },
        { frame: 6, nx: 0.32, ny: 0.84, scale: 0.92 },
        { frame: 7, nx: 0.88, ny: 0.84, scale: 1 },
        { frame: 4, nx: 0.72, ny: 0.82, scale: 0.98, flipX: true },
        { frame: 5, nx: 0.61, ny: 0.68, scale: 0.86 },
        { frame: 6, nx: 0.54, ny: 0.85, scale: 0.96 },
        { frame: 7, nx: 0.08, ny: 0.86, scale: 0.95 },
        { frame: 6, nx: 0.25, ny: 0.68, scale: 0.82 },
        { frame: 5, nx: 0.82, ny: 0.69, scale: 0.86 }
      ],
      citizens: [
        { frame: 0, behavior: "stroll", path: [{ nx: 0.19, ny: 0.82 }, { nx: 0.46, ny: 0.79 }, { nx: 0.66, ny: 0.83 }], speed: 0.036, scale: 0.94 },
        { frame: 1, behavior: "vendor", path: [{ nx: 0.21, ny: 0.74 }], scale: 0.88 },
        { frame: 2, behavior: "stroll", path: [{ nx: 0.36, ny: 0.71 }, { nx: 0.6, ny: 0.72 }], speed: 0.033, scale: 0.86 },
        { frame: 3, behavior: "vendor", path: [{ nx: 0.75, ny: 0.83 }], scale: 0.94, flipX: true },
        { frame: 0, behavior: "chat", path: [{ nx: 0.42, ny: 0.87 }], scale: 0.96 },
        { frame: 1, behavior: "chat", path: [{ nx: 0.46, ny: 0.87 }], scale: 0.94, flipX: true },
        { frame: 2, behavior: "stroll", path: [{ nx: 0.71, ny: 0.71 }, { nx: 0.88, ny: 0.75 }], speed: 0.03, scale: 0.88 },
        { frame: 3, behavior: "stroll", path: [{ nx: 0.44, ny: 0.48 }, { nx: 0.58, ny: 0.49 }], speed: 0.025, scale: 0.72 },
        { frame: 1, behavior: "stroll", path: [{ nx: 0.11, ny: 0.73 }, { nx: 0.26, ny: 0.73 }], speed: 0.028, scale: 0.86 }
      ]
    },
    {
      id: "northamerica",
      cityName: "Redwood Canopy",
      regionName: "North America",
      guardianName: "Timberfoot",
      guardianTitle: "Forest Sasquatch Guardian",
      guardianScaleBoost: 0.96,
      greeting: "Warm woodland greetings, Ellie! Welcome to Redwood Canopy! Five trail keepsakes tucked themselves among our towering redwoods and market boardwalks. Search carefully!",
      themeColor: 8702998,
      accentHex: "#65a30d",
      mapNx: 0.158,
      mapNy: 0.405,
      lockNx: 0.578,
      lockNy: 0.365,
      bgKey: "bg_northamerica",
      bgPath: "assets/backgrounds/city_northamerica.png",
      guardianKey: "guardian_northamerica",
      guardianPath: "assets/sprites/guardian_northamerica.png",
      keySpriteKey: "key_northamerica",
      keyPath: "assets/sprites/key_northamerica.png",
      itemsSheetKey: "items_northamerica",
      itemsSheetPath: "assets/sprites/items_northamerica_4x2.png",
      townSheetKey: "town_northamerica",
      townSheetPath: "assets/sprites/town_northamerica_4x2.png",
      townSheetFrameSize: 512,
      photoKey: "photo_northamerica",
      photoPath: "assets/scrapbook/photo_northamerica.jpg",
      scrapbookCaption: "Giant redwood hugs with Timberfoot!",
      scrapbookMemory: "Followed firefly lanterns along the giant treehouse boardwalks with gentle guardian Timberfoot!",
      instrumentLabel: "Woodland Horn",
      items: [
        { frame: 0, name: "Firefly Lantern", nx: 0.455, ny: 0.435, scale: 0.053, angle: -8, tint: 16708551, alpha: 1 },
        { frame: 1, name: "Brass Compass", nx: 0.525, ny: 0.825, scale: 0.052, angle: 24, tint: 14285213, alpha: 1, behindProp: true },
        { frame: 2, name: "Pinecone Mug", nx: 0.435, ny: 0.675, scale: 0.051, angle: -10, tint: 16701354, alpha: 1 },
        { frame: 3, name: "Ranger Canteen", nx: 0.185, ny: 0.725, scale: 0.054, angle: 16, tint: 13761253, alpha: 1, behindProp: true },
        { frame: 4, name: "Amber Pendant", nx: 0.695, ny: 0.315, scale: 0.051, angle: -18, tint: 16707722, alpha: 1 }
      ],
      props: [
        { frame: 4, nx: 0.29, ny: 0.79, scale: 0.98 },
        { frame: 5, nx: 0.57, ny: 0.87, scale: 0.94 },
        { frame: 6, nx: 0.79, ny: 0.82, scale: 0.96 },
        { frame: 7, nx: 0.16, ny: 0.75, scale: 0.92 },
        { frame: 4, nx: 0.63, ny: 0.73, scale: 0.9, flipX: true },
        { frame: 5, nx: 0.39, ny: 0.88, scale: 0.95, flipX: true },
        { frame: 6, nx: 0.48, ny: 0.75, scale: 0.88 },
        { frame: 7, nx: 0.91, ny: 0.76, scale: 0.94 },
        { frame: 5, nx: 0.72, ny: 0.65, scale: 0.82 },
        { frame: 7, nx: 0.24, ny: 0.56, scale: 0.78 }
      ],
      citizens: [
        { frame: 0, behavior: "stroll", path: [{ nx: 0.21, ny: 0.82 }, { nx: 0.45, ny: 0.78 }, { nx: 0.7, ny: 0.82 }], speed: 0.034, scale: 0.94 },
        { frame: 1, behavior: "stroll", path: [{ nx: 0.32, ny: 0.53 }, { nx: 0.54, ny: 0.56 }, { nx: 0.68, ny: 0.52 }], speed: 0.036, scale: 0.82 },
        { frame: 2, behavior: "vendor", path: [{ nx: 0.32, ny: 0.81 }], scale: 0.92 },
        { frame: 3, behavior: "chat", path: [{ nx: 0.51, ny: 0.75 }], scale: 0.88 },
        { frame: 0, behavior: "chat", path: [{ nx: 0.55, ny: 0.75 }], scale: 0.88, flipX: true },
        { frame: 1, behavior: "stroll", path: [{ nx: 0.72, ny: 0.88 }, { nx: 0.9, ny: 0.81 }], speed: 0.033, scale: 0.95 },
        { frame: 2, behavior: "stroll", path: [{ nx: 0.44, ny: 0.29 }, { nx: 0.64, ny: 0.29 }], speed: 0.026, scale: 0.68 },
        { frame: 3, behavior: "vendor", path: [{ nx: 0.66, ny: 0.74 }], scale: 0.88, flipX: true },
        { frame: 1, behavior: "stroll", path: [{ nx: 0.14, ny: 0.63 }, { nx: 0.32, ny: 0.68 }], speed: 0.029, scale: 0.86 }
      ]
    },
    {
      id: "china",
      cityName: "Jade Citadel",
      regionName: "China",
      guardianName: "Jade Whiskers",
      guardianTitle: "Lucky Jade Dragon",
      guardianScaleBoost: 1,
      greeting: "Lucky stars shine on you, Ellie! Welcome to Jade Citadel! Five festival treasures slipped into our bustling canal lantern market. Pick one on the right and look closely!",
      themeColor: 2278750,
      accentHex: "#10b981",
      mapNx: 0.888,
      mapNy: 0.425,
      lockNx: 0.578,
      lockNy: 0.475,
      bgKey: "bg_china",
      bgPath: "assets/backgrounds/city_china.png",
      guardianKey: "guardian_china",
      guardianPath: "assets/sprites/guardian_china.png",
      keySpriteKey: "key_china",
      keyPath: "assets/sprites/key_china.png",
      itemsSheetKey: "items_china",
      itemsSheetPath: "assets/sprites/items_china_4x2.png",
      townSheetKey: "town_china",
      townSheetPath: "assets/sprites/town_china_4x2.png",
      townSheetFrameSize: 512,
      photoKey: "photo_china",
      photoPath: "assets/scrapbook/photo_china.jpg",
      scrapbookCaption: "Lantern festival wishes with Jade Whiskers!",
      scrapbookMemory: "Floated lucky blossom lanterns beside the jade canal bridges with friendly dragon Jade Whiskers!",
      instrumentLabel: "Jade Guzheng",
      items: [
        { frame: 0, name: "Blossom Fan", nx: 0.765, ny: 0.705, scale: 0.055, angle: -24, tint: 16574451, alpha: 1 },
        { frame: 1, name: "Bamboo Teapot", nx: 0.315, ny: 0.685, scale: 0.051, angle: 8, tint: 14742270, alpha: 1, behindProp: true },
        { frame: 2, name: "Silk Lantern", nx: 0.575, ny: 0.285, scale: 0.054, angle: 0, tint: 16698058, alpha: 1 },
        { frame: 3, name: "Jade Medallion", nx: 0.265, ny: 0.345, scale: 0.051, angle: 16, tint: 11006928, alpha: 1 },
        { frame: 4, name: "Ink Brush Set", nx: 0.625, ny: 0.855, scale: 0.055, angle: -18, tint: 14870768, alpha: 1, behindProp: true }
      ],
      props: [
        { frame: 4, nx: 0.33, ny: 0.72, scale: 0.96 },
        { frame: 5, nx: 0.14, ny: 0.77, scale: 0.98 },
        { frame: 6, nx: 0.64, ny: 0.88, scale: 0.92 },
        { frame: 7, nx: 0.45, ny: 0.68, scale: 0.92 },
        { frame: 4, nx: 0.79, ny: 0.35, scale: 0.82, flipX: true },
        { frame: 5, nx: 0.88, ny: 0.84, scale: 0.98, flipX: true },
        { frame: 6, nx: 0.24, ny: 0.85, scale: 0.94 },
        { frame: 7, nx: 0.56, ny: 0.56, scale: 0.84 },
        { frame: 5, nx: 0.42, ny: 0.44, scale: 0.8 },
        { frame: 6, nx: 0.84, ny: 0.56, scale: 0.86, flipX: true }
      ],
      citizens: [
        { frame: 0, behavior: "vendor", path: [{ nx: 0.36, ny: 0.75 }], scale: 0.92 },
        { frame: 1, behavior: "stroll", path: [{ nx: 0.4, ny: 0.8 }, { nx: 0.52, ny: 0.72 }, { nx: 0.65, ny: 0.65 }], speed: 0.035, scale: 0.9 },
        { frame: 2, behavior: "stroll", path: [{ nx: 0.46, ny: 0.48 }, { nx: 0.6, ny: 0.38 }, { nx: 0.72, ny: 0.29 }], speed: 0.032, scale: 0.76 },
        { frame: 3, behavior: "chat", path: [{ nx: 0.2, ny: 0.79 }], scale: 0.94 },
        { frame: 0, behavior: "chat", path: [{ nx: 0.24, ny: 0.79 }], scale: 0.94, flipX: true },
        { frame: 1, behavior: "stroll", path: [{ nx: 0.16, ny: 0.66 }, { nx: 0.52, ny: 0.44 }], speed: 0.034, scale: 0.82 },
        { frame: 2, behavior: "vendor", path: [{ nx: 0.81, ny: 0.37 }], scale: 0.82, flipX: true },
        { frame: 3, behavior: "stroll", path: [{ nx: 0.72, ny: 0.88 }, { nx: 0.86, ny: 0.78 }], speed: 0.033, scale: 0.95 },
        { frame: 1, behavior: "stroll", path: [{ nx: 0.48, ny: 0.88 }, { nx: 0.6, ny: 0.82 }], speed: 0.029, scale: 0.94 },
        { frame: 2, behavior: "stroll", path: [{ nx: 0.44, ny: 0.29 }, { nx: 0.62, ny: 0.21 }], speed: 0.027, scale: 0.72 }
      ]
    },
    {
      id: "africa",
      cityName: "Sunpetal Oasis",
      regionName: "Sub-Saharan Africa",
      guardianName: "Zuri Petalwing",
      guardianTitle: "Fairy Princess Guardian",
      guardianScaleBoost: 1,
      greeting: "Flutter-sparkle, Ellie! Welcome to Sunpetal Oasis! Five colorful market keepsakes tucked among our vibrant oasis stalls and hibiscus blooms. Pick an item on the right!",
      themeColor: 16007006,
      accentHex: "#fb7185",
      mapNx: 0.575,
      mapNy: 0.635,
      lockNx: 0.578,
      lockNy: 0.585,
      bgKey: "bg_africa",
      bgPath: "assets/backgrounds/city_africa.png",
      guardianKey: "guardian_africa",
      guardianPath: "assets/sprites/guardian_africa.png",
      keySpriteKey: "key_africa",
      keyPath: "assets/sprites/key_africa.png",
      itemsSheetKey: "items_africa",
      itemsSheetPath: "assets/sprites/items_africa_4x2.png",
      townSheetKey: "town_africa",
      townSheetPath: "assets/sprites/town_africa_4x2.png",
      townSheetFrameSize: 256,
      photoKey: "photo_africa",
      photoPath: "assets/scrapbook/photo_africa.jpg",
      scrapbookCaption: "Hibiscus blooms & sparkles with Zuri!",
      scrapbookMemory: "Twirled through sunny flower gardens and colorful oasis market stalls with radiant Zuri Petalwing!",
      instrumentLabel: "Petal Bell Pad",
      items: [
        { frame: 0, name: "Beaded Drum", nx: 0.245, ny: 0.695, scale: 0.055, angle: -14, tint: 16639626, alpha: 1, behindProp: true },
        { frame: 1, name: "Sun Basket", nx: 0.725, ny: 0.775, scale: 0.053, angle: 12, tint: 16707722, alpha: 1, behindProp: true },
        { frame: 2, name: "Hibiscus Comb", nx: 0.515, ny: 0.325, scale: 0.053, angle: -22, tint: 16698835, alpha: 1 },
        { frame: 3, name: "Painted Gourd", nx: 0.775, ny: 0.315, scale: 0.053, angle: 8, tint: 16772565, alpha: 1 },
        { frame: 4, name: "Wing Hairpin", nx: 0.875, ny: 0.565, scale: 0.051, angle: 28, tint: 16708551, alpha: 1 }
      ],
      props: [
        { frame: 4, nx: 0.14, ny: 0.58, scale: 0.94 },
        { frame: 5, nx: 0.26, ny: 0.72, scale: 0.88 },
        { frame: 6, nx: 0.75, ny: 0.8, scale: 0.94 },
        { frame: 7, nx: 0.53, ny: 0.87, scale: 0.98 },
        { frame: 4, nx: 0.65, ny: 0.26, scale: 0.82, flipX: true },
        { frame: 5, nx: 0.85, ny: 0.78, scale: 0.92, flipX: true },
        { frame: 6, nx: 0.36, ny: 0.86, scale: 0.94 },
        { frame: 7, nx: 0.12, ny: 0.82, scale: 0.95 },
        { frame: 5, nx: 0.42, ny: 0.33, scale: 0.78 },
        { frame: 6, nx: 0.91, ny: 0.62, scale: 0.88 }
      ],
      citizens: [
        { frame: 0, behavior: "stroll", path: [{ nx: 0.48, ny: 0.48 }, { nx: 0.47, ny: 0.62 }, { nx: 0.46, ny: 0.73 }], speed: 0.032, scale: 0.86 },
        { frame: 1, behavior: "vendor", path: [{ nx: 0.56, ny: 0.88 }], scale: 0.96 },
        { frame: 2, behavior: "chat", path: [{ nx: 0.32, ny: 0.78 }], scale: 0.92 },
        { frame: 3, behavior: "chat", path: [{ nx: 0.37, ny: 0.79 }], scale: 0.94, flipX: true },
        { frame: 0, behavior: "stroll", path: [{ nx: 0.19, ny: 0.52 }, { nx: 0.36, ny: 0.37 }], speed: 0.034, scale: 0.82 },
        { frame: 1, behavior: "stroll", path: [{ nx: 0.58, ny: 0.34 }, { nx: 0.74, ny: 0.37 }], speed: 0.03, scale: 0.78 },
        { frame: 2, behavior: "vendor", path: [{ nx: 0.16, ny: 0.61 }], scale: 0.88 },
        { frame: 3, behavior: "stroll", path: [{ nx: 0.62, ny: 0.86 }, { nx: 0.78, ny: 0.84 }], speed: 0.029, scale: 0.94 },
        { frame: 0, behavior: "stroll", path: [{ nx: 0.62, ny: 0.44 }, { nx: 0.7, ny: 0.66 }], speed: 0.033, scale: 0.86 }
      ]
    },
    {
      id: "amazon",
      cityName: "Starvine Sanctuary",
      regionName: "Amazon Rainforest",
      guardianName: "Starlight",
      guardianTitle: "Sparkling Unicorn Guardian",
      guardianScaleBoost: 1,
      greeting: "Rainbow sparkles, Ellie! Welcome to Starvine Sanctuary! Five rainforest wonders hid along our lively boardwalks, canoes, and giant orchids. Pick an item on the right!",
      themeColor: 15235577,
      accentHex: "#d946ef",
      mapNx: 0.342,
      mapNy: 0.625,
      lockNx: 0.578,
      lockNy: 0.695,
      bgKey: "bg_amazon",
      bgPath: "assets/backgrounds/city_amazon.png",
      guardianKey: "guardian_amazon",
      guardianPath: "assets/sprites/guardian_amazon.png",
      keySpriteKey: "key_amazon",
      keyPath: "assets/sprites/key_amazon.png",
      itemsSheetKey: "items_amazon",
      itemsSheetPath: "assets/sprites/items_amazon_4x2.png",
      townSheetKey: "town_amazon",
      townSheetPath: "assets/sprites/town_amazon_4x2.png",
      townSheetFrameSize: 512,
      photoKey: "photo_amazon",
      photoPath: "assets/scrapbook/photo_amazon.jpg",
      scrapbookCaption: "Rainbow orchid magic with Starlight!",
      scrapbookMemory: "Spotted blue morpho butterflies and glowing orchids in Starvine Sanctuary beside sparkling Starlight!",
      instrumentLabel: "Starlight Celesta",
      items: [
        { frame: 0, name: "Orchid Bloom", nx: 0.135, ny: 0.765, scale: 0.056, angle: -14, tint: 16109822, alpha: 1 },
        { frame: 1, name: "Morpho Jar", nx: 0.625, ny: 0.685, scale: 0.053, angle: 10, tint: 13630206, alpha: 1, behindProp: true },
        { frame: 2, name: "Toucan Plume", nx: 0.485, ny: 0.225, scale: 0.056, angle: 34, tint: 14285213, alpha: 1 },
        { frame: 3, name: "Bamboo Maraca", nx: 0.285, ny: 0.555, scale: 0.055, angle: -28, tint: 16639626, alpha: 1, behindProp: true },
        { frame: 4, name: "Starfruit Gem", nx: 0.885, ny: 0.795, scale: 0.053, angle: 16, tint: 14285213, alpha: 1 }
      ],
      props: [
        { frame: 4, nx: 0.65, ny: 0.72, scale: 0.95 },
        { frame: 5, nx: 0.3, ny: 0.58, scale: 0.86 },
        { frame: 6, nx: 0.47, ny: 0.72, scale: 0.9 },
        { frame: 7, nx: 0.21, ny: 0.82, scale: 0.96 },
        { frame: 4, nx: 0.85, ny: 0.64, scale: 0.9, flipX: true },
        { frame: 5, nx: 0.76, ny: 0.88, scale: 0.98 },
        { frame: 6, nx: 0.56, ny: 0.48, scale: 0.82, flipX: true },
        { frame: 7, nx: 0.92, ny: 0.86, scale: 0.96 },
        { frame: 5, nx: 0.09, ny: 0.62, scale: 0.86 },
        { frame: 7, nx: 0.41, ny: 0.38, scale: 0.76 }
      ],
      citizens: [
        { frame: 0, behavior: "stroll", path: [{ nx: 0.28, ny: 0.81 }, { nx: 0.52, ny: 0.9 }, { nx: 0.74, ny: 0.82 }], speed: 0.036, scale: 0.96 },
        { frame: 1, behavior: "vendor", path: [{ nx: 0.67, ny: 0.74 }], scale: 0.92 },
        { frame: 2, behavior: "stroll", path: [{ nx: 0.24, ny: 0.41 }, { nx: 0.42, ny: 0.44 }], speed: 0.031, scale: 0.8 },
        { frame: 3, behavior: "chat", path: [{ nx: 0.59, ny: 0.6 }], scale: 0.88 },
        { frame: 0, behavior: "chat", path: [{ nx: 0.63, ny: 0.61 }], scale: 0.88, flipX: true },
        { frame: 1, behavior: "stroll", path: [{ nx: 0.6, ny: 0.34 }, { nx: 0.79, ny: 0.42 }], speed: 0.029, scale: 0.78 },
        { frame: 2, behavior: "stroll", path: [{ nx: 0.16, ny: 0.69 }, { nx: 0.31, ny: 0.75 }], speed: 0.03, scale: 0.9 },
        { frame: 3, behavior: "vendor", path: [{ nx: 0.82, ny: 0.67 }], scale: 0.9, flipX: true },
        { frame: 1, behavior: "stroll", path: [{ nx: 0.36, ny: 0.27 }, { nx: 0.53, ny: 0.28 }], speed: 0.025, scale: 0.7 }
      ]
    }
  ];
  function getCityById(id) {
    return CITIES.find((c) => c.id === id);
  }

  // src/platform.ts
  var SAVE_KEY = "ellie_adventure_save_v1";
  var VALID_CITY_IDS = /* @__PURE__ */ new Set([
    "greenland",
    "canada",
    "scotland",
    "atlantis",
    "machupicchu",
    "turkey",
    "northamerica",
    "china",
    "africa",
    "amazon"
  ]);
  var DEFAULT_SAVE = {
    schemaVersion: 1,
    currentLocationId: "long_island",
    collectedKeys: [],
    unlockedPhotos: [],
    unlockedLegends: false,
    gatesOpened: false,
    muted: false
  };
  var memoryFallback = /* @__PURE__ */ new Map();
  function readFallback(key, fallback) {
    if (memoryFallback.has(key)) {
      return memoryFallback.get(key);
    }
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) {
        return JSON.parse(raw);
      }
    } catch {
    }
    return fallback;
  }
  function writeFallback(key, value) {
    memoryFallback.set(key, value);
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
    }
  }
  function sanitizeSave(raw) {
    if (!raw || typeof raw !== "object") {
      return structuredClone(DEFAULT_SAVE);
    }
    const obj = raw;
    const keysRaw = Array.isArray(obj.collectedKeys) ? obj.collectedKeys : [];
    const collectedKeys = Array.from(
      new Set(keysRaw.filter((k) => typeof k === "string" && VALID_CITY_IDS.has(k)))
    );
    const photosRaw = Array.isArray(obj.unlockedPhotos) ? obj.unlockedPhotos : collectedKeys;
    const unlockedPhotos = Array.from(
      /* @__PURE__ */ new Set([
        ...photosRaw.filter((k) => typeof k === "string" && VALID_CITY_IDS.has(k)),
        ...collectedKeys
      ])
    );
    const currentLocationId = typeof obj.currentLocationId === "string" && obj.currentLocationId.length > 0 ? obj.currentLocationId : "long_island";
    return {
      schemaVersion: 1,
      currentLocationId,
      collectedKeys,
      unlockedPhotos,
      unlockedLegends: Boolean(obj.unlockedLegends) || collectedKeys.length >= 10,
      gatesOpened: Boolean(obj.gatesOpened) && collectedKeys.length >= 10,
      muted: Boolean(obj.muted)
    };
  }
  async function loadSave() {
    const storage = window.pillowfort?.storage;
    if (storage) {
      try {
        const timeout = new Promise((resolve) => setTimeout(() => resolve(null), 600));
        const raw = await Promise.race([storage.get(SAVE_KEY, null), timeout]);
        return sanitizeSave(raw);
      } catch {
        return structuredClone(DEFAULT_SAVE);
      }
    }
    return sanitizeSave(readFallback(SAVE_KEY, null));
  }
  async function persistSave(state) {
    const clean = sanitizeSave(state);
    const storage = window.pillowfort?.storage;
    if (storage) {
      try {
        await storage.set(SAVE_KEY, clean);
        return;
      } catch {
      }
    }
    writeFallback(SAVE_KEY, clean);
  }
  function registerAutoSave(getState) {
    const storage = window.pillowfort?.storage;
    if (storage?.onAutoSave) {
      return storage.onAutoSave(
        () => ({
          [SAVE_KEY]: sanitizeSave(getState())
        }),
        { intervalMs: 1e4 }
      );
    }
    return () => {
    };
  }
  function hideTouchGamepad() {
    try {
      window.pillowfort?.gamepad?.setControls(null);
    } catch {
    }
  }

  // src/gameState.ts
  var GameStateStore = class {
    save = {
      schemaVersion: 1,
      currentLocationId: START_LOCATION.id,
      collectedKeys: [],
      unlockedPhotos: [],
      unlockedLegends: false,
      gatesOpened: false,
      muted: false
    };
    titleDismissed = false;
    scrapbookOpen = false;
    screen = "title";
    sceneName = "BootScene";
    currentCityId = null;
    activeSearchItem = null;
    foundItems = [];
    penaltyActive = false;
    insertedLocks = [];
    activeSongId = null;
    activeGuardians = CITIES.map((c) => c.id);
    autoSaveRegistered = false;
    hydrate(loaded) {
      this.save = loaded;
      if (!this.autoSaveRegistered) {
        this.autoSaveRegistered = true;
        registerAutoSave(() => this.save);
      }
      this.syncWindowGame();
    }
    addKey(cityId) {
      const isNewPhoto = !this.save.unlockedPhotos.includes(cityId);
      if (!this.save.collectedKeys.includes(cityId)) {
        this.save.collectedKeys = [...this.save.collectedKeys, cityId];
      }
      if (isNewPhoto) {
        this.save.unlockedPhotos = [...this.save.unlockedPhotos, cityId];
      }
      if (this.save.collectedKeys.length >= 10) {
        this.save.unlockedLegends = true;
      }
      void persistSave(this.save);
      this.syncWindowGame();
      return isNewPhoto;
    }
    unlockPhoto(cityId) {
      if (this.save.unlockedPhotos.includes(cityId)) {
        return false;
      }
      this.save.unlockedPhotos = [...this.save.unlockedPhotos, cityId];
      void persistSave(this.save);
      this.syncWindowGame();
      return true;
    }
    setScrapbookOpen(open) {
      this.scrapbookOpen = open;
      this.syncWindowGame();
    }
    setLocation(locationId) {
      this.save.currentLocationId = locationId;
      void persistSave(this.save);
      this.syncWindowGame();
    }
    markGatesOpened() {
      this.save.gatesOpened = true;
      void persistSave(this.save);
      this.syncWindowGame();
    }
    setMuted(muted) {
      this.save.muted = muted;
      void persistSave(this.save);
      this.syncWindowGame();
    }
    resetProgress() {
      this.save = {
        schemaVersion: 1,
        currentLocationId: START_LOCATION.id,
        collectedKeys: [],
        unlockedPhotos: [],
        unlockedLegends: false,
        gatesOpened: false,
        muted: this.save.muted
      };
      this.scrapbookOpen = false;
      this.insertedLocks = [];
      this.foundItems = [];
      this.activeSearchItem = null;
      this.currentCityId = null;
      void persistSave(this.save);
      this.syncWindowGame();
    }
    syncWindowGame() {
      if (!window.game) return;
      window.game.state = {
        screen: this.screen,
        sceneName: this.sceneName,
        score: this.save.collectedKeys.length * 100 + (this.save.gatesOpened ? 500 : 0),
        collectedKeys: [...this.save.collectedKeys],
        unlockedPhotos: [...this.save.unlockedPhotos],
        scrapbookOpen: this.scrapbookOpen,
        currentCityId: this.currentCityId,
        currentLocationId: this.save.currentLocationId,
        unlockedLegends: this.save.unlockedLegends,
        gatesOpened: this.save.gatesOpened,
        activeSearchItem: this.activeSearchItem,
        foundItems: [...this.foundItems],
        penaltyActive: this.penaltyActive,
        insertedLocks: [...this.insertedLocks],
        activeSongId: this.activeSongId,
        activeGuardians: [...this.activeGuardians]
      };
    }
  };
  var gameStore = new GameStateStore();

  // src/scenes/BootScene.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // src/data/choirSongs.ts
  var C3 = 48;
  var D3 = 50;
  var Eb3 = 51;
  var E3 = 52;
  var F3 = 53;
  var G3 = 55;
  var Ab3 = 56;
  var A3 = 57;
  var Bb3 = 58;
  var B3 = 59;
  var C4 = 60;
  var D4 = 62;
  var Eb4 = 63;
  var E4 = 64;
  var F4 = 65;
  var Fs4 = 66;
  var G4 = 67;
  var Ab4 = 68;
  var A4 = 69;
  var Bb4 = 70;
  var B4 = 71;
  var C5 = 72;
  var D5 = 74;
  var Eb5 = 75;
  var E5 = 76;
  var F5 = 77;
  var Fs5 = 78;
  var G5 = 79;
  var Ab5 = 80;
  var A5 = 81;
  var Bb5 = 82;
  var B5 = 83;
  var C6 = 84;
  var D6 = 86;
  function makeArp(chords, stepsPerBar = 16) {
    const out = [];
    chords.forEach((chord, bar) => {
      const base = bar * stepsPerBar;
      for (let s = 0; s < stepsPerBar; s += 2) {
        out.push([base + s, chord[s / 2 % chord.length], 2]);
      }
    });
    return out;
  }
  function makeBass(roots, stepsPerBar = 16) {
    const out = [];
    roots.forEach((root, bar) => {
      const base = bar * stepsPerBar;
      out.push([base, root, 3]);
      out.push([base + 4, root + 7, 2]);
      out.push([base + 8, root, 3]);
      out.push([base + 12, root + 7, 2]);
    });
    return out;
  }
  function makePad(chords, stepsPerBar = 16) {
    const out = [];
    chords.forEach((chord, bar) => {
      const base = bar * stepsPerBar;
      chord.forEach((n) => out.push([base, n, stepsPerBar - 1]));
    });
    return out;
  }
  function makeMarimba(chords, stepsPerBar = 16) {
    const out = [];
    chords.forEach((chord, bar) => {
      const base = bar * stepsPerBar;
      [0, 3, 6, 8, 11, 14].forEach((off, idx) => {
        if (off < stepsPerBar) {
          out.push([base + off, chord[idx % chord.length], 2]);
        }
      });
    });
    return out;
  }
  function makeBellSparkle(topNotes, stepsPerBar = 16) {
    const out = [];
    topNotes.forEach((n, bar) => {
      const base = bar * stepsPerBar;
      out.push([base + 2, n, 2]);
      out.push([base + 6, n + 4, 2]);
      out.push([base + 10, n + 7, 2]);
      out.push([base + 14, n + 12, 2]);
    });
    return out;
  }
  var CHOIR_SONGS = [
    {
      id: "starlight_expedition",
      title: "Starlight Expedition",
      subtitle: "Upbeat Adventure March",
      bpm: 116,
      beatsPerBar: 4,
      bars: 4,
      colorHex: "#f472b6",
      parts: {
        // C - G - Am - F progression (16 steps/bar = 64 steps)
        machupicchu: [
          // Lead Panflute melody
          [0, E5, 3],
          [4, G5, 3],
          [8, C6, 4],
          [12, G5, 3],
          [16, B5, 3],
          [20, G5, 3],
          [24, D5, 6],
          [32, E5, 3],
          [36, A5, 3],
          [40, C6, 4],
          [44, A5, 3],
          [48, A5, 3],
          [52, F5, 3],
          [56, G5, 6]
        ],
        scotland: [
          // Ocarina countermelody
          [2, G5, 2],
          [6, E5, 2],
          [10, E5, 4],
          [18, D5, 2],
          [22, B4, 2],
          [26, G5, 4],
          [34, C5, 2],
          [38, E5, 2],
          [42, A5, 4],
          [50, C5, 2],
          [54, A4, 2],
          [58, D5, 4]
        ],
        greenland: makeBellSparkle([C5, G4, A4, F4]),
        canada: makeMarimba([[C4, E4, G4], [G4, B4, D5], [A4, C5, E5], [F4, A4, C5]]),
        atlantis: makeArp([[C4, E4, G4, C5], [G3, B3, D4, G4], [A3, C4, E4, A4], [F3, A3, C4, F4]]),
        turkey: makeBass([C3, G3, A3, F3]),
        northamerica: [
          // Warm woodland horn harmony
          [0, C4, 8],
          [8, G4, 6],
          [16, B3, 8],
          [24, D4, 6],
          [32, C4, 8],
          [40, E4, 6],
          [48, A3, 8],
          [56, C4, 6]
        ],
        china: [
          // Guzheng pentatonic flourish
          [0, G5, 1],
          [1, A5, 1],
          [2, C6, 2],
          [12, E5, 2],
          [14, G5, 2],
          [16, D5, 1],
          [17, E5, 1],
          [18, G5, 2],
          [28, B4, 2],
          [30, D5, 2],
          [32, E5, 1],
          [33, G5, 1],
          [34, A5, 2],
          [44, C5, 2],
          [46, E5, 2],
          [48, C5, 1],
          [49, D5, 1],
          [50, F5, 2],
          [60, A4, 2],
          [62, C5, 2]
        ],
        africa: makePad([[E4, G4], [D4, G4], [E4, A4], [F4, A4]]),
        amazon: makeArp([[G4, C5, E5, G5], [D4, G4, B4, D5], [E4, A4, C5, E5], [C4, F4, A4, C5]])
      }
    },
    {
      id: "lanterns_coral_sea",
      title: "Lanterns Over Coral Sea",
      subtitle: "Dreamy 3/4 Waltz",
      bpm: 100,
      beatsPerBar: 3,
      bars: 4,
      colorHex: "#38bdf8",
      // 12 steps per bar (4 bars = 48 steps) in F major: F - Dm - Bb - C
      parts: {
        machupicchu: [
          [0, A5, 4],
          [4, F5, 4],
          [8, C5, 3],
          [12, A5, 4],
          [16, F5, 4],
          [20, D5, 3],
          [24, Bb5, 4],
          [28, G5, 4],
          [32, D5, 3],
          [36, G5, 4],
          [40, E5, 4],
          [44, C5, 3]
        ],
        scotland: [
          [2, C5, 2],
          [6, A4, 2],
          [10, F5, 2],
          [14, D5, 2],
          [18, A4, 2],
          [22, F5, 2],
          [26, F5, 2],
          [30, D5, 2],
          [34, Bb4, 2],
          [38, E5, 2],
          [42, C5, 2],
          [46, G4, 2]
        ],
        greenland: [
          [0, F5, 2],
          [4, A5, 2],
          [8, C6, 2],
          [12, D5, 2],
          [16, F5, 2],
          [20, A5, 2],
          [24, Bb4, 2],
          [28, D5, 2],
          [32, F5, 2],
          [36, C5, 2],
          [40, E5, 2],
          [44, G5, 2]
        ],
        canada: makeMarimba([[F4, A4, C5], [D4, F4, A4], [Bb4, D5, F5], [C4, E4, G4]], 12),
        atlantis: makeArp([[F4, A4, C5, F5], [D4, F4, A4, D5], [Bb3, D4, F4, Bb4], [C4, E4, G4, C5]], 12),
        turkey: [
          [0, F3, 4],
          [4, C4, 2],
          [8, A3, 2],
          [12, D3, 4],
          [16, A3, 2],
          [20, F3, 2],
          [24, Bb3, 4],
          [28, F4, 2],
          [32, D4, 2],
          [36, C3, 4],
          [40, G3, 2],
          [44, E3, 2]
        ],
        northamerica: [
          [0, F4, 10],
          [12, D4, 10],
          [24, D4, 10],
          [36, E4, 10]
        ],
        china: [
          [0, C5, 2],
          [3, F5, 2],
          [6, A5, 2],
          [9, C6, 2],
          [12, A4, 2],
          [15, D5, 2],
          [18, F5, 2],
          [21, A5, 2],
          [24, D5, 2],
          [27, F5, 2],
          [30, Bb5, 2],
          [33, F5, 2],
          [36, E5, 2],
          [39, G5, 2],
          [42, C6, 2],
          [45, G5, 2]
        ],
        africa: makePad([[A4, C5], [F4, A4], [F4, Bb4], [G4, C5]], 12),
        amazon: makeArp([[C5, F5, A5], [A4, D5, F5], [F4, Bb4, D5], [G4, C5, E5]], 12)
      }
    },
    {
      id: "summit_rainbow_bells",
      title: "Summit of Rainbow Bells",
      subtitle: "Sparkling Festival Dance",
      bpm: 124,
      beatsPerBar: 4,
      bars: 4,
      colorHex: "#fbbf24",
      // G major pentatonic bounce: G - D - Em - C
      parts: {
        machupicchu: [
          [0, D5, 2],
          [2, E5, 2],
          [4, G5, 4],
          [8, B5, 3],
          [12, A5, 3],
          [16, Fs5, 3],
          [20, D5, 3],
          [24, A5, 6],
          [32, G5, 2],
          [34, A5, 2],
          [36, B5, 4],
          [40, D6, 3],
          [44, B5, 3],
          [48, C6, 3],
          [52, G5, 3],
          [56, E5, 6]
        ],
        scotland: [
          [0, B4, 3],
          [4, D5, 3],
          [8, G5, 4],
          [12, Fs5, 3],
          [16, D5, 3],
          [20, A4, 3],
          [24, Fs5, 6],
          [32, E5, 3],
          [36, G5, 3],
          [40, B5, 4],
          [44, G5, 3],
          [48, G5, 3],
          [52, E5, 3],
          [56, C5, 6]
        ],
        greenland: makeBellSparkle([G4, D4, E4, C4]),
        canada: makeMarimba([[G4, B4, D5], [D4, Fs4, A4], [E4, G4, B4], [C4, E4, G4]]),
        atlantis: makeArp([[G4, B4, D5, G5], [D4, Fs4, A4, D5], [E4, G4, B4, E5], [C4, E4, G4, C5]]),
        turkey: makeBass([G3, D3, E3, C3]),
        northamerica: [
          [0, G4, 7],
          [8, D4, 7],
          [16, Fs4, 7],
          [24, A4, 7],
          [32, G4, 7],
          [40, B4, 7],
          [48, E4, 7],
          [56, G4, 7]
        ],
        china: [
          [0, G5, 1],
          [2, B5, 1],
          [4, D6, 2],
          [8, B5, 2],
          [12, G5, 2],
          [16, A5, 1],
          [18, Fs5, 1],
          [20, D5, 2],
          [24, A5, 2],
          [28, Fs5, 2],
          [32, E5, 1],
          [34, G5, 1],
          [36, B5, 2],
          [40, G5, 2],
          [44, E5, 2],
          [48, C5, 1],
          [50, E5, 1],
          [52, G5, 2],
          [56, C6, 2],
          [60, G5, 2]
        ],
        africa: makePad([[B4, D5], [A4, D5], [B4, E5], [G4, C5]]),
        amazon: makeArp([[D5, G5, B5], [A4, D5, Fs5], [B4, E5, G5], [G4, C5, E5]])
      }
    },
    {
      id: "moonlit_forest_lullaby",
      title: "Moonlit Forest Lullaby",
      subtitle: "Cozy Starry Harmony",
      bpm: 88,
      beatsPerBar: 4,
      bars: 4,
      colorHex: "#a855f7",
      // Eb major: Eb - Cm - Ab - Bb
      parts: {
        machupicchu: [
          [0, G5, 6],
          [6, Eb5, 2],
          [8, Bb5, 6],
          [14, G5, 2],
          [16, Eb5, 6],
          [22, C5, 2],
          [24, G5, 6],
          [32, Ab5, 4],
          [36, G5, 4],
          [40, F5, 4],
          [44, Eb5, 4],
          [48, F5, 6],
          [54, G5, 2],
          [56, Bb5, 6]
        ],
        scotland: [
          [2, Bb4, 4],
          [10, G5, 4],
          [18, G4, 4],
          [26, Eb5, 4],
          [34, C5, 4],
          [42, Ab4, 4],
          [50, D5, 4],
          [58, F5, 4]
        ],
        greenland: makeBellSparkle([Eb4, C4, Ab3, Bb3]),
        canada: makeMarimba([[Eb4, G4, Bb4], [C4, Eb4, G4], [Ab4, C5, Eb5], [Bb4, D5, F5]]),
        atlantis: makeArp([[Eb4, G4, Bb4, Eb5], [C4, Eb4, G4, C5], [Ab3, C4, Eb4, Ab4], [Bb3, D4, F4, Bb4]]),
        turkey: makeBass([Eb3, C3, Ab3, Bb3]),
        northamerica: [
          [0, Eb4, 14],
          [16, C4, 14],
          [32, Ab3, 14],
          [48, Bb3, 14]
        ],
        china: [
          [4, Bb5, 2],
          [8, G5, 2],
          [12, Eb5, 2],
          [20, G5, 2],
          [24, Eb5, 2],
          [28, C5, 2],
          [36, Eb5, 2],
          [40, C5, 2],
          [44, Ab4, 2],
          [52, F5, 2],
          [56, D5, 2],
          [60, Bb4, 2]
        ],
        africa: makePad([[G4, Bb4], [Eb4, G4], [C4, Eb4], [D4, F4]]),
        amazon: makeArp([[Bb4, Eb5, G5], [G4, C5, Eb5], [Eb4, Ab4, C5], [F4, Bb4, D5]])
      }
    },
    {
      id: "grand_symphony_legends",
      title: "Grand Symphony of Legends",
      subtitle: "Triumphant Finale Anthem",
      bpm: 128,
      beatsPerBar: 4,
      bars: 4,
      colorHex: "#2dd4bf",
      // D major anthem: D - A - Bm - G
      parts: {
        machupicchu: [
          [0, A5, 4],
          [4, Fs5, 2],
          [6, G5, 2],
          [8, A5, 4],
          [12, D6, 4],
          [16, C6 + 1, 4],
          [20, A5, 4],
          [24, E5, 6],
          [32, B5, 4],
          [36, Fs5, 2],
          [38, G5, 2],
          [40, A5, 4],
          [44, B5, 4],
          [48, G5, 4],
          [52, B5, 4],
          [56, D6, 6]
        ],
        scotland: [
          [0, Fs5, 4],
          [8, A5, 4],
          [12, Fs5, 4],
          [16, E5, 4],
          [20, C5 + 1, 4],
          [24, A4, 6],
          [32, D5, 4],
          [40, Fs5, 4],
          [44, D5, 4],
          [48, B4, 4],
          [52, G5, 4],
          [56, B5, 6]
        ],
        greenland: makeBellSparkle([D4, A3, B3, G3]),
        canada: makeMarimba([[D4, Fs4, A4], [A4, C5 + 1, E5], [B4, D5, Fs5], [G4, B4, D5]]),
        atlantis: makeArp([[D4, Fs4, A4, D5], [A3, C4 + 1, E4, A4], [B3, D4, Fs4, B4], [G3, B3, D4, G4]]),
        turkey: makeBass([D3, A3, B3, G3]),
        northamerica: [
          [0, D4, 7],
          [8, A4, 7],
          [16, C4 + 1, 7],
          [24, E4, 7],
          [32, B3, 7],
          [40, Fs4, 7],
          [48, G4, 7],
          [56, B4, 7]
        ],
        china: [
          [0, D5, 1],
          [2, Fs5, 1],
          [4, A5, 2],
          [8, D6, 2],
          [12, A5, 2],
          [16, E5, 1],
          [18, A5, 1],
          [20, C6 + 1, 2],
          [24, A5, 2],
          [28, E5, 2],
          [32, Fs5, 1],
          [34, B5, 1],
          [36, D6, 2],
          [40, B5, 2],
          [44, Fs5, 2],
          [48, G5, 1],
          [50, B5, 1],
          [52, D6, 2],
          [56, G5, 2],
          [60, D5, 2]
        ],
        africa: makePad([[Fs4, A4], [E4, A4], [Fs4, B4], [G4, B4]]),
        amazon: makeArp([[A4, D5, Fs5], [E4, A4, C5 + 1], [Fs4, B4, D5], [D4, G4, B4]])
      }
    }
  ];
  function getChoirSong(id) {
    return CHOIR_SONGS.find((s) => s.id === id) ?? CHOIR_SONGS[0];
  }
  var GUARDIAN_ORDER = [
    "greenland",
    "canada",
    "scotland",
    "atlantis",
    "machupicchu",
    "turkey",
    "northamerica",
    "china",
    "africa",
    "amazon"
  ];

  // src/audio.ts
  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }
  var SoundEngine = class {
    ctx = null;
    masterGain = null;
    choirBus = null;
    delayNode = null;
    bgmAudio = null;
    currentBgmTrack = null;
    muted = false;
    unlocked = false;
    // Choir scheduler state
    choirPlaying = false;
    currentSongId = CHOIR_SONGS[0].id;
    activeGuardians = /* @__PURE__ */ new Set([
      "greenland",
      "canada",
      "scotland",
      "atlantis",
      "machupicchu",
      "turkey",
      "northamerica",
      "china",
      "africa",
      "amazon"
    ]);
    nextStepTime = 0;
    currentStep = 0;
    schedulerTimer = null;
    onBeatCallback = null;
    isMuted() {
      return this.muted;
    }
    setMuted(muted) {
      this.muted = muted;
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.85, this.ctx.currentTime, 0.04);
      }
      if (this.bgmAudio) {
        this.bgmAudio.muted = muted;
      }
    }
    unlock() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
          this.masterGain = this.ctx.createGain();
          this.masterGain.gain.value = this.muted ? 0 : 0.85;
          this.masterGain.connect(this.ctx.destination);
          this.choirBus = this.ctx.createGain();
          this.choirBus.gain.value = 0.72;
          this.choirBus.connect(this.masterGain);
          this.delayNode = this.ctx.createDelay(0.5);
          this.delayNode.delayTime.value = 0.22;
          const delayFb = this.ctx.createGain();
          delayFb.gain.value = 0.22;
          const delayFilter = this.ctx.createBiquadFilter();
          delayFilter.type = "lowpass";
          delayFilter.frequency.value = 2200;
          const wetGain = this.ctx.createGain();
          wetGain.gain.value = 0.24;
          this.choirBus.connect(this.delayNode);
          this.delayNode.connect(delayFilter);
          delayFilter.connect(delayFb);
          delayFb.connect(this.delayNode);
          delayFilter.connect(wetGain);
          wetGain.connect(this.masterGain);
        }
      }
      if (this.ctx && this.ctx.state === "suspended") {
        void this.ctx.resume();
      }
      this.unlocked = true;
      if (this.currentBgmTrack && !this.choirPlaying) {
        this.ensureBgmStarted();
      }
    }
    playBgm(track) {
      if (track === "none") {
        this.currentBgmTrack = null;
        if (this.bgmAudio) {
          this.bgmAudio.pause();
        }
        return;
      }
      const url = track === "map" ? "assets/audio/bgm_map.mp3" : "assets/audio/bgm_search.mp3";
      if (this.currentBgmTrack === url && this.bgmAudio && !this.bgmAudio.paused) {
        return;
      }
      this.currentBgmTrack = url;
      if (!this.unlocked) return;
      this.ensureBgmStarted();
    }
    ensureBgmStarted() {
      if (!this.currentBgmTrack || this.choirPlaying) return;
      if (this.bgmAudio) {
        if (this.bgmAudio.dataset.track === this.currentBgmTrack) {
          this.bgmAudio.muted = this.muted;
          if (this.bgmAudio.paused) {
            void this.bgmAudio.play().catch(() => {
            });
          }
          return;
        }
        this.bgmAudio.pause();
      }
      const audio = new Audio(this.currentBgmTrack);
      audio.dataset.track = this.currentBgmTrack;
      audio.loop = true;
      audio.volume = 0.34;
      audio.muted = this.muted;
      this.bgmAudio = audio;
      void audio.play().catch(() => {
      });
    }
    tone(freq, duration, type, volume, delay = 0, freqEnd) {
      if (!this.ctx || !this.masterGain || this.muted) return;
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (freqEnd !== void 0) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
      }
      gain.gain.setValueAtTime(1e-4, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(1e-4, now + duration);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }
    playClick() {
      this.unlock();
      this.tone(660, 0.07, "sine", 0.16, 0, 880);
    }
    playSelectItem() {
      this.unlock();
      this.tone(523.25, 0.09, "triangle", 0.18, 0);
      this.tone(659.25, 0.11, "sine", 0.18, 0.045);
    }
    playHint() {
      this.unlock();
      this.tone(659.25, 0.1, "sine", 0.16, 0);
      this.tone(880, 0.14, "triangle", 0.18, 0.05);
      this.tone(1174.66, 0.16, "sine", 0.14, 0.1);
    }
    playFlyWhoosh() {
      this.unlock();
      this.tone(240, 0.55, "sine", 0.13, 0, 540);
      this.tone(360, 0.45, "triangle", 0.08, 0.08, 720);
    }
    playFindSuccess() {
      this.unlock();
      this.tone(587.33, 0.14, "triangle", 0.22, 0);
      this.tone(783.99, 0.16, "triangle", 0.22, 0.07);
      this.tone(1046.5, 0.24, "sine", 0.24, 0.14);
    }
    playPenaltyBuzz() {
      this.unlock();
      this.tone(185, 0.22, "sawtooth", 0.12, 0, 130);
      this.tone(145, 0.26, "triangle", 0.16, 0.1, 110);
    }
    playKeyFanfare() {
      this.unlock();
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        this.tone(n, 0.26 + idx * 0.05, "triangle", 0.22, idx * 0.09);
        this.tone(n * 2, 0.22, "sine", 0.1, idx * 0.09);
      });
    }
    playLockSnap(index) {
      this.unlock();
      const base = 440 * Math.pow(1.06, index);
      this.tone(base, 0.12, "triangle", 0.22, 0);
      this.tone(base * 1.5, 0.2, "sine", 0.2, 0.05);
    }
    playLockMismatch() {
      this.unlock();
      this.tone(260, 0.14, "sine", 0.16, 0, 190);
    }
    playGateOpenFanfare() {
      this.unlock();
      const fanfare = [
        [523.25, 0],
        [659.25, 0.11],
        [783.99, 0.22],
        [1046.5, 0.34],
        [987.77, 0.48],
        [1046.5, 0.62],
        [1318.5, 0.78]
      ];
      fanfare.forEach(([freq, delay]) => {
        this.tone(freq, 0.45, "triangle", 0.22, delay);
        this.tone(freq * 0.5, 0.45, "sine", 0.14, delay);
      });
    }
    playToggleGuardian(active) {
      this.unlock();
      if (active) {
        this.tone(587.33, 0.1, "sine", 0.18, 0, 784);
      } else {
        this.tone(440, 0.1, "sine", 0.14, 0, 310);
      }
    }
    playCameraSnap() {
      this.unlock();
      this.tone(920, 0.045, "triangle", 0.18, 0, 420);
      this.tone(1174.66, 0.12, "sine", 0.16, 0.055, 1567.98);
    }
    // ---- Interactive 10-Guardian Harmony Choir Sequencer ----
    startChoir(songId, onBeat) {
      this.unlock();
      this.playBgm("none");
      if (songId) {
        this.currentSongId = songId;
      }
      this.onBeatCallback = onBeat ?? null;
      if (this.choirPlaying) return;
      this.choirPlaying = true;
      this.currentStep = 0;
      this.nextStepTime = this.ctx ? this.ctx.currentTime + 0.08 : 0;
      if (this.schedulerTimer !== null) {
        window.clearInterval(this.schedulerTimer);
      }
      this.schedulerTimer = window.setInterval(() => this.scheduleChoir(), 25);
    }
    stopChoir() {
      this.choirPlaying = false;
      this.onBeatCallback = null;
      if (this.schedulerTimer !== null) {
        window.clearInterval(this.schedulerTimer);
        this.schedulerTimer = null;
      }
    }
    setSong(songId) {
      this.currentSongId = songId;
      this.currentStep = 0;
      if (this.ctx) {
        this.nextStepTime = this.ctx.currentTime + 0.05;
      }
    }
    getCurrentSongId() {
      return this.currentSongId;
    }
    setGuardianActive(id, active) {
      if (active) {
        this.activeGuardians.add(id);
      } else {
        this.activeGuardians.delete(id);
      }
    }
    isGuardianActive(id) {
      return this.activeGuardians.has(id);
    }
    getActiveGuardians() {
      return Array.from(this.activeGuardians);
    }
    setAllGuardiansActive(active) {
      if (active) {
        this.activeGuardians = /* @__PURE__ */ new Set([
          "greenland",
          "canada",
          "scotland",
          "atlantis",
          "machupicchu",
          "turkey",
          "northamerica",
          "china",
          "africa",
          "amazon"
        ]);
      } else {
        this.activeGuardians.clear();
      }
    }
    scheduleChoir() {
      if (!this.choirPlaying || !this.ctx) return;
      const song = getChoirSong(this.currentSongId);
      const totalSteps = song.beatsPerBar * 4 * song.bars;
      const stepDuration = 60 / song.bpm / 4;
      while (this.nextStepTime < this.ctx.currentTime + 0.12) {
        const step = this.currentStep % totalSteps;
        this.triggerStepEvents(song.id, step, this.nextStepTime, stepDuration);
        if (this.onBeatCallback) {
          const beatPulse = step % 4 === 0;
          this.onBeatCallback(step, beatPulse);
        }
        this.nextStepTime += stepDuration;
        this.currentStep = (this.currentStep + 1) % totalSteps;
      }
    }
    triggerStepEvents(songId, step, time, stepDur) {
      if (!this.ctx || !this.choirBus || this.muted) return;
      const song = getChoirSong(songId);
      for (const id of this.activeGuardians) {
        const events = song.parts[id];
        if (!events) continue;
        for (const [evStep, midi, durSteps] of events) {
          if (evStep === step) {
            this.playGuardianVoice(id, midiToFreq(midi), time, durSteps * stepDur);
          }
        }
      }
    }
    playGuardianVoice(id, freq, time, dur) {
      if (!this.ctx || !this.choirBus) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      let attack = 0.02;
      let peak = 0.09;
      let release = Math.max(0.06, dur);
      switch (id) {
        case "greenland":
          osc.type = "sine";
          freq *= 2;
          attack = 5e-3;
          peak = 0.065;
          release = Math.min(0.45, dur * 1.4);
          break;
        case "canada":
          osc.type = "triangle";
          attack = 6e-3;
          peak = 0.11;
          release = Math.min(0.28, dur * 1.1);
          break;
        case "scotland":
          osc.type = "sine";
          attack = 0.03;
          peak = 0.095;
          break;
        case "atlantis":
          osc.type = "triangle";
          attack = 8e-3;
          peak = 0.075;
          release = Math.min(0.55, dur * 1.6);
          break;
        case "machupicchu":
          osc.type = "triangle";
          attack = 0.035;
          peak = 0.115;
          break;
        case "turkey":
          osc.type = "triangle";
          attack = 8e-3;
          peak = 0.14;
          release = Math.min(0.32, dur);
          break;
        case "northamerica":
          osc.type = "sawtooth";
          filter.type = "lowpass";
          filter.frequency.setValueAtTime(580, time);
          attack = 0.06;
          peak = 0.075;
          break;
        case "china":
          osc.type = "sawtooth";
          filter.type = "lowpass";
          filter.frequency.setValueAtTime(2600, time);
          filter.frequency.exponentialRampToValueAtTime(700, time + Math.min(0.35, dur));
          attack = 5e-3;
          peak = 0.075;
          break;
        case "africa":
          osc.type = "sine";
          attack = 0.09;
          peak = 0.06;
          break;
        case "amazon":
          osc.type = "sine";
          attack = 6e-3;
          peak = 0.065;
          break;
      }
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(1e-4, time);
      gain.gain.linearRampToValueAtTime(peak, time + attack);
      gain.gain.exponentialRampToValueAtTime(1e-4, time + release + 0.03);
      if (id === "northamerica" || id === "china") {
        osc.connect(filter);
        filter.connect(gain);
      } else {
        osc.connect(gain);
      }
      gain.connect(this.choirBus);
      osc.start(time);
      osc.stop(time + release + 0.05);
    }
  };
  var sound = new SoundEngine();

  // src/ui/kawaiiUi.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  function drawRoundedBox(g, x, y, w, h, radius, fillColor, fillAlpha = 1, strokeColor, strokeWidth = 3, strokeAlpha = 1) {
    g.fillStyle(fillColor, fillAlpha);
    g.fillRoundedRect(x, y, w, h, radius);
    if (strokeColor !== void 0 && strokeWidth > 0) {
      g.lineStyle(strokeWidth, strokeColor, strokeAlpha);
      g.strokeRoundedRect(x, y, w, h, radius);
    }
  }
  function createKawaiiButton(scene, x, y, w, h, text, fillColor, strokeColor, textHex = "#ffffff", onClick, fontSize = 20, fontFamily = "LilitaOne, VarelaRound, sans-serif") {
    const container = scene.add.container(x, y);
    const shadow = scene.add.graphics();
    drawRoundedBox(shadow, -w / 2, -h / 2 + 4, w, h, Math.min(20, h / 2), 2824256, 0.28);
    let curFill = fillColor;
    let curStroke = strokeColor;
    const bg = scene.add.graphics();
    const redraw = (hover) => {
      bg.clear();
      drawRoundedBox(
        bg,
        -w / 2,
        -h / 2,
        w,
        h,
        Math.min(20, h / 2),
        curFill,
        1,
        curStroke,
        hover ? 4 : 3
      );
      bg.fillStyle(16777215, hover ? 0.28 : 0.18);
      bg.fillRoundedRect(-w / 2 + 6, -h / 2 + 4, w - 12, Math.max(6, h * 0.28), Math.min(12, h / 4));
    };
    redraw(false);
    const label = scene.add.text(0, 0, text, {
      fontFamily,
      fontSize: `${fontSize}px`,
      color: textHex,
      stroke: "#3b1c4a",
      strokeThickness: fontFamily.includes("LilitaOne") ? 4 : 2,
      align: "center"
    }).setOrigin(0.5);
    container.add([shadow, bg, label]);
    container.setSize(w, h);
    container.setInteractive({ useHandCursor: true });
    container.on("pointerover", () => {
      redraw(true);
      scene.tweens.add({ targets: container, scale: 1.05, duration: 90, ease: "Quad.easeOut" });
    });
    container.on("pointerout", () => {
      redraw(false);
      scene.tweens.add({ targets: container, scale: 1, duration: 90, ease: "Quad.easeOut" });
    });
    container.on("pointerdown", () => {
      sound.unlock();
      sound.playClick();
      scene.tweens.add({
        targets: container,
        scale: 0.94,
        duration: 55,
        yoyo: true,
        ease: "Quad.easeOut"
      });
      onClick();
    });
    return {
      container,
      bg,
      label,
      setLabel: (t) => label.setText(t),
      setColors: (f, s, tHex) => {
        curFill = f;
        curStroke = s;
        if (tHex) label.setColor(tHex);
        redraw(false);
      }
    };
  }
  function createMuteButton(scene, x, y) {
    const getLabel = () => sound.isMuted() ? "Sound: OFF" : "Sound: ON";
    const btn = createKawaiiButton(
      scene,
      x,
      y,
      118,
      38,
      getLabel(),
      sound.isMuted() ? 6583435 : 959977,
      16777215,
      "#ffffff",
      () => {
        const next = !sound.isMuted();
        sound.setMuted(next);
        gameStore.setMuted(next);
        btn.setLabel(getLabel());
        btn.setColors(next ? 6583435 : 959977, 16777215);
      },
      15,
      "VarelaRound, sans-serif"
    );
    return btn;
  }
  function fitContain(srcW, srcH, boxX, boxY, boxW, boxH) {
    const scale = Math.min(boxW / srcW, boxH / srcH);
    const w = srcW * scale;
    const h = srcH * scale;
    const x = boxX + (boxW - w) / 2;
    const y = boxY + (boxH - h) / 2;
    return { x, y, w, h, scale };
  }
  function fitCover(srcW, srcH, boxW, boxH) {
    const scale = Math.max(boxW / srcW, boxH / srcH);
    return { scale, x: boxW / 2, y: boxH / 2 };
  }
  function spawnConfettiBurst(scene, originX, originY, count = 48, depth = 500) {
    const colors = [16735400, 16498468, 3718648, 4906624, 12616956, 16478597, 16777215];
    for (let i = 0; i < count; i++) {
      const angle = import_phaser.default.Math.FloatBetween(0, Math.PI * 2);
      const speed = import_phaser.default.Math.FloatBetween(90, 340);
      const size = import_phaser.default.Math.FloatBetween(6, 13);
      const color = colors[i % colors.length];
      const p = scene.add.rectangle(originX, originY, size, size * 0.65, color).setDepth(depth);
      p.setRotation(import_phaser.default.Math.FloatBetween(0, Math.PI));
      const dx = Math.cos(angle) * speed;
      const dy = Math.sin(angle) * speed - 120;
      scene.tweens.add({
        targets: p,
        x: originX + dx,
        y: originY + dy + 240,
        angle: import_phaser.default.Math.Between(-360, 360),
        alpha: 0,
        duration: import_phaser.default.Math.Between(900, 1600),
        ease: "Cubic.easeOut",
        onComplete: () => p.destroy()
      });
    }
  }

  // src/scenes/BootScene.ts
  var BootScene = class extends import_phaser2.default.Scene {
    readyToTransition = false;
    constructor() {
      super({ key: "BootScene" });
    }
    preload() {
      const { width, height } = this.scale;
      this.cameras.main.setBackgroundColor("#7ce2eb");
      const panelW = Math.min(460, width - 48);
      const panelH = 120;
      const px = width / 2 - panelW / 2;
      const py = height / 2 - panelH / 2;
      const panel = this.add.graphics();
      drawRoundedBox(panel, px, py, panelW, panelH, 24, 16775419, 0.96, 16744118, 4);
      this.add.text(width / 2, py + 34, "Loading Ellie's Adventure...", {
        fontFamily: "LilitaOne, VarelaRound, sans-serif",
        fontSize: "24px",
        color: "#9d174d"
      }).setOrigin(0.5);
      const barBg = this.add.graphics();
      const barW = panelW - 56;
      const barX = width / 2 - barW / 2;
      const barY = py + 68;
      drawRoundedBox(barBg, barX, barY, barW, 22, 11, 16638703, 1, 16361684, 2);
      const barFill = this.add.graphics();
      this.load.on("progress", (val) => {
        barFill.clear();
        const fillW = Math.max(16, barW * val);
        drawRoundedBox(barFill, barX, barY, fillW, 22, 11, 16735400, 1);
      });
      this.load.image("world_map", "assets/backgrounds/world_map.png");
      this.load.image("ellie", "assets/sprites/ellie.png");
      this.load.image("airplane", "assets/sprites/airplane.png");
      this.load.image("cloud", "assets/sprites/cloud.png");
    }
    create() {
      hideTouchGamepad();
      gameStore.sceneName = "BootScene";
      gameStore.screen = gameStore.titleDismissed ? "playing" : "title";
      gameStore.syncWindowGame();
      void this.finishBoot();
    }
    async finishBoot() {
      try {
        await Promise.race([
          document.fonts.ready,
          new Promise((resolve) => setTimeout(resolve, 600))
        ]);
      } catch {
      }
      const loaded = await loadSave();
      gameStore.hydrate(loaded);
      sound.setMuted(loaded.muted);
      if (!this.readyToTransition && this.scene.isActive("BootScene")) {
        this.readyToTransition = true;
        this.scene.start("WorldMapScene");
      }
    }
  };

  // src/scenes/ChoirScene.ts
  var import_phaser3 = __toESM(require_phaser_global_shim());
  var ChoirScene = class extends import_phaser3.default.Scene {
    bgImg;
    ellieHero;
    hudBarBg;
    sidebarBg;
    titleText;
    activeCountText;
    sidebarTitle;
    backBtn;
    allOnBtn;
    muteBtn;
    guardianNodes = [];
    celebratingCitizens = [];
    songButtons = [];
    stageRect = { x: 0, y: 70, w: 960, h: 630 };
    sidebarRect = { x: 970, y: 70, w: 290, h: 630 };
    constructor() {
      super({ key: "ChoirScene" });
    }
    preload() {
      if (!this.textures.exists("city_of_legends_hall")) {
        this.load.image("city_of_legends_hall", "assets/backgrounds/city_of_legends_hall.png");
      }
      for (const id of GUARDIAN_ORDER) {
        const city = getCityById(id);
        if (!this.textures.exists(city.guardianKey)) {
          this.load.image(city.guardianKey, city.guardianPath);
        }
        if (!this.textures.exists(city.townSheetKey)) {
          this.load.spritesheet(city.townSheetKey, city.townSheetPath, {
            frameWidth: city.townSheetFrameSize,
            frameHeight: city.townSheetFrameSize
          });
        }
      }
    }
    create() {
      hideTouchGamepad();
      this.guardianNodes = [];
      this.celebratingCitizens = [];
      this.songButtons = [];
      sound.setAllGuardiansActive(true);
      const startSongId = CHOIR_SONGS[0].id;
      gameStore.sceneName = "ChoirScene";
      gameStore.screen = "playing";
      gameStore.activeSongId = startSongId;
      gameStore.activeGuardians = sound.getActiveGuardians();
      gameStore.syncWindowGame();
      this.cameras.main.setBackgroundColor("#fce7f3");
      this.bgImg = this.add.image(0, 0, "city_of_legends_hall").setDepth(1);
      this.ellieHero = this.add.image(0, 0, "ellie").setDepth(28);
      this.createHudAndSidebar();
      this.createGuardians();
      this.createCelebratingCitizens();
      this.layoutAll();
      this.refreshSongButtons();
      sound.startChoir(startSongId, (_step, beatPulse) => {
        if (beatPulse && this.scene.isActive("ChoirScene")) {
          this.pulseActiveGuardians();
        }
      });
      spawnConfettiBurst(this, this.scale.width * 0.4, this.scale.height * 0.4, 48, 70);
      const onResize = () => this.layoutAll();
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
        sound.stopChoir();
      });
    }
    createHudAndSidebar() {
      this.hudBarBg = this.add.graphics().setDepth(35);
      this.backBtn = createKawaiiButton(
        this,
        68,
        34,
        104,
        38,
        "\u2190 Map",
        9133302,
        16777215,
        "#ffffff",
        () => {
          sound.stopChoir();
          this.scene.start("WorldMapScene");
        },
        16
      );
      this.backBtn.container.setDepth(40);
      this.titleText = this.add.text(0, 34, "City of Legends \u2022 Guardian Choir", {
        fontFamily: "LilitaOne, VarelaRound, sans-serif",
        fontSize: "20px",
        color: "#9d174d"
      }).setOrigin(0.5).setDepth(40);
      this.activeCountText = this.add.text(0, 34, "Singing: 10 / 10", {
        fontFamily: "LilitaOne, VarelaRound, sans-serif",
        fontSize: "17px",
        color: "#0f766e"
      }).setOrigin(0.5).setDepth(40);
      this.allOnBtn = createKawaiiButton(
        this,
        0,
        34,
        104,
        38,
        "All On",
        1357990,
        16777215,
        "#ffffff",
        () => {
          sound.setAllGuardiansActive(true);
          for (const n of this.guardianNodes) {
            n.active = true;
            this.refreshGuardianVisual(n);
          }
          gameStore.activeGuardians = sound.getActiveGuardians();
          gameStore.syncWindowGame();
          this.activeCountText.setText(`Singing: ${this.guardianNodes.length} / 10`);
        },
        15
      );
      this.allOnBtn.container.setDepth(40);
      this.muteBtn = createMuteButton(this, 0, 34);
      this.muteBtn.container.setDepth(40);
      this.sidebarBg = this.add.graphics().setDepth(32);
      this.sidebarTitle = this.add.text(0, 0, "Select a Song (5)", {
        fontFamily: "LilitaOne, VarelaRound, sans-serif",
        fontSize: "18px",
        color: "#9d174d"
      }).setOrigin(0.5).setDepth(35);
      for (const song of CHOIR_SONGS) {
        const container = this.add.container(0, 0).setDepth(36);
        const bg = this.add.graphics();
        const titleText = this.add.text(0, -10, song.title, {
          fontFamily: "LilitaOne, VarelaRound, sans-serif",
          fontSize: "14px",
          color: "#3b1c4a"
        }).setOrigin(0.5);
        const subText = this.add.text(0, 10, song.subtitle, {
          fontFamily: "VarelaRound, sans-serif",
          fontSize: "11px",
          color: "#64748b"
        }).setOrigin(0.5);
        container.add([bg, titleText, subText]);
        container.setSize(220, 56);
        container.setInteractive({ useHandCursor: true });
        container.on("pointerdown", () => {
          sound.unlock();
          sound.playClick();
          sound.setSong(song.id);
          gameStore.activeSongId = song.id;
          gameStore.syncWindowGame();
          this.refreshSongButtons();
        });
        this.songButtons.push({ songId: song.id, container, bg, titleText, subText });
      }
    }
    createGuardians() {
      GUARDIAN_ORDER.forEach((cityId, idx) => {
        const city = getCityById(cityId);
        const container = this.add.container(0, 0).setDepth(idx < 5 ? 18 : 22);
        const halo = this.add.circle(0, -18, 50, city.themeColor, 0.28);
        const gBoost = city.guardianScaleBoost ?? 1;
        const sprite = this.add.image(0, -24, city.guardianKey).setScale(0.23 * gBoost);
        const badgeBg = this.add.graphics();
        const nameTxt = this.add.text(0, 48, city.guardianName, {
          fontFamily: "LilitaOne, VarelaRound, sans-serif",
          fontSize: "13px",
          color: "#3b1c4a"
        }).setOrigin(0.5);
        const statusText = this.add.text(0, 64, `${city.instrumentLabel}`, {
          fontFamily: "VarelaRound, sans-serif",
          fontSize: "11px",
          color: "#0f766e"
        }).setOrigin(0.5);
        container.add([halo, sprite, badgeBg, nameTxt, statusText]);
        container.setSize(112, 138);
        container.setInteractive({ useHandCursor: true });
        const node = {
          city,
          container,
          sprite,
          halo,
          badgeBg,
          statusText,
          baseY: 0,
          active: true
        };
        this.refreshGuardianVisual(node);
        container.on("pointerdown", () => {
          sound.unlock();
          node.active = !node.active;
          sound.setGuardianActive(city.id, node.active);
          sound.playToggleGuardian(node.active);
          this.refreshGuardianVisual(node);
          gameStore.activeGuardians = sound.getActiveGuardians();
          gameStore.syncWindowGame();
          this.activeCountText.setText(`Singing: ${gameStore.activeGuardians.length} / 10`);
        });
        this.guardianNodes.push(node);
      });
    }
    createCelebratingCitizens() {
      GUARDIAN_ORDER.forEach((cityId, idx) => {
        const city = getCityById(cityId);
        const sp = this.add.image(0, 0, city.townSheetKey, idx % 4).setOrigin(0.5, 0.96).setDepth(26).setFlipX(idx >= 5);
        this.celebratingCitizens.push({ sprite: sp, baseY: 0, phase: idx * 0.65 });
      });
    }
    refreshGuardianVisual(node) {
      node.badgeBg.clear();
      drawRoundedBox(
        node.badgeBg,
        -58,
        36,
        116,
        40,
        13,
        node.active ? 16775420 : 14870768,
        0.96,
        node.active ? node.city.themeColor : 9741240,
        2.5
      );
      node.sprite.setAlpha(node.active ? 1 : 0.4);
      node.halo.setVisible(node.active);
      node.statusText.setText(node.active ? `${node.city.instrumentLabel} (ON)` : "Muted (Tap)");
      node.statusText.setColor(node.active ? "#0f766e" : "#64748b");
    }
    refreshSongButtons() {
      const activeId = sound.getCurrentSongId();
      const portrait = this.scale.width < 740;
      const btnW = portrait ? Math.max(115, Math.floor((this.sidebarRect.w - 36) / 5)) : this.sidebarRect.w - 24;
      const btnH = portrait ? Math.max(54, this.sidebarRect.h - 46) : 56;
      for (const btn of this.songButtons) {
        const song = getChoirSong(btn.songId);
        const isSelected = btn.songId === activeId;
        btn.bg.clear();
        drawRoundedBox(
          btn.bg,
          -btnW / 2,
          -btnH / 2,
          btnW,
          btnH,
          14,
          isSelected ? 16642808 : 16777215,
          1,
          isSelected ? 15485081 : 13358561,
          isSelected ? 3.5 : 2
        );
        btn.titleText.setColor(isSelected ? "#be185d" : "#334155");
        btn.subText.setText(isSelected ? "* NOW PLAYING *" : song.subtitle);
        btn.subText.setColor(isSelected ? "#db2777" : "#64748b");
      }
    }
    pulseActiveGuardians() {
      for (const c of this.celebratingCitizens) {
        this.tweens.add({
          targets: c.sprite,
          y: c.baseY - 7,
          duration: 130,
          yoyo: true,
          ease: "Quad.easeOut"
        });
      }
      for (const node of this.guardianNodes) {
        if (!node.active) continue;
        this.tweens.add({
          targets: node.sprite,
          y: -32,
          duration: 120,
          yoyo: true,
          ease: "Quad.easeOut"
        });
        if (Math.random() < 0.32) {
          const note = this.add.circle(
            node.container.x + import_phaser3.default.Math.Between(-24, 24),
            node.container.y - 48,
            5,
            node.city.themeColor,
            0.9
          ).setDepth(30);
          this.tweens.add({
            targets: note,
            y: note.y - 38,
            alpha: 0,
            scale: 1.5,
            duration: 750,
            ease: "Quad.easeOut",
            onComplete: () => note.destroy()
          });
        }
      }
    }
    layoutAll() {
      const { width, height } = this.scale;
      const portrait = width < 740;
      const topH = 66;
      const bgFit = fitCover(2048, 1024, width, height);
      this.bgImg.setPosition(bgFit.x, bgFit.y).setScale(bgFit.scale);
      this.hudBarBg.clear();
      drawRoundedBox(this.hudBarBg, 10, 8, width - 20, 52, 22, 16775420, 0.94, 15485081, 3);
      this.backBtn.container.setPosition(68, 34);
      this.muteBtn.container.setPosition(width - 76, 34);
      this.allOnBtn.container.setPosition(width - 196, 34);
      if (portrait) {
        this.titleText.setPosition(width * 0.42, 24).setFontSize("14px");
        this.activeCountText.setPosition(width * 0.42, 44).setFontSize("13px");
        this.allOnBtn.container.setVisible(false);
      } else {
        this.allOnBtn.container.setVisible(true);
        this.titleText.setPosition(width * 0.37, 34).setFontSize("19px");
        this.activeCountText.setPosition(width - 332, 34).setFontSize("16px");
      }
      if (portrait) {
        const sideH = Math.min(138, Math.round(height * 0.24));
        this.stageRect = { x: 8, y: topH + 6, w: width - 16, h: height - topH - sideH - 18 };
        this.sidebarRect = { x: 8, y: height - sideH - 8, w: width - 16, h: sideH };
      } else {
        const sideW = Math.min(280, Math.max(220, Math.round(width * 0.23)));
        this.stageRect = { x: 10, y: topH + 6, w: width - sideW - 24, h: height - topH - 16 };
        this.sidebarRect = { x: width - sideW - 10, y: topH + 6, w: sideW, h: height - topH - 16 };
      }
      const gScale = import_phaser3.default.Math.Clamp(this.stageRect.w / 1020, 0.56, 1);
      const backRowY = this.stageRect.y + this.stageRect.h * 0.36;
      const frontRowY = this.stageRect.y + this.stageRect.h * 0.62;
      this.guardianNodes.forEach((node, idx) => {
        const row = idx < 5 ? 0 : 1;
        const col = idx % 5;
        const spanW = this.stageRect.w * (row === 0 ? 0.8 : 0.86);
        const startX = this.stageRect.x + (this.stageRect.w - spanW) / 2;
        const gx = startX + (col + 0.5) / 5 * spanW;
        const gy = row === 0 ? backRowY : frontRowY;
        node.baseY = gy;
        node.container.setPosition(gx, gy).setScale(gScale);
      });
      const citScale = import_phaser3.default.Math.Clamp(this.stageRect.h * 0.095, 36, 56) / 252;
      const citY = this.stageRect.y + this.stageRect.h * 0.96;
      this.celebratingCitizens.forEach((c, idx) => {
        const leftSide = idx < 5;
        const slot = idx % 5;
        const cx = leftSide ? this.stageRect.x + this.stageRect.w * (0.07 + slot * 0.082) : this.stageRect.x + this.stageRect.w * (0.61 + slot * 0.082);
        c.baseY = citY;
        c.sprite.setPosition(cx, citY).setScale(citScale);
      });
      this.ellieHero.setPosition(this.stageRect.x + this.stageRect.w / 2, this.stageRect.y + this.stageRect.h * 0.88).setScale(import_phaser3.default.Math.Clamp(this.stageRect.h / 1700, 0.2, 0.32));
      this.sidebarBg.clear();
      drawRoundedBox(
        this.sidebarBg,
        this.sidebarRect.x,
        this.sidebarRect.y,
        this.sidebarRect.w,
        this.sidebarRect.h,
        22,
        16775420,
        0.95,
        15485081,
        3
      );
      if (portrait) {
        this.sidebarTitle.setPosition(this.sidebarRect.x + this.sidebarRect.w / 2, this.sidebarRect.y + 18).setFontSize("14px");
        const btnW = Math.max(115, Math.floor((this.sidebarRect.w - 36) / 5));
        const btnH = Math.max(54, this.sidebarRect.h - 46);
        const startX = this.sidebarRect.x + 10 + btnW / 2;
        const cy = this.sidebarRect.y + 38 + btnH / 2;
        this.songButtons.forEach((btn, idx) => {
          btn.container.setPosition(startX + idx * (btnW + 4), cy).setSize(btnW, btnH);
          btn.titleText.setFontSize("11px").setWordWrapWidth(btnW - 10);
          btn.subText.setFontSize("9px");
        });
      } else {
        const cx = this.sidebarRect.x + this.sidebarRect.w / 2;
        this.sidebarTitle.setPosition(cx, this.sidebarRect.y + 28).setFontSize("18px");
        const btnW = this.sidebarRect.w - 24;
        const availH = Math.max(260, this.sidebarRect.h - 68);
        const stepY = Math.min(72, availH / 5);
        const firstY = this.sidebarRect.y + 56 + stepY / 2;
        this.songButtons.forEach((btn, idx) => {
          btn.container.setPosition(cx, firstY + idx * stepY).setSize(btnW, 56);
          btn.titleText.setFontSize("14px").setWordWrapWidth(btnW - 16);
          btn.subText.setFontSize("11px");
        });
      }
      this.refreshSongButtons();
    }
  };

  // src/scenes/GatesScene.ts
  var import_phaser4 = __toESM(require_phaser_global_shim());
  var GatesScene = class extends import_phaser4.default.Scene {
    bgImg;
    ellieHero;
    hudBarBg;
    trayBg;
    titleText;
    progressText;
    hintText;
    backBtn;
    muteBtn;
    keyholes = [];
    keys = [];
    selectedKeyId = null;
    insertedCount = 0;
    gateFinished = false;
    toastContainer;
    victoryModal;
    constructor() {
      super({ key: "GatesScene" });
    }
    preload() {
      if (!this.textures.exists("city_of_legends_gates")) {
        this.load.image("city_of_legends_gates", "assets/backgrounds/city_of_legends_gates.png");
      }
      for (const city of CITIES) {
        if (!this.textures.exists(city.keySpriteKey)) {
          this.load.image(city.keySpriteKey, city.keyPath);
        }
      }
    }
    create() {
      hideTouchGamepad();
      this.keyholes = [];
      this.keys = [];
      this.selectedKeyId = null;
      this.insertedCount = 0;
      this.gateFinished = false;
      this.toastContainer = void 0;
      this.victoryModal = void 0;
      gameStore.sceneName = "GatesScene";
      gameStore.screen = "playing";
      gameStore.insertedLocks = [];
      gameStore.syncWindowGame();
      sound.playBgm("map");
      this.cameras.main.setBackgroundColor("#dbeafe");
      this.bgImg = this.add.image(0, 0, "city_of_legends_gates").setDepth(1);
      this.ellieHero = this.add.image(0, 0, "ellie").setDepth(12);
      this.createHud();
      this.createKeyholes();
      this.createKeyTray();
      this.layoutAll();
      const onResize = () => this.layoutAll();
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
      });
    }
    createHud() {
      this.hudBarBg = this.add.graphics().setDepth(30);
      this.backBtn = createKawaiiButton(
        this,
        68,
        34,
        104,
        38,
        "\u2190 Map",
        9133302,
        16777215,
        "#ffffff",
        () => this.scene.start("WorldMapScene"),
        16
      );
      this.backBtn.container.setDepth(35);
      this.titleText = this.add.text(0, 34, "The City of Legends \u2022 Grand Gates", {
        fontFamily: "LilitaOne, VarelaRound, sans-serif",
        fontSize: "21px",
        color: "#9d174d"
      }).setOrigin(0.5).setDepth(35);
      this.progressText = this.add.text(0, 34, "Locks: 0 / 10", {
        fontFamily: "LilitaOne, VarelaRound, sans-serif",
        fontSize: "18px",
        color: "#b45309"
      }).setOrigin(0.5).setDepth(35);
      this.muteBtn = createMuteButton(this, 0, 34);
      this.muteBtn.container.setDepth(35);
      this.trayBg = this.add.graphics().setDepth(22);
      this.hintText = this.add.text(0, 0, "Drag each city key into its matching themed keyhole on the gate!", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "14px",
        color: "#3b1c4a"
      }).setOrigin(0.5).setDepth(26);
    }
    createKeyholes() {
      for (const city of CITIES) {
        const container = this.add.container(0, 0).setDepth(16);
        const ring = this.add.graphics();
        this.drawKeyholeRing(ring, city.themeColor, false, false);
        const slot = this.add.graphics();
        slot.fillStyle(1973067, 0.9);
        slot.fillCircle(0, -4, 6);
        slot.fillTriangle(0, -4, -5, 11, 5, 11);
        const tagW = 86;
        const tagBg = this.add.graphics();
        drawRoundedBox(tagBg, -tagW / 2, 23, tagW, 18, 9, 16775420, 0.92, city.themeColor, 2);
        const tagTxt = this.add.text(
          0,
          32,
          city.regionName === "Sub-Saharan Africa" ? "Africa" : city.regionName === "North America" ? "Redwoods" : city.regionName === "Amazon Rainforest" ? "Amazon" : city.regionName,
          {
            fontFamily: "VarelaRound, sans-serif",
            fontSize: "10px",
            color: "#3b1c4a"
          }
        ).setOrigin(0.5);
        const filledKey = this.add.image(0, 0, city.keySpriteKey).setScale(0.2).setVisible(false);
        container.add([ring, slot, filledKey, tagBg, tagTxt]);
        container.setSize(52, 52);
        container.setInteractive({ useHandCursor: true });
        const node = { city, container, ring, filledKey, filled: false };
        container.on("pointerdown", () => {
          if (this.gateFinished || node.filled || !this.selectedKeyId) return;
          const chosen = this.keys.find((k) => k.city.id === this.selectedKeyId && !k.inserted);
          if (chosen) {
            this.tryInsertKey(chosen, node);
          }
        });
        this.keyholes.push(node);
      }
    }
    drawKeyholeRing(g, color, highlight, filled) {
      g.clear();
      g.fillStyle(filled ? 16708551 : color, filled ? 1 : 0.88);
      g.fillCircle(0, 0, highlight ? 25 : 22);
      g.lineStyle(highlight ? 4 : 3, filled ? 16096779 : 16777215, 1);
      g.strokeCircle(0, 0, highlight ? 25 : 22);
    }
    createKeyTray() {
      const trayOrder = [...CITIES].sort((a, b) => a.cityName.localeCompare(b.cityName));
      for (const city of trayOrder) {
        const container = this.add.container(0, 0).setDepth(38);
        const bg = this.add.graphics();
        drawRoundedBox(bg, -28, -38, 56, 76, 14, 16777215, 0.94, city.themeColor, 2.5);
        const sprite = this.add.image(0, -6, city.keySpriteKey).setScale(0.21);
        const shortRegion = city.regionName === "Sub-Saharan Africa" ? "Africa" : city.regionName === "North America" ? "Redwoods" : city.regionName === "Amazon Rainforest" ? "Amazon" : city.regionName;
        const label = this.add.text(0, 26, shortRegion, {
          fontFamily: "VarelaRound, sans-serif",
          fontSize: "10px",
          color: "#3b1c4a"
        }).setOrigin(0.5);
        container.add([bg, sprite, label]);
        container.setSize(60, 78);
        container.setInteractive({ draggable: true, useHandCursor: true });
        this.input.setDraggable(container);
        const keyObj = {
          city,
          container,
          sprite,
          homeX: 0,
          homeY: 0,
          inserted: false
        };
        let dragStartX = 0;
        let dragStartY = 0;
        container.on("dragstart", () => {
          if (keyObj.inserted || this.gateFinished) return;
          sound.unlock();
          sound.playClick();
          dragStartX = container.x;
          dragStartY = container.y;
          container.setDepth(65);
          this.tweens.add({ targets: container, scale: 1.18, duration: 90 });
        });
        container.on("drag", (_ptr, dragX, dragY) => {
          if (keyObj.inserted || this.gateFinished) return;
          container.setPosition(dragX, dragY);
          this.highlightNearestKeyhole(dragX, dragY);
        });
        container.on("dragend", () => {
          if (keyObj.inserted || this.gateFinished) return;
          this.clearKeyholeHighlights();
          container.setDepth(38);
          this.tweens.add({ targets: container, scale: 1, duration: 90 });
          const movedDist = import_phaser4.default.Math.Distance.Between(dragStartX, dragStartY, container.x, container.y);
          const nearest = this.findNearestKeyhole(container.x, container.y, 56);
          if (nearest) {
            this.tryInsertKey(keyObj, nearest);
          } else if (movedDist < 10) {
            this.selectedKeyId = keyObj.city.id;
            this.showToast(`Selected ${keyObj.city.cityName} key! Now tap its lock on the gate.`);
            this.tweens.add({ targets: container, x: keyObj.homeX, y: keyObj.homeY, duration: 150 });
          } else {
            this.tweens.add({
              targets: container,
              x: keyObj.homeX,
              y: keyObj.homeY,
              duration: 240,
              ease: "Back.easeOut"
            });
          }
        });
        this.keys.push(keyObj);
      }
    }
    findNearestKeyhole(x, y, maxDist) {
      let best = null;
      let bestD = maxDist;
      for (const node of this.keyholes) {
        if (node.filled) continue;
        const d = import_phaser4.default.Math.Distance.Between(x, y, node.container.x, node.container.y);
        if (d < bestD) {
          bestD = d;
          best = node;
        }
      }
      return best;
    }
    highlightNearestKeyhole(x, y) {
      const nearest = this.findNearestKeyhole(x, y, 56);
      for (const node of this.keyholes) {
        if (node.filled) continue;
        this.drawKeyholeRing(node.ring, node.city.themeColor, nearest === node, false);
      }
    }
    clearKeyholeHighlights() {
      for (const node of this.keyholes) {
        if (!node.filled) {
          this.drawKeyholeRing(node.ring, node.city.themeColor, false, false);
        }
      }
    }
    tryInsertKey(keyObj, node) {
      if (keyObj.city.id === node.city.id) {
        keyObj.inserted = true;
        node.filled = true;
        this.selectedKeyId = null;
        this.insertedCount++;
        gameStore.insertedLocks = [...gameStore.insertedLocks, node.city.id];
        gameStore.syncWindowGame();
        sound.playLockSnap(this.insertedCount - 1);
        this.drawKeyholeRing(node.ring, node.city.themeColor, false, true);
        node.filledKey.setVisible(true);
        spawnConfettiBurst(this, node.container.x, node.container.y, 16, 60);
        keyObj.container.disableInteractive();
        keyObj.container.setVisible(false);
        this.progressText.setText(`Locks: ${this.insertedCount} / 10`);
        if (this.insertedCount >= 10) {
          this.openGrandGates();
        }
      } else {
        sound.playLockMismatch();
        this.showToast(`That key belongs to ${keyObj.city.regionName}! Match the crest on the gate.`);
        this.tweens.add({
          targets: keyObj.container,
          x: keyObj.homeX,
          y: keyObj.homeY,
          duration: 260,
          ease: "Back.easeOut"
        });
      }
    }
    openGrandGates() {
      this.gateFinished = true;
      gameStore.markGatesOpened();
      sound.playGateOpenFanfare();
      const { width, height } = this.scale;
      spawnConfettiBurst(this, width * 0.5, height * 0.42, 85, 90);
      this.time.delayedCall(350, () => spawnConfettiBurst(this, width * 0.35, height * 0.35, 45, 90));
      this.time.delayedCall(550, () => spawnConfettiBurst(this, width * 0.65, height * 0.35, 45, 90));
      const glow = this.add.ellipse(width * 0.5, height * 0.45, 40, 260, 16710083, 0.9).setDepth(20);
      this.tweens.add({
        targets: glow,
        scaleX: 7,
        scaleY: 1.5,
        alpha: 0.96,
        duration: 900,
        ease: "Cubic.easeOut"
      });
      this.time.delayedCall(950, () => {
        const modal = this.add.container(0, 0).setDepth(95);
        this.victoryModal = modal;
        const scrim = this.add.rectangle(width / 2, height / 2, width, height, 1970232, 0.48);
        scrim.setInteractive();
        const cardW = Math.min(540, width - 36);
        const cardH = Math.min(280, height - 48);
        const cx = width / 2;
        const cy = height / 2;
        const card = this.add.graphics();
        drawRoundedBox(card, cx - cardW / 2, cy - cardH / 2, cardW, cardH, 30, 16776171, 0.98, 16498468, 5);
        const h1 = this.add.text(cx, cy - 66, "The Gates Are Open!", {
          fontFamily: "LilitaOne, VarelaRound, sans-serif",
          fontSize: "32px",
          color: "#be185d"
        }).setOrigin(0.5);
        const body = this.add.text(
          cx,
          cy - 10,
          "All 10 keys unlocked The City of Legends!\nHear all ten legendary guardians sing together in harmony!",
          {
            fontFamily: "VarelaRound, sans-serif",
            fontSize: "16px",
            color: "#475569",
            align: "center",
            wordWrap: { width: cardW - 48 }
          }
        ).setOrigin(0.5);
        const enterBtn = createKawaiiButton(
          this,
          cx,
          cy + 74,
          250,
          52,
          "Enter City of Legends!",
          1357990,
          16777215,
          "#ffffff",
          () => {
            this.scene.start("ChoirScene");
          },
          20
        );
        modal.add([scrim, card, h1, body, enterBtn.container]);
      });
    }
    showToast(message) {
      if (this.toastContainer) {
        this.toastContainer.destroy();
      }
      const { width } = this.scale;
      const container = this.add.container(width / 2, 84).setDepth(75);
      this.toastContainer = container;
      const w = Math.min(width - 36, Math.max(260, message.length * 7.8 + 38));
      const bg = this.add.graphics();
      drawRoundedBox(bg, -w / 2, -17, w, 34, 17, 3873866, 0.92, 16707722, 2);
      const txt = this.add.text(0, 0, message, {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "13px",
        color: "#ffffff"
      }).setOrigin(0.5);
      container.add([bg, txt]);
      this.tweens.add({
        targets: container,
        alpha: 0,
        delay: 2e3,
        duration: 350,
        onComplete: () => {
          if (this.toastContainer === container) this.toastContainer = void 0;
          container.destroy();
        }
      });
    }
    layoutAll() {
      const { width, height } = this.scale;
      const compact = width < 720;
      const bgFit = fitCover(2048, 1024, width, height);
      this.bgImg.setPosition(bgFit.x, bgFit.y).setScale(bgFit.scale);
      this.ellieHero.setPosition(Math.max(76, width * 0.14), height * 0.65).setScale(import_phaser4.default.Math.Clamp(height / 1450, 0.3, 0.48));
      this.hudBarBg.clear();
      drawRoundedBox(this.hudBarBg, 10, 8, width - 20, 52, 22, 16775420, 0.94, 16498468, 3);
      this.backBtn.container.setPosition(68, 34);
      this.muteBtn.container.setPosition(width - 76, 34);
      if (compact) {
        this.titleText.setPosition(width * 0.45, 24).setFontSize("15px");
        this.progressText.setPosition(width * 0.45, 44).setFontSize("14px");
      } else {
        this.titleText.setPosition(width * 0.43, 34).setFontSize("20px");
        this.progressText.setPosition(width - 210, 34).setFontSize("18px");
      }
      const imgW = 2048 * bgFit.scale;
      const imgH = 1024 * bgFit.scale;
      const imgLeft = bgFit.x - imgW / 2;
      const imgTop = bgFit.y - imgH / 2;
      const lockScale = import_phaser4.default.Math.Clamp(height / 850, 0.72, 1.05);
      for (const node of this.keyholes) {
        const lx = imgLeft + node.city.lockNx * imgW;
        const ly = imgTop + node.city.lockNy * imgH;
        node.container.setPosition(lx, ly).setScale(lockScale);
      }
      const twoRows = width < 760;
      const trayH = twoRows ? 174 : 112;
      const trayW = Math.min(width - 24, twoRows ? width - 20 : 880);
      const trayX = width / 2 - trayW / 2;
      const trayY = height - trayH - 10;
      this.trayBg.clear();
      drawRoundedBox(this.trayBg, trayX, trayY, trayW, trayH, 22, 16775420, 0.94, 16744118, 3);
      this.hintText.setPosition(width / 2, trayY + 16).setFontSize(compact ? "11px" : "14px");
      const cols = twoRows ? 5 : 10;
      const colSpacing = (trayW - 24) / cols;
      const keyScale = twoRows ? 0.78 : Math.min(1, colSpacing / 72);
      this.keys.forEach((k, idx) => {
        const row = twoRows ? Math.floor(idx / 5) : 0;
        const col = twoRows ? idx % 5 : idx;
        const hx = trayX + 12 + colSpacing * (col + 0.5);
        const hy = trayY + (twoRows ? 56 + row * 74 : 66);
        k.homeX = hx;
        k.homeY = hy;
        if (!k.inserted) {
          k.container.setPosition(hx, hy).setScale(keyScale);
        }
      });
    }
  };

  // src/scenes/SearchScene.ts
  var import_phaser5 = __toESM(require_phaser_global_shim());
  var SearchScene = class extends import_phaser5.default.Scene {
    city;
    playRect = { x: 0, y: 0, w: 900, h: 600 };
    imgBounds = { x: 0, y: 0, w: 900, h: 450, scale: 1 };
    sidebarRect = { x: 920, y: 70, w: 340, h: 630 };
    bgImage;
    frameGraphics;
    hudBarBg;
    sidebarBg;
    titleText;
    foundCounterText;
    sidebarPromptText;
    backBtn;
    muteBtn;
    hintBtn;
    hintBtnPortrait = null;
    guardianMini;
    sceneItems = [];
    townProps = [];
    citizens = [];
    sidebarCards = [];
    activeItemName = null;
    foundSet = /* @__PURE__ */ new Set();
    penaltyActive = false;
    penaltyBanner;
    toastContainer;
    modalOverlay;
    introOpen = true;
    victoryOpen = false;
    pendingCityId = "greenland";
    constructor() {
      super({ key: "SearchScene" });
    }
    init(data) {
      this.pendingCityId = data?.cityId ?? gameStore.currentCityId ?? "greenland";
    }
    preload() {
      const city = getCityById(this.pendingCityId) ?? getCityById("greenland");
      if (!this.textures.exists(city.bgKey)) {
        this.load.image(city.bgKey, city.bgPath);
      }
      if (!this.textures.exists(city.guardianKey)) {
        this.load.image(city.guardianKey, city.guardianPath);
      }
      if (!this.textures.exists(city.keySpriteKey)) {
        this.load.image(city.keySpriteKey, city.keyPath);
      }
      if (!this.textures.exists(city.itemsSheetKey)) {
        this.load.spritesheet(city.itemsSheetKey, city.itemsSheetPath, {
          frameWidth: 512,
          frameHeight: 512
        });
      }
      if (!this.textures.exists(city.townSheetKey)) {
        this.load.spritesheet(city.townSheetKey, city.townSheetPath, {
          frameWidth: city.townSheetFrameSize,
          frameHeight: city.townSheetFrameSize
        });
      }
      if (!this.textures.exists(city.photoKey)) {
        this.load.image(city.photoKey, city.photoPath);
      }
    }
    create(data) {
      hideTouchGamepad();
      const chosenId = data?.cityId ?? this.pendingCityId ?? gameStore.currentCityId ?? "greenland";
      this.city = getCityById(chosenId) ?? getCityById("greenland");
      this.sceneItems = [];
      this.townProps = [];
      this.citizens = [];
      this.sidebarCards = [];
      this.activeItemName = null;
      this.foundSet.clear();
      this.penaltyActive = false;
      this.introOpen = true;
      this.victoryOpen = false;
      this.penaltyBanner = void 0;
      this.toastContainer = void 0;
      this.modalOverlay = void 0;
      this.hintBtn = void 0;
      this.hintBtnPortrait = null;
      gameStore.sceneName = "SearchScene";
      gameStore.screen = "playing";
      gameStore.currentCityId = this.city.id;
      gameStore.activeSearchItem = null;
      gameStore.foundItems = [];
      gameStore.penaltyActive = false;
      gameStore.syncWindowGame();
      sound.playBgm("search");
      this.cameras.main.setBackgroundColor("#fdebf4");
      this.frameGraphics = this.add.graphics().setDepth(2);
      this.bgImage = this.add.image(0, 0, this.city.bgKey).setOrigin(0, 0).setDepth(5);
      this.bgImage.setInteractive({ useHandCursor: true });
      this.bgImage.on("pointerdown", (pointer) => {
        this.handleCitySceneClick(pointer.x, pointer.y);
      });
      this.spawnTownProps();
      this.ensureGlowTexture();
      this.spawnHiddenItems();
      this.spawnBusyCrowd();
      this.createHudAndSidebar();
      this.layoutAll();
      this.refreshSidebarStyles();
      this.showIntroModal();
      const onResize = () => this.layoutAll();
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
      });
    }
    update(time, delta) {
      const dt = Math.min(0.05, delta / 1e3);
      const t = time * 28e-4;
      const baseTownScale = this.getBaseTownSpriteScale();
      for (const c of this.citizens) {
        let bobY = 0;
        let tiltAngle = 0;
        if (c.hopTimer > 0) {
          c.hopTimer = Math.max(0, c.hopTimer - dt);
          bobY -= Math.sin(c.hopTimer / 0.45 * Math.PI) * 14;
        }
        if (c.def.behavior === "stroll" && c.def.path.length > 1) {
          if (c.pauseTimer > 0) {
            c.pauseTimer -= dt;
            bobY += Math.sin(t * 1.4 + c.walkPhase) * 1.5;
          } else {
            const nextIdx = c.wpIndex + c.dir;
            const target = c.def.path[nextIdx];
            if (target) {
              const dx = target.nx - c.curNx;
              const dy = target.ny - c.curNy;
              const dist = Math.hypot(dx, dy);
              const step = (c.def.speed ?? 0.032) * dt;
              if (Math.abs(dx) > 5e-4) {
                c.sprite.setFlipX(dx < 0);
              }
              if (dist <= step) {
                c.curNx = target.nx;
                c.curNy = target.ny;
                c.wpIndex = nextIdx;
                c.pauseTimer = import_phaser5.default.Math.FloatBetween(0.55, 1.35);
                if (c.wpIndex === c.def.path.length - 1) {
                  c.dir = -1;
                } else if (c.wpIndex === 0) {
                  c.dir = 1;
                }
              } else {
                c.curNx += dx / dist * step;
                c.curNy += dy / dist * step;
              }
              c.walkPhase += dt * 10.5;
              bobY -= Math.abs(Math.sin(c.walkPhase)) * 4.2;
              tiltAngle = Math.sin(c.walkPhase) * 3.8;
            }
          }
        } else if (c.def.behavior === "chat") {
          c.walkPhase += dt * 3.5;
          bobY += Math.sin(c.walkPhase) * 2.2;
          tiltAngle = Math.sin(c.walkPhase * 0.7) * 2.5;
          c.emoteCooldown -= dt;
          if (c.emoteCooldown <= 0 && !this.introOpen && !this.victoryOpen) {
            c.emoteCooldown = import_phaser5.default.Math.FloatBetween(3.4, 6.2);
            this.spawnCitizenEmote(c.sprite.x, c.sprite.y - c.sprite.displayHeight * 0.56);
          }
        } else {
          c.walkPhase += dt * 4.2;
          bobY += Math.abs(Math.sin(c.walkPhase)) * -2.6;
          tiltAngle = Math.sin(c.walkPhase * 0.8) * 2.8;
          c.emoteCooldown -= dt;
          if (c.emoteCooldown <= 0 && !this.introOpen && !this.victoryOpen) {
            c.emoteCooldown = import_phaser5.default.Math.FloatBetween(4.2, 7.5);
            this.spawnCitizenEmote(c.sprite.x, c.sprite.y - c.sprite.displayHeight * 0.58, true);
          }
        }
        const px = this.imgBounds.x + c.curNx * this.imgBounds.w;
        const py = this.imgBounds.y + c.curNy * this.imgBounds.h;
        const depthScale = (c.def.scale ?? 0.9) * (0.86 + c.curNy * 0.24);
        const sc = baseTownScale * depthScale;
        c.sprite.setPosition(px, py + bobY).setScale(sc).setAngle(tiltAngle);
        c.sprite.setDepth(13 + Math.round(c.curNy * 8));
        c.shadow.setPosition(px, py - 2).setDisplaySize(Math.max(18, 34 * depthScale), 8);
        c.shadow.setDepth(12 + Math.round(c.curNy * 8));
      }
    }
    getBaseTownSpriteScale() {
      const targetPx = import_phaser5.default.Math.Clamp(this.imgBounds.w * 0.056, 30, 62);
      return targetPx / 252;
    }
    spawnCitizenEmote(x, y, isSparkle = false) {
      const glyphs = isSparkle ? ["\u2726", "\u2605", "\u266A"] : ["\u2665", "\u266A", "\u2726", "!"];
      const colors = ["#ec4899", "#f59e0b", "#06b6d4", "#8b5cf6"];
      const txt = this.add.text(x, y, glyphs[import_phaser5.default.Math.Between(0, glyphs.length - 1)], {
        fontFamily: "LilitaOne, sans-serif",
        fontSize: "13px",
        color: colors[import_phaser5.default.Math.Between(0, colors.length - 1)],
        stroke: "#ffffff",
        strokeThickness: 3
      }).setOrigin(0.5).setDepth(24);
      this.tweens.add({
        targets: txt,
        y: y - 22,
        alpha: 0,
        duration: 950,
        ease: "Quad.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    spawnTownProps() {
      for (const prop of this.city.props) {
        const sp = this.add.image(0, 0, this.city.townSheetKey, prop.frame).setOrigin(0.5, 0.94).setFlipX(Boolean(prop.flipX)).setDepth(10 + Math.round(prop.ny * 4));
        this.townProps.push({ def: prop, sprite: sp });
      }
    }
    spawnBusyCrowd() {
      this.city.citizens.forEach((def, idx) => {
        const start = def.path[0] ?? { nx: 0.5, ny: 0.65 };
        const shadow = this.add.ellipse(0, 0, 28, 8, 1973067, 0.2).setDepth(12);
        const sp = this.add.image(0, 0, this.city.townSheetKey, def.frame).setOrigin(0.5, 0.95).setFlipX(Boolean(def.flipX)).setDepth(15);
        this.citizens.push({
          def,
          sprite: sp,
          shadow,
          curNx: start.nx,
          curNy: start.ny,
          wpIndex: 0,
          dir: 1,
          pauseTimer: import_phaser5.default.Math.FloatBetween(0, 0.9),
          walkPhase: idx * 1.4,
          emoteCooldown: import_phaser5.default.Math.FloatBetween(1.8, 5.2),
          hopTimer: 0
        });
      });
    }
    getItemBaseScale(entry) {
      const baseItemScale = import_phaser5.default.Math.Clamp(this.imgBounds.w / 950, 0.48, 1.05) * 1.44;
      return (entry.def.scale ?? 0.054) * baseItemScale;
    }
    ensureGlowTexture() {
      if (this.textures.exists("search_item_glow")) return;
      const tex = this.textures.createCanvas("search_item_glow", 256, 256);
      if (!tex) return;
      const ctx = tex.getContext();
      const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 128);
      grad.addColorStop(0, "rgba(255, 252, 220, 0.92)");
      grad.addColorStop(0.35, "rgba(254, 240, 138, 0.72)");
      grad.addColorStop(0.68, "rgba(251, 191, 36, 0.34)");
      grad.addColorStop(1, "rgba(251, 191, 36, 0)");
      ctx.clearRect(0, 0, 256, 256);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 256);
      tex.refresh();
    }
    startGlowPulse(entry) {
      if (entry.found) return;
      this.tweens.killTweensOf(entry.glow);
      const targetSpriteWidth = this.getItemBaseScale(entry) * entry.hintMultiplier * 512;
      const glowScale = Math.max(0.15, targetSpriteWidth * 0.96 / 256);
      entry.glow.setPosition(entry.sprite.x, entry.sprite.y).setVisible(true).setScale(glowScale * 0.95).setAlpha(0.68);
      this.tweens.add({
        targets: entry.glow,
        scale: glowScale * 1.1,
        alpha: 0.94,
        duration: 950,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut"
      });
    }
    activateItemGlow(entry) {
      if (entry.found) return;
      const wasActive = entry.glowActive;
      entry.glowActive = true;
      this.tweens.killTweensOf(entry.glow);
      const targetSpriteWidth = this.getItemBaseScale(entry) * entry.hintMultiplier * 512;
      const glowScale = Math.max(0.15, targetSpriteWidth * 0.96 / 256);
      entry.glow.setPosition(entry.sprite.x, entry.sprite.y).setVisible(true);
      if (!wasActive) {
        entry.glow.setScale(glowScale * 0.7).setAlpha(0);
        this.tweens.add({
          targets: entry.glow,
          scale: glowScale * 0.95,
          alpha: 0.85,
          duration: 220,
          ease: "Quad.easeOut",
          onComplete: () => this.startGlowPulse(entry)
        });
      } else {
        this.startGlowPulse(entry);
      }
    }
    spawnHiddenItems() {
      for (const def of this.city.items) {
        const shadow = this.add.ellipse(0, 0, 22, 8, 1973067, 0.14).setDepth(def.behindProp ? 8 : 10);
        const glow = this.add.image(0, 0, "search_item_glow").setDepth(def.behindProp ? 8.5 : 10.5).setVisible(false).setAlpha(0);
        const sprite = this.add.image(0, 0, this.city.itemsSheetKey, def.frame).setDepth(def.behindProp ? 9 : 11).setAngle(def.angle ?? 0).setFlipX(Boolean(def.flipX)).setAlpha(1);
        if (def.tint !== void 0) {
          sprite.setTint(def.tint);
        }
        sprite.setInteractive({ useHandCursor: true });
        sprite.on("pointerdown", (pointer) => {
          this.handleCitySceneClick(pointer.x, pointer.y, def.name);
        });
        this.sceneItems.push({
          def,
          sprite,
          shadow,
          glow,
          found: false,
          hintMultiplier: 1,
          glowActive: false
        });
      }
    }
    createHudAndSidebar() {
      this.hudBarBg = this.add.graphics().setDepth(30);
      this.backBtn = createKawaiiButton(
        this,
        68,
        34,
        104,
        38,
        "\u2190 Map",
        9133302,
        16777215,
        "#ffffff",
        () => this.scene.start("WorldMapScene"),
        16
      );
      this.backBtn.container.setDepth(35);
      this.titleText = this.add.text(0, 34, `${this.city.cityName} \u2022 ${this.city.regionName}`, {
        fontFamily: "LilitaOne, VarelaRound, sans-serif",
        fontSize: "21px",
        color: "#831843"
      }).setOrigin(0.5).setDepth(35);
      this.foundCounterText = this.add.text(0, 34, "Found: 0 / 5", {
        fontFamily: "LilitaOne, VarelaRound, sans-serif",
        fontSize: "18px",
        color: "#0f766e"
      }).setOrigin(0.5).setDepth(35);
      this.muteBtn = createMuteButton(this, 0, 34);
      this.muteBtn.container.setDepth(35);
      this.sidebarBg = this.add.graphics().setDepth(28);
      this.guardianMini = this.add.image(0, 0, this.city.guardianKey).setDepth(32);
      this.sidebarPromptText = this.add.text(0, 0, "Pick an item below!", {
        fontFamily: "LilitaOne, VarelaRound, sans-serif",
        fontSize: "16px",
        color: "#9d174d",
        align: "center",
        wordWrap: { width: 220 }
      }).setOrigin(0.5).setDepth(32);
      for (const def of this.city.items) {
        const container = this.add.container(0, 0).setDepth(34);
        const bg = this.add.graphics();
        const icon = this.add.image(0, 0, this.city.itemsSheetKey, def.frame);
        const nameText = this.add.text(0, 0, def.name, {
          fontFamily: "LilitaOne, VarelaRound, sans-serif",
          fontSize: "16px",
          color: "#3b1c4a"
        }).setOrigin(0, 0.5);
        const statusText = this.add.text(0, 0, "Tap to search", {
          fontFamily: "VarelaRound, sans-serif",
          fontSize: "12px",
          color: "#64748b"
        }).setOrigin(0, 0.5);
        container.add([bg, icon, nameText, statusText]);
        container.setSize(240, 64);
        container.setInteractive({ useHandCursor: true });
        container.on("pointerdown", () => {
          if (this.introOpen || this.victoryOpen || this.foundSet.has(def.name)) return;
          sound.unlock();
          sound.playSelectItem();
          this.activeItemName = def.name;
          gameStore.activeSearchItem = def.name;
          gameStore.syncWindowGame();
          this.refreshSidebarStyles();
        });
        this.sidebarCards.push({ def, container, bg, icon, nameText, statusText });
      }
      this.ensureHintButton(this.scale.width < 720);
    }
    ensureHintButton(portrait) {
      if (this.hintBtn && this.hintBtnPortrait === portrait) {
        return;
      }
      if (this.hintBtn) {
        this.hintBtn.container.destroy();
      }
      this.hintBtnPortrait = portrait;
      this.hintBtn = createKawaiiButton(
        this,
        0,
        0,
        portrait ? 96 : 168,
        portrait ? 30 : 38,
        "Hint",
        16096779,
        16777215,
        "#ffffff",
        () => this.handleHintClick(),
        portrait ? 14 : 18
      );
      this.hintBtn.container.setDepth(35);
    }
    handleHintClick() {
      if (this.introOpen || this.victoryOpen) return;
      if (this.foundSet.size >= 5) {
        this.showToast("All 5 items have already been found!");
        return;
      }
      if (!this.activeItemName) {
        this.showToast("Pick an item from the sidebar first!");
        return;
      }
      const entry = this.sceneItems.find(
        (e) => e.def.name === this.activeItemName && !e.found
      );
      if (!entry) {
        this.showToast("That item is already found! Pick another item.");
        return;
      }
      if (entry.hintMultiplier >= 3) {
        if (!entry.glowActive) {
          this.activateItemGlow(entry);
        }
        this.showToast(`${entry.def.name} is already at max size (300% MAX)!`);
        return;
      }
      sound.playHint();
      entry.hintMultiplier = Math.min(3, Math.round((entry.hintMultiplier + 0.1) * 100) / 100);
      const targetScale = this.getItemBaseScale(entry) * entry.hintMultiplier;
      this.tweens.killTweensOf(entry.sprite);
      this.tweens.add({
        targets: entry.sprite,
        scale: targetScale,
        duration: 180,
        ease: "Back.easeOut",
        onUpdate: () => {
          entry.shadow.setPosition(
            entry.sprite.x,
            entry.sprite.y + entry.sprite.displayHeight * 0.34
          );
          entry.shadow.setDisplaySize(
            Math.max(14, entry.sprite.displayWidth * 0.68),
            7
          );
        }
      });
      if (entry.hintMultiplier >= 3) {
        this.activateItemGlow(entry);
      }
      this.refreshSidebarStyles();
    }
    getDebugSnapshot() {
      return {
        cityId: this.city?.id ?? null,
        activeItemName: this.activeItemName,
        items: this.sceneItems.map((entry) => ({
          name: entry.def.name,
          found: entry.found,
          alpha: entry.sprite.alpha,
          scale: entry.sprite.scaleX,
          baseScale: this.getItemBaseScale(entry),
          hintMultiplier: entry.hintMultiplier,
          glowing: entry.glowActive,
          displayWidth: entry.sprite.displayWidth,
          displayHeight: entry.sprite.displayHeight,
          x: entry.sprite.x,
          y: entry.sprite.y
        }))
      };
    }
    handleCitySceneClick(x, y, clickedItemName) {
      if (this.introOpen || this.victoryOpen) return;
      sound.unlock();
      if (this.penaltyActive) {
        return;
      }
      if (!this.activeItemName) {
        sound.playClick();
        this.showToast("Pick an item from the sidebar first!");
        return;
      }
      const activeEntry = this.sceneItems.find((e) => e.def.name === this.activeItemName && !e.found);
      if (activeEntry) {
        const dist = import_phaser5.default.Math.Distance.Between(x, y, activeEntry.sprite.x, activeEntry.sprite.y);
        const hitRadius = Math.max(24, activeEntry.sprite.displayWidth * 0.64);
        if (clickedItemName === this.activeItemName || dist <= hitRadius) {
          this.collectItem(activeEntry);
          return;
        }
      }
      this.triggerPenalty(x, y);
    }
    collectItem(entry) {
      entry.found = true;
      this.foundSet.add(entry.def.name);
      this.activeItemName = null;
      gameStore.activeSearchItem = null;
      gameStore.foundItems = Array.from(this.foundSet);
      gameStore.syncWindowGame();
      sound.playFindSuccess();
      spawnConfettiBurst(this, entry.sprite.x, entry.sprite.y, 26, 50);
      for (const c of this.citizens) {
        const d = import_phaser5.default.Math.Distance.Between(c.sprite.x, c.sprite.y, entry.sprite.x, entry.sprite.y);
        if (d < 180) {
          c.hopTimer = 0.45;
        }
      }
      entry.shadow.setVisible(false);
      this.tweens.killTweensOf(entry.glow);
      entry.glow.setVisible(false);
      entry.glowActive = false;
      entry.sprite.disableInteractive();
      entry.sprite.clearTint();
      entry.sprite.setAlpha(1).setDepth(65);
      const targetCard = this.sidebarCards.find((c) => c.def.name === entry.def.name);
      const destX = targetCard ? targetCard.container.x : this.sidebarRect.x + 80;
      const destY = targetCard ? targetCard.container.y : this.sidebarRect.y + 80;
      this.tweens.add({
        targets: entry.sprite,
        x: destX,
        y: destY,
        scale: entry.sprite.scale * 0.75,
        alpha: 0,
        duration: 420,
        ease: "Back.easeIn",
        onComplete: () => entry.sprite.setVisible(false)
      });
      this.foundCounterText.setText(`Found: ${this.foundSet.size} / 5`);
      this.refreshSidebarStyles();
      if (this.foundSet.size >= 5) {
        this.time.delayedCall(520, () => this.showVictoryModal());
      } else {
        this.showToast(`Found ${entry.def.name}! Pick the next item!`);
      }
    }
    triggerPenalty(x, y) {
      if (this.penaltyActive) return;
      this.penaltyActive = true;
      gameStore.penaltyActive = true;
      gameStore.syncWindowGame();
      sound.playPenaltyBuzz();
      if (this.penaltyBanner) {
        this.penaltyBanner.destroy();
      }
      const clampedX = import_phaser5.default.Math.Clamp(x, this.imgBounds.x + 110, this.imgBounds.x + this.imgBounds.w - 110);
      const clampedY = import_phaser5.default.Math.Clamp(y - 26, this.imgBounds.y + 40, this.imgBounds.y + this.imgBounds.h - 40);
      const banner = this.add.container(clampedX, clampedY).setDepth(60);
      this.penaltyBanner = banner;
      const bg = this.add.graphics();
      drawRoundedBox(bg, -104, -26, 208, 52, 16, 10033947, 0.94, 16707722, 3);
      const lbl = this.add.text(0, -7, "Oops! Wrong spot!", {
        fontFamily: "LilitaOne, VarelaRound, sans-serif",
        fontSize: "15px",
        color: "#ffffff"
      }).setOrigin(0.5);
      const barFill = this.add.rectangle(-80, 14, 160, 8, 16707722).setOrigin(0, 0.5);
      banner.add([bg, lbl, barFill]);
      this.tweens.add({
        targets: barFill,
        width: 0,
        duration: 1650,
        ease: "Linear",
        onComplete: () => {
          this.penaltyActive = false;
          gameStore.penaltyActive = false;
          gameStore.syncWindowGame();
          if (this.penaltyBanner === banner) {
            this.penaltyBanner = void 0;
          }
          banner.destroy();
        }
      });
    }
    getSidebarCardDims(portrait) {
      if (portrait) {
        const cardW2 = Math.max(64, Math.floor((this.sidebarRect.w - 36) / 5));
        const cardH2 = Math.max(66, this.sidebarRect.h - 52);
        return { cardW: cardW2, cardH: cardH2, stepY: cardH2 };
      }
      const cardW = this.sidebarRect.w - 24;
      const availH = Math.max(210, this.sidebarRect.h - 134 - 56);
      const stepY = Math.min(76, availH / 5);
      const cardH = Math.min(64, Math.max(44, Math.floor(stepY - 6)));
      return { cardW, cardH, stepY };
    }
    refreshSidebarStyles() {
      if (this.activeItemName) {
        this.sidebarPromptText.setText(`Find: ${this.activeItemName}!`);
        this.sidebarPromptText.setColor("#0f766e");
      } else if (this.foundSet.size < 5) {
        this.sidebarPromptText.setText("Tap an item to search:");
        this.sidebarPromptText.setColor("#9d174d");
      } else {
        this.sidebarPromptText.setText("All 5 items found!");
        this.sidebarPromptText.setColor("#15803d");
      }
      const portrait = this.scale.width < 720;
      const { cardW, cardH } = this.getSidebarCardDims(portrait);
      for (const card of this.sidebarCards) {
        const isFound = this.foundSet.has(card.def.name);
        const isActive = this.activeItemName === card.def.name;
        const itemEntry = this.sceneItems.find((e) => e.def.name === card.def.name);
        const pct = itemEntry ? Math.round(itemEntry.hintMultiplier * 100) : 100;
        card.bg.clear();
        const fill = isFound ? 14482663 : isActive ? 16708551 : 16777215;
        const stroke = isFound ? 2278750 : isActive ? 16096779 : 16361684;
        drawRoundedBox(card.bg, -cardW / 2, -cardH / 2, cardW, cardH, 16, fill, 1, stroke, isActive ? 4 : 2);
        if (isFound) {
          card.icon.setAlpha(0.55);
          card.statusText.setText("\u2713 Found!");
          card.statusText.setColor("#15803d");
        } else if (isActive) {
          card.icon.setAlpha(1);
          const statusLabel = pct >= 300 ? portrait ? "300%" : "SEARCHING... (300% MAX)" : pct > 100 ? portrait ? `${pct}%` : `SEARCHING... (${pct}%)` : portrait ? "ACTIVE" : "SEARCHING...";
          card.statusText.setText(statusLabel);
          card.statusText.setColor("#b45309");
        } else {
          card.icon.setAlpha(1);
          card.statusText.setText(portrait ? "Tap" : "Tap to search");
          card.statusText.setColor("#64748b");
        }
      }
    }
    showIntroModal() {
      const { width, height } = this.scale;
      const overlay = this.add.container(0, 0).setDepth(90);
      this.modalOverlay = overlay;
      const scrim = this.add.rectangle(width / 2, height / 2, width, height, 1970232, 0.55);
      scrim.setInteractive();
      const cardW = Math.min(590, width - 32);
      const cardH = Math.min(350, height - 40);
      const cx = width / 2;
      const cy = height / 2;
      const card = this.add.graphics();
      drawRoundedBox(card, cx - cardW / 2, cy - cardH / 2, cardW, cardH, 28, 16775420, 0.98, this.city.themeColor, 5);
      const gBoost = this.city.guardianScaleBoost ?? 1;
      const gScale = Math.min(0.42, (cardH - 76) / 512) * gBoost;
      const guardianImg = this.add.image(cx - cardW * 0.3, cy, this.city.guardianKey).setScale(gScale);
      this.tweens.add({
        targets: guardianImg,
        y: cy - 8,
        duration: 1200,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut"
      });
      const textX = cx + cardW * 0.13;
      const heading = this.add.text(textX, cy - cardH * 0.3, `${this.city.guardianName}
${this.city.guardianTitle}`, {
        fontFamily: "LilitaOne, VarelaRound, sans-serif",
        fontSize: `${Math.min(21, Math.round(cardW * 0.038))}px`,
        color: "#9d174d",
        align: "center"
      }).setOrigin(0.5);
      const msg = this.add.text(textX, cy + 4, this.city.greeting, {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: `${Math.min(15, Math.round(cardW * 0.025))}px`,
        color: "#334155",
        align: "center",
        wordWrap: { width: cardW * 0.54 },
        lineSpacing: 4
      }).setOrigin(0.5);
      const startBtn = createKawaiiButton(
        this,
        textX,
        cy + cardH * 0.34,
        190,
        46,
        "Let's Search!",
        1357990,
        16777215,
        "#ffffff",
        () => {
          this.introOpen = false;
          overlay.destroy();
          this.modalOverlay = void 0;
        },
        20
      );
      overlay.add([scrim, card, guardianImg, heading, msg, startBtn.container]);
    }
    showVictoryModal() {
      this.victoryOpen = true;
      const isNewPhoto = gameStore.addKey(this.city.id);
      sound.playKeyFanfare();
      const { width, height } = this.scale;
      spawnConfettiBurst(this, width / 2, height / 2, 56, 95);
      const overlay = this.add.container(0, 0).setDepth(90);
      this.modalOverlay = overlay;
      const scrim = this.add.rectangle(width / 2, height / 2, width, height, 1970232, 0.62);
      scrim.setInteractive();
      const compact = width < 560;
      const cardW = Math.min(680, width - 28);
      const cardH = Math.min(compact ? 470 : 420, height - 28);
      const cx = width / 2;
      const cy = height / 2;
      const card = this.add.graphics();
      drawRoundedBox(card, cx - cardW / 2, cy - cardH / 2 + 6, cardW, cardH, 30, 2822725, 0.36);
      drawRoundedBox(card, cx - cardW / 2, cy - cardH / 2, cardW, cardH, 30, 16776171, 0.98, 16498468, 5);
      const title = this.add.text(cx, cy - cardH * 0.38, `${this.city.cityName} Cleared!`, {
        fontFamily: "LilitaOne, VarelaRound, sans-serif",
        fontSize: `${compact ? 22 : 27}px`,
        color: "#b45309"
      }).setOrigin(0.5);
      const pillW = Math.min(cardW - 44, compact ? 290 : 350);
      const pillY = cy - cardH * 0.25;
      const notifPill = this.add.graphics();
      drawRoundedBox(
        notifPill,
        cx - pillW / 2,
        pillY - 15,
        pillW,
        30,
        15,
        16642808,
        1,
        15485081,
        2.5
      );
      const notifText = this.add.text(
        cx,
        pillY,
        isNewPhoto ? "\u2605 New Scrapbook Photo Unlocked! \u2605" : "\u2605 Scrapbook Memory Saved! \u2605",
        {
          fontFamily: "LilitaOne, VarelaRound, sans-serif",
          fontSize: `${compact ? 13 : 15}px`,
          color: "#be185d"
        }
      ).setOrigin(0.5);
      const polW = compact ? 132 : 168;
      const polH = compact ? 152 : 190;
      const polX = compact ? cx + cardW * 0.22 : cx + cardW * 0.31;
      const polY = compact ? cy - cardH * 0.01 : cy + 4;
      const polaroid = this.add.container(polX, polY);
      polaroid.setAngle(4.5);
      const polShadow = this.add.graphics();
      drawRoundedBox(polShadow, -polW / 2 + 2, -polH / 2 + 5, polW, polH, 12, 2822725, 0.2);
      const polPaper = this.add.graphics();
      drawRoundedBox(polPaper, -polW / 2, -polH / 2, polW, polH, 12, 16777215, 1, this.city.themeColor, 3);
      const polTape = this.add.graphics();
      drawRoundedBox(polTape, -24, -polH / 2 - 5, 48, 11, 4, 16744118, 0.82, 16777215, 1.5);
      const pPhotoW = polW - 18;
      const pPhotoH = Math.round(pPhotoW * (448 / 592));
      const pPhotoY = -polH / 2 + 11 + pPhotoH / 2;
      const polImg = this.add.image(0, pPhotoY, this.city.photoKey).setDisplaySize(pPhotoW, pPhotoH);
      const polCaption = this.add.text(0, pPhotoY + pPhotoH / 2 + (compact ? 14 : 18), this.city.cityName, {
        fontFamily: "LilitaOne, VarelaRound, sans-serif",
        fontSize: `${compact ? 11 : 13}px`,
        color: "#831843",
        align: "center"
      }).setOrigin(0.5);
      const polSub = this.add.text(0, pPhotoY + pPhotoH / 2 + (compact ? 29 : 36), "Added to Scrapbook!", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: `${compact ? 9 : 11}px`,
        color: "#0f766e",
        align: "center"
      }).setOrigin(0.5);
      polaroid.add([polShadow, polPaper, polTape, polImg, polCaption, polSub]);
      polaroid.setScale(0.35);
      this.tweens.add({
        targets: polaroid,
        scale: 1,
        duration: 360,
        delay: 160,
        ease: "Back.easeOut"
      });
      const gBoost = this.city.guardianScaleBoost ?? 1;
      const guardianImg = this.add.image(
        compact ? cx - cardW * 0.25 : cx - cardW * 0.32,
        compact ? cy - cardH * 0.04 : cy + 12,
        this.city.guardianKey
      ).setScale(Math.min(compact ? 0.24 : 0.34, (cardH - 130) / 512) * gBoost);
      const keyImg = this.add.image(
        compact ? cx - cardW * 0.1 : cx - cardW * 0.02,
        compact ? cy + cardH * 0.04 : cy + cardH * 0.11,
        this.city.keySpriteKey
      ).setScale(Math.min(compact ? 0.34 : 0.44, (cardH - 120) / 256));
      this.tweens.add({
        targets: keyImg,
        angle: { from: -6, to: 6 },
        duration: 900,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut"
      });
      const quote = this.add.text(
        compact ? cx : cx - cardW * 0.02,
        compact ? cy + cardH * 0.21 : cy - cardH * 0.06,
        '"Congratulations Ellie,\nYou have won the key to the City!"',
        {
          fontFamily: "LilitaOne, VarelaRound, sans-serif",
          fontSize: `${compact ? 15 : 17}px`,
          color: "#9d174d",
          align: "center",
          wordWrap: { width: compact ? cardW - 48 : cardW * 0.34 }
        }
      ).setOrigin(0.5);
      const collectBtn = createKawaiiButton(
        this,
        cx,
        cy + cardH * 0.37,
        250,
        46,
        "Collect Key & Return",
        15485081,
        16777215,
        "#ffffff",
        () => {
          gameStore.addKey(this.city.id);
          this.scene.start("WorldMapScene");
        },
        18
      );
      overlay.add([
        scrim,
        card,
        title,
        notifPill,
        notifText,
        guardianImg,
        keyImg,
        quote,
        polaroid,
        collectBtn.container
      ]);
    }
    showToast(message) {
      if (this.toastContainer) {
        this.toastContainer.destroy();
      }
      const cx = this.playRect.x + this.playRect.w / 2;
      const cy = this.playRect.y + 34;
      const container = this.add.container(cx, cy).setDepth(55);
      this.toastContainer = container;
      const w = Math.min(this.playRect.w - 24, Math.max(240, message.length * 8 + 40));
      const bg = this.add.graphics();
      drawRoundedBox(bg, -w / 2, -18, w, 36, 18, 3873866, 0.9, 16707722, 2);
      const txt = this.add.text(0, 0, message, {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "14px",
        color: "#ffffff"
      }).setOrigin(0.5);
      container.add([bg, txt]);
      this.tweens.add({
        targets: container,
        alpha: 0,
        delay: 1900,
        duration: 350,
        onComplete: () => {
          if (this.toastContainer === container) this.toastContainer = void 0;
          container.destroy();
        }
      });
    }
    layoutAll() {
      const { width, height } = this.scale;
      const topH = 66;
      const portrait = width < 720;
      this.hudBarBg.clear();
      drawRoundedBox(this.hudBarBg, 10, 8, width - 20, 52, 22, 16775420, 0.96, this.city.themeColor, 3);
      this.backBtn.container.setPosition(68, 34);
      this.muteBtn.container.setPosition(width - 76, 34);
      if (portrait) {
        this.titleText.setPosition(width * 0.44, 24).setFontSize("15px");
        this.foundCounterText.setPosition(width * 0.44, 44).setFontSize("14px");
      } else {
        this.titleText.setPosition(width * 0.43, 34).setFontSize("20px");
        this.foundCounterText.setPosition(width - 210, 34).setFontSize("18px");
      }
      if (portrait) {
        const sideH = Math.min(180, Math.round(height * 0.27));
        this.playRect = { x: 10, y: topH + 4, w: width - 20, h: height - topH - sideH - 16 };
        this.sidebarRect = { x: 10, y: height - sideH - 8, w: width - 20, h: sideH };
      } else {
        const sideW = Math.min(290, Math.max(230, Math.round(width * 0.24)));
        this.playRect = { x: 12, y: topH + 6, w: width - sideW - 30, h: height - topH - 18 };
        this.sidebarRect = { x: width - sideW - 10, y: topH + 6, w: sideW, h: height - topH - 18 };
      }
      this.imgBounds = fitContain(
        2048,
        1024,
        this.playRect.x + 6,
        this.playRect.y + 6,
        this.playRect.w - 12,
        this.playRect.h - 12
      );
      this.bgImage.setPosition(this.imgBounds.x, this.imgBounds.y);
      this.bgImage.setDisplaySize(this.imgBounds.w, this.imgBounds.h);
      this.frameGraphics.clear();
      drawRoundedBox(
        this.frameGraphics,
        this.imgBounds.x - 4,
        this.imgBounds.y - 4,
        this.imgBounds.w + 8,
        this.imgBounds.h + 8,
        16,
        16777215,
        1,
        this.city.themeColor,
        4
      );
      const baseTownScale = this.getBaseTownSpriteScale();
      for (const prop of this.townProps) {
        const px = this.imgBounds.x + prop.def.nx * this.imgBounds.w;
        const py = this.imgBounds.y + prop.def.ny * this.imgBounds.h;
        const depthScale = (prop.def.scale ?? 0.92) * (0.86 + prop.def.ny * 0.24);
        prop.sprite.setPosition(px, py).setScale(baseTownScale * depthScale);
      }
      for (const c of this.citizens) {
        const px = this.imgBounds.x + c.curNx * this.imgBounds.w;
        const py = this.imgBounds.y + c.curNy * this.imgBounds.h;
        const depthScale = (c.def.scale ?? 0.9) * (0.86 + c.curNy * 0.24);
        c.sprite.setPosition(px, py).setScale(baseTownScale * depthScale);
        c.shadow.setPosition(px, py - 2);
      }
      for (const entry of this.sceneItems) {
        if (entry.found) continue;
        this.tweens.killTweensOf(entry.sprite);
        const px = this.imgBounds.x + entry.def.nx * this.imgBounds.w;
        const py = this.imgBounds.y + entry.def.ny * this.imgBounds.h;
        const sc = this.getItemBaseScale(entry) * entry.hintMultiplier;
        entry.sprite.setPosition(px, py).setScale(sc).setAlpha(1);
        entry.shadow.setPosition(px, py + entry.sprite.displayHeight * 0.34);
        entry.shadow.setDisplaySize(Math.max(14, entry.sprite.displayWidth * 0.68), 7);
        if (entry.glowActive) {
          this.startGlowPulse(entry);
        } else {
          entry.glow.setPosition(px, py);
        }
      }
      this.sidebarBg.clear();
      drawRoundedBox(
        this.sidebarBg,
        this.sidebarRect.x,
        this.sidebarRect.y,
        this.sidebarRect.w,
        this.sidebarRect.h,
        22,
        16775420,
        0.96,
        this.city.themeColor,
        3
      );
      this.ensureHintButton(portrait);
      const { cardW, cardH, stepY } = this.getSidebarCardDims(portrait);
      const gBoost = this.city.guardianScaleBoost ?? 1;
      if (portrait) {
        this.guardianMini.setPosition(this.sidebarRect.x + 34, this.sidebarRect.y + 23).setScale(0.088 * gBoost);
        this.sidebarPromptText.setPosition(this.sidebarRect.x + (this.sidebarRect.w - 44) / 2, this.sidebarRect.y + 23).setFontSize("13px").setWordWrapWidth(Math.max(110, this.sidebarRect.w - 176));
        this.hintBtn?.container.setPosition(
          this.sidebarRect.x + this.sidebarRect.w - 58,
          this.sidebarRect.y + 23
        );
        const totalCardsW = 5 * cardW + 4 * 4;
        const startX = this.sidebarRect.x + (this.sidebarRect.w - totalCardsW) / 2 + cardW / 2;
        const cardY = this.sidebarRect.y + 49 + cardH / 2;
        this.sidebarCards.forEach((card, idx) => {
          card.container.setPosition(startX + idx * (cardW + 4), cardY);
          card.container.setSize(cardW, cardH);
          card.icon.setPosition(0, -10).setScale(Math.min(0.115, (cardH - 22) / 512));
          card.nameText.setPosition(0, cardH * 0.23).setOrigin(0.5).setFontSize("10px");
          card.statusText.setPosition(0, cardH * 0.39).setOrigin(0.5).setFontSize("9px");
        });
      } else {
        const cx = this.sidebarRect.x + this.sidebarRect.w / 2;
        this.guardianMini.setPosition(cx, this.sidebarRect.y + 48).setScale(0.17 * gBoost);
        this.sidebarPromptText.setPosition(cx, this.sidebarRect.y + 108).setFontSize("16px").setWordWrapWidth(this.sidebarRect.w - 24);
        const firstY = this.sidebarRect.y + 134 + stepY / 2;
        const iconScale = Math.min(0.145, (cardH - 10) / 512);
        this.sidebarCards.forEach((card, idx) => {
          card.container.setPosition(cx, firstY + idx * stepY);
          card.container.setSize(cardW, cardH);
          card.icon.setPosition(-cardW / 2 + 34, -2).setScale(iconScale);
          card.nameText.setPosition(-cardW / 2 + 70, -10).setOrigin(0, 0.5).setFontSize("15px");
          card.statusText.setPosition(-cardW / 2 + 70, 11).setOrigin(0, 0.5).setFontSize("12px");
        });
        this.hintBtn?.container.setPosition(cx, this.sidebarRect.y + this.sidebarRect.h - 30);
      }
      this.refreshSidebarStyles();
    }
  };

  // src/scenes/WorldMapScene.ts
  var import_phaser7 = __toESM(require_phaser_global_shim());

  // src/ui/ScrapbookModal.ts
  var import_phaser6 = __toESM(require_phaser_global_shim());
  var ScrapbookModal = class {
    scene;
    root;
    scrim;
    bookShadow;
    bookBg;
    headerRibbon;
    titleText;
    subtitleText;
    countPillBg;
    countText;
    closeBtn;
    gridContainer;
    maskGraphics;
    gridMask;
    scrollTrackBg;
    scrollThumb;
    zoomOverlay;
    zoomedCityId = null;
    viewportRect = { x: 0, y: 0, w: 1e3, h: 500 };
    contentHeight = 500;
    scrollY = 0;
    maxScrollY = 0;
    dragScrolling = false;
    dragStartY = 0;
    dragStartScrollY = 0;
    dragMoved = false;
    onCloseCallback;
    closed = false;
    onResizeHandler;
    onWheelHandler;
    onPointerMoveHandler;
    onPointerUpHandler;
    constructor(scene, onClose) {
      this.scene = scene;
      this.onCloseCallback = onClose;
      gameStore.setScrapbookOpen(true);
      this.root = scene.add.container(0, 0).setDepth(85);
      this.scrim = scene.add.rectangle(0, 0, 100, 100, 1970232, 0.76).setOrigin(0.5);
      this.scrim.setInteractive();
      this.scrim.on("pointerdown", () => {
        if (this.zoomOverlay) return;
        sound.playClick();
        this.close();
      });
      this.bookShadow = scene.add.graphics();
      this.bookBg = scene.add.graphics();
      this.headerRibbon = scene.add.graphics();
      this.titleText = scene.add.text(0, 0, "Ellie's Photo Scrapbook", {
        fontFamily: "LilitaOne, VarelaRound, sans-serif",
        fontSize: "28px",
        color: "#9d174d"
      }).setOrigin(0, 0.5);
      this.subtitleText = scene.add.text(0, 0, "Tap any unlocked Polaroid for a closer look!", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "13px",
        color: "#64748b"
      }).setOrigin(0, 0.5);
      this.countPillBg = scene.add.graphics();
      const unlockedCount = gameStore.save.unlockedPhotos.length;
      this.countText = scene.add.text(0, 0, `Snapshots: ${unlockedCount} / ${CITIES.length}`, {
        fontFamily: "LilitaOne, VarelaRound, sans-serif",
        fontSize: "16px",
        color: "#b45309"
      }).setOrigin(0.5);
      this.closeBtn = createKawaiiButton(
        scene,
        0,
        0,
        106,
        38,
        "Close",
        16007006,
        16777215,
        "#ffffff",
        () => this.close(),
        16
      );
      this.gridContainer = scene.add.container(0, 0);
      this.maskGraphics = scene.make.graphics({ x: 0, y: 0 }, false);
      this.gridMask = this.maskGraphics.createGeometryMask();
      this.gridContainer.setMask(this.gridMask);
      this.scrollTrackBg = scene.add.graphics();
      this.scrollThumb = scene.add.graphics();
      this.root.add([
        this.scrim,
        this.bookShadow,
        this.bookBg,
        this.headerRibbon,
        this.titleText,
        this.subtitleText,
        this.countPillBg,
        this.countText,
        this.gridContainer,
        this.scrollTrackBg,
        this.scrollThumb,
        this.closeBtn.container
      ]);
      this.buildAndLayout();
      this.onResizeHandler = () => {
        if (this.closed) return;
        this.buildAndLayout();
        if (this.zoomedCityId) {
          this.openZoomModal(this.zoomedCityId, true);
        }
      };
      this.onWheelHandler = (_pointer, _over, _dx, dy) => {
        if (this.closed || this.zoomOverlay || this.maxScrollY <= 0) return;
        this.setScroll(this.scrollY + dy * 0.55);
      };
      this.onPointerMoveHandler = (pointer) => {
        if (this.closed || !this.dragScrolling || this.maxScrollY <= 0) return;
        const dy = pointer.y - this.dragStartY;
        if (Math.abs(dy) > 6) {
          this.dragMoved = true;
        }
        this.setScroll(this.dragStartScrollY - dy);
      };
      this.onPointerUpHandler = () => {
        this.dragScrolling = false;
      };
      scene.scale.on("resize", this.onResizeHandler);
      scene.input.on("wheel", this.onWheelHandler);
      scene.input.on("pointermove", this.onPointerMoveHandler);
      scene.input.on("pointerup", this.onPointerUpHandler);
      scene.events.once("shutdown", () => this.destroyListeners());
      this.root.setAlpha(0);
      scene.tweens.add({
        targets: this.root,
        alpha: 1,
        duration: 180,
        ease: "Quad.easeOut"
      });
    }
    isClosed() {
      return this.closed;
    }
    close(silent = false) {
      if (this.closed) return;
      this.closed = true;
      gameStore.setScrapbookOpen(false);
      this.destroyListeners();
      if (this.zoomOverlay) {
        this.zoomOverlay.destroy();
        this.zoomOverlay = void 0;
      }
      this.gridContainer.clearMask(true);
      this.maskGraphics.destroy();
      this.root.destroy();
      if (!silent) {
        this.onCloseCallback?.();
      }
    }
    destroyListeners() {
      this.scene.scale.off("resize", this.onResizeHandler);
      this.scene.input.off("wheel", this.onWheelHandler);
      this.scene.input.off("pointermove", this.onPointerMoveHandler);
      this.scene.input.off("pointerup", this.onPointerUpHandler);
    }
    setScroll(nextY) {
      this.scrollY = import_phaser6.default.Math.Clamp(nextY, 0, this.maxScrollY);
      this.gridContainer.y = this.viewportRect.y - this.scrollY;
      this.drawScrollbar();
    }
    drawScrollbar() {
      this.scrollTrackBg.clear();
      this.scrollThumb.clear();
      if (this.maxScrollY <= 0) return;
      const trackX = this.viewportRect.x + this.viewportRect.w - 8;
      const trackY = this.viewportRect.y + 4;
      const trackH = this.viewportRect.h - 8;
      drawRoundedBox(this.scrollTrackBg, trackX, trackY, 6, trackH, 3, 16502760, 0.55);
      const ratio = this.viewportRect.h / this.contentHeight;
      const thumbH = Math.max(36, trackH * ratio);
      const thumbY = trackY + this.scrollY / this.maxScrollY * (trackH - thumbH);
      drawRoundedBox(this.scrollThumb, trackX, thumbY, 6, thumbH, 3, 15485081, 0.9);
    }
    buildAndLayout() {
      const { width, height } = this.scene.scale;
      const portrait = width < 760;
      const compact = width < 960;
      this.scrim.setPosition(width / 2, height / 2).setSize(width, height);
      const topSafe = portrait ? 16 : 68;
      const bookW = Math.min(1120, width - (portrait ? 18 : 32));
      const bookH = Math.min(634, height - topSafe - 16);
      const bookX = width / 2 - bookW / 2;
      const bookY = topSafe + Math.max(0, (height - topSafe - 16 - bookH) / 2);
      this.bookShadow.clear();
      drawRoundedBox(this.bookShadow, bookX, bookY + 7, bookW, bookH, 30, 2822725, 0.36);
      this.bookBg.clear();
      drawRoundedBox(this.bookBg, bookX, bookY, bookW, bookH, 30, 16775420, 0.98, 16744118, 5);
      this.bookBg.lineStyle(2, 16361684, 0.45);
      this.bookBg.strokeRoundedRect(bookX + 10, bookY + 10, bookW - 20, bookH - 20, 22);
      const headerH = portrait ? 84 : 68;
      this.headerRibbon.clear();
      drawRoundedBox(
        this.headerRibbon,
        bookX + 16,
        bookY + 14,
        bookW - 32,
        headerH - 8,
        20,
        16642808,
        1,
        16502760,
        2
      );
      this.bookBg.removeInteractive();
      this.bookBg.setInteractive(
        new import_phaser6.default.Geom.Rectangle(bookX, bookY, bookW, bookH),
        import_phaser6.default.Geom.Rectangle.Contains
      );
      this.bookBg.removeAllListeners("pointerdown");
      this.bookBg.on("pointerdown", (pointer) => {
        if (this.maxScrollY > 0 && pointer.y >= this.viewportRect.y) {
          this.dragScrolling = true;
          this.dragStartY = pointer.y;
          this.dragStartScrollY = this.scrollY;
          this.dragMoved = false;
        }
      });
      const closeW = portrait ? 86 : 106;
      this.closeBtn.container.setPosition(bookX + bookW - 28 - closeW / 2, bookY + 14 + (headerH - 8) / 2);
      if (portrait) {
        this.titleText.setPosition(bookX + 28, bookY + 34).setFontSize("20px");
        this.subtitleText.setPosition(bookX + 28, bookY + 56).setFontSize("11px").setText("Tap unlocked Polaroids to zoom!");
        const pillW = Math.min(156, bookW - 56);
        const pillX = bookX + 28;
        const pillY = bookY + 67;
        this.countPillBg.clear();
        drawRoundedBox(this.countPillBg, pillX, pillY, pillW, 22, 11, 16708551, 1, 16498468, 2);
        this.countText.setPosition(pillX + pillW / 2, pillY + 11).setFontSize("12px");
      } else {
        this.titleText.setPosition(bookX + 32, bookY + 36).setFontSize(compact ? "22px" : "27px");
        this.subtitleText.setPosition(bookX + 32, bookY + 58).setFontSize("13px").setText("Collect all 10 guardian memories \u2022 Tap any unlocked Polaroid to zoom!");
        const pillW = compact ? 156 : 178;
        const pillCenterX = bookX + bookW - 32 - closeW - 16 - pillW / 2;
        const pillCenterY = bookY + 14 + (headerH - 8) / 2;
        this.countPillBg.clear();
        drawRoundedBox(
          this.countPillBg,
          pillCenterX - pillW / 2,
          pillCenterY - 18,
          pillW,
          36,
          18,
          16708551,
          1,
          16498468,
          2.5
        );
        this.countText.setPosition(pillCenterX, pillCenterY).setFontSize(compact ? "14px" : "16px");
      }
      const padX = portrait ? 18 : 22;
      const gridTop = bookY + headerH + 14;
      const gridW = bookW - padX * 2;
      const gridH = bookH - headerH - 30;
      this.viewportRect = { x: bookX + padX, y: gridTop, w: gridW, h: gridH };
      this.maskGraphics.clear();
      this.maskGraphics.fillStyle(16777215, 1);
      this.maskGraphics.fillRect(
        this.viewportRect.x,
        this.viewportRect.y,
        this.viewportRect.w,
        this.viewportRect.h
      );
      this.gridContainer.removeAll(true);
      const cols = portrait ? 2 : 5;
      const rows = Math.ceil(CITIES.length / cols);
      const gapX = portrait ? 12 : compact ? 10 : 14;
      const gapY = portrait ? 14 : 14;
      const usableW = portrait ? gridW - 14 : gridW;
      const cardW = Math.floor((usableW - gapX * (cols - 1)) / cols);
      const cardH = portrait ? Math.max(210, Math.round(cardW * 1.24)) : Math.floor((gridH - gapY * (rows - 1)) / rows);
      this.contentHeight = rows * cardH + (rows - 1) * gapY + (portrait ? 10 : 0);
      this.maxScrollY = Math.max(0, this.contentHeight - this.viewportRect.h);
      this.scrollY = import_phaser6.default.Math.Clamp(this.scrollY, 0, this.maxScrollY);
      this.gridContainer.setPosition(this.viewportRect.x, this.viewportRect.y - this.scrollY);
      this.drawScrollbar();
      CITIES.forEach((city, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const cx = col * (cardW + gapX) + cardW / 2;
        const cy = row * (cardH + gapY) + cardH / 2 + (portrait ? 4 : 0);
        const isUnlocked = gameStore.save.unlockedPhotos.includes(city.id);
        const tilt = 0;
        const card = this.createPolaroidCard(city, cardW, cardH, isUnlocked, tilt);
        card.setPosition(cx, cy);
        this.gridContainer.add(card);
      });
    }
    createPolaroidCard(city, cardW, cardH, unlocked, tiltDeg) {
      const card = this.scene.add.container(0, 0);
      card.setAngle(tiltDeg);
      const shadow = this.scene.add.graphics();
      drawRoundedBox(shadow, -cardW / 2 + 2, -cardH / 2 + 5, cardW, cardH, 14, 2822725, 0.16);
      const paper = this.scene.add.graphics();
      drawRoundedBox(
        paper,
        -cardW / 2,
        -cardH / 2,
        cardW,
        cardH,
        14,
        unlocked ? 16777215 : 16317180,
        1,
        unlocked ? city.themeColor : 13358561,
        unlocked ? 3 : 2
      );
      const tapeW = Math.min(54, cardW * 0.34);
      const tape = this.scene.add.graphics();
      drawRoundedBox(
        tape,
        -tapeW / 2,
        -cardH / 2 - 5,
        tapeW,
        12,
        4,
        unlocked ? city.themeColor : 9741240,
        0.72,
        16777215,
        1.5
      );
      const innerPad = Math.max(8, Math.round(cardW * 0.065));
      const photoW = cardW - innerPad * 2;
      const maxPhotoH = Math.round(cardH * 0.54);
      const photoH = Math.min(maxPhotoH, Math.round(photoW * (448 / 592)));
      const photoY = -cardH / 2 + innerPad + 6 + photoH / 2;
      card.add([shadow, paper, tape]);
      if (unlocked) {
        const photoFrameBg = this.scene.add.graphics();
        drawRoundedBox(
          photoFrameBg,
          -photoW / 2 - 1,
          photoY - photoH / 2 - 1,
          photoW + 2,
          photoH + 2,
          6,
          16638703,
          1
        );
        const photoImg = this.scene.add.image(0, photoY, city.photoKey).setDisplaySize(photoW, photoH);
        const starBadge = this.scene.add.text(photoW / 2 - 8, photoY - photoH / 2 + 8, "\u2605", {
          fontFamily: "LilitaOne, sans-serif",
          fontSize: "14px",
          color: "#fbbf24",
          stroke: "#831843",
          strokeThickness: 3
        }).setOrigin(0.5);
        const chinTop = photoY + photoH / 2 + 6;
        const chinBottom = cardH / 2 - 8;
        const chinH = Math.max(40, chinBottom - chinTop);
        const cityTitleSize = cardW < 155 ? 12 : 14;
        const cityTitle = this.scene.add.text(0, chinTop + chinH * 0.22, city.cityName, {
          fontFamily: "LilitaOne, VarelaRound, sans-serif",
          fontSize: `${cityTitleSize}px`,
          color: "#831843",
          align: "center",
          wordWrap: { width: photoW }
        }).setOrigin(0.5);
        const captionSize = cardW < 155 ? 10 : 11;
        const caption = this.scene.add.text(0, chinTop + chinH * 0.66, city.scrapbookCaption, {
          fontFamily: "VarelaRound, sans-serif",
          fontSize: `${captionSize}px`,
          color: "#475569",
          align: "center",
          wordWrap: { width: photoW },
          lineSpacing: 2,
          padding: { x: 4, y: 4 }
        }).setResolution(2).setOrigin(0.5);
        card.add([photoFrameBg, photoImg, starBadge, cityTitle, caption]);
        card.setSize(cardW, cardH);
        card.setInteractive({ useHandCursor: true });
        card.on("pointerover", () => {
          if (this.zoomOverlay) return;
          this.scene.tweens.add({
            targets: card,
            scale: 1.05,
            angle: 0,
            duration: 110,
            ease: "Quad.easeOut"
          });
        });
        card.on("pointerout", () => {
          this.scene.tweens.add({
            targets: card,
            scale: 1,
            angle: tiltDeg,
            duration: 110,
            ease: "Quad.easeOut"
          });
        });
        card.on("pointerdown", (pointer) => {
          if (this.zoomOverlay) return;
          if (this.maxScrollY > 0) {
            this.dragScrolling = true;
            this.dragStartY = pointer.y;
            this.dragStartScrollY = this.scrollY;
            this.dragMoved = false;
          }
        });
        card.on("pointerup", () => {
          if (this.zoomOverlay || this.dragMoved) return;
          sound.unlock();
          sound.playCameraSnap();
          this.openZoomModal(city.id);
        });
      } else {
        const photoBg = this.scene.add.graphics();
        drawRoundedBox(
          photoBg,
          -photoW / 2,
          photoY - photoH / 2,
          photoW,
          photoH,
          8,
          14870768,
          1,
          13358561,
          2
        );
        const silScale = Math.min(photoH / 620, photoW / 460) * 0.62;
        const ellieSil = this.scene.add.image(-photoW * 0.17, photoY + photoH * 0.02, "ellie").setScale(silScale).setTint(9741240).setTintMode(import_phaser6.default.TintModes.FILL).setAlpha(0.55);
        const mysteryG = this.scene.add.graphics();
        const mx = photoW * 0.17;
        const my = photoY + photoH * 0.02;
        const mr = Math.min(photoW, photoH) * 0.16;
        mysteryG.fillStyle(9741240, 0.55);
        mysteryG.fillCircle(mx, my - mr * 0.35, mr * 0.72);
        mysteryG.fillRoundedRect(mx - mr * 0.85, my + mr * 0.2, mr * 1.7, mr * 1.15, mr * 0.55);
        const lockBadge = this.scene.add.graphics();
        const lockR = Math.max(14, Math.min(20, photoH * 0.16));
        lockBadge.fillStyle(16777215, 0.92);
        lockBadge.fillCircle(0, photoY, lockR);
        lockBadge.lineStyle(2, 9741240, 1);
        lockBadge.strokeCircle(0, photoY, lockR);
        lockBadge.lineStyle(2.5, 6583435, 1);
        lockBadge.strokeCircle(0, photoY - lockR * 0.25, lockR * 0.32);
        lockBadge.fillStyle(6583435, 1);
        lockBadge.fillRoundedRect(-lockR * 0.42, photoY - lockR * 0.12, lockR * 0.84, lockR * 0.68, 3);
        const chinTop = photoY + photoH / 2 + 6;
        const chinBottom = cardH / 2 - 8;
        const chinH = Math.max(40, chinBottom - chinTop);
        const cityTitleSize = cardW < 155 ? 12 : 14;
        const cityTitle = this.scene.add.text(0, chinTop + chinH * 0.22, city.cityName, {
          fontFamily: "LilitaOne, VarelaRound, sans-serif",
          fontSize: `${cityTitleSize}px`,
          color: "#64748b",
          align: "center",
          wordWrap: { width: photoW }
        }).setOrigin(0.5);
        const hintSize = cardW < 155 ? 10 : 11;
        const hintTxt = this.scene.add.text(0, chinTop + chinH * 0.66, `Complete ${city.cityName} to unlock!`, {
          fontFamily: "VarelaRound, sans-serif",
          fontSize: `${hintSize}px`,
          color: "#64748b",
          align: "center",
          wordWrap: { width: photoW },
          lineSpacing: 1
        }).setOrigin(0.5);
        card.add([photoBg, ellieSil, mysteryG, lockBadge, cityTitle, hintTxt]);
      }
      return card;
    }
    openZoomModal(cityId, instant = false) {
      const city = getCityById(cityId);
      if (!city) return;
      this.zoomedCityId = cityId;
      if (this.zoomOverlay) {
        this.zoomOverlay.destroy();
      }
      const { width, height } = this.scene.scale;
      const overlay = this.scene.add.container(0, 0).setDepth(95);
      this.zoomOverlay = overlay;
      const scrim = this.scene.add.rectangle(width / 2, height / 2, width, height, 1970232, 0.72);
      scrim.setInteractive();
      scrim.on("pointerdown", () => {
        sound.playClick();
        this.closeZoomModal();
      });
      const cardW = Math.min(460, width - 56);
      const cardH = Math.min(540, height - 40);
      const cx = width / 2;
      const cy = height / 2;
      const polaroid = this.scene.add.container(cx, cy);
      polaroid.setAngle(0);
      const shadow = this.scene.add.graphics();
      drawRoundedBox(shadow, -cardW / 2 + 4, -cardH / 2 + 10, cardW, cardH, 20, 1970232, 0.42);
      const paper = this.scene.add.graphics();
      drawRoundedBox(paper, -cardW / 2, -cardH / 2, cardW, cardH, 20, 16777215, 1, city.themeColor, 4);
      paper.setInteractive(
        new import_phaser6.default.Geom.Rectangle(-cardW / 2, -cardH / 2, cardW, cardH),
        import_phaser6.default.Geom.Rectangle.Contains
      );
      const tape = this.scene.add.graphics();
      drawRoundedBox(tape, -56, -cardH / 2 - 9, 112, 20, 6, city.themeColor, 0.8, 16777215, 2);
      const pad = Math.max(16, Math.round(cardW * 0.055));
      const photoW = cardW - pad * 2;
      const photoH = Math.min(Math.round(cardH * 0.56), Math.round(photoW * (448 / 592)));
      const photoY = -cardH / 2 + pad + 10 + photoH / 2;
      const photoBg = this.scene.add.graphics();
      drawRoundedBox(photoBg, -photoW / 2 - 2, photoY - photoH / 2 - 2, photoW + 4, photoH + 4, 8, 16638703, 1);
      const photoImg = this.scene.add.image(0, photoY, city.photoKey).setDisplaySize(photoW, photoH);
      const textTop = photoY + photoH / 2 + 16;
      const heading = this.scene.add.text(0, textTop, `${city.cityName} \u2022 ${city.regionName}`, {
        fontFamily: "LilitaOne, VarelaRound, sans-serif",
        fontSize: `${Math.min(22, Math.max(17, Math.round(cardW * 0.048)))}px`,
        color: "#9d174d",
        align: "center",
        wordWrap: { width: photoW }
      }).setOrigin(0.5, 0);
      const guardianLine = this.scene.add.text(0, textTop + 28, `With ${city.guardianName} \u2014 ${city.guardianTitle}`, {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: `${Math.min(13, Math.max(11, Math.round(cardW * 0.03)))}px`,
        color: "#0f766e",
        align: "center",
        wordWrap: { width: photoW }
      }).setOrigin(0.5, 0);
      const memory = this.scene.add.text(0, textTop + 52, `"${city.scrapbookMemory}"`, {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: `${Math.min(15, Math.max(12, Math.round(cardW * 0.033)))}px`,
        color: "#334155",
        align: "center",
        wordWrap: { width: photoW - 8 },
        lineSpacing: 4,
        padding: { x: 4, y: 4 }
      }).setResolution(2).setOrigin(0.5, 0);
      const backAlbumBtn = createKawaiiButton(
        this.scene,
        0,
        cardH / 2 - 30,
        176,
        38,
        "Back to Album",
        15485081,
        16777215,
        "#ffffff",
        () => this.closeZoomModal(),
        15
      );
      polaroid.add([
        shadow,
        paper,
        tape,
        photoBg,
        photoImg,
        heading,
        guardianLine,
        memory,
        backAlbumBtn.container
      ]);
      overlay.add([scrim, polaroid]);
      const unlockedList = CITIES.map((c) => c.id).filter(
        (id) => gameStore.save.unlockedPhotos.includes(id)
      );
      if (unlockedList.length > 1 && width >= 540) {
        const idx = unlockedList.indexOf(cityId);
        const prevId = unlockedList[(idx - 1 + unlockedList.length) % unlockedList.length];
        const nextId = unlockedList[(idx + 1) % unlockedList.length];
        const prevBtn = createKawaiiButton(
          this.scene,
          Math.max(28, cx - cardW / 2 - 34),
          cy,
          44,
          44,
          "\u2039",
          1357990,
          16777215,
          "#ffffff",
          () => {
            sound.playCameraSnap();
            this.openZoomModal(prevId);
          },
          24
        );
        const nextBtn = createKawaiiButton(
          this.scene,
          Math.min(width - 28, cx + cardW / 2 + 34),
          cy,
          44,
          44,
          "\u203A",
          1357990,
          16777215,
          "#ffffff",
          () => {
            sound.playCameraSnap();
            this.openZoomModal(nextId);
          },
          24
        );
        overlay.add([prevBtn.container, nextBtn.container]);
      }
      if (!instant) {
        polaroid.setScale(0.75);
        this.scene.tweens.add({
          targets: polaroid,
          scale: 1,
          duration: 210,
          ease: "Back.easeOut"
        });
      }
    }
    closeZoomModal() {
      this.zoomedCityId = null;
      if (this.zoomOverlay) {
        this.zoomOverlay.destroy();
        this.zoomOverlay = void 0;
      }
    }
  };

  // src/scenes/WorldMapScene.ts
  var WorldMapScene = class extends import_phaser7.default.Scene {
    mapImg;
    mapBounds = { x: 0, y: 0, w: 1280, h: 640, scale: 1 };
    pinVisuals = [];
    legendsContainer;
    legendsBadge;
    legendsLabel;
    startPin;
    ellieMarker;
    flightGraphics;
    titleOverlay;
    toastContainer;
    keyCounterText;
    locationText;
    muteBtn;
    scrapbookBtn;
    choirShortcutBtn;
    scrapbookModal;
    isTraveling = false;
    ambientClouds = [];
    constructor() {
      super({ key: "WorldMapScene" });
    }
    preload() {
      for (const city of CITIES) {
        if (!this.textures.exists(city.photoKey)) {
          this.load.image(city.photoKey, city.photoPath);
        }
      }
    }
    create() {
      hideTouchGamepad();
      this.isTraveling = false;
      this.pinVisuals = [];
      this.ambientClouds = [];
      this.titleOverlay = void 0;
      this.toastContainer = void 0;
      this.choirShortcutBtn = void 0;
      this.scrapbookModal = void 0;
      gameStore.sceneName = "WorldMapScene";
      gameStore.currentCityId = null;
      gameStore.activeSearchItem = null;
      gameStore.foundItems = [];
      gameStore.penaltyActive = false;
      gameStore.setScrapbookOpen(false);
      gameStore.screen = gameStore.titleDismissed ? "playing" : "title";
      gameStore.syncWindowGame();
      this.cameras.main.setBackgroundColor("#89e6eb");
      this.mapImg = this.add.image(0, 0, "world_map").setOrigin(0, 0);
      this.flightGraphics = this.add.graphics().setDepth(25);
      this.createAmbientClouds();
      this.createMarkers();
      this.createTopHud();
      if (!gameStore.titleDismissed) {
        this.createTitleOverlay();
      } else {
        sound.playBgm("map");
      }
      this.layoutAll();
      const onResize = () => this.layoutAll();
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
        if (this.scrapbookModal && !this.scrapbookModal.isClosed()) {
          this.scrapbookModal.close(true);
        }
      });
    }
    update(_time, delta) {
      const dt = delta / 1e3;
      const { width } = this.scale;
      for (const c of this.ambientClouds) {
        c.sprite.x += c.speed * dt;
        if (c.sprite.x > width + 110) {
          c.sprite.x = -110;
        }
      }
    }
    createAmbientClouds() {
      const { width, height } = this.scale;
      const count = 5;
      for (let i = 0; i < count; i++) {
        const sp = this.add.image(
          import_phaser7.default.Math.Between(0, width),
          import_phaser7.default.Math.Between(76, Math.max(160, height - 60)),
          "cloud"
        ).setAlpha(0.32).setScale(import_phaser7.default.Math.FloatBetween(0.22, 0.34)).setDepth(5);
        this.ambientClouds.push({
          sprite: sp,
          speed: import_phaser7.default.Math.FloatBetween(10, 22)
        });
      }
    }
    mapNormToScreen(nx, ny) {
      return {
        x: this.mapBounds.x + nx * this.mapBounds.w,
        y: this.mapBounds.y + ny * this.mapBounds.h
      };
    }
    getCurrentLocationNorm() {
      const loc = gameStore.save.currentLocationId;
      if (loc === CITY_OF_LEGENDS.id) {
        return { nx: CITY_OF_LEGENDS.nx, ny: CITY_OF_LEGENDS.ny, name: CITY_OF_LEGENDS.name };
      }
      const city = getCityById(loc);
      if (city) {
        return { nx: city.mapNx, ny: city.mapNy, name: city.cityName };
      }
      return { nx: START_LOCATION.nx, ny: START_LOCATION.ny, name: START_LOCATION.name };
    }
    createMarkers() {
      this.startPin = this.add.container(0, 0).setDepth(18);
      const startDot = this.add.graphics();
      startDot.fillStyle(16777215, 1);
      startDot.fillCircle(0, 0, 10);
      startDot.fillStyle(959977, 1);
      startDot.fillCircle(0, 0, 7);
      const startTagBg = this.add.graphics();
      drawRoundedBox(startTagBg, -56, 13, 112, 22, 11, 988970, 0.78, 3718648, 2);
      const startLbl = this.add.text(0, 24, "Long Island, NY", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "11px",
        color: "#ffffff"
      }).setOrigin(0.5);
      this.startPin.add([startDot, startTagBg, startLbl]);
      for (const city of CITIES) {
        const hasKey = gameStore.save.collectedKeys.includes(city.id);
        const container = this.add.container(0, 0).setDepth(20);
        const pulse = this.add.circle(0, 0, 20, city.themeColor, 0.28);
        this.tweens.add({
          targets: pulse,
          scale: { from: 0.9, to: 1.45 },
          alpha: { from: 0.42, to: 0.05 },
          duration: 1400,
          repeat: -1,
          delay: import_phaser7.default.Math.Between(0, 800)
        });
        const badge = this.add.graphics();
        badge.fillStyle(hasKey ? 16498468 : city.themeColor, 1);
        badge.fillCircle(0, 0, 15);
        badge.lineStyle(3, 16777215, 1);
        badge.strokeCircle(0, 0, 15);
        const checkText = this.add.text(0, 0, hasKey ? "\u2605" : "\u2022", {
          fontFamily: "LilitaOne, sans-serif",
          fontSize: hasKey ? "16px" : "22px",
          color: "#ffffff",
          stroke: "#3b1c4a",
          strokeThickness: 2
        }).setOrigin(0.5);
        const labelY = city.id === "machupicchu" ? 25 : city.id === "greenland" ? 24 : 24;
        const lblW = Math.max(92, city.cityName.length * 7.2 + 16);
        const lblBg = this.add.graphics();
        drawRoundedBox(
          lblBg,
          -lblW / 2,
          labelY - 10,
          lblW,
          20,
          10,
          hasKey ? 1973067 : 16775419,
          0.92,
          hasKey ? 16498468 : city.themeColor,
          2
        );
        const lbl = this.add.text(0, labelY, hasKey ? `\u2713 ${city.cityName}` : city.cityName, {
          fontFamily: "VarelaRound, sans-serif",
          fontSize: "11px",
          color: hasKey ? "#fde68a" : "#3b1c4a"
        }).setOrigin(0.5);
        container.add([pulse, badge, checkText, lblBg, lbl]);
        container.setSize(48, 48);
        container.setInteractive({ useHandCursor: true });
        container.on("pointerover", () => {
          if (this.isTraveling || !gameStore.titleDismissed || this.scrapbookModal) return;
          this.tweens.add({ targets: container, scale: 1.15, duration: 100 });
        });
        container.on("pointerout", () => {
          this.tweens.add({ targets: container, scale: 1, duration: 100 });
        });
        container.on("pointerdown", () => {
          if (this.isTraveling || !gameStore.titleDismissed || this.scrapbookModal) return;
          sound.unlock();
          sound.playClick();
          this.travelToDestination(city.mapNx, city.mapNy, city.id, () => {
            this.scene.start("SearchScene", { cityId: city.id });
          });
        });
        this.pinVisuals.push({ city, container, badge, checkText });
      }
      const unlocked = gameStore.save.collectedKeys.length >= 10;
      this.legendsContainer = this.add.container(0, 0).setDepth(22);
      const legendPulse = this.add.circle(0, 0, 26, unlocked ? 16498468 : 9741240, 0.32);
      if (unlocked) {
        this.tweens.add({
          targets: legendPulse,
          scale: { from: 0.9, to: 1.65 },
          alpha: { from: 0.55, to: 0.05 },
          duration: 1100,
          repeat: -1
        });
      }
      this.legendsBadge = this.add.graphics();
      this.legendsBadge.fillStyle(unlocked ? 16735400 : 6583435, 1);
      this.legendsBadge.fillCircle(0, 0, 19);
      this.legendsBadge.lineStyle(3, unlocked ? 16707722 : 14870768, 1);
      this.legendsBadge.strokeCircle(0, 0, 19);
      const iconTxt = this.add.text(0, 0, unlocked ? "\u{1F451}" : "\u{1F512}", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "17px"
      }).setOrigin(0.5);
      const pillW = 148;
      const pillBg = this.add.graphics();
      drawRoundedBox(
        pillBg,
        -pillW / 2,
        20,
        pillW,
        24,
        12,
        unlocked ? 10295117 : 3359061,
        0.94,
        unlocked ? 16707722 : 13358561,
        2
      );
      this.legendsLabel = this.add.text(
        0,
        32,
        unlocked ? "\u2605 City of Legends \u2605" : `City of Legends (${gameStore.save.collectedKeys.length}/10)`,
        {
          fontFamily: "VarelaRound, sans-serif",
          fontSize: "11px",
          color: "#ffffff"
        }
      ).setOrigin(0.5);
      this.legendsContainer.add([legendPulse, this.legendsBadge, iconTxt, pillBg, this.legendsLabel]);
      this.legendsContainer.setSize(60, 60);
      this.legendsContainer.setInteractive({ useHandCursor: true });
      this.legendsContainer.on("pointerover", () => {
        if (this.isTraveling || !gameStore.titleDismissed || this.scrapbookModal) return;
        this.tweens.add({ targets: this.legendsContainer, scale: 1.14, duration: 100 });
      });
      this.legendsContainer.on("pointerout", () => {
        this.tweens.add({ targets: this.legendsContainer, scale: 1, duration: 100 });
      });
      this.legendsContainer.on("pointerdown", () => {
        if (this.isTraveling || !gameStore.titleDismissed || this.scrapbookModal) return;
        sound.unlock();
        if (gameStore.save.collectedKeys.length < 10) {
          sound.playPenaltyBuzz();
          const remaining = 10 - gameStore.save.collectedKeys.length;
          this.showToast(`Collect ${remaining} more city ${remaining === 1 ? "key" : "keys"} to unlock The City of Legends!`);
          return;
        }
        sound.playClick();
        this.travelToDestination(CITY_OF_LEGENDS.nx, CITY_OF_LEGENDS.ny, CITY_OF_LEGENDS.id, () => {
          if (gameStore.save.gatesOpened) {
            this.scene.start("ChoirScene");
          } else {
            this.scene.start("GatesScene");
          }
        });
      });
      this.ellieMarker = this.add.container(0, 0).setDepth(30);
      const ellieRing = this.add.circle(0, 0, 22, 1357990, 0.35);
      this.tweens.add({
        targets: ellieRing,
        scale: { from: 0.9, to: 1.35 },
        alpha: { from: 0.45, to: 0.1 },
        duration: 1e3,
        repeat: -1
      });
      const ellieBg = this.add.graphics();
      ellieBg.fillStyle(889992, 1);
      ellieBg.fillCircle(0, 0, 17);
      ellieBg.lineStyle(3, 16777215, 1);
      ellieBg.strokeCircle(0, 0, 17);
      const ellieSprite = this.add.image(0, -1, "ellie").setScale(0.068);
      const ellieTagBg = this.add.graphics();
      drawRoundedBox(ellieTagBg, -26, -34, 52, 16, 8, 16735400, 1, 16777215, 2);
      const ellieTag = this.add.text(0, -26, "ELLIE", {
        fontFamily: "LilitaOne, sans-serif",
        fontSize: "10px",
        color: "#ffffff"
      }).setOrigin(0.5);
      this.ellieMarker.add([ellieRing, ellieBg, ellieSprite, ellieTagBg, ellieTag]);
    }
    hudContainer;
    hudBarBg;
    titleBadgeText;
    createTopHud() {
      this.hudContainer = this.add.container(0, 0).setDepth(40);
      this.hudBarBg = this.add.graphics();
      this.titleBadgeText = this.add.text(24, 16, "Ellie's Adventure", {
        fontFamily: "LilitaOne, VarelaRound, sans-serif",
        fontSize: "24px",
        color: "#9d174d"
      });
      const curLoc = this.getCurrentLocationNorm();
      this.locationText = this.add.text(24, 42, `Location: ${curLoc.name}`, {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "12px",
        color: "#475569"
      });
      this.keyCounterText = this.add.text(0, 28, `City Keys: ${gameStore.save.collectedKeys.length} / 10`, {
        fontFamily: "LilitaOne, VarelaRound, sans-serif",
        fontSize: "19px",
        color: "#b45309"
      }).setOrigin(0.5);
      const photoCount = gameStore.save.unlockedPhotos.length;
      this.scrapbookBtn = createKawaiiButton(
        this,
        0,
        28,
        176,
        38,
        `    Scrapbook ${photoCount}/10`,
        9133302,
        16777215,
        "#ffffff",
        () => this.openScrapbook(),
        15,
        "LilitaOne, VarelaRound, sans-serif"
      );
      const camIcon = this.add.graphics();
      camIcon.fillStyle(16777215, 1);
      camIcon.fillRoundedRect(-76, -8, 18, 15, 4);
      camIcon.fillStyle(15485081, 1);
      camIcon.fillCircle(-67, -0.5, 4.5);
      camIcon.fillStyle(16707722, 1);
      camIcon.fillCircle(-61, -5, 1.8);
      this.scrapbookBtn.container.add(camIcon);
      this.muteBtn = createMuteButton(this, 0, 28);
      this.hudContainer.add([
        this.hudBarBg,
        this.titleBadgeText,
        this.locationText,
        this.keyCounterText,
        this.scrapbookBtn.container,
        this.muteBtn.container
      ]);
      if (gameStore.save.gatesOpened) {
        this.choirShortcutBtn = createKawaiiButton(
          this,
          0,
          28,
          132,
          38,
          "Guardian Choir",
          15485081,
          16777215,
          "#ffffff",
          () => {
            if (this.scrapbookModal) return;
            this.scene.start("ChoirScene");
          },
          14,
          "LilitaOne, VarelaRound, sans-serif"
        );
        this.hudContainer.add(this.choirShortcutBtn.container);
      }
    }
    openScrapbook() {
      if (this.isTraveling || !gameStore.titleDismissed || this.scrapbookModal) return;
      sound.unlock();
      sound.playCameraSnap();
      if (this.toastContainer) {
        this.toastContainer.destroy();
        this.toastContainer = void 0;
      }
      this.scrapbookModal = new ScrapbookModal(this, () => {
        this.scrapbookModal = void 0;
        this.scrapbookBtn.setLabel(`    Scrapbook ${gameStore.save.unlockedPhotos.length}/10`);
      });
    }
    createTitleOverlay() {
      const { width, height } = this.scale;
      const overlay = this.add.container(0, 0).setDepth(80);
      this.titleOverlay = overlay;
      const scrim = this.add.rectangle(width / 2, height / 2, width, height, 1970232, 0.46);
      scrim.setInteractive();
      const cardW = Math.min(620, width - 32);
      const cardH = Math.min(390, height - 36);
      const cx = width / 2;
      const cy = height / 2;
      const card = this.add.graphics();
      drawRoundedBox(card, cx - cardW / 2, cy - cardH / 2 + 6, cardW, cardH, 32, 2822725, 0.38);
      drawRoundedBox(card, cx - cardW / 2, cy - cardH / 2, cardW, cardH, 32, 16775420, 0.98, 16744118, 5);
      const ellieScale = Math.min(0.46, (cardH - 50) / 512);
      const ellieHero = this.add.image(cx - cardW * 0.28, cy + 8, "ellie").setScale(ellieScale);
      this.tweens.add({
        targets: ellieHero,
        y: cy - 2,
        duration: 1400,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut"
      });
      const textCenterX = cx + cardW * 0.14;
      const titleTxt = this.add.text(textCenterX, cy - cardH * 0.25, "Ellie's\nAdventure", {
        fontFamily: "LilitaOne, VarelaRound, sans-serif",
        fontSize: `${Math.min(44, Math.max(28, Math.round(cardW * 0.072)))}px`,
        color: "#be185d",
        stroke: "#fde68a",
        strokeThickness: 6,
        align: "center"
      }).setOrigin(0.5);
      const subTxt = this.add.text(
        textCenterX,
        cy - cardH * 0.01,
        "Fly from Long Island, NY across\n10 Legendary Cities to unlock\nThe City of Legends!",
        {
          fontFamily: "VarelaRound, sans-serif",
          fontSize: `${Math.min(16, Math.max(13, Math.round(cardW * 0.026)))}px`,
          color: "#475569",
          align: "center",
          lineSpacing: 5
        }
      ).setOrigin(0.5);
      const hasProgress = gameStore.save.collectedKeys.length > 0;
      const playBtn = createKawaiiButton(
        this,
        textCenterX,
        cy + cardH * 0.24,
        Math.min(230, cardW * 0.44),
        52,
        hasProgress ? "Continue Quest!" : "Play Adventure!",
        1357990,
        16777215,
        "#ffffff",
        () => this.dismissTitle(),
        22
      );
      overlay.add([scrim, card, ellieHero, titleTxt, subTxt, playBtn.container]);
      if (hasProgress) {
        const resetBtn = createKawaiiButton(
          this,
          textCenterX,
          cy + cardH * 0.4,
          150,
          34,
          "Start New Game",
          16007006,
          16777215,
          "#ffffff",
          () => {
            gameStore.resetProgress();
            this.dismissTitle();
            this.scene.restart();
          },
          14,
          "VarelaRound, sans-serif"
        );
        overlay.add(resetBtn.container);
      }
    }
    dismissTitle() {
      gameStore.titleDismissed = true;
      gameStore.screen = "playing";
      gameStore.syncWindowGame();
      sound.unlock();
      sound.playBgm("map");
      if (this.titleOverlay) {
        this.titleOverlay.destroy();
        this.titleOverlay = void 0;
      }
      this.showToast("Tap any glowing city on the map to fly there!");
    }
    travelToDestination(destNx, destNy, destId, onArrive) {
      this.isTraveling = true;
      sound.playFlyWhoosh();
      const startNorm = this.getCurrentLocationNorm();
      const p0 = this.mapNormToScreen(startNorm.nx, startNorm.ny);
      const p2 = this.mapNormToScreen(destNx, destNy);
      const dist = import_phaser7.default.Math.Distance.Between(p0.x, p0.y, p2.x, p2.y);
      const arcLift = Math.min(130, Math.max(40, dist * 0.26));
      const p1 = {
        x: (p0.x + p2.x) / 2,
        y: Math.min(p0.y, p2.y) - arcLift
      };
      const curve = new import_phaser7.default.Curves.QuadraticBezier(
        new import_phaser7.default.Math.Vector2(p0.x, p0.y),
        new import_phaser7.default.Math.Vector2(p1.x, p1.y),
        new import_phaser7.default.Math.Vector2(p2.x, p2.y)
      );
      const plane = this.add.image(p0.x, p0.y, "airplane").setScale(0.22).setDepth(35);
      const flightClouds = [];
      let lastCloudT = -0.15;
      const progressObj = { t: 0 };
      const totalDots = 28;
      this.tweens.add({
        targets: progressObj,
        t: 1,
        duration: Math.max(950, Math.min(1650, dist * 2.1 + 700)),
        ease: "Sine.easeInOut",
        onUpdate: () => {
          const t = progressObj.t;
          const pos = curve.getPoint(t);
          const tangent = curve.getTangent(t);
          plane.setPosition(pos.x, pos.y);
          plane.setRotation(Math.atan2(tangent.y, tangent.x) + Math.PI / 2);
          this.flightGraphics.clear();
          this.flightGraphics.fillStyle(16777215, 0.95);
          this.flightGraphics.lineStyle(2, 12458077, 0.65);
          const maxDot = Math.floor(t * totalDots);
          for (let i = 0; i <= maxDot; i++) {
            const dt = i / totalDots;
            const pt = curve.getPoint(dt);
            this.flightGraphics.fillCircle(pt.x, pt.y, 4);
            this.flightGraphics.strokeCircle(pt.x, pt.y, 4);
          }
          if (t - lastCloudT >= 0.16 && t < 0.92) {
            lastCloudT = t;
            const c = this.add.image(pos.x + import_phaser7.default.Math.Between(-14, 14), pos.y + import_phaser7.default.Math.Between(-12, 12), "cloud").setScale(0.05).setAlpha(0.92).setDepth(28);
            flightClouds.push(c);
            this.tweens.add({
              targets: c,
              scale: 0.14,
              alpha: 0,
              y: c.y - 16,
              duration: 950,
              ease: "Quad.easeOut",
              onComplete: () => c.destroy()
            });
          }
        },
        onComplete: () => {
          this.ellieMarker.setPosition(p2.x, p2.y);
          gameStore.setLocation(destId);
          spawnConfettiBurst(this, p2.x, p2.y, 18, 36);
          this.time.delayedCall(260, () => {
            plane.destroy();
            this.flightGraphics.clear();
            onArrive();
          });
        }
      });
    }
    showToast(message) {
      if (this.toastContainer) {
        this.toastContainer.destroy();
      }
      const { width, height } = this.scale;
      const toastY = width < 760 ? height - 78 : height - 42;
      const container = this.add.container(width / 2, toastY).setDepth(70);
      this.toastContainer = container;
      const w = Math.min(width - 36, Math.max(280, message.length * 8.2 + 44));
      const bg = this.add.graphics();
      drawRoundedBox(bg, -w / 2, -20, w, 40, 20, 3873866, 0.92, 16707722, 3);
      const txt = this.add.text(0, 0, message, {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "15px",
        color: "#ffffff",
        align: "center"
      }).setOrigin(0.5);
      container.add([bg, txt]);
      this.tweens.add({
        targets: container,
        alpha: 0,
        delay: 2500,
        duration: 450,
        onComplete: () => {
          if (this.toastContainer === container) {
            this.toastContainer = void 0;
          }
          container.destroy();
        }
      });
    }
    layoutAll() {
      const { width, height } = this.scale;
      const topBarH = 66;
      const compact = width < 760;
      const padX = 8;
      const padBottom = compact ? 58 : 10;
      this.mapBounds = fitContain(2048, 1024, padX, topBarH, width - padX * 2, height - topBarH - padBottom);
      this.mapImg.setPosition(this.mapBounds.x, this.mapBounds.y);
      this.mapImg.setDisplaySize(this.mapBounds.w, this.mapBounds.h);
      this.hudBarBg.clear();
      drawRoundedBox(this.hudBarBg, 10, 8, width - 20, 52, 22, 16775420, 0.94, 16744118, 3);
      this.titleBadgeText.setFontSize(compact ? "17px" : width < 960 ? "20px" : "24px");
      this.titleBadgeText.setPosition(24, compact ? 15 : 13);
      this.locationText.setPosition(24, compact ? 37 : 40);
      const rightEdge = width - 80;
      this.muteBtn.container.setPosition(rightEdge, 34);
      if (compact) {
        this.keyCounterText.setText(`Keys: ${gameStore.save.collectedKeys.length}/10`);
        this.keyCounterText.setPosition(Math.min(width - 178, Math.max(215, width * 0.54)), 34);
        this.keyCounterText.setFontSize("14px");
        const bottomY = height - 30;
        if (this.choirShortcutBtn) {
          this.scrapbookBtn.container.setPosition(width / 2 - 84, bottomY);
          this.choirShortcutBtn.container.setPosition(width / 2 + 84, bottomY);
        } else {
          this.scrapbookBtn.container.setPosition(width / 2, bottomY);
        }
      } else {
        const scrapbookCenterX = rightEdge - 154;
        this.scrapbookBtn.container.setPosition(scrapbookCenterX, 34);
        if (this.choirShortcutBtn) {
          const choirCenterX = scrapbookCenterX - 160;
          this.choirShortcutBtn.container.setPosition(choirCenterX, 34);
          const titleEnd = width < 960 ? 200 : 230;
          const choirLeft = choirCenterX - 66;
          const keysX = (titleEnd + choirLeft) / 2;
          this.keyCounterText.setText(
            width < 960 ? `Keys: ${gameStore.save.collectedKeys.length}/10` : `City Keys: ${gameStore.save.collectedKeys.length} / 10`
          );
          this.keyCounterText.setPosition(keysX, 34);
          this.keyCounterText.setFontSize(width < 960 ? "15px" : "18px");
        } else {
          const titleEnd = width < 960 ? 200 : 230;
          const scrapbookLeft = scrapbookCenterX - 84;
          const keysX = (titleEnd + scrapbookLeft) / 2;
          this.keyCounterText.setText(`City Keys: ${gameStore.save.collectedKeys.length} / 10`);
          this.keyCounterText.setPosition(keysX, 34);
          this.keyCounterText.setFontSize(width < 960 ? "16px" : "19px");
        }
      }
      const startPos = this.mapNormToScreen(START_LOCATION.nx, START_LOCATION.ny);
      this.startPin.setPosition(startPos.x, startPos.y);
      const markerScale = import_phaser7.default.Math.Clamp(this.mapBounds.w / 1150, 0.68, 1.05);
      this.startPin.setScale(markerScale);
      for (const pv of this.pinVisuals) {
        const pt = this.mapNormToScreen(pv.city.mapNx, pv.city.mapNy);
        pv.container.setPosition(pt.x, pt.y);
        pv.container.setScale(markerScale);
      }
      const legPt = this.mapNormToScreen(CITY_OF_LEGENDS.nx, CITY_OF_LEGENDS.ny);
      this.legendsContainer.setPosition(legPt.x, legPt.y);
      this.legendsContainer.setScale(markerScale);
      if (!this.isTraveling) {
        const cur = this.getCurrentLocationNorm();
        const elliePt = this.mapNormToScreen(cur.nx, cur.ny);
        this.ellieMarker.setPosition(elliePt.x, elliePt.y);
        this.ellieMarker.setScale(markerScale);
      }
    }
  };

  // src/main.ts
  var config = {
    type: import_phaser8.default.AUTO,
    parent: "game-container",
    backgroundColor: "#89e6eb",
    scale: {
      mode: import_phaser8.default.Scale.RESIZE,
      width: window.innerWidth || 1280,
      height: window.innerHeight || 720
    },
    render: {
      antialias: true,
      mipmapFilter: "LINEAR_MIPMAP_LINEAR",
      roundPixels: false
    },
    scene: [BootScene, WorldMapScene, SearchScene, GatesScene, ChoirScene]
  };
  var phaserGame = new import_phaser8.default.Game(config);
  phaserGame.events.once("ready", () => {
    const canvas = phaserGame.canvas;
    if (canvas) {
      canvas.addEventListener("webglcontextlost", (e) => {
        e.preventDefault();
      });
    }
  });
  var lastSimTime = performance.now();
  window.game = {
    state: {
      screen: "title",
      sceneName: "BootScene",
      score: 0,
      collectedKeys: [],
      unlockedPhotos: [],
      scrapbookOpen: false,
      currentCityId: null,
      currentLocationId: "long_island",
      unlockedLegends: false,
      gatesOpened: false,
      activeSearchItem: null,
      foundItems: [],
      penaltyActive: false,
      insertedLocks: [],
      activeSongId: null,
      activeGuardians: CITIES.map((c) => c.id)
    },
    sim(seconds) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds * 1e3 / steps;
      for (let i = 0; i < steps; i++) {
        lastSimTime = Math.max(performance.now(), lastSimTime + dt);
        phaserGame.step(lastSimTime, dt);
      }
    },
    pause() {
      for (const s of phaserGame.scene.getScenes(true)) {
        s.scene.pause();
      }
    },
    resume() {
      for (const s of phaserGame.scene.getScenes(false)) {
        if (s.scene.isPaused()) {
          s.scene.resume();
        }
      }
    },
    unlockAllKeysDebug() {
      for (const c of CITIES) {
        gameStore.addKey(c.id);
      }
      const mapScene = phaserGame.scene.getScene("WorldMapScene");
      if (mapScene && mapScene.scene.isActive()) {
        mapScene.scene.restart();
      }
    },
    startSceneDebug(sceneKey, data) {
      for (const s of phaserGame.scene.getScenes(true)) {
        if (s.scene.key !== sceneKey) {
          phaserGame.scene.stop(s.scene.key);
        }
      }
      phaserGame.scene.start(sceneKey, data);
    },
    getTextureHealthDebug() {
      const active = phaserGame.scene.getScenes(true);
      const missing = [];
      let imageCount = 0;
      const walk = (list, sceneKey) => {
        for (const obj of list) {
          if (!obj) continue;
          if (obj instanceof import_phaser8.default.GameObjects.Image || obj instanceof import_phaser8.default.GameObjects.Sprite) {
            imageCount++;
            const texKey = obj.texture?.key;
            if (!texKey || texKey === "__MISSING" || texKey === "__DEFAULT") {
              missing.push({ sceneKey, texKey, frame: obj.frame?.name });
            }
          }
          if (obj instanceof import_phaser8.default.GameObjects.Container && Array.isArray(obj.list)) {
            walk(obj.list, sceneKey);
          }
        }
      };
      for (const s of active) {
        walk(s.children?.list ?? [], s.scene.key);
      }
      return {
        ok: missing.length === 0,
        activeScenes: active.map((s) => s.scene.key),
        imageCount,
        missing
      };
    },
    getSearchDebug() {
      const searchScene = phaserGame.scene.getScene("SearchScene");
      if (searchScene instanceof SearchScene && searchScene.scene.isActive()) {
        return searchScene.getDebugSnapshot();
      }
      return null;
    }
  };
  gameStore.syncWindowGame();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLW9CbDdscy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uL3NyYy9kYXRhL2NpdGllcy50cyIsICIuLi9zcmMvcGxhdGZvcm0udHMiLCAiLi4vc3JjL2dhbWVTdGF0ZS50cyIsICIuLi9zcmMvc2NlbmVzL0Jvb3RTY2VuZS50cyIsICIuLi9zcmMvZGF0YS9jaG9pclNvbmdzLnRzIiwgIi4uL3NyYy9hdWRpby50cyIsICIuLi9zcmMvdWkva2F3YWlpVWkudHMiLCAiLi4vc3JjL3NjZW5lcy9DaG9pclNjZW5lLnRzIiwgIi4uL3NyYy9zY2VuZXMvR2F0ZXNTY2VuZS50cyIsICIuLi9zcmMvc2NlbmVzL1NlYXJjaFNjZW5lLnRzIiwgIi4uL3NyYy9zY2VuZXMvV29ybGRNYXBTY2VuZS50cyIsICIuLi9zcmMvdWkvU2NyYXBib29rTW9kYWwudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgQ0lUSUVTIH0gZnJvbSAnLi9kYXRhL2NpdGllcyc7XG5pbXBvcnQgeyBnYW1lU3RvcmUgfSBmcm9tICcuL2dhbWVTdGF0ZSc7XG5pbXBvcnQgeyBCb290U2NlbmUgfSBmcm9tICcuL3NjZW5lcy9Cb290U2NlbmUnO1xuaW1wb3J0IHsgQ2hvaXJTY2VuZSB9IGZyb20gJy4vc2NlbmVzL0Nob2lyU2NlbmUnO1xuaW1wb3J0IHsgR2F0ZXNTY2VuZSB9IGZyb20gJy4vc2NlbmVzL0dhdGVzU2NlbmUnO1xuaW1wb3J0IHsgU2VhcmNoU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9TZWFyY2hTY2VuZSc7XG5pbXBvcnQgeyBXb3JsZE1hcFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvV29ybGRNYXBTY2VuZSc7XG5cbmNvbnN0IGNvbmZpZzogUGhhc2VyLlR5cGVzLkNvcmUuR2FtZUNvbmZpZyA9IHtcbiAgdHlwZTogUGhhc2VyLkFVVE8sXG4gIHBhcmVudDogJ2dhbWUtY29udGFpbmVyJyxcbiAgYmFja2dyb3VuZENvbG9yOiAnIzg5ZTZlYicsXG4gIHNjYWxlOiB7XG4gICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGggfHwgMTI4MCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCB8fCA3MjAsXG4gIH0sXG4gIHJlbmRlcjoge1xuICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgcm91bmRQaXhlbHM6IGZhbHNlLFxuICB9LFxuICBzY2VuZTogW0Jvb3RTY2VuZSwgV29ybGRNYXBTY2VuZSwgU2VhcmNoU2NlbmUsIEdhdGVzU2NlbmUsIENob2lyU2NlbmVdLFxufTtcblxuY29uc3QgcGhhc2VyR2FtZSA9IG5ldyBQaGFzZXIuR2FtZShjb25maWcpO1xuXG4vLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIHNhZmVseVxucGhhc2VyR2FtZS5ldmVudHMub25jZSgncmVhZHknLCAoKSA9PiB7XG4gIGNvbnN0IGNhbnZhcyA9IHBoYXNlckdhbWUuY2FudmFzO1xuICBpZiAoY2FudmFzKSB7XG4gICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIH0pO1xuICB9XG59KTtcblxubGV0IGxhc3RTaW1UaW1lID0gcGVyZm9ybWFuY2Uubm93KCk7XG5cbndpbmRvdy5nYW1lID0ge1xuICBzdGF0ZToge1xuICAgIHNjcmVlbjogJ3RpdGxlJyxcbiAgICBzY2VuZU5hbWU6ICdCb290U2NlbmUnLFxuICAgIHNjb3JlOiAwLFxuICAgIGNvbGxlY3RlZEtleXM6IFtdLFxuICAgIHVubG9ja2VkUGhvdG9zOiBbXSxcbiAgICBzY3JhcGJvb2tPcGVuOiBmYWxzZSxcbiAgICBjdXJyZW50Q2l0eUlkOiBudWxsLFxuICAgIGN1cnJlbnRMb2NhdGlvbklkOiAnbG9uZ19pc2xhbmQnLFxuICAgIHVubG9ja2VkTGVnZW5kczogZmFsc2UsXG4gICAgZ2F0ZXNPcGVuZWQ6IGZhbHNlLFxuICAgIGFjdGl2ZVNlYXJjaEl0ZW06IG51bGwsXG4gICAgZm91bmRJdGVtczogW10sXG4gICAgcGVuYWx0eUFjdGl2ZTogZmFsc2UsXG4gICAgaW5zZXJ0ZWRMb2NrczogW10sXG4gICAgYWN0aXZlU29uZ0lkOiBudWxsLFxuICAgIGFjdGl2ZUd1YXJkaWFuczogQ0lUSUVTLm1hcCgoYykgPT4gYy5pZCksXG4gIH0sXG4gIHNpbShzZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAqIDYwKSk7XG4gICAgY29uc3QgZHQgPSAoc2Vjb25kcyAqIDEwMDApIC8gc3RlcHM7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICBsYXN0U2ltVGltZSA9IE1hdGgubWF4KHBlcmZvcm1hbmNlLm5vdygpLCBsYXN0U2ltVGltZSArIGR0KTtcbiAgICAgIHBoYXNlckdhbWUuc3RlcChsYXN0U2ltVGltZSwgZHQpO1xuICAgIH1cbiAgfSxcbiAgcGF1c2UoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBzIG9mIHBoYXNlckdhbWUuc2NlbmUuZ2V0U2NlbmVzKHRydWUpKSB7XG4gICAgICBzLnNjZW5lLnBhdXNlKCk7XG4gICAgfVxuICB9LFxuICByZXN1bWUoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBzIG9mIHBoYXNlckdhbWUuc2NlbmUuZ2V0U2NlbmVzKGZhbHNlKSkge1xuICAgICAgaWYgKHMuc2NlbmUuaXNQYXVzZWQoKSkge1xuICAgICAgICBzLnNjZW5lLnJlc3VtZSgpO1xuICAgICAgfVxuICAgIH1cbiAgfSxcbiAgdW5sb2NrQWxsS2V5c0RlYnVnKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgYyBvZiBDSVRJRVMpIHtcbiAgICAgIGdhbWVTdG9yZS5hZGRLZXkoYy5pZCk7XG4gICAgfVxuICAgIGNvbnN0IG1hcFNjZW5lID0gcGhhc2VyR2FtZS5zY2VuZS5nZXRTY2VuZSgnV29ybGRNYXBTY2VuZScpO1xuICAgIGlmIChtYXBTY2VuZSAmJiBtYXBTY2VuZS5zY2VuZS5pc0FjdGl2ZSgpKSB7XG4gICAgICBtYXBTY2VuZS5zY2VuZS5yZXN0YXJ0KCk7XG4gICAgfVxuICB9LFxuICBzdGFydFNjZW5lRGVidWcoc2NlbmVLZXk6IHN0cmluZywgZGF0YT86IHVua25vd24pOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHMgb2YgcGhhc2VyR2FtZS5zY2VuZS5nZXRTY2VuZXModHJ1ZSkpIHtcbiAgICAgIGlmIChzLnNjZW5lLmtleSAhPT0gc2NlbmVLZXkpIHtcbiAgICAgICAgcGhhc2VyR2FtZS5zY2VuZS5zdG9wKHMuc2NlbmUua2V5KTtcbiAgICAgIH1cbiAgICB9XG4gICAgcGhhc2VyR2FtZS5zY2VuZS5zdGFydChzY2VuZUtleSwgZGF0YSBhcyBvYmplY3QgfCB1bmRlZmluZWQpO1xuICB9LFxuICBnZXRUZXh0dXJlSGVhbHRoRGVidWcoKSB7XG4gICAgY29uc3QgYWN0aXZlID0gcGhhc2VyR2FtZS5zY2VuZS5nZXRTY2VuZXModHJ1ZSk7XG4gICAgY29uc3QgbWlzc2luZzogQXJyYXk8eyBzY2VuZUtleTogc3RyaW5nOyB0ZXhLZXk/OiBzdHJpbmc7IGZyYW1lPzogc3RyaW5nIHwgbnVtYmVyIH0+ID0gW107XG4gICAgbGV0IGltYWdlQ291bnQgPSAwO1xuICAgIGNvbnN0IHdhbGsgPSAobGlzdDogUGhhc2VyLkdhbWVPYmplY3RzLkdhbWVPYmplY3RbXSwgc2NlbmVLZXk6IHN0cmluZykgPT4ge1xuICAgICAgZm9yIChjb25zdCBvYmogb2YgbGlzdCkge1xuICAgICAgICBpZiAoIW9iaikgY29udGludWU7XG4gICAgICAgIGlmIChvYmogaW5zdGFuY2VvZiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2UgfHwgb2JqIGluc3RhbmNlb2YgUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZSkge1xuICAgICAgICAgIGltYWdlQ291bnQrKztcbiAgICAgICAgICBjb25zdCB0ZXhLZXkgPSBvYmoudGV4dHVyZT8ua2V5O1xuICAgICAgICAgIGlmICghdGV4S2V5IHx8IHRleEtleSA9PT0gJ19fTUlTU0lORycgfHwgdGV4S2V5ID09PSAnX19ERUZBVUxUJykge1xuICAgICAgICAgICAgbWlzc2luZy5wdXNoKHsgc2NlbmVLZXksIHRleEtleSwgZnJhbWU6IG9iai5mcmFtZT8ubmFtZSB9KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG9iaiBpbnN0YW5jZW9mIFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXIgJiYgQXJyYXkuaXNBcnJheShvYmoubGlzdCkpIHtcbiAgICAgICAgICB3YWxrKG9iai5saXN0LCBzY2VuZUtleSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9O1xuICAgIGZvciAoY29uc3QgcyBvZiBhY3RpdmUpIHtcbiAgICAgIHdhbGsocy5jaGlsZHJlbj8ubGlzdCA/PyBbXSwgcy5zY2VuZS5rZXkpO1xuICAgIH1cbiAgICByZXR1cm4ge1xuICAgICAgb2s6IG1pc3NpbmcubGVuZ3RoID09PSAwLFxuICAgICAgYWN0aXZlU2NlbmVzOiBhY3RpdmUubWFwKChzKSA9PiBzLnNjZW5lLmtleSksXG4gICAgICBpbWFnZUNvdW50LFxuICAgICAgbWlzc2luZyxcbiAgICB9O1xuICB9LFxuICBnZXRTZWFyY2hEZWJ1ZygpIHtcbiAgICBjb25zdCBzZWFyY2hTY2VuZSA9IHBoYXNlckdhbWUuc2NlbmUuZ2V0U2NlbmUoJ1NlYXJjaFNjZW5lJyk7XG4gICAgaWYgKHNlYXJjaFNjZW5lIGluc3RhbmNlb2YgU2VhcmNoU2NlbmUgJiYgc2VhcmNoU2NlbmUuc2NlbmUuaXNBY3RpdmUoKSkge1xuICAgICAgcmV0dXJuIHNlYXJjaFNjZW5lLmdldERlYnVnU25hcHNob3QoKTtcbiAgICB9XG4gICAgcmV0dXJuIG51bGw7XG4gIH0sXG59O1xuXG5nYW1lU3RvcmUuc3luY1dpbmRvd0dhbWUoKTtcbiIsICJpbXBvcnQgeyBDaXR5RGVmIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgU1RBUlRfTE9DQVRJT04gPSB7XG4gIGlkOiAnbG9uZ19pc2xhbmQnLFxuICBuYW1lOiAnTG9uZyBJc2xhbmQsIE5ZJyxcbiAgbng6IDAuMjg2LFxuICBueTogMC4zNzUsXG59O1xuXG5leHBvcnQgY29uc3QgQ0lUWV9PRl9MRUdFTkRTID0ge1xuICBpZDogJ2NpdHlfb2ZfbGVnZW5kcycsXG4gIG5hbWU6ICdUaGUgQ2l0eSBvZiBMZWdlbmRzJyxcbiAgcmVnaW9uTmFtZTogJ0hpbWFsYXlhbiBNb3VudGFpbnMnLFxuICBueDogMC43ODUsXG4gIG55OiAwLjQ3Mixcbn07XG5cbmV4cG9ydCBjb25zdCBDSVRJRVM6IENpdHlEZWZbXSA9IFtcbiAge1xuICAgIGlkOiAnZ3JlZW5sYW5kJyxcbiAgICBjaXR5TmFtZTogJ0Zyb3N0c3BpcmUgSGF2ZW4nLFxuICAgIHJlZ2lvbk5hbWU6ICdHcmVlbmxhbmQnLFxuICAgIGd1YXJkaWFuTmFtZTogJ1l1a2kgWWV0aScsXG4gICAgZ3VhcmRpYW5UaXRsZTogJ1Nub3cgWWV0aSAmIEZyb3N0IEdpYW50IEd1YXJkaWFuJyxcbiAgICBndWFyZGlhblNjYWxlQm9vc3Q6IDAuOTYsXG4gICAgZ3JlZXRpbmc6XG4gICAgICBcIkJycnItaWxsaWFudCB0byBtZWV0IHlvdSwgRWxsaWUhIFdlbGNvbWUgdG8gRnJvc3RzcGlyZSBIYXZlbiEgRml2ZSB3aW50ZXIgdHJlYXN1cmVzIGdvdCB0dWNrZWQgYXdheSBpbiBvdXIgYnVzdGxpbmcgc25vd3kgbWFya2V0LiBQaWNrIGFuIGl0ZW0gb24gdGhlIHJpZ2h0IGFuZCBzZWFyY2ggY2xvc2VseSFcIixcbiAgICB0aGVtZUNvbG9yOiAweDc0ZDhmZixcbiAgICBhY2NlbnRIZXg6ICcjMzhiZGY4JyxcbiAgICBtYXBOeDogMC4zODIsXG4gICAgbWFwTnk6IDAuMTQ4LFxuICAgIGxvY2tOeDogMC40MjIsXG4gICAgbG9ja055OiAwLjI1NSxcbiAgICBiZ0tleTogJ2JnX2dyZWVubGFuZCcsXG4gICAgYmdQYXRoOiAnYXNzZXRzL2JhY2tncm91bmRzL2NpdHlfZ3JlZW5sYW5kLnBuZycsXG4gICAgZ3VhcmRpYW5LZXk6ICdndWFyZGlhbl9ncmVlbmxhbmQnLFxuICAgIGd1YXJkaWFuUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2d1YXJkaWFuX2dyZWVubGFuZC5wbmcnLFxuICAgIGtleVNwcml0ZUtleTogJ2tleV9ncmVlbmxhbmQnLFxuICAgIGtleVBhdGg6ICdhc3NldHMvc3ByaXRlcy9rZXlfZ3JlZW5sYW5kLnBuZycsXG4gICAgaXRlbXNTaGVldEtleTogJ2l0ZW1zX2dyZWVubGFuZCcsXG4gICAgaXRlbXNTaGVldFBhdGg6ICdhc3NldHMvc3ByaXRlcy9pdGVtc19ncmVlbmxhbmRfNHgyLnBuZycsXG4gICAgdG93blNoZWV0S2V5OiAndG93bl9ncmVlbmxhbmQnLFxuICAgIHRvd25TaGVldFBhdGg6ICdhc3NldHMvc3ByaXRlcy90b3duX2dyZWVubGFuZF80eDIucG5nJyxcbiAgICB0b3duU2hlZXRGcmFtZVNpemU6IDUxMixcbiAgICBwaG90b0tleTogJ3Bob3RvX2dyZWVubGFuZCcsXG4gICAgcGhvdG9QYXRoOiAnYXNzZXRzL3NjcmFwYm9vay9waG90b19ncmVlbmxhbmQuanBnJyxcbiAgICBzY3JhcGJvb2tDYXB0aW9uOiBcIkNvY29hICYgc25vd2ZsYWtlIGdpZ2dsZXMgd2l0aCBZdWtpIFlldGkhXCIsXG4gICAgc2NyYXBib29rTWVtb3J5OiBcIlNoYXJlZCB3YXJtIG11Z3Mgb2YgY29jb2EgYW5kIHdhdGNoZWQgdGhlIGF1cm9yYSByaWJib25zIGRhbmNlIG92ZXIgRnJvc3RzcGlyZSBIYXZlbiB3aXRoIFl1a2kgWWV0aSFcIixcbiAgICBpbnN0cnVtZW50TGFiZWw6ICdJY2UgQmVsbHMnLFxuICAgIGl0ZW1zOiBbXG4gICAgICB7IGZyYW1lOiAwLCBuYW1lOiAnS25pdCBNaXR0ZW4nLCBueDogMC4xMjUsIG55OiAwLjQ0NSwgc2NhbGU6IDAuMDU2LCBhbmdsZTogLTI4LCB0aW50OiAweGQ4ZjNmZiwgYWxwaGE6IDEsIGJlaGluZFByb3A6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDEsIG5hbWU6ICdTbm93Z2xvYmUnLCBueDogMC42MjUsIG55OiAwLjUwNSwgc2NhbGU6IDAuMDU0LCBhbmdsZTogOCwgdGludDogMHhlMGYyZmUsIGFscGhhOiAxIH0sXG4gICAgICB7IGZyYW1lOiAyLCBuYW1lOiAnUGluayBTa2F0ZScsIG54OiAwLjMzNSwgbnk6IDAuNzg1LCBzY2FsZTogMC4wNTYsIGFuZ2xlOiAtMjIsIHRpbnQ6IDB4ZTJlOGYwLCBhbHBoYTogMSB9LFxuICAgICAgeyBmcmFtZTogMywgbmFtZTogJ0NvY29hIE11ZycsIG54OiAwLjgwNSwgbnk6IDAuNjU1LCBzY2FsZTogMC4wNTMsIGFuZ2xlOiAxMiwgdGludDogMHhmMWY1ZjksIGFscGhhOiAxLCBiZWhpbmRQcm9wOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiA0LCBuYW1lOiAnSWNlIENvbXBhc3MnLCBueDogMC43NDUsIG55OiAwLjI0NSwgc2NhbGU6IDAuMDUzLCBhbmdsZTogMzQsIHRpbnQ6IDB4Y2ZmYWZlLCBhbHBoYTogMSB9LFxuICAgIF0sXG4gICAgcHJvcHM6IFtcbiAgICAgIHsgZnJhbWU6IDQsIG54OiAwLjE5LCBueTogMC42OCwgc2NhbGU6IDEuMDUgfSxcbiAgICAgIHsgZnJhbWU6IDUsIG54OiAwLjgzLCBueTogMC42OCwgc2NhbGU6IDAuODUgfSxcbiAgICAgIHsgZnJhbWU6IDYsIG54OiAwLjEwLCBueTogMC40OCwgc2NhbGU6IDEuMCB9LFxuICAgICAgeyBmcmFtZTogNywgbng6IDAuNzgsIG55OiAwLjg0LCBzY2FsZTogMS4wLCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogNCwgbng6IDAuNDcsIG55OiAwLjQ5LCBzY2FsZTogMC45MiwgZmxpcFg6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDUsIG54OiAwLjI2LCBueTogMC41NCwgc2NhbGU6IDAuOCB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuOTMsIG55OiAwLjczLCBzY2FsZTogMS4wNSB9LFxuICAgICAgeyBmcmFtZTogNywgbng6IDAuMTUsIG55OiAwLjg2LCBzY2FsZTogMC45NSB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuNjUsIG55OiAwLjYyLCBzY2FsZTogMC43NCB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuNTcsIG55OiAwLjM2LCBzY2FsZTogMC43NiB9LFxuICAgIF0sXG4gICAgY2l0aXplbnM6IFtcbiAgICAgIHsgZnJhbWU6IDAsIGJlaGF2aW9yOiAndmVuZG9yJywgcGF0aDogW3sgbng6IDAuMjEsIG55OiAwLjcxIH1dLCBzY2FsZTogMC45MiB9LFxuICAgICAgeyBmcmFtZTogMSwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC4yNCwgbnk6IDAuODIgfSwgeyBueDogMC40Miwgbnk6IDAuNzQgfSwgeyBueDogMC42MCwgbnk6IDAuODAgfV0sIHNwZWVkOiAwLjAzNiwgc2NhbGU6IDAuOTUgfSxcbiAgICAgIHsgZnJhbWU6IDIsIGJlaGF2aW9yOiAnY2hhdCcsIHBhdGg6IFt7IG54OiAwLjY5LCBueTogMC42MiB9XSwgc2NhbGU6IDAuODgsIGZsaXBYOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiAzLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjM3LCBueTogMC41NSB9LCB7IG54OiAwLjU0LCBueTogMC40OSB9LCB7IG54OiAwLjQ1LCBueTogMC42MCB9XSwgc3BlZWQ6IDAuMDMyLCBzY2FsZTogMC44MiB9LFxuICAgICAgeyBmcmFtZTogMCwgYmVoYXZpb3I6ICdjaGF0JywgcGF0aDogW3sgbng6IDAuNzMsIG55OiAwLjYyIH1dLCBzY2FsZTogMC44OCB9LFxuICAgICAgeyBmcmFtZTogMSwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC4xNiwgbnk6IDAuNTYgfSwgeyBueDogMC4zMSwgbnk6IDAuNjEgfV0sIHNwZWVkOiAwLjAyOCwgc2NhbGU6IDAuODUgfSxcbiAgICAgIHsgZnJhbWU6IDIsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuNzIsIG55OiAwLjc3IH0sIHsgbng6IDAuODgsIG55OiAwLjc5IH1dLCBzcGVlZDogMC4wMywgc2NhbGU6IDAuOTUgfSxcbiAgICAgIHsgZnJhbWU6IDMsIGJlaGF2aW9yOiAndmVuZG9yJywgcGF0aDogW3sgbng6IDAuNTMsIG55OiAwLjc1IH1dLCBzY2FsZTogMC45LCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogMSwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC41NCwgbnk6IDAuMzggfSwgeyBueDogMC43MCwgbnk6IDAuMzggfV0sIHNwZWVkOiAwLjAyNiwgc2NhbGU6IDAuNzIgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjYW5hZGEnLFxuICAgIGNpdHlOYW1lOiAnTWFwbGVsZWFmIEhvbGxvdycsXG4gICAgcmVnaW9uTmFtZTogJ0NhbmFkYScsXG4gICAgZ3VhcmRpYW5OYW1lOiAnQnJhbWJsZWhvcm4nLFxuICAgIGd1YXJkaWFuVGl0bGU6ICdBbnRsZXJlZCBGb3Jlc3QgU3Bpcml0JyxcbiAgICBndWFyZGlhblNjYWxlQm9vc3Q6IDAuOTgsXG4gICAgZ3JlZXRpbmc6XG4gICAgICBcIlN3ZWV0IGF1dHVtbiBncmVldGluZ3MsIEVsbGllISBXZWxjb21lIHRvIE1hcGxlbGVhZiBIb2xsb3chIEZpdmUgd29vZGxhbmQgdHJlYXN1cmVzIHR1bWJsZWQgaW50byBvdXIgYnVzdGxpbmcgdHJlZWhvdXNlIHZpbGxhZ2UuIFBpY2sgYW4gaXRlbSBvbiB0aGUgcmlnaHQgYW5kIGxvb2sgY2FyZWZ1bGx5IVwiLFxuICAgIHRoZW1lQ29sb3I6IDB4ZmY4YTRjLFxuICAgIGFjY2VudEhleDogJyNmYjkyM2MnLFxuICAgIG1hcE54OiAwLjIyOCxcbiAgICBtYXBOeTogMC4yNDUsXG4gICAgbG9ja054OiAwLjQyMixcbiAgICBsb2NrTnk6IDAuMzY1LFxuICAgIGJnS2V5OiAnYmdfY2FuYWRhJyxcbiAgICBiZ1BhdGg6ICdhc3NldHMvYmFja2dyb3VuZHMvY2l0eV9jYW5hZGEucG5nJyxcbiAgICBndWFyZGlhbktleTogJ2d1YXJkaWFuX2NhbmFkYScsXG4gICAgZ3VhcmRpYW5QYXRoOiAnYXNzZXRzL3Nwcml0ZXMvZ3VhcmRpYW5fY2FuYWRhLnBuZycsXG4gICAga2V5U3ByaXRlS2V5OiAna2V5X2NhbmFkYScsXG4gICAga2V5UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2tleV9jYW5hZGEucG5nJyxcbiAgICBpdGVtc1NoZWV0S2V5OiAnaXRlbXNfY2FuYWRhJyxcbiAgICBpdGVtc1NoZWV0UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2l0ZW1zX2NhbmFkYV80eDIucG5nJyxcbiAgICB0b3duU2hlZXRLZXk6ICd0b3duX2NhbmFkYScsXG4gICAgdG93blNoZWV0UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL3Rvd25fY2FuYWRhXzR4Mi5wbmcnLFxuICAgIHRvd25TaGVldEZyYW1lU2l6ZTogNTEyLFxuICAgIHBob3RvS2V5OiAncGhvdG9fY2FuYWRhJyxcbiAgICBwaG90b1BhdGg6ICdhc3NldHMvc2NyYXBib29rL3Bob3RvX2NhbmFkYS5qcGcnLFxuICAgIHNjcmFwYm9va0NhcHRpb246IFwiTWFwbGUgbGVhZiBoaWdoLWZpdmVzIHdpdGggQnJhbWJsZWhvcm4hXCIsXG4gICAgc2NyYXBib29rTWVtb3J5OiBcIk1hZGUgZ29sZGVuIG1hcGxlIHBhbmNha2VzIGFuZCBleHBsb3JlZCBjb3p5IGF1dHVtbiB0cmVlaG91c2VzIHdpdGggc3dlZXQgQnJhbWJsZWhvcm4gaW4gTWFwbGVsZWFmIEhvbGxvdyFcIixcbiAgICBpbnN0cnVtZW50TGFiZWw6ICdNYXBsZSBNYXJpbWJhJyxcbiAgICBpdGVtczogW1xuICAgICAgeyBmcmFtZTogMCwgbmFtZTogJ1N5cnVwIEphcicsIG54OiAwLjI2NSwgbnk6IDAuNjk1LCBzY2FsZTogMC4wNTMsIGFuZ2xlOiAtMTYsIHRpbnQ6IDB4ZmVkN2FhLCBhbHBoYTogMSwgYmVoaW5kUHJvcDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogMSwgbmFtZTogJ1BsYWlkIEJlYW5pZScsIG54OiAwLjE0NSwgbnk6IDAuMjM1LCBzY2FsZTogMC4wNTUsIGFuZ2xlOiAxOCwgdGludDogMHhmZWNhY2EsIGFscGhhOiAxIH0sXG4gICAgICB7IGZyYW1lOiAyLCBuYW1lOiAnQ2Fub2UgUGFkZGxlJywgbng6IDAuNDY1LCBueTogMC40ODUsIHNjYWxlOiAwLjA2NCwgYW5nbGU6IDQ2LCB0aW50OiAweGZkZTY4YSwgYWxwaGE6IDEgfSxcbiAgICAgIHsgZnJhbWU6IDMsIG5hbWU6ICdQYW5jYWtlcycsIG54OiAwLjM2NSwgbnk6IDAuMzk1LCBzY2FsZTogMC4wNTIsIGFuZ2xlOiAtNiwgdGludDogMHhmZmVkZDUsIGFscGhhOiAxIH0sXG4gICAgICB7IGZyYW1lOiA0LCBuYW1lOiAnQWNvcm4gQmVsbCcsIG54OiAwLjgxNSwgbnk6IDAuNzE1LCBzY2FsZTogMC4wNTIsIGFuZ2xlOiAyMiwgdGludDogMHhmZWQ3YWEsIGFscGhhOiAxLCBiZWhpbmRQcm9wOiB0cnVlIH0sXG4gICAgXSxcbiAgICBwcm9wczogW1xuICAgICAgeyBmcmFtZTogNCwgbng6IDAuMTQsIG55OiAwLjc2LCBzY2FsZTogMS4wIH0sXG4gICAgICB7IGZyYW1lOiA1LCBueDogMC4yOCwgbnk6IDAuNzIsIHNjYWxlOiAwLjg4IH0sXG4gICAgICB7IGZyYW1lOiA2LCBueDogMC44NCwgbnk6IDAuNzQsIHNjYWxlOiAwLjk1IH0sXG4gICAgICB7IGZyYW1lOiA3LCBueDogMC41Niwgbnk6IDAuODYsIHNjYWxlOiAwLjk1IH0sXG4gICAgICB7IGZyYW1lOiA0LCBueDogMC42Miwgbnk6IDAuNzIsIHNjYWxlOiAwLjg4LCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuNDMsIG55OiAwLjgxLCBzY2FsZTogMC45MiB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuMTAsIG55OiAwLjU3LCBzY2FsZTogMC45IH0sXG4gICAgICB7IGZyYW1lOiA3LCBueDogMC45Miwgbnk6IDAuNjEsIHNjYWxlOiAwLjg4LCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuNzQsIG55OiAwLjg0LCBzY2FsZTogMC45NCwgZmxpcFg6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDYsIG54OiAwLjM1LCBueTogMC41Miwgc2NhbGU6IDAuNzUgfSxcbiAgICBdLFxuICAgIGNpdGl6ZW5zOiBbXG4gICAgICB7IGZyYW1lOiAwLCBiZWhhdmlvcjogJ3ZlbmRvcicsIHBhdGg6IFt7IG54OiAwLjE3LCBueTogMC43OSB9XSwgc2NhbGU6IDAuOTIgfSxcbiAgICAgIHsgZnJhbWU6IDEsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuMjIsIG55OiAwLjg2IH0sIHsgbng6IDAuNDgsIG55OiAwLjc3IH0sIHsgbng6IDAuNjgsIG55OiAwLjg0IH1dLCBzcGVlZDogMC4wMzYsIHNjYWxlOiAwLjk2IH0sXG4gICAgICB7IGZyYW1lOiAyLCBiZWhhdmlvcjogJ2NoYXQnLCBwYXRoOiBbeyBueDogMC4zOCwgbnk6IDAuNjQgfV0sIHNjYWxlOiAwLjg4IH0sXG4gICAgICB7IGZyYW1lOiAzLCBiZWhhdmlvcjogJ2NoYXQnLCBwYXRoOiBbeyBueDogMC40Miwgbnk6IDAuNjUgfV0sIHNjYWxlOiAwLjg1LCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogMCwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC41Niwgbnk6IDAuNjYgfSwgeyBueDogMC43NSwgbnk6IDAuNjggfV0sIHNwZWVkOiAwLjAzMSwgc2NhbGU6IDAuODggfSxcbiAgICAgIHsgZnJhbWU6IDEsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuMjQsIG55OiAwLjQ0IH0sIHsgbng6IDAuNDIsIG55OiAwLjQyIH1dLCBzcGVlZDogMC4wMjgsIHNjYWxlOiAwLjc2IH0sXG4gICAgICB7IGZyYW1lOiAyLCBiZWhhdmlvcjogJ3ZlbmRvcicsIHBhdGg6IFt7IG54OiAwLjY5LCBueTogMC42NCB9XSwgc2NhbGU6IDAuODgsIGZsaXBYOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiAzLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjc4LCBueTogMC44OCB9LCB7IG54OiAwLjkxLCBueTogMC44MCB9XSwgc3BlZWQ6IDAuMDMzLCBzY2FsZTogMC45NSB9LFxuICAgICAgeyBmcmFtZTogMiwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC41OCwgbnk6IDAuMjggfSwgeyBueDogMC43Nywgbnk6IDAuMjkgfV0sIHNwZWVkOiAwLjAyNSwgc2NhbGU6IDAuNjggfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzY290bGFuZCcsXG4gICAgY2l0eU5hbWU6ICdTdGFybG9jaCBCYXknLFxuICAgIHJlZ2lvbk5hbWU6ICdTY290bGFuZCcsXG4gICAgZ3VhcmRpYW5OYW1lOiAnTG9jaHknLFxuICAgIGd1YXJkaWFuVGl0bGU6ICdMYWtlIFBsZXNpb3NhdXIgR3VhcmRpYW4nLFxuICAgIGd1YXJkaWFuU2NhbGVCb29zdDogMC45OCxcbiAgICBncmVldGluZzpcbiAgICAgIFwiSHVsbG8sIEVsbGllISBTcGxhc2ggcmlnaHQgaW50byBTdGFybG9jaCBCYXkhIEZpdmUgaGlnaGxhbmQga2VlcHNha2VzIGhpZCBhbWlkc3Qgb3VyIGJ1c3kgYnJpZGdlcyBhbmQgdGFydGFuIHN0YWxscy4gUGljayBvbmUgb24gdGhlIHNpZGUgYW5kIGtlZXAgc2hhcnAgZXllcyFcIixcbiAgICB0aGVtZUNvbG9yOiAweDM4ZDlhOSxcbiAgICBhY2NlbnRIZXg6ICcjMmRkNGJmJyxcbiAgICBtYXBOeDogMC40OTIsXG4gICAgbWFwTnk6IDAuMjg1LFxuICAgIGxvY2tOeDogMC40MjIsXG4gICAgbG9ja055OiAwLjQ3NSxcbiAgICBiZ0tleTogJ2JnX3Njb3RsYW5kJyxcbiAgICBiZ1BhdGg6ICdhc3NldHMvYmFja2dyb3VuZHMvY2l0eV9zY290bGFuZC5wbmcnLFxuICAgIGd1YXJkaWFuS2V5OiAnZ3VhcmRpYW5fc2NvdGxhbmQnLFxuICAgIGd1YXJkaWFuUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2d1YXJkaWFuX3Njb3RsYW5kLnBuZycsXG4gICAga2V5U3ByaXRlS2V5OiAna2V5X3Njb3RsYW5kJyxcbiAgICBrZXlQYXRoOiAnYXNzZXRzL3Nwcml0ZXMva2V5X3Njb3RsYW5kLnBuZycsXG4gICAgaXRlbXNTaGVldEtleTogJ2l0ZW1zX3Njb3RsYW5kJyxcbiAgICBpdGVtc1NoZWV0UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2l0ZW1zX3Njb3RsYW5kXzR4Mi5wbmcnLFxuICAgIHRvd25TaGVldEtleTogJ3Rvd25fc2NvdGxhbmQnLFxuICAgIHRvd25TaGVldFBhdGg6ICdhc3NldHMvc3ByaXRlcy90b3duX3Njb3RsYW5kXzR4Mi5wbmcnLFxuICAgIHRvd25TaGVldEZyYW1lU2l6ZTogMjU2LFxuICAgIHBob3RvS2V5OiAncGhvdG9fc2NvdGxhbmQnLFxuICAgIHBob3RvUGF0aDogJ2Fzc2V0cy9zY3JhcGJvb2svcGhvdG9fc2NvdGxhbmQuanBnJyxcbiAgICBzY3JhcGJvb2tDYXB0aW9uOiBcIlN1bm55IGxvY2hzaWRlIHNlbGZpZSB3aXRoIExvY2h5IVwiLFxuICAgIHNjcmFwYm9va01lbW9yeTogXCJTa2ltbWVkIHBlYmJsZXMgYWNyb3NzIHNwYXJrbGluZyBTdGFybG9jaCBCYXkgd2hpbGUgTG9jaHkgY2hlZXJlZCBwcm91ZGx5IGluIGhpcyBmYXZvcml0ZSB0YXJ0YW4gY2FwIVwiLFxuICAgIGluc3RydW1lbnRMYWJlbDogJ0xvY2ggT2NhcmluYScsXG4gICAgaXRlbXM6IFtcbiAgICAgIHsgZnJhbWU6IDAsIG5hbWU6ICdCYWdwaXBlcycsIG54OiAwLjA4NSwgbnk6IDAuNzM1LCBzY2FsZTogMC4wNTgsIGFuZ2xlOiAtMjAsIHRpbnQ6IDB4ZTlkNWZmLCBhbHBoYTogMSwgYmVoaW5kUHJvcDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogMSwgbmFtZTogJ0hlYXRoZXIgQm91cXVldCcsIG54OiAwLjI2NSwgbnk6IDAuNjA1LCBzY2FsZTogMC4wNTYsIGFuZ2xlOiAyNCwgdGludDogMHhkZGQ2ZmUsIGFscGhhOiAxIH0sXG4gICAgICB7IGZyYW1lOiAyLCBuYW1lOiAnU2hvcnRicmVhZCBUaW4nLCBueDogMC43MDUsIG55OiAwLjQ5NSwgc2NhbGU6IDAuMDUyLCBhbmdsZTogLTEwLCB0aW50OiAweGZlZjNjNywgYWxwaGE6IDEsIGJlaGluZFByb3A6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDMsIG5hbWU6ICdTcHlnbGFzcycsIG54OiAwLjI3NSwgbnk6IDAuMzk1LCBzY2FsZTogMC4wNTYsIGFuZ2xlOiAzNCwgdGludDogMHhlMGYyZmUsIGFscGhhOiAxIH0sXG4gICAgICB7IGZyYW1lOiA0LCBuYW1lOiAnTG9jaCBCcm9vY2gnLCBueDogMC44NzUsIG55OiAwLjc5NSwgc2NhbGU6IDAuMDUxLCBhbmdsZTogLTE1LCB0aW50OiAweGNjZmJmMSwgYWxwaGE6IDEgfSxcbiAgICBdLFxuICAgIHByb3BzOiBbXG4gICAgICB7IGZyYW1lOiA0LCBueDogMC4zNiwgbnk6IDAuNzQsIHNjYWxlOiAxLjA1IH0sXG4gICAgICB7IGZyYW1lOiA1LCBueDogMC4xMSwgbnk6IDAuNzcsIHNjYWxlOiAwLjkyIH0sXG4gICAgICB7IGZyYW1lOiA2LCBueDogMC43Miwgbnk6IDAuNTIsIHNjYWxlOiAwLjgyIH0sXG4gICAgICB7IGZyYW1lOiA3LCBueDogMC41Mywgbnk6IDAuNTUsIHNjYWxlOiAwLjg4IH0sXG4gICAgICB7IGZyYW1lOiA0LCBueDogMC43Miwgbnk6IDAuNzIsIHNjYWxlOiAwLjk0LCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuNjEsIG55OiAwLjY0LCBzY2FsZTogMC44OCB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuMjEsIG55OiAwLjg2LCBzY2FsZTogMS4wIH0sXG4gICAgICB7IGZyYW1lOiA3LCBueDogMC45MSwgbnk6IDAuODUsIHNjYWxlOiAwLjk0IH0sXG4gICAgICB7IGZyYW1lOiA1LCBueDogMC40Niwgbnk6IDAuNDYsIHNjYWxlOiAwLjc0IH0sXG4gICAgICB7IGZyYW1lOiA2LCBueDogMC4xNCwgbnk6IDAuNTgsIHNjYWxlOiAwLjg2LCBmbGlwWDogdHJ1ZSB9LFxuICAgIF0sXG4gICAgY2l0aXplbnM6IFtcbiAgICAgIHsgZnJhbWU6IDAsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuMjUsIG55OiAwLjQxIH0sIHsgbng6IDAuMzYsIG55OiAwLjUwIH0sIHsgbng6IDAuNDgsIG55OiAwLjU4IH1dLCBzcGVlZDogMC4wMzYsIHNjYWxlOiAwLjg0IH0sXG4gICAgICB7IGZyYW1lOiAxLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjMyLCBueTogMC43OSB9LCB7IG54OiAwLjU2LCBueTogMC42OSB9LCB7IG54OiAwLjc2LCBueTogMC43NSB9XSwgc3BlZWQ6IDAuMDQsIHNjYWxlOiAwLjk0IH0sXG4gICAgICB7IGZyYW1lOiAyLCBiZWhhdmlvcjogJ3ZlbmRvcicsIHBhdGg6IFt7IG54OiAwLjM5LCBueTogMC43NiB9XSwgc2NhbGU6IDAuOTUgfSxcbiAgICAgIHsgZnJhbWU6IDMsIGJlaGF2aW9yOiAnY2hhdCcsIHBhdGg6IFt7IG54OiAwLjU1LCBueTogMC42MyB9XSwgc2NhbGU6IDAuODggfSxcbiAgICAgIHsgZnJhbWU6IDAsIGJlaGF2aW9yOiAnY2hhdCcsIHBhdGg6IFt7IG54OiAwLjU5LCBueTogMC42MyB9XSwgc2NhbGU6IDAuODgsIGZsaXBYOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiAxLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjU1LCBueTogMC40NyB9LCB7IG54OiAwLjY3LCBueTogMC4zOCB9XSwgc3BlZWQ6IDAuMDMsIHNjYWxlOiAwLjc0IH0sXG4gICAgICB7IGZyYW1lOiAyLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjczLCBueTogMC42NiB9LCB7IG54OiAwLjg5LCBueTogMC43MyB9XSwgc3BlZWQ6IDAuMDM0LCBzY2FsZTogMC45MiB9LFxuICAgICAgeyBmcmFtZTogMywgYmVoYXZpb3I6ICd2ZW5kb3InLCBwYXRoOiBbeyBueDogMC42OSwgbnk6IDAuNzQgfV0sIHNjYWxlOiAwLjksIGZsaXBYOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiAyLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjE0LCBueTogMC42OCB9LCB7IG54OiAwLjI5LCBueTogMC43MSB9XSwgc3BlZWQ6IDAuMDI4LCBzY2FsZTogMC45IH0sXG4gICAgICB7IGZyYW1lOiAxLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjQzLCBueTogMC42NCB9LCB7IG54OiAwLjQ4LCBueTogMC44NiB9XSwgc3BlZWQ6IDAuMDMzLCBzY2FsZTogMC45MiB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2F0bGFudGlzJyxcbiAgICBjaXR5TmFtZTogJ0NvcmFsaWEgU3BpcmUnLFxuICAgIHJlZ2lvbk5hbWU6ICdBdGxhbnRpcycsXG4gICAgZ3VhcmRpYW5OYW1lOiAnTWFyaW5hJyxcbiAgICBndWFyZGlhblRpdGxlOiAnQ29yYWwgTWVybWFpZCBHdWFyZGlhbicsXG4gICAgZ3VhcmRpYW5TY2FsZUJvb3N0OiAxLjAsXG4gICAgZ3JlZXRpbmc6XG4gICAgICBcIkJ1YmJsZS1oZWxsbywgRWxsaWUhIFdlbGNvbWUgYmVuZWF0aCB0aGUgd2F2ZXMgdG8gQ29yYWxpYSBTcGlyZSEgRml2ZSBvY2VhbiB0cmVhc3VyZXMgZHJpZnRlZCBpbnRvIG91ciBidXN0bGluZyBjb3JhbCBiYXphYXIuIFNlbGVjdCBhbiBpdGVtIGFuZCBzZWFyY2ggZXZlcnkgcmVlZiFcIixcbiAgICB0aGVtZUNvbG9yOiAweGZmN2ViNixcbiAgICBhY2NlbnRIZXg6ICcjZjQ3MmI2JyxcbiAgICBtYXBOeDogMC4zNzYsXG4gICAgbWFwTnk6IDAuNDg4LFxuICAgIGxvY2tOeDogMC40MjIsXG4gICAgbG9ja055OiAwLjU4NSxcbiAgICBiZ0tleTogJ2JnX2F0bGFudGlzJyxcbiAgICBiZ1BhdGg6ICdhc3NldHMvYmFja2dyb3VuZHMvY2l0eV9hdGxhbnRpcy5wbmcnLFxuICAgIGd1YXJkaWFuS2V5OiAnZ3VhcmRpYW5fYXRsYW50aXMnLFxuICAgIGd1YXJkaWFuUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2d1YXJkaWFuX2F0bGFudGlzLnBuZycsXG4gICAga2V5U3ByaXRlS2V5OiAna2V5X2F0bGFudGlzJyxcbiAgICBrZXlQYXRoOiAnYXNzZXRzL3Nwcml0ZXMva2V5X2F0bGFudGlzLnBuZycsXG4gICAgaXRlbXNTaGVldEtleTogJ2l0ZW1zX2F0bGFudGlzJyxcbiAgICBpdGVtc1NoZWV0UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2l0ZW1zX2F0bGFudGlzXzR4Mi5wbmcnLFxuICAgIHRvd25TaGVldEtleTogJ3Rvd25fYXRsYW50aXMnLFxuICAgIHRvd25TaGVldFBhdGg6ICdhc3NldHMvc3ByaXRlcy90b3duX2F0bGFudGlzXzR4Mi5wbmcnLFxuICAgIHRvd25TaGVldEZyYW1lU2l6ZTogNTEyLFxuICAgIHBob3RvS2V5OiAncGhvdG9fYXRsYW50aXMnLFxuICAgIHBob3RvUGF0aDogJ2Fzc2V0cy9zY3JhcGJvb2svcGhvdG9fYXRsYW50aXMuanBnJyxcbiAgICBzY3JhcGJvb2tDYXB0aW9uOiBcIkJ1YmJsZS13YXZlIHNtaWxlcyB3aXRoIE1hcmluYSFcIixcbiAgICBzY3JhcGJvb2tNZW1vcnk6IFwiU3dhbSBwYXN0IGdsb3dpbmcgcGVhcmwgYXJjaGVzIGFuZCBkYW5jZWQgYW1vbmcgc2hpbW1lcmluZyBzZWEgYnViYmxlcyBhbG9uZ3NpZGUgTWFyaW5hIGluIENvcmFsaWEgU3BpcmUhXCIsXG4gICAgaW5zdHJ1bWVudExhYmVsOiAnUGVhcmwgSGFycCcsXG4gICAgaXRlbXM6IFtcbiAgICAgIHsgZnJhbWU6IDAsIG5hbWU6ICdDb25jaCBIb3JuJywgbng6IDAuNDE1LCBueTogMC40OTUsIHNjYWxlOiAwLjA1NSwgYW5nbGU6IC0yNiwgdGludDogMHhmYmNmZTgsIGFscGhhOiAxIH0sXG4gICAgICB7IGZyYW1lOiAxLCBuYW1lOiAnU3RhciBCb3R0bGUnLCBueDogMC4xNDUsIG55OiAwLjQzNSwgc2NhbGU6IDAuMDUzLCBhbmdsZTogMTQsIHRpbnQ6IDB4Y2ZmYWZlLCBhbHBoYTogMSB9LFxuICAgICAgeyBmcmFtZTogMiwgbmFtZTogJ1RyaWRlbnQgUGluJywgbng6IDAuNzk1LCBueTogMC41NjUsIHNjYWxlOiAwLjA1OCwgYW5nbGU6IC0zMiwgdGludDogMHhhNWYzZmMsIGFscGhhOiAxLCBiZWhpbmRQcm9wOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiAzLCBuYW1lOiAnUGVhcmwgTWlycm9yJywgbng6IDAuNDU1LCBueTogMC44MzUsIHNjYWxlOiAwLjA1NCwgYW5nbGU6IDEyLCB0aW50OiAweGUwZjJmZSwgYWxwaGE6IDEgfSxcbiAgICAgIHsgZnJhbWU6IDQsIG5hbWU6ICdTZWFob3JzZSBDaGFybScsIG54OiAwLjkxNSwgbnk6IDAuNjg1LCBzY2FsZTogMC4wNTUsIGFuZ2xlOiAxOCwgdGludDogMHg5OWY2ZTQsIGFscGhhOiAxLCBiZWhpbmRQcm9wOiB0cnVlIH0sXG4gICAgXSxcbiAgICBwcm9wczogW1xuICAgICAgeyBmcmFtZTogNCwgbng6IDAuOTAsIG55OiAwLjczLCBzY2FsZTogMC45NiB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuNTIsIG55OiAwLjY0LCBzY2FsZTogMC45MiB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuODIsIG55OiAwLjU5LCBzY2FsZTogMC44NSB9LFxuICAgICAgeyBmcmFtZTogNywgbng6IDAuMTEsIG55OiAwLjc5LCBzY2FsZTogMS4wIH0sXG4gICAgICB7IGZyYW1lOiA0LCBueDogMC4yNSwgbnk6IDAuODUsIHNjYWxlOiAwLjk0LCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuNjYsIG55OiAwLjc4LCBzY2FsZTogMC45NiwgZmxpcFg6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDYsIG54OiAwLjMxLCBueTogMC42MSwgc2NhbGU6IDAuODQgfSxcbiAgICAgIHsgZnJhbWU6IDcsIG54OiAwLjc0LCBueTogMC40NCwgc2NhbGU6IDAuODIgfSxcbiAgICAgIHsgZnJhbWU6IDQsIG54OiAwLjU4LCBueTogMC40NSwgc2NhbGU6IDAuOCB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuMTgsIG55OiAwLjY2LCBzY2FsZTogMC44OCwgZmxpcFg6IHRydWUgfSxcbiAgICBdLFxuICAgIGNpdGl6ZW5zOiBbXG4gICAgICB7IGZyYW1lOiAwLCBiZWhhdmlvcjogJ3ZlbmRvcicsIHBhdGg6IFt7IG54OiAwLjU1LCBueTogMC42NiB9XSwgc2NhbGU6IDAuOSB9LFxuICAgICAgeyBmcmFtZTogMSwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC4zNCwgbnk6IDAuNjggfSwgeyBueDogMC41Mywgbnk6IDAuNTUgfSwgeyBueDogMC43Miwgbnk6IDAuNDkgfV0sIHNwZWVkOiAwLjAzNCwgc2NhbGU6IDAuODYgfSxcbiAgICAgIHsgZnJhbWU6IDIsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuNTIsIG55OiAwLjgxIH0sIHsgbng6IDAuNzQsIG55OiAwLjcxIH1dLCBzcGVlZDogMC4wMzUsIHNjYWxlOiAwLjk0IH0sXG4gICAgICB7IGZyYW1lOiAzLCBiZWhhdmlvcjogJ3ZlbmRvcicsIHBhdGg6IFt7IG54OiAwLjY0LCBueTogMC44MSB9XSwgc2NhbGU6IDAuOTQsIGZsaXBYOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiAwLCBiZWhhdmlvcjogJ2NoYXQnLCBwYXRoOiBbeyBueDogMC40MCwgbnk6IDAuNjAgfV0sIHNjYWxlOiAwLjg2IH0sXG4gICAgICB7IGZyYW1lOiAxLCBiZWhhdmlvcjogJ2NoYXQnLCBwYXRoOiBbeyBueDogMC40NCwgbnk6IDAuNjAgfV0sIHNjYWxlOiAwLjg0LCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogMiwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC4yMywgbnk6IDAuNzYgfSwgeyBueDogMC4zOCwgbnk6IDAuODYgfV0sIHNwZWVkOiAwLjAzMSwgc2NhbGU6IDAuOTUgfSxcbiAgICAgIHsgZnJhbWU6IDMsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuNzEsIG55OiAwLjM2IH0sIHsgbng6IDAuODYsIG55OiAwLjI0IH1dLCBzcGVlZDogMC4wMjgsIHNjYWxlOiAwLjcyIH0sXG4gICAgICB7IGZyYW1lOiAyLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjU4LCBueTogMC41MiB9LCB7IG54OiAwLjc0LCBueTogMC42MiB9XSwgc3BlZWQ6IDAuMDMsIHNjYWxlOiAwLjg2IH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnbWFjaHVwaWNjaHUnLFxuICAgIGNpdHlOYW1lOiAnU3VuZmVhdGhlciBUZXJyYWNlJyxcbiAgICByZWdpb25OYW1lOiAnTWFjaHUgUGljY2h1JyxcbiAgICBndWFyZGlhbk5hbWU6ICdJbnRpIENvbmRvcicsXG4gICAgZ3VhcmRpYW5UaXRsZTogJ0xlZ2VuZGFyeSBBbmRlYW4gQ29uZG9yJyxcbiAgICBndWFyZGlhblNjYWxlQm9vc3Q6IDAuOTQsXG4gICAgZ3JlZXRpbmc6XG4gICAgICBcIlNvYXIgaGlnaCwgRWxsaWUhIFdlbGNvbWUgdG8gU3VuZmVhdGhlciBUZXJyYWNlIGluIHRoZSBjbG91ZHMhIEZpdmUgcmFkaWFudCBtb3VudGFpbiByZWxpY3MgaGlkIGFtb25nIG91ciBidXN0bGluZyB0ZXJyYWNlcyBhbmQgc3VuIHRlbXBsZXMuIFBpY2sgYW4gaXRlbSBvbiB0aGUgcmlnaHQhXCIsXG4gICAgdGhlbWVDb2xvcjogMHhmYmJmMjQsXG4gICAgYWNjZW50SGV4OiAnI2Y1OWUwYicsXG4gICAgbWFwTng6IDAuMjY4LFxuICAgIG1hcE55OiAwLjY5NixcbiAgICBsb2NrTng6IDAuNDIyLFxuICAgIGxvY2tOeTogMC42OTUsXG4gICAgYmdLZXk6ICdiZ19tYWNodXBpY2NodScsXG4gICAgYmdQYXRoOiAnYXNzZXRzL2JhY2tncm91bmRzL2NpdHlfbWFjaHVwaWNjaHUucG5nJyxcbiAgICBndWFyZGlhbktleTogJ2d1YXJkaWFuX21hY2h1cGljY2h1JyxcbiAgICBndWFyZGlhblBhdGg6ICdhc3NldHMvc3ByaXRlcy9ndWFyZGlhbl9tYWNodXBpY2NodS5wbmcnLFxuICAgIGtleVNwcml0ZUtleTogJ2tleV9tYWNodXBpY2NodScsXG4gICAga2V5UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2tleV9tYWNodXBpY2NodS5wbmcnLFxuICAgIGl0ZW1zU2hlZXRLZXk6ICdpdGVtc19tYWNodXBpY2NodScsXG4gICAgaXRlbXNTaGVldFBhdGg6ICdhc3NldHMvc3ByaXRlcy9pdGVtc19tYWNodXBpY2NodV80eDIucG5nJyxcbiAgICB0b3duU2hlZXRLZXk6ICd0b3duX21hY2h1cGljY2h1JyxcbiAgICB0b3duU2hlZXRQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvdG93bl9tYWNodXBpY2NodV80eDIucG5nJyxcbiAgICB0b3duU2hlZXRGcmFtZVNpemU6IDI1NixcbiAgICBwaG90b0tleTogJ3Bob3RvX21hY2h1cGljY2h1JyxcbiAgICBwaG90b1BhdGg6ICdhc3NldHMvc2NyYXBib29rL3Bob3RvX21hY2h1cGljY2h1LmpwZycsXG4gICAgc2NyYXBib29rQ2FwdGlvbjogXCJDbG91ZC10b3AgY2hlZXJzIHdpdGggSW50aSBDb25kb3IhXCIsXG4gICAgc2NyYXBib29rTWVtb3J5OiBcIkxpc3RlbmVkIHRvIGdvbGRlbiBwYW5waXBlcyBlY2hvaW5nIGFib3ZlIHRoZSBtaXN0eSBtb3VudGFpbiB0ZXJyYWNlcyB3aXRoIHByb3VkIEludGkgQ29uZG9yIVwiLFxuICAgIGluc3RydW1lbnRMYWJlbDogJ1N1biBQYW5mbHV0ZScsXG4gICAgaXRlbXM6IFtcbiAgICAgIHsgZnJhbWU6IDAsIG5hbWU6ICdQYW5waXBlcycsIG54OiAwLjIxNSwgbnk6IDAuNzE1LCBzY2FsZTogMC4wNTUsIGFuZ2xlOiAtMjIsIHRpbnQ6IDB4ZmRlNjhhLCBhbHBoYTogMSwgYmVoaW5kUHJvcDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogMSwgbmFtZTogJ1JhaW5ib3cgUG91Y2gnLCBueDogMC41ODUsIG55OiAwLjI0NSwgc2NhbGU6IDAuMDUzLCBhbmdsZTogMTQsIHRpbnQ6IDB4ZmVmMDhhLCBhbHBoYTogMSB9LFxuICAgICAgeyBmcmFtZTogMiwgbmFtZTogJ1N1biBNZWRhbGxpb24nLCBueDogMC44MzUsIG55OiAwLjI1NSwgc2NhbGU6IDAuMDUyLCBhbmdsZTogMCwgdGludDogMHhmZWY5YzMsIGFscGhhOiAxIH0sXG4gICAgICB7IGZyYW1lOiAzLCBuYW1lOiAnQWxwYWNhIFRveScsIG54OiAwLjQ4LCBueTogMC42MCwgc2NhbGU6IDAuMDU1LCBhbmdsZTogLTgsIHRpbnQ6IDB4ZWNmY2NiLCBhbHBoYTogMSwgYmVoaW5kUHJvcDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogNCwgbmFtZTogJ0NvbmRvciBRdWlsbCcsIG54OiAwLjc3NSwgbnk6IDAuODE1LCBzY2FsZTogMC4wNTgsIGFuZ2xlOiAzNiwgdGludDogMHhkMWZhZTUsIGFscGhhOiAxIH0sXG4gICAgXSxcbiAgICBwcm9wczogW1xuICAgICAgeyBmcmFtZTogNCwgbng6IDAuNDcsIG55OiAwLjc5LCBzY2FsZTogMS4wIH0sXG4gICAgICB7IGZyYW1lOiA1LCBueDogMC4yMywgbnk6IDAuNzQsIHNjYWxlOiAwLjg4IH0sXG4gICAgICB7IGZyYW1lOiA2LCBueDogMC41Miwgbnk6IDAuNjIsIHNjYWxlOiAwLjg2IH0sXG4gICAgICB7IGZyYW1lOiA3LCBueDogMC44OCwgbnk6IDAuODYsIHNjYWxlOiAwLjk4IH0sXG4gICAgICB7IGZyYW1lOiA0LCBueDogMC42OCwgbnk6IDAuNjcsIHNjYWxlOiAwLjkyLCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuMzYsIG55OiAwLjg2LCBzY2FsZTogMC45NSB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuMTQsIG55OiAwLjg2LCBzY2FsZTogMC45MiB9LFxuICAgICAgeyBmcmFtZTogNywgbng6IDAuNjIsIG55OiAwLjQzLCBzY2FsZTogMC44MiB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuNzYsIG55OiAwLjQ5LCBzY2FsZTogMC44NCwgZmxpcFg6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDcsIG54OiAwLjEwLCBueTogMC41Niwgc2NhbGU6IDAuODQgfSxcbiAgICBdLFxuICAgIGNpdGl6ZW5zOiBbXG4gICAgICB7IGZyYW1lOiAwLCBiZWhhdmlvcjogJ3ZlbmRvcicsIHBhdGg6IFt7IG54OiAwLjUwLCBueTogMC44MiB9XSwgc2NhbGU6IDAuOTQgfSxcbiAgICAgIHsgZnJhbWU6IDEsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuMjgsIG55OiAwLjgxIH0sIHsgbng6IDAuNDQsIG55OiAwLjcyIH0sIHsgbng6IDAuNjIsIG55OiAwLjc1IH1dLCBzcGVlZDogMC4wMzQsIHNjYWxlOiAwLjkyIH0sXG4gICAgICB7IGZyYW1lOiAyLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjQ4LCBueTogMC4zOCB9LCB7IG54OiAwLjcwLCBueTogMC4zMSB9XSwgc3BlZWQ6IDAuMDQ0LCBzY2FsZTogMC43NCB9LFxuICAgICAgeyBmcmFtZTogMywgYmVoYXZpb3I6ICd2ZW5kb3InLCBwYXRoOiBbeyBueDogMC42NSwgbnk6IDAuNjkgfV0sIHNjYWxlOiAwLjksIGZsaXBYOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiAwLCBiZWhhdmlvcjogJ2NoYXQnLCBwYXRoOiBbeyBueDogMC41NCwgbnk6IDAuNjcgfV0sIHNjYWxlOiAwLjg2IH0sXG4gICAgICB7IGZyYW1lOiAxLCBiZWhhdmlvcjogJ2NoYXQnLCBwYXRoOiBbeyBueDogMC41OCwgbnk6IDAuNjcgfV0sIHNjYWxlOiAwLjg2LCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogMiwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC4xNCwgbnk6IDAuNjUgfSwgeyBueDogMC4zMSwgbnk6IDAuNTggfV0sIHNwZWVkOiAwLjAzOCwgc2NhbGU6IDAuODIgfSxcbiAgICAgIHsgZnJhbWU6IDMsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuNzMsIG55OiAwLjU0IH0sIHsgbng6IDAuODcsIG55OiAwLjYyIH1dLCBzcGVlZDogMC4wMjksIHNjYWxlOiAwLjg1IH0sXG4gICAgICB7IGZyYW1lOiAwLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjYwLCBueTogMC44OSB9LCB7IG54OiAwLjc2LCBueTogMC44OSB9XSwgc3BlZWQ6IDAuMDMxLCBzY2FsZTogMC45NiB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3R1cmtleScsXG4gICAgY2l0eU5hbWU6ICdQcmlzbSBDYXZlcm4nLFxuICAgIHJlZ2lvbk5hbWU6ICdUdXJrZXknLFxuICAgIGd1YXJkaWFuTmFtZTogJ0dlbW15JyxcbiAgICBndWFyZGlhblRpdGxlOiAnTGVnZW5kYXJ5IENyeXN0YWwgTW9sZScsXG4gICAgZ3VhcmRpYW5TY2FsZUJvb3N0OiAxLjAsXG4gICAgZ3JlZXRpbmc6XG4gICAgICBcIkRpZy1hLWRpbmcsIEVsbGllISBXZWxjb21lIHRvIFByaXNtIENhdmVybiBCYXphYXIhIEZpdmUgc3BhcmtseSBiYXphYXIgY3VyaW9zaXRpZXMgaGlkIGFtb25nIG91ciBsYW50ZXJucywgY2FycGV0cywgYW5kIGNyeXN0YWxzLiBTZWxlY3QgYW4gaXRlbSBhbmQgc2VhcmNoIGNsb3NlbHkhXCIsXG4gICAgdGhlbWVDb2xvcjogMHhjMDg0ZmMsXG4gICAgYWNjZW50SGV4OiAnI2E4NTVmNycsXG4gICAgbWFwTng6IDAuNTk1LFxuICAgIG1hcE55OiAwLjQxNSxcbiAgICBsb2NrTng6IDAuNTc4LFxuICAgIGxvY2tOeTogMC4yNTUsXG4gICAgYmdLZXk6ICdiZ190dXJrZXknLFxuICAgIGJnUGF0aDogJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9jaXR5X3R1cmtleS5wbmcnLFxuICAgIGd1YXJkaWFuS2V5OiAnZ3VhcmRpYW5fdHVya2V5JyxcbiAgICBndWFyZGlhblBhdGg6ICdhc3NldHMvc3ByaXRlcy9ndWFyZGlhbl90dXJrZXkucG5nJyxcbiAgICBrZXlTcHJpdGVLZXk6ICdrZXlfdHVya2V5JyxcbiAgICBrZXlQYXRoOiAnYXNzZXRzL3Nwcml0ZXMva2V5X3R1cmtleS5wbmcnLFxuICAgIGl0ZW1zU2hlZXRLZXk6ICdpdGVtc190dXJrZXknLFxuICAgIGl0ZW1zU2hlZXRQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvaXRlbXNfdHVya2V5XzR4Mi5wbmcnLFxuICAgIHRvd25TaGVldEtleTogJ3Rvd25fdHVya2V5JyxcbiAgICB0b3duU2hlZXRQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvdG93bl90dXJrZXlfNHgyLnBuZycsXG4gICAgdG93blNoZWV0RnJhbWVTaXplOiA1MTIsXG4gICAgcGhvdG9LZXk6ICdwaG90b190dXJrZXknLFxuICAgIHBob3RvUGF0aDogJ2Fzc2V0cy9zY3JhcGJvb2svcGhvdG9fdHVya2V5LmpwZycsXG4gICAgc2NyYXBib29rQ2FwdGlvbjogXCJTcGFya2x5IGNyeXN0YWwgaHVudCB3aXRoIEdlbW15IVwiLFxuICAgIHNjcmFwYm9va01lbW9yeTogXCJBZG1pcmVkIGdsb3dpbmcgbW9zYWljIGxhbnRlcm5zIGFuZCBnbGl0dGVyaW5nIGFtZXRoeXN0IGdlb2RlcyBpbnNpZGUgUHJpc20gQ2F2ZXJuIHdpdGggY2hlZXJmdWwgR2VtbXkhXCIsXG4gICAgaW5zdHJ1bWVudExhYmVsOiAnQ3J5c3RhbCBQaXp6aWNhdG8nLFxuICAgIGl0ZW1zOiBbXG4gICAgICB7IGZyYW1lOiAwLCBuYW1lOiAnTW9zYWljIExhbXAnLCBueDogMC42OTUsIG55OiAwLjYyNSwgc2NhbGU6IDAuMDU1LCBhbmdsZTogMCwgdGludDogMHhmZWYzYzcsIGFscGhhOiAxIH0sXG4gICAgICB7IGZyYW1lOiAxLCBuYW1lOiAnQmFsbG9vbiBDaGFybScsIG54OiAwLjQ4NSwgbnk6IDAuMTQ1LCBzY2FsZTogMC4wNTEsIGFuZ2xlOiAtMTAsIHRpbnQ6IDB4ZjNlOGZmLCBhbHBoYTogMSB9LFxuICAgICAgeyBmcmFtZTogMiwgbmFtZTogJ1R1bGlwIFRlYSBHbGFzcycsIG54OiAwLjI5NSwgbnk6IDAuODE1LCBzY2FsZTogMC4wNTEsIGFuZ2xlOiA4LCB0aW50OiAweGZmZWRkNSwgYWxwaGE6IDEsIGJlaGluZFByb3A6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDMsIG5hbWU6ICdBbWV0aHlzdCBHZW9kZScsIG54OiAwLjEwNSwgbnk6IDAuMTg1LCBzY2FsZTogMC4wNTcsIGFuZ2xlOiAtMTYsIHRpbnQ6IDB4ZDhiNGZlLCBhbHBoYTogMSB9LFxuICAgICAgeyBmcmFtZTogNCwgbmFtZTogJ0F6dXJlIENoYXJtJywgbng6IDAuODg1LCBueTogMC41MjUsIHNjYWxlOiAwLjA0OSwgYW5nbGU6IDE4LCB0aW50OiAweGRkZDZmZSwgYWxwaGE6IDEgfSxcbiAgICBdLFxuICAgIHByb3BzOiBbXG4gICAgICB7IGZyYW1lOiA0LCBueDogMC4xNiwgbnk6IDAuNzgsIHNjYWxlOiAxLjAyIH0sXG4gICAgICB7IGZyYW1lOiA1LCBueDogMC40NSwgbnk6IDAuNjksIHNjYWxlOiAwLjkgfSxcbiAgICAgIHsgZnJhbWU6IDYsIG54OiAwLjMyLCBueTogMC44NCwgc2NhbGU6IDAuOTIgfSxcbiAgICAgIHsgZnJhbWU6IDcsIG54OiAwLjg4LCBueTogMC44NCwgc2NhbGU6IDEuMCB9LFxuICAgICAgeyBmcmFtZTogNCwgbng6IDAuNzIsIG55OiAwLjgyLCBzY2FsZTogMC45OCwgZmxpcFg6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDUsIG54OiAwLjYxLCBueTogMC42OCwgc2NhbGU6IDAuODYgfSxcbiAgICAgIHsgZnJhbWU6IDYsIG54OiAwLjU0LCBueTogMC44NSwgc2NhbGU6IDAuOTYgfSxcbiAgICAgIHsgZnJhbWU6IDcsIG54OiAwLjA4LCBueTogMC44Niwgc2NhbGU6IDAuOTUgfSxcbiAgICAgIHsgZnJhbWU6IDYsIG54OiAwLjI1LCBueTogMC42OCwgc2NhbGU6IDAuODIgfSxcbiAgICAgIHsgZnJhbWU6IDUsIG54OiAwLjgyLCBueTogMC42OSwgc2NhbGU6IDAuODYgfSxcbiAgICBdLFxuICAgIGNpdGl6ZW5zOiBbXG4gICAgICB7IGZyYW1lOiAwLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjE5LCBueTogMC44MiB9LCB7IG54OiAwLjQ2LCBueTogMC43OSB9LCB7IG54OiAwLjY2LCBueTogMC44MyB9XSwgc3BlZWQ6IDAuMDM2LCBzY2FsZTogMC45NCB9LFxuICAgICAgeyBmcmFtZTogMSwgYmVoYXZpb3I6ICd2ZW5kb3InLCBwYXRoOiBbeyBueDogMC4yMSwgbnk6IDAuNzQgfV0sIHNjYWxlOiAwLjg4IH0sXG4gICAgICB7IGZyYW1lOiAyLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjM2LCBueTogMC43MSB9LCB7IG54OiAwLjYwLCBueTogMC43MiB9XSwgc3BlZWQ6IDAuMDMzLCBzY2FsZTogMC44NiB9LFxuICAgICAgeyBmcmFtZTogMywgYmVoYXZpb3I6ICd2ZW5kb3InLCBwYXRoOiBbeyBueDogMC43NSwgbnk6IDAuODMgfV0sIHNjYWxlOiAwLjk0LCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogMCwgYmVoYXZpb3I6ICdjaGF0JywgcGF0aDogW3sgbng6IDAuNDIsIG55OiAwLjg3IH1dLCBzY2FsZTogMC45NiB9LFxuICAgICAgeyBmcmFtZTogMSwgYmVoYXZpb3I6ICdjaGF0JywgcGF0aDogW3sgbng6IDAuNDYsIG55OiAwLjg3IH1dLCBzY2FsZTogMC45NCwgZmxpcFg6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDIsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuNzEsIG55OiAwLjcxIH0sIHsgbng6IDAuODgsIG55OiAwLjc1IH1dLCBzcGVlZDogMC4wMywgc2NhbGU6IDAuODggfSxcbiAgICAgIHsgZnJhbWU6IDMsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuNDQsIG55OiAwLjQ4IH0sIHsgbng6IDAuNTgsIG55OiAwLjQ5IH1dLCBzcGVlZDogMC4wMjUsIHNjYWxlOiAwLjcyIH0sXG4gICAgICB7IGZyYW1lOiAxLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjExLCBueTogMC43MyB9LCB7IG54OiAwLjI2LCBueTogMC43MyB9XSwgc3BlZWQ6IDAuMDI4LCBzY2FsZTogMC44NiB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ25vcnRoYW1lcmljYScsXG4gICAgY2l0eU5hbWU6ICdSZWR3b29kIENhbm9weScsXG4gICAgcmVnaW9uTmFtZTogJ05vcnRoIEFtZXJpY2EnLFxuICAgIGd1YXJkaWFuTmFtZTogJ1RpbWJlcmZvb3QnLFxuICAgIGd1YXJkaWFuVGl0bGU6ICdGb3Jlc3QgU2FzcXVhdGNoIEd1YXJkaWFuJyxcbiAgICBndWFyZGlhblNjYWxlQm9vc3Q6IDAuOTYsXG4gICAgZ3JlZXRpbmc6XG4gICAgICBcIldhcm0gd29vZGxhbmQgZ3JlZXRpbmdzLCBFbGxpZSEgV2VsY29tZSB0byBSZWR3b29kIENhbm9weSEgRml2ZSB0cmFpbCBrZWVwc2FrZXMgdHVja2VkIHRoZW1zZWx2ZXMgYW1vbmcgb3VyIHRvd2VyaW5nIHJlZHdvb2RzIGFuZCBtYXJrZXQgYm9hcmR3YWxrcy4gU2VhcmNoIGNhcmVmdWxseSFcIixcbiAgICB0aGVtZUNvbG9yOiAweDg0Y2MxNixcbiAgICBhY2NlbnRIZXg6ICcjNjVhMzBkJyxcbiAgICBtYXBOeDogMC4xNTgsXG4gICAgbWFwTnk6IDAuNDA1LFxuICAgIGxvY2tOeDogMC41NzgsXG4gICAgbG9ja055OiAwLjM2NSxcbiAgICBiZ0tleTogJ2JnX25vcnRoYW1lcmljYScsXG4gICAgYmdQYXRoOiAnYXNzZXRzL2JhY2tncm91bmRzL2NpdHlfbm9ydGhhbWVyaWNhLnBuZycsXG4gICAgZ3VhcmRpYW5LZXk6ICdndWFyZGlhbl9ub3J0aGFtZXJpY2EnLFxuICAgIGd1YXJkaWFuUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2d1YXJkaWFuX25vcnRoYW1lcmljYS5wbmcnLFxuICAgIGtleVNwcml0ZUtleTogJ2tleV9ub3J0aGFtZXJpY2EnLFxuICAgIGtleVBhdGg6ICdhc3NldHMvc3ByaXRlcy9rZXlfbm9ydGhhbWVyaWNhLnBuZycsXG4gICAgaXRlbXNTaGVldEtleTogJ2l0ZW1zX25vcnRoYW1lcmljYScsXG4gICAgaXRlbXNTaGVldFBhdGg6ICdhc3NldHMvc3ByaXRlcy9pdGVtc19ub3J0aGFtZXJpY2FfNHgyLnBuZycsXG4gICAgdG93blNoZWV0S2V5OiAndG93bl9ub3J0aGFtZXJpY2EnLFxuICAgIHRvd25TaGVldFBhdGg6ICdhc3NldHMvc3ByaXRlcy90b3duX25vcnRoYW1lcmljYV80eDIucG5nJyxcbiAgICB0b3duU2hlZXRGcmFtZVNpemU6IDUxMixcbiAgICBwaG90b0tleTogJ3Bob3RvX25vcnRoYW1lcmljYScsXG4gICAgcGhvdG9QYXRoOiAnYXNzZXRzL3NjcmFwYm9vay9waG90b19ub3J0aGFtZXJpY2EuanBnJyxcbiAgICBzY3JhcGJvb2tDYXB0aW9uOiBcIkdpYW50IHJlZHdvb2QgaHVncyB3aXRoIFRpbWJlcmZvb3QhXCIsXG4gICAgc2NyYXBib29rTWVtb3J5OiBcIkZvbGxvd2VkIGZpcmVmbHkgbGFudGVybnMgYWxvbmcgdGhlIGdpYW50IHRyZWVob3VzZSBib2FyZHdhbGtzIHdpdGggZ2VudGxlIGd1YXJkaWFuIFRpbWJlcmZvb3QhXCIsXG4gICAgaW5zdHJ1bWVudExhYmVsOiAnV29vZGxhbmQgSG9ybicsXG4gICAgaXRlbXM6IFtcbiAgICAgIHsgZnJhbWU6IDAsIG5hbWU6ICdGaXJlZmx5IExhbnRlcm4nLCBueDogMC40NTUsIG55OiAwLjQzNSwgc2NhbGU6IDAuMDUzLCBhbmdsZTogLTgsIHRpbnQ6IDB4ZmVmM2M3LCBhbHBoYTogMSB9LFxuICAgICAgeyBmcmFtZTogMSwgbmFtZTogJ0JyYXNzIENvbXBhc3MnLCBueDogMC41MjUsIG55OiAwLjgyNSwgc2NhbGU6IDAuMDUyLCBhbmdsZTogMjQsIHRpbnQ6IDB4ZDlmOTlkLCBhbHBoYTogMSwgYmVoaW5kUHJvcDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogMiwgbmFtZTogJ1BpbmVjb25lIE11ZycsIG54OiAwLjQzNSwgbnk6IDAuNjc1LCBzY2FsZTogMC4wNTEsIGFuZ2xlOiAtMTAsIHRpbnQ6IDB4ZmVkN2FhLCBhbHBoYTogMSB9LFxuICAgICAgeyBmcmFtZTogMywgbmFtZTogJ1JhbmdlciBDYW50ZWVuJywgbng6IDAuMTg1LCBueTogMC43MjUsIHNjYWxlOiAwLjA1NCwgYW5nbGU6IDE2LCB0aW50OiAweGQxZmFlNSwgYWxwaGE6IDEsIGJlaGluZFByb3A6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDQsIG5hbWU6ICdBbWJlciBQZW5kYW50Jywgbng6IDAuNjk1LCBueTogMC4zMTUsIHNjYWxlOiAwLjA1MSwgYW5nbGU6IC0xOCwgdGludDogMHhmZWYwOGEsIGFscGhhOiAxIH0sXG4gICAgXSxcbiAgICBwcm9wczogW1xuICAgICAgeyBmcmFtZTogNCwgbng6IDAuMjksIG55OiAwLjc5LCBzY2FsZTogMC45OCB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuNTcsIG55OiAwLjg3LCBzY2FsZTogMC45NCB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuNzksIG55OiAwLjgyLCBzY2FsZTogMC45NiB9LFxuICAgICAgeyBmcmFtZTogNywgbng6IDAuMTYsIG55OiAwLjc1LCBzY2FsZTogMC45MiB9LFxuICAgICAgeyBmcmFtZTogNCwgbng6IDAuNjMsIG55OiAwLjczLCBzY2FsZTogMC45LCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuMzksIG55OiAwLjg4LCBzY2FsZTogMC45NSwgZmxpcFg6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDYsIG54OiAwLjQ4LCBueTogMC43NSwgc2NhbGU6IDAuODggfSxcbiAgICAgIHsgZnJhbWU6IDcsIG54OiAwLjkxLCBueTogMC43Niwgc2NhbGU6IDAuOTQgfSxcbiAgICAgIHsgZnJhbWU6IDUsIG54OiAwLjcyLCBueTogMC42NSwgc2NhbGU6IDAuODIgfSxcbiAgICAgIHsgZnJhbWU6IDcsIG54OiAwLjI0LCBueTogMC41Niwgc2NhbGU6IDAuNzggfSxcbiAgICBdLFxuICAgIGNpdGl6ZW5zOiBbXG4gICAgICB7IGZyYW1lOiAwLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjIxLCBueTogMC44MiB9LCB7IG54OiAwLjQ1LCBueTogMC43OCB9LCB7IG54OiAwLjcwLCBueTogMC44MiB9XSwgc3BlZWQ6IDAuMDM0LCBzY2FsZTogMC45NCB9LFxuICAgICAgeyBmcmFtZTogMSwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC4zMiwgbnk6IDAuNTMgfSwgeyBueDogMC41NCwgbnk6IDAuNTYgfSwgeyBueDogMC42OCwgbnk6IDAuNTIgfV0sIHNwZWVkOiAwLjAzNiwgc2NhbGU6IDAuODIgfSxcbiAgICAgIHsgZnJhbWU6IDIsIGJlaGF2aW9yOiAndmVuZG9yJywgcGF0aDogW3sgbng6IDAuMzIsIG55OiAwLjgxIH1dLCBzY2FsZTogMC45MiB9LFxuICAgICAgeyBmcmFtZTogMywgYmVoYXZpb3I6ICdjaGF0JywgcGF0aDogW3sgbng6IDAuNTEsIG55OiAwLjc1IH1dLCBzY2FsZTogMC44OCB9LFxuICAgICAgeyBmcmFtZTogMCwgYmVoYXZpb3I6ICdjaGF0JywgcGF0aDogW3sgbng6IDAuNTUsIG55OiAwLjc1IH1dLCBzY2FsZTogMC44OCwgZmxpcFg6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDEsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuNzIsIG55OiAwLjg4IH0sIHsgbng6IDAuOTAsIG55OiAwLjgxIH1dLCBzcGVlZDogMC4wMzMsIHNjYWxlOiAwLjk1IH0sXG4gICAgICB7IGZyYW1lOiAyLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjQ0LCBueTogMC4yOSB9LCB7IG54OiAwLjY0LCBueTogMC4yOSB9XSwgc3BlZWQ6IDAuMDI2LCBzY2FsZTogMC42OCB9LFxuICAgICAgeyBmcmFtZTogMywgYmVoYXZpb3I6ICd2ZW5kb3InLCBwYXRoOiBbeyBueDogMC42Niwgbnk6IDAuNzQgfV0sIHNjYWxlOiAwLjg4LCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogMSwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC4xNCwgbnk6IDAuNjMgfSwgeyBueDogMC4zMiwgbnk6IDAuNjggfV0sIHNwZWVkOiAwLjAyOSwgc2NhbGU6IDAuODYgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjaGluYScsXG4gICAgY2l0eU5hbWU6ICdKYWRlIENpdGFkZWwnLFxuICAgIHJlZ2lvbk5hbWU6ICdDaGluYScsXG4gICAgZ3VhcmRpYW5OYW1lOiAnSmFkZSBXaGlza2VycycsXG4gICAgZ3VhcmRpYW5UaXRsZTogJ0x1Y2t5IEphZGUgRHJhZ29uJyxcbiAgICBndWFyZGlhblNjYWxlQm9vc3Q6IDEuMCxcbiAgICBncmVldGluZzpcbiAgICAgIFwiTHVja3kgc3RhcnMgc2hpbmUgb24geW91LCBFbGxpZSEgV2VsY29tZSB0byBKYWRlIENpdGFkZWwhIEZpdmUgZmVzdGl2YWwgdHJlYXN1cmVzIHNsaXBwZWQgaW50byBvdXIgYnVzdGxpbmcgY2FuYWwgbGFudGVybiBtYXJrZXQuIFBpY2sgb25lIG9uIHRoZSByaWdodCBhbmQgbG9vayBjbG9zZWx5IVwiLFxuICAgIHRoZW1lQ29sb3I6IDB4MjJjNTVlLFxuICAgIGFjY2VudEhleDogJyMxMGI5ODEnLFxuICAgIG1hcE54OiAwLjg4OCxcbiAgICBtYXBOeTogMC40MjUsXG4gICAgbG9ja054OiAwLjU3OCxcbiAgICBsb2NrTnk6IDAuNDc1LFxuICAgIGJnS2V5OiAnYmdfY2hpbmEnLFxuICAgIGJnUGF0aDogJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9jaXR5X2NoaW5hLnBuZycsXG4gICAgZ3VhcmRpYW5LZXk6ICdndWFyZGlhbl9jaGluYScsXG4gICAgZ3VhcmRpYW5QYXRoOiAnYXNzZXRzL3Nwcml0ZXMvZ3VhcmRpYW5fY2hpbmEucG5nJyxcbiAgICBrZXlTcHJpdGVLZXk6ICdrZXlfY2hpbmEnLFxuICAgIGtleVBhdGg6ICdhc3NldHMvc3ByaXRlcy9rZXlfY2hpbmEucG5nJyxcbiAgICBpdGVtc1NoZWV0S2V5OiAnaXRlbXNfY2hpbmEnLFxuICAgIGl0ZW1zU2hlZXRQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvaXRlbXNfY2hpbmFfNHgyLnBuZycsXG4gICAgdG93blNoZWV0S2V5OiAndG93bl9jaGluYScsXG4gICAgdG93blNoZWV0UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL3Rvd25fY2hpbmFfNHgyLnBuZycsXG4gICAgdG93blNoZWV0RnJhbWVTaXplOiA1MTIsXG4gICAgcGhvdG9LZXk6ICdwaG90b19jaGluYScsXG4gICAgcGhvdG9QYXRoOiAnYXNzZXRzL3NjcmFwYm9vay9waG90b19jaGluYS5qcGcnLFxuICAgIHNjcmFwYm9va0NhcHRpb246IFwiTGFudGVybiBmZXN0aXZhbCB3aXNoZXMgd2l0aCBKYWRlIFdoaXNrZXJzIVwiLFxuICAgIHNjcmFwYm9va01lbW9yeTogXCJGbG9hdGVkIGx1Y2t5IGJsb3Nzb20gbGFudGVybnMgYmVzaWRlIHRoZSBqYWRlIGNhbmFsIGJyaWRnZXMgd2l0aCBmcmllbmRseSBkcmFnb24gSmFkZSBXaGlza2VycyFcIixcbiAgICBpbnN0cnVtZW50TGFiZWw6ICdKYWRlIEd1emhlbmcnLFxuICAgIGl0ZW1zOiBbXG4gICAgICB7IGZyYW1lOiAwLCBuYW1lOiAnQmxvc3NvbSBGYW4nLCBueDogMC43NjUsIG55OiAwLjcwNSwgc2NhbGU6IDAuMDU1LCBhbmdsZTogLTI0LCB0aW50OiAweGZjZTdmMywgYWxwaGE6IDEgfSxcbiAgICAgIHsgZnJhbWU6IDEsIG5hbWU6ICdCYW1ib28gVGVhcG90Jywgbng6IDAuMzE1LCBueTogMC42ODUsIHNjYWxlOiAwLjA1MSwgYW5nbGU6IDgsIHRpbnQ6IDB4ZTBmMmZlLCBhbHBoYTogMSwgYmVoaW5kUHJvcDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogMiwgbmFtZTogJ1NpbGsgTGFudGVybicsIG54OiAwLjU3NSwgbnk6IDAuMjg1LCBzY2FsZTogMC4wNTQsIGFuZ2xlOiAwLCB0aW50OiAweGZlY2FjYSwgYWxwaGE6IDEgfSxcbiAgICAgIHsgZnJhbWU6IDMsIG5hbWU6ICdKYWRlIE1lZGFsbGlvbicsIG54OiAwLjI2NSwgbnk6IDAuMzQ1LCBzY2FsZTogMC4wNTEsIGFuZ2xlOiAxNiwgdGludDogMHhhN2YzZDAsIGFscGhhOiAxIH0sXG4gICAgICB7IGZyYW1lOiA0LCBuYW1lOiAnSW5rIEJydXNoIFNldCcsIG54OiAwLjYyNSwgbnk6IDAuODU1LCBzY2FsZTogMC4wNTUsIGFuZ2xlOiAtMTgsIHRpbnQ6IDB4ZTJlOGYwLCBhbHBoYTogMSwgYmVoaW5kUHJvcDogdHJ1ZSB9LFxuICAgIF0sXG4gICAgcHJvcHM6IFtcbiAgICAgIHsgZnJhbWU6IDQsIG54OiAwLjMzLCBueTogMC43Miwgc2NhbGU6IDAuOTYgfSxcbiAgICAgIHsgZnJhbWU6IDUsIG54OiAwLjE0LCBueTogMC43Nywgc2NhbGU6IDAuOTggfSxcbiAgICAgIHsgZnJhbWU6IDYsIG54OiAwLjY0LCBueTogMC44OCwgc2NhbGU6IDAuOTIgfSxcbiAgICAgIHsgZnJhbWU6IDcsIG54OiAwLjQ1LCBueTogMC42OCwgc2NhbGU6IDAuOTIgfSxcbiAgICAgIHsgZnJhbWU6IDQsIG54OiAwLjc5LCBueTogMC4zNSwgc2NhbGU6IDAuODIsIGZsaXBYOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiA1LCBueDogMC44OCwgbnk6IDAuODQsIHNjYWxlOiAwLjk4LCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuMjQsIG55OiAwLjg1LCBzY2FsZTogMC45NCB9LFxuICAgICAgeyBmcmFtZTogNywgbng6IDAuNTYsIG55OiAwLjU2LCBzY2FsZTogMC44NCB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuNDIsIG55OiAwLjQ0LCBzY2FsZTogMC44IH0sXG4gICAgICB7IGZyYW1lOiA2LCBueDogMC44NCwgbnk6IDAuNTYsIHNjYWxlOiAwLjg2LCBmbGlwWDogdHJ1ZSB9LFxuICAgIF0sXG4gICAgY2l0aXplbnM6IFtcbiAgICAgIHsgZnJhbWU6IDAsIGJlaGF2aW9yOiAndmVuZG9yJywgcGF0aDogW3sgbng6IDAuMzYsIG55OiAwLjc1IH1dLCBzY2FsZTogMC45MiB9LFxuICAgICAgeyBmcmFtZTogMSwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC40MCwgbnk6IDAuODAgfSwgeyBueDogMC41Miwgbnk6IDAuNzIgfSwgeyBueDogMC42NSwgbnk6IDAuNjUgfV0sIHNwZWVkOiAwLjAzNSwgc2NhbGU6IDAuOSB9LFxuICAgICAgeyBmcmFtZTogMiwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC40Niwgbnk6IDAuNDggfSwgeyBueDogMC42MCwgbnk6IDAuMzggfSwgeyBueDogMC43Miwgbnk6IDAuMjkgfV0sIHNwZWVkOiAwLjAzMiwgc2NhbGU6IDAuNzYgfSxcbiAgICAgIHsgZnJhbWU6IDMsIGJlaGF2aW9yOiAnY2hhdCcsIHBhdGg6IFt7IG54OiAwLjIwLCBueTogMC43OSB9XSwgc2NhbGU6IDAuOTQgfSxcbiAgICAgIHsgZnJhbWU6IDAsIGJlaGF2aW9yOiAnY2hhdCcsIHBhdGg6IFt7IG54OiAwLjI0LCBueTogMC43OSB9XSwgc2NhbGU6IDAuOTQsIGZsaXBYOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiAxLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjE2LCBueTogMC42NiB9LCB7IG54OiAwLjUyLCBueTogMC40NCB9XSwgc3BlZWQ6IDAuMDM0LCBzY2FsZTogMC44MiB9LFxuICAgICAgeyBmcmFtZTogMiwgYmVoYXZpb3I6ICd2ZW5kb3InLCBwYXRoOiBbeyBueDogMC44MSwgbnk6IDAuMzcgfV0sIHNjYWxlOiAwLjgyLCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogMywgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC43Miwgbnk6IDAuODggfSwgeyBueDogMC44Niwgbnk6IDAuNzggfV0sIHNwZWVkOiAwLjAzMywgc2NhbGU6IDAuOTUgfSxcbiAgICAgIHsgZnJhbWU6IDEsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuNDgsIG55OiAwLjg4IH0sIHsgbng6IDAuNjAsIG55OiAwLjgyIH1dLCBzcGVlZDogMC4wMjksIHNjYWxlOiAwLjk0IH0sXG4gICAgICB7IGZyYW1lOiAyLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjQ0LCBueTogMC4yOSB9LCB7IG54OiAwLjYyLCBueTogMC4yMSB9XSwgc3BlZWQ6IDAuMDI3LCBzY2FsZTogMC43MiB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2FmcmljYScsXG4gICAgY2l0eU5hbWU6ICdTdW5wZXRhbCBPYXNpcycsXG4gICAgcmVnaW9uTmFtZTogJ1N1Yi1TYWhhcmFuIEFmcmljYScsXG4gICAgZ3VhcmRpYW5OYW1lOiAnWnVyaSBQZXRhbHdpbmcnLFxuICAgIGd1YXJkaWFuVGl0bGU6ICdGYWlyeSBQcmluY2VzcyBHdWFyZGlhbicsXG4gICAgZ3VhcmRpYW5TY2FsZUJvb3N0OiAxLjAsXG4gICAgZ3JlZXRpbmc6XG4gICAgICBcIkZsdXR0ZXItc3BhcmtsZSwgRWxsaWUhIFdlbGNvbWUgdG8gU3VucGV0YWwgT2FzaXMhIEZpdmUgY29sb3JmdWwgbWFya2V0IGtlZXBzYWtlcyB0dWNrZWQgYW1vbmcgb3VyIHZpYnJhbnQgb2FzaXMgc3RhbGxzIGFuZCBoaWJpc2N1cyBibG9vbXMuIFBpY2sgYW4gaXRlbSBvbiB0aGUgcmlnaHQhXCIsXG4gICAgdGhlbWVDb2xvcjogMHhmNDNmNWUsXG4gICAgYWNjZW50SGV4OiAnI2ZiNzE4NScsXG4gICAgbWFwTng6IDAuNTc1LFxuICAgIG1hcE55OiAwLjYzNSxcbiAgICBsb2NrTng6IDAuNTc4LFxuICAgIGxvY2tOeTogMC41ODUsXG4gICAgYmdLZXk6ICdiZ19hZnJpY2EnLFxuICAgIGJnUGF0aDogJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9jaXR5X2FmcmljYS5wbmcnLFxuICAgIGd1YXJkaWFuS2V5OiAnZ3VhcmRpYW5fYWZyaWNhJyxcbiAgICBndWFyZGlhblBhdGg6ICdhc3NldHMvc3ByaXRlcy9ndWFyZGlhbl9hZnJpY2EucG5nJyxcbiAgICBrZXlTcHJpdGVLZXk6ICdrZXlfYWZyaWNhJyxcbiAgICBrZXlQYXRoOiAnYXNzZXRzL3Nwcml0ZXMva2V5X2FmcmljYS5wbmcnLFxuICAgIGl0ZW1zU2hlZXRLZXk6ICdpdGVtc19hZnJpY2EnLFxuICAgIGl0ZW1zU2hlZXRQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvaXRlbXNfYWZyaWNhXzR4Mi5wbmcnLFxuICAgIHRvd25TaGVldEtleTogJ3Rvd25fYWZyaWNhJyxcbiAgICB0b3duU2hlZXRQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvdG93bl9hZnJpY2FfNHgyLnBuZycsXG4gICAgdG93blNoZWV0RnJhbWVTaXplOiAyNTYsXG4gICAgcGhvdG9LZXk6ICdwaG90b19hZnJpY2EnLFxuICAgIHBob3RvUGF0aDogJ2Fzc2V0cy9zY3JhcGJvb2svcGhvdG9fYWZyaWNhLmpwZycsXG4gICAgc2NyYXBib29rQ2FwdGlvbjogXCJIaWJpc2N1cyBibG9vbXMgJiBzcGFya2xlcyB3aXRoIFp1cmkhXCIsXG4gICAgc2NyYXBib29rTWVtb3J5OiBcIlR3aXJsZWQgdGhyb3VnaCBzdW5ueSBmbG93ZXIgZ2FyZGVucyBhbmQgY29sb3JmdWwgb2FzaXMgbWFya2V0IHN0YWxscyB3aXRoIHJhZGlhbnQgWnVyaSBQZXRhbHdpbmchXCIsXG4gICAgaW5zdHJ1bWVudExhYmVsOiAnUGV0YWwgQmVsbCBQYWQnLFxuICAgIGl0ZW1zOiBbXG4gICAgICB7IGZyYW1lOiAwLCBuYW1lOiAnQmVhZGVkIERydW0nLCBueDogMC4yNDUsIG55OiAwLjY5NSwgc2NhbGU6IDAuMDU1LCBhbmdsZTogLTE0LCB0aW50OiAweGZkZTY4YSwgYWxwaGE6IDEsIGJlaGluZFByb3A6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDEsIG5hbWU6ICdTdW4gQmFza2V0Jywgbng6IDAuNzI1LCBueTogMC43NzUsIHNjYWxlOiAwLjA1MywgYW5nbGU6IDEyLCB0aW50OiAweGZlZjA4YSwgYWxwaGE6IDEsIGJlaGluZFByb3A6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDIsIG5hbWU6ICdIaWJpc2N1cyBDb21iJywgbng6IDAuNTE1LCBueTogMC4zMjUsIHNjYWxlOiAwLjA1MywgYW5nbGU6IC0yMiwgdGludDogMHhmZWNkZDMsIGFscGhhOiAxIH0sXG4gICAgICB7IGZyYW1lOiAzLCBuYW1lOiAnUGFpbnRlZCBHb3VyZCcsIG54OiAwLjc3NSwgbnk6IDAuMzE1LCBzY2FsZTogMC4wNTMsIGFuZ2xlOiA4LCB0aW50OiAweGZmZWRkNSwgYWxwaGE6IDEgfSxcbiAgICAgIHsgZnJhbWU6IDQsIG5hbWU6ICdXaW5nIEhhaXJwaW4nLCBueDogMC44NzUsIG55OiAwLjU2NSwgc2NhbGU6IDAuMDUxLCBhbmdsZTogMjgsIHRpbnQ6IDB4ZmVmM2M3LCBhbHBoYTogMSB9LFxuICAgIF0sXG4gICAgcHJvcHM6IFtcbiAgICAgIHsgZnJhbWU6IDQsIG54OiAwLjE0LCBueTogMC41OCwgc2NhbGU6IDAuOTQgfSxcbiAgICAgIHsgZnJhbWU6IDUsIG54OiAwLjI2LCBueTogMC43Miwgc2NhbGU6IDAuODggfSxcbiAgICAgIHsgZnJhbWU6IDYsIG54OiAwLjc1LCBueTogMC44MCwgc2NhbGU6IDAuOTQgfSxcbiAgICAgIHsgZnJhbWU6IDcsIG54OiAwLjUzLCBueTogMC44Nywgc2NhbGU6IDAuOTggfSxcbiAgICAgIHsgZnJhbWU6IDQsIG54OiAwLjY1LCBueTogMC4yNiwgc2NhbGU6IDAuODIsIGZsaXBYOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiA1LCBueDogMC44NSwgbnk6IDAuNzgsIHNjYWxlOiAwLjkyLCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuMzYsIG55OiAwLjg2LCBzY2FsZTogMC45NCB9LFxuICAgICAgeyBmcmFtZTogNywgbng6IDAuMTIsIG55OiAwLjgyLCBzY2FsZTogMC45NSB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuNDIsIG55OiAwLjMzLCBzY2FsZTogMC43OCB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuOTEsIG55OiAwLjYyLCBzY2FsZTogMC44OCB9LFxuICAgIF0sXG4gICAgY2l0aXplbnM6IFtcbiAgICAgIHsgZnJhbWU6IDAsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuNDgsIG55OiAwLjQ4IH0sIHsgbng6IDAuNDcsIG55OiAwLjYyIH0sIHsgbng6IDAuNDYsIG55OiAwLjczIH1dLCBzcGVlZDogMC4wMzIsIHNjYWxlOiAwLjg2IH0sXG4gICAgICB7IGZyYW1lOiAxLCBiZWhhdmlvcjogJ3ZlbmRvcicsIHBhdGg6IFt7IG54OiAwLjU2LCBueTogMC44OCB9XSwgc2NhbGU6IDAuOTYgfSxcbiAgICAgIHsgZnJhbWU6IDIsIGJlaGF2aW9yOiAnY2hhdCcsIHBhdGg6IFt7IG54OiAwLjMyLCBueTogMC43OCB9XSwgc2NhbGU6IDAuOTIgfSxcbiAgICAgIHsgZnJhbWU6IDMsIGJlaGF2aW9yOiAnY2hhdCcsIHBhdGg6IFt7IG54OiAwLjM3LCBueTogMC43OSB9XSwgc2NhbGU6IDAuOTQsIGZsaXBYOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiAwLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjE5LCBueTogMC41MiB9LCB7IG54OiAwLjM2LCBueTogMC4zNyB9XSwgc3BlZWQ6IDAuMDM0LCBzY2FsZTogMC44MiB9LFxuICAgICAgeyBmcmFtZTogMSwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC41OCwgbnk6IDAuMzQgfSwgeyBueDogMC43NCwgbnk6IDAuMzcgfV0sIHNwZWVkOiAwLjAzLCBzY2FsZTogMC43OCB9LFxuICAgICAgeyBmcmFtZTogMiwgYmVoYXZpb3I6ICd2ZW5kb3InLCBwYXRoOiBbeyBueDogMC4xNiwgbnk6IDAuNjEgfV0sIHNjYWxlOiAwLjg4IH0sXG4gICAgICB7IGZyYW1lOiAzLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjYyLCBueTogMC44NiB9LCB7IG54OiAwLjc4LCBueTogMC44NCB9XSwgc3BlZWQ6IDAuMDI5LCBzY2FsZTogMC45NCB9LFxuICAgICAgeyBmcmFtZTogMCwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC42Miwgbnk6IDAuNDQgfSwgeyBueDogMC43MCwgbnk6IDAuNjYgfV0sIHNwZWVkOiAwLjAzMywgc2NhbGU6IDAuODYgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdhbWF6b24nLFxuICAgIGNpdHlOYW1lOiAnU3RhcnZpbmUgU2FuY3R1YXJ5JyxcbiAgICByZWdpb25OYW1lOiAnQW1hem9uIFJhaW5mb3Jlc3QnLFxuICAgIGd1YXJkaWFuTmFtZTogJ1N0YXJsaWdodCcsXG4gICAgZ3VhcmRpYW5UaXRsZTogJ1NwYXJrbGluZyBVbmljb3JuIEd1YXJkaWFuJyxcbiAgICBndWFyZGlhblNjYWxlQm9vc3Q6IDEuMCxcbiAgICBncmVldGluZzpcbiAgICAgIFwiUmFpbmJvdyBzcGFya2xlcywgRWxsaWUhIFdlbGNvbWUgdG8gU3RhcnZpbmUgU2FuY3R1YXJ5ISBGaXZlIHJhaW5mb3Jlc3Qgd29uZGVycyBoaWQgYWxvbmcgb3VyIGxpdmVseSBib2FyZHdhbGtzLCBjYW5vZXMsIGFuZCBnaWFudCBvcmNoaWRzLiBQaWNrIGFuIGl0ZW0gb24gdGhlIHJpZ2h0IVwiLFxuICAgIHRoZW1lQ29sb3I6IDB4ZTg3OWY5LFxuICAgIGFjY2VudEhleDogJyNkOTQ2ZWYnLFxuICAgIG1hcE54OiAwLjM0MixcbiAgICBtYXBOeTogMC42MjUsXG4gICAgbG9ja054OiAwLjU3OCxcbiAgICBsb2NrTnk6IDAuNjk1LFxuICAgIGJnS2V5OiAnYmdfYW1hem9uJyxcbiAgICBiZ1BhdGg6ICdhc3NldHMvYmFja2dyb3VuZHMvY2l0eV9hbWF6b24ucG5nJyxcbiAgICBndWFyZGlhbktleTogJ2d1YXJkaWFuX2FtYXpvbicsXG4gICAgZ3VhcmRpYW5QYXRoOiAnYXNzZXRzL3Nwcml0ZXMvZ3VhcmRpYW5fYW1hem9uLnBuZycsXG4gICAga2V5U3ByaXRlS2V5OiAna2V5X2FtYXpvbicsXG4gICAga2V5UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2tleV9hbWF6b24ucG5nJyxcbiAgICBpdGVtc1NoZWV0S2V5OiAnaXRlbXNfYW1hem9uJyxcbiAgICBpdGVtc1NoZWV0UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2l0ZW1zX2FtYXpvbl80eDIucG5nJyxcbiAgICB0b3duU2hlZXRLZXk6ICd0b3duX2FtYXpvbicsXG4gICAgdG93blNoZWV0UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL3Rvd25fYW1hem9uXzR4Mi5wbmcnLFxuICAgIHRvd25TaGVldEZyYW1lU2l6ZTogNTEyLFxuICAgIHBob3RvS2V5OiAncGhvdG9fYW1hem9uJyxcbiAgICBwaG90b1BhdGg6ICdhc3NldHMvc2NyYXBib29rL3Bob3RvX2FtYXpvbi5qcGcnLFxuICAgIHNjcmFwYm9va0NhcHRpb246IFwiUmFpbmJvdyBvcmNoaWQgbWFnaWMgd2l0aCBTdGFybGlnaHQhXCIsXG4gICAgc2NyYXBib29rTWVtb3J5OiBcIlNwb3R0ZWQgYmx1ZSBtb3JwaG8gYnV0dGVyZmxpZXMgYW5kIGdsb3dpbmcgb3JjaGlkcyBpbiBTdGFydmluZSBTYW5jdHVhcnkgYmVzaWRlIHNwYXJrbGluZyBTdGFybGlnaHQhXCIsXG4gICAgaW5zdHJ1bWVudExhYmVsOiAnU3RhcmxpZ2h0IENlbGVzdGEnLFxuICAgIGl0ZW1zOiBbXG4gICAgICB7IGZyYW1lOiAwLCBuYW1lOiAnT3JjaGlkIEJsb29tJywgbng6IDAuMTM1LCBueTogMC43NjUsIHNjYWxlOiAwLjA1NiwgYW5nbGU6IC0xNCwgdGludDogMHhmNWQwZmUsIGFscGhhOiAxIH0sXG4gICAgICB7IGZyYW1lOiAxLCBuYW1lOiAnTW9ycGhvIEphcicsIG54OiAwLjYyNSwgbnk6IDAuNjg1LCBzY2FsZTogMC4wNTMsIGFuZ2xlOiAxMCwgdGludDogMHhjZmZhZmUsIGFscGhhOiAxLCBiZWhpbmRQcm9wOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiAyLCBuYW1lOiAnVG91Y2FuIFBsdW1lJywgbng6IDAuNDg1LCBueTogMC4yMjUsIHNjYWxlOiAwLjA1NiwgYW5nbGU6IDM0LCB0aW50OiAweGQ5Zjk5ZCwgYWxwaGE6IDEgfSxcbiAgICAgIHsgZnJhbWU6IDMsIG5hbWU6ICdCYW1ib28gTWFyYWNhJywgbng6IDAuMjg1LCBueTogMC41NTUsIHNjYWxlOiAwLjA1NSwgYW5nbGU6IC0yOCwgdGludDogMHhmZGU2OGEsIGFscGhhOiAxLCBiZWhpbmRQcm9wOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiA0LCBuYW1lOiAnU3RhcmZydWl0IEdlbScsIG54OiAwLjg4NSwgbnk6IDAuNzk1LCBzY2FsZTogMC4wNTMsIGFuZ2xlOiAxNiwgdGludDogMHhkOWY5OWQsIGFscGhhOiAxIH0sXG4gICAgXSxcbiAgICBwcm9wczogW1xuICAgICAgeyBmcmFtZTogNCwgbng6IDAuNjUsIG55OiAwLjcyLCBzY2FsZTogMC45NSB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuMzAsIG55OiAwLjU4LCBzY2FsZTogMC44NiB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuNDcsIG55OiAwLjcyLCBzY2FsZTogMC45IH0sXG4gICAgICB7IGZyYW1lOiA3LCBueDogMC4yMSwgbnk6IDAuODIsIHNjYWxlOiAwLjk2IH0sXG4gICAgICB7IGZyYW1lOiA0LCBueDogMC44NSwgbnk6IDAuNjQsIHNjYWxlOiAwLjksIGZsaXBYOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiA1LCBueDogMC43Niwgbnk6IDAuODgsIHNjYWxlOiAwLjk4IH0sXG4gICAgICB7IGZyYW1lOiA2LCBueDogMC41Niwgbnk6IDAuNDgsIHNjYWxlOiAwLjgyLCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogNywgbng6IDAuOTIsIG55OiAwLjg2LCBzY2FsZTogMC45NiB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuMDksIG55OiAwLjYyLCBzY2FsZTogMC44NiB9LFxuICAgICAgeyBmcmFtZTogNywgbng6IDAuNDEsIG55OiAwLjM4LCBzY2FsZTogMC43NiB9LFxuICAgIF0sXG4gICAgY2l0aXplbnM6IFtcbiAgICAgIHsgZnJhbWU6IDAsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuMjgsIG55OiAwLjgxIH0sIHsgbng6IDAuNTIsIG55OiAwLjkwIH0sIHsgbng6IDAuNzQsIG55OiAwLjgyIH1dLCBzcGVlZDogMC4wMzYsIHNjYWxlOiAwLjk2IH0sXG4gICAgICB7IGZyYW1lOiAxLCBiZWhhdmlvcjogJ3ZlbmRvcicsIHBhdGg6IFt7IG54OiAwLjY3LCBueTogMC43NCB9XSwgc2NhbGU6IDAuOTIgfSxcbiAgICAgIHsgZnJhbWU6IDIsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuMjQsIG55OiAwLjQxIH0sIHsgbng6IDAuNDIsIG55OiAwLjQ0IH1dLCBzcGVlZDogMC4wMzEsIHNjYWxlOiAwLjggfSxcbiAgICAgIHsgZnJhbWU6IDMsIGJlaGF2aW9yOiAnY2hhdCcsIHBhdGg6IFt7IG54OiAwLjU5LCBueTogMC42MCB9XSwgc2NhbGU6IDAuODggfSxcbiAgICAgIHsgZnJhbWU6IDAsIGJlaGF2aW9yOiAnY2hhdCcsIHBhdGg6IFt7IG54OiAwLjYzLCBueTogMC42MSB9XSwgc2NhbGU6IDAuODgsIGZsaXBYOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiAxLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjYwLCBueTogMC4zNCB9LCB7IG54OiAwLjc5LCBueTogMC40MiB9XSwgc3BlZWQ6IDAuMDI5LCBzY2FsZTogMC43OCB9LFxuICAgICAgeyBmcmFtZTogMiwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC4xNiwgbnk6IDAuNjkgfSwgeyBueDogMC4zMSwgbnk6IDAuNzUgfV0sIHNwZWVkOiAwLjAzLCBzY2FsZTogMC45IH0sXG4gICAgICB7IGZyYW1lOiAzLCBiZWhhdmlvcjogJ3ZlbmRvcicsIHBhdGg6IFt7IG54OiAwLjgyLCBueTogMC42NyB9XSwgc2NhbGU6IDAuOSwgZmxpcFg6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDEsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuMzYsIG55OiAwLjI3IH0sIHsgbng6IDAuNTMsIG55OiAwLjI4IH1dLCBzcGVlZDogMC4wMjUsIHNjYWxlOiAwLjcgfSxcbiAgICBdLFxuICB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldENpdHlCeUlkKGlkOiBzdHJpbmcgfCBudWxsIHwgdW5kZWZpbmVkKTogQ2l0eURlZiB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiBDSVRJRVMuZmluZCgoYykgPT4gYy5pZCA9PT0gaWQpO1xufVxuIiwgImltcG9ydCB7IENpdHlJZCwgU2F2ZVN0YXRlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmNvbnN0IFNBVkVfS0VZID0gJ2VsbGllX2FkdmVudHVyZV9zYXZlX3YxJztcblxuY29uc3QgVkFMSURfQ0lUWV9JRFMgPSBuZXcgU2V0PENpdHlJZD4oW1xuICAnZ3JlZW5sYW5kJyxcbiAgJ2NhbmFkYScsXG4gICdzY290bGFuZCcsXG4gICdhdGxhbnRpcycsXG4gICdtYWNodXBpY2NodScsXG4gICd0dXJrZXknLFxuICAnbm9ydGhhbWVyaWNhJyxcbiAgJ2NoaW5hJyxcbiAgJ2FmcmljYScsXG4gICdhbWF6b24nLFxuXSk7XG5cbmV4cG9ydCBjb25zdCBERUZBVUxUX1NBVkU6IFNhdmVTdGF0ZSA9IHtcbiAgc2NoZW1hVmVyc2lvbjogMSxcbiAgY3VycmVudExvY2F0aW9uSWQ6ICdsb25nX2lzbGFuZCcsXG4gIGNvbGxlY3RlZEtleXM6IFtdLFxuICB1bmxvY2tlZFBob3RvczogW10sXG4gIHVubG9ja2VkTGVnZW5kczogZmFsc2UsXG4gIGdhdGVzT3BlbmVkOiBmYWxzZSxcbiAgbXV0ZWQ6IGZhbHNlLFxufTtcblxuY29uc3QgbWVtb3J5RmFsbGJhY2sgPSBuZXcgTWFwPHN0cmluZywgdW5rbm93bj4oKTtcblxuZnVuY3Rpb24gcmVhZEZhbGxiYWNrPFQ+KGtleTogc3RyaW5nLCBmYWxsYmFjazogVCk6IFQge1xuICBpZiAobWVtb3J5RmFsbGJhY2suaGFzKGtleSkpIHtcbiAgICByZXR1cm4gbWVtb3J5RmFsbGJhY2suZ2V0KGtleSkgYXMgVDtcbiAgfVxuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IHdpbmRvdy5sb2NhbFN0b3JhZ2UuZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgIT09IG51bGwpIHtcbiAgICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIFNhbmRib3hlZCBpZnJhbWUgdGhyb3dzIFNlY3VyaXR5RXJyb3Igb24gbG9jYWxTdG9yYWdlXG4gIH1cbiAgcmV0dXJuIGZhbGxiYWNrO1xufVxuXG5mdW5jdGlvbiB3cml0ZUZhbGxiYWNrPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IHZvaWQge1xuICBtZW1vcnlGYWxsYmFjay5zZXQoa2V5LCB2YWx1ZSk7XG4gIHRyeSB7XG4gICAgd2luZG93LmxvY2FsU3RvcmFnZS5zZXRJdGVtKGtleSwgSlNPTi5zdHJpbmdpZnkodmFsdWUpKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gU2FuZGJveGVkIGlmcmFtZSB0aHJvd3MgU2VjdXJpdHlFcnJvciBvbiBsb2NhbFN0b3JhZ2VcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gc2FuaXRpemVTYXZlKHJhdzogdW5rbm93bik6IFNhdmVTdGF0ZSB7XG4gIGlmICghcmF3IHx8IHR5cGVvZiByYXcgIT09ICdvYmplY3QnKSB7XG4gICAgcmV0dXJuIHN0cnVjdHVyZWRDbG9uZShERUZBVUxUX1NBVkUpO1xuICB9XG4gIGNvbnN0IG9iaiA9IHJhdyBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcbiAgY29uc3Qga2V5c1JhdyA9IEFycmF5LmlzQXJyYXkob2JqLmNvbGxlY3RlZEtleXMpID8gb2JqLmNvbGxlY3RlZEtleXMgOiBbXTtcbiAgY29uc3QgY29sbGVjdGVkS2V5cyA9IEFycmF5LmZyb20oXG4gICAgbmV3IFNldChrZXlzUmF3LmZpbHRlcigoayk6IGsgaXMgQ2l0eUlkID0+IHR5cGVvZiBrID09PSAnc3RyaW5nJyAmJiBWQUxJRF9DSVRZX0lEUy5oYXMoayBhcyBDaXR5SWQpKSlcbiAgKTtcbiAgY29uc3QgcGhvdG9zUmF3ID0gQXJyYXkuaXNBcnJheShvYmoudW5sb2NrZWRQaG90b3MpID8gb2JqLnVubG9ja2VkUGhvdG9zIDogY29sbGVjdGVkS2V5cztcbiAgY29uc3QgdW5sb2NrZWRQaG90b3MgPSBBcnJheS5mcm9tKFxuICAgIG5ldyBTZXQoW1xuICAgICAgLi4ucGhvdG9zUmF3LmZpbHRlcigoayk6IGsgaXMgQ2l0eUlkID0+IHR5cGVvZiBrID09PSAnc3RyaW5nJyAmJiBWQUxJRF9DSVRZX0lEUy5oYXMoayBhcyBDaXR5SWQpKSxcbiAgICAgIC4uLmNvbGxlY3RlZEtleXMsXG4gICAgXSlcbiAgKTtcbiAgY29uc3QgY3VycmVudExvY2F0aW9uSWQgPVxuICAgIHR5cGVvZiBvYmouY3VycmVudExvY2F0aW9uSWQgPT09ICdzdHJpbmcnICYmIG9iai5jdXJyZW50TG9jYXRpb25JZC5sZW5ndGggPiAwXG4gICAgICA/IG9iai5jdXJyZW50TG9jYXRpb25JZFxuICAgICAgOiAnbG9uZ19pc2xhbmQnO1xuXG4gIHJldHVybiB7XG4gICAgc2NoZW1hVmVyc2lvbjogMSxcbiAgICBjdXJyZW50TG9jYXRpb25JZCxcbiAgICBjb2xsZWN0ZWRLZXlzLFxuICAgIHVubG9ja2VkUGhvdG9zLFxuICAgIHVubG9ja2VkTGVnZW5kczogQm9vbGVhbihvYmoudW5sb2NrZWRMZWdlbmRzKSB8fCBjb2xsZWN0ZWRLZXlzLmxlbmd0aCA+PSAxMCxcbiAgICBnYXRlc09wZW5lZDogQm9vbGVhbihvYmouZ2F0ZXNPcGVuZWQpICYmIGNvbGxlY3RlZEtleXMubGVuZ3RoID49IDEwLFxuICAgIG11dGVkOiBCb29sZWFuKG9iai5tdXRlZCksXG4gIH07XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU2F2ZSgpOiBQcm9taXNlPFNhdmVTdGF0ZT4ge1xuICBjb25zdCBzdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHRpbWVvdXQgPSBuZXcgUHJvbWlzZTxudWxsPigocmVzb2x2ZSkgPT4gc2V0VGltZW91dCgoKSA9PiByZXNvbHZlKG51bGwpLCA2MDApKTtcbiAgICAgIGNvbnN0IHJhdyA9IGF3YWl0IFByb21pc2UucmFjZShbc3RvcmFnZS5nZXQoU0FWRV9LRVksIG51bGwpLCB0aW1lb3V0XSk7XG4gICAgICByZXR1cm4gc2FuaXRpemVTYXZlKHJhdyk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gc3RydWN0dXJlZENsb25lKERFRkFVTFRfU0FWRSk7XG4gICAgfVxuICB9XG4gIHJldHVybiBzYW5pdGl6ZVNhdmUocmVhZEZhbGxiYWNrKFNBVkVfS0VZLCBudWxsKSk7XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBwZXJzaXN0U2F2ZShzdGF0ZTogU2F2ZVN0YXRlKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IGNsZWFuID0gc2FuaXRpemVTYXZlKHN0YXRlKTtcbiAgY29uc3Qgc3RvcmFnZSA9IHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBzdG9yYWdlLnNldChTQVZFX0tFWSwgY2xlYW4pO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCBiYWNrIHNhZmVseVxuICAgIH1cbiAgfVxuICB3cml0ZUZhbGxiYWNrKFNBVkVfS0VZLCBjbGVhbik7XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBjbGVhclNhdmUoKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2UpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgc3RvcmFnZS5kZWxldGUoU0FWRV9LRVkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlXG4gICAgfVxuICB9XG4gIG1lbW9yeUZhbGxiYWNrLmRlbGV0ZShTQVZFX0tFWSk7XG4gIHRyeSB7XG4gICAgd2luZG93LmxvY2FsU3RvcmFnZS5yZW1vdmVJdGVtKFNBVkVfS0VZKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoZ2V0U3RhdGU6ICgpID0+IFNhdmVTdGF0ZSk6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShcbiAgICAgICgpID0+ICh7XG4gICAgICAgIFtTQVZFX0tFWV06IHNhbml0aXplU2F2ZShnZXRTdGF0ZSgpKSxcbiAgICAgIH0pLFxuICAgICAgeyBpbnRlcnZhbE1zOiAxMDAwMCB9XG4gICAgKTtcbiAgfVxuICByZXR1cm4gKCkgPT4ge307XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBoaWRlVG91Y2hHYW1lcGFkKCk6IHZvaWQge1xuICB0cnkge1xuICAgIHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhudWxsKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIHdoZW4gZ2FtZXBhZCBTREsgaXNuJ3QgbG9hZGVkXG4gIH1cbn1cbiIsICJpbXBvcnQgeyBDSVRJRVMsIFNUQVJUX0xPQ0FUSU9OIH0gZnJvbSAnLi9kYXRhL2NpdGllcyc7XG5pbXBvcnQgeyBwZXJzaXN0U2F2ZSwgcmVnaXN0ZXJBdXRvU2F2ZSB9IGZyb20gJy4vcGxhdGZvcm0nO1xuaW1wb3J0IHsgQ2l0eUlkLCBHYW1lU2NyZWVuU3RhdGUsIFNhdmVTdGF0ZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5jbGFzcyBHYW1lU3RhdGVTdG9yZSB7XG4gIHB1YmxpYyBzYXZlOiBTYXZlU3RhdGUgPSB7XG4gICAgc2NoZW1hVmVyc2lvbjogMSxcbiAgICBjdXJyZW50TG9jYXRpb25JZDogU1RBUlRfTE9DQVRJT04uaWQsXG4gICAgY29sbGVjdGVkS2V5czogW10sXG4gICAgdW5sb2NrZWRQaG90b3M6IFtdLFxuICAgIHVubG9ja2VkTGVnZW5kczogZmFsc2UsXG4gICAgZ2F0ZXNPcGVuZWQ6IGZhbHNlLFxuICAgIG11dGVkOiBmYWxzZSxcbiAgfTtcblxuICBwdWJsaWMgdGl0bGVEaXNtaXNzZWQgPSBmYWxzZTtcbiAgcHVibGljIHNjcmFwYm9va09wZW4gPSBmYWxzZTtcbiAgcHVibGljIHNjcmVlbjogR2FtZVNjcmVlblN0YXRlID0gJ3RpdGxlJztcbiAgcHVibGljIHNjZW5lTmFtZSA9ICdCb290U2NlbmUnO1xuICBwdWJsaWMgY3VycmVudENpdHlJZDogQ2l0eUlkIHwgbnVsbCA9IG51bGw7XG4gIHB1YmxpYyBhY3RpdmVTZWFyY2hJdGVtOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHVibGljIGZvdW5kSXRlbXM6IHN0cmluZ1tdID0gW107XG4gIHB1YmxpYyBwZW5hbHR5QWN0aXZlID0gZmFsc2U7XG4gIHB1YmxpYyBpbnNlcnRlZExvY2tzOiBDaXR5SWRbXSA9IFtdO1xuICBwdWJsaWMgYWN0aXZlU29uZ0lkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHVibGljIGFjdGl2ZUd1YXJkaWFuczogQ2l0eUlkW10gPSBDSVRJRVMubWFwKChjKSA9PiBjLmlkKTtcbiAgcHJpdmF0ZSBhdXRvU2F2ZVJlZ2lzdGVyZWQgPSBmYWxzZTtcblxuICBwdWJsaWMgaHlkcmF0ZShsb2FkZWQ6IFNhdmVTdGF0ZSk6IHZvaWQge1xuICAgIHRoaXMuc2F2ZSA9IGxvYWRlZDtcbiAgICBpZiAoIXRoaXMuYXV0b1NhdmVSZWdpc3RlcmVkKSB7XG4gICAgICB0aGlzLmF1dG9TYXZlUmVnaXN0ZXJlZCA9IHRydWU7XG4gICAgICByZWdpc3RlckF1dG9TYXZlKCgpID0+IHRoaXMuc2F2ZSk7XG4gICAgfVxuICAgIHRoaXMuc3luY1dpbmRvd0dhbWUoKTtcbiAgfVxuXG4gIHB1YmxpYyBhZGRLZXkoY2l0eUlkOiBDaXR5SWQpOiBib29sZWFuIHtcbiAgICBjb25zdCBpc05ld1Bob3RvID0gIXRoaXMuc2F2ZS51bmxvY2tlZFBob3Rvcy5pbmNsdWRlcyhjaXR5SWQpO1xuICAgIGlmICghdGhpcy5zYXZlLmNvbGxlY3RlZEtleXMuaW5jbHVkZXMoY2l0eUlkKSkge1xuICAgICAgdGhpcy5zYXZlLmNvbGxlY3RlZEtleXMgPSBbLi4udGhpcy5zYXZlLmNvbGxlY3RlZEtleXMsIGNpdHlJZF07XG4gICAgfVxuICAgIGlmIChpc05ld1Bob3RvKSB7XG4gICAgICB0aGlzLnNhdmUudW5sb2NrZWRQaG90b3MgPSBbLi4udGhpcy5zYXZlLnVubG9ja2VkUGhvdG9zLCBjaXR5SWRdO1xuICAgIH1cbiAgICBpZiAodGhpcy5zYXZlLmNvbGxlY3RlZEtleXMubGVuZ3RoID49IDEwKSB7XG4gICAgICB0aGlzLnNhdmUudW5sb2NrZWRMZWdlbmRzID0gdHJ1ZTtcbiAgICB9XG4gICAgdm9pZCBwZXJzaXN0U2F2ZSh0aGlzLnNhdmUpO1xuICAgIHRoaXMuc3luY1dpbmRvd0dhbWUoKTtcbiAgICByZXR1cm4gaXNOZXdQaG90bztcbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tQaG90byhjaXR5SWQ6IENpdHlJZCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNhdmUudW5sb2NrZWRQaG90b3MuaW5jbHVkZXMoY2l0eUlkKSkge1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0aGlzLnNhdmUudW5sb2NrZWRQaG90b3MgPSBbLi4udGhpcy5zYXZlLnVubG9ja2VkUGhvdG9zLCBjaXR5SWRdO1xuICAgIHZvaWQgcGVyc2lzdFNhdmUodGhpcy5zYXZlKTtcbiAgICB0aGlzLnN5bmNXaW5kb3dHYW1lKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgc2V0U2NyYXBib29rT3BlbihvcGVuOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5zY3JhcGJvb2tPcGVuID0gb3BlbjtcbiAgICB0aGlzLnN5bmNXaW5kb3dHYW1lKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0TG9jYXRpb24obG9jYXRpb25JZDogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5zYXZlLmN1cnJlbnRMb2NhdGlvbklkID0gbG9jYXRpb25JZDtcbiAgICB2b2lkIHBlcnNpc3RTYXZlKHRoaXMuc2F2ZSk7XG4gICAgdGhpcy5zeW5jV2luZG93R2FtZSgpO1xuICB9XG5cbiAgcHVibGljIG1hcmtHYXRlc09wZW5lZCgpOiB2b2lkIHtcbiAgICB0aGlzLnNhdmUuZ2F0ZXNPcGVuZWQgPSB0cnVlO1xuICAgIHZvaWQgcGVyc2lzdFNhdmUodGhpcy5zYXZlKTtcbiAgICB0aGlzLnN5bmNXaW5kb3dHYW1lKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnNhdmUubXV0ZWQgPSBtdXRlZDtcbiAgICB2b2lkIHBlcnNpc3RTYXZlKHRoaXMuc2F2ZSk7XG4gICAgdGhpcy5zeW5jV2luZG93R2FtZSgpO1xuICB9XG5cbiAgcHVibGljIHJlc2V0UHJvZ3Jlc3MoKTogdm9pZCB7XG4gICAgdGhpcy5zYXZlID0ge1xuICAgICAgc2NoZW1hVmVyc2lvbjogMSxcbiAgICAgIGN1cnJlbnRMb2NhdGlvbklkOiBTVEFSVF9MT0NBVElPTi5pZCxcbiAgICAgIGNvbGxlY3RlZEtleXM6IFtdLFxuICAgICAgdW5sb2NrZWRQaG90b3M6IFtdLFxuICAgICAgdW5sb2NrZWRMZWdlbmRzOiBmYWxzZSxcbiAgICAgIGdhdGVzT3BlbmVkOiBmYWxzZSxcbiAgICAgIG11dGVkOiB0aGlzLnNhdmUubXV0ZWQsXG4gICAgfTtcbiAgICB0aGlzLnNjcmFwYm9va09wZW4gPSBmYWxzZTtcbiAgICB0aGlzLmluc2VydGVkTG9ja3MgPSBbXTtcbiAgICB0aGlzLmZvdW5kSXRlbXMgPSBbXTtcbiAgICB0aGlzLmFjdGl2ZVNlYXJjaEl0ZW0gPSBudWxsO1xuICAgIHRoaXMuY3VycmVudENpdHlJZCA9IG51bGw7XG4gICAgdm9pZCBwZXJzaXN0U2F2ZSh0aGlzLnNhdmUpO1xuICAgIHRoaXMuc3luY1dpbmRvd0dhbWUoKTtcbiAgfVxuXG4gIHB1YmxpYyBzeW5jV2luZG93R2FtZSgpOiB2b2lkIHtcbiAgICBpZiAoIXdpbmRvdy5nYW1lKSByZXR1cm47XG4gICAgd2luZG93LmdhbWUuc3RhdGUgPSB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgc2NlbmVOYW1lOiB0aGlzLnNjZW5lTmFtZSxcbiAgICAgIHNjb3JlOiB0aGlzLnNhdmUuY29sbGVjdGVkS2V5cy5sZW5ndGggKiAxMDAgKyAodGhpcy5zYXZlLmdhdGVzT3BlbmVkID8gNTAwIDogMCksXG4gICAgICBjb2xsZWN0ZWRLZXlzOiBbLi4udGhpcy5zYXZlLmNvbGxlY3RlZEtleXNdLFxuICAgICAgdW5sb2NrZWRQaG90b3M6IFsuLi50aGlzLnNhdmUudW5sb2NrZWRQaG90b3NdLFxuICAgICAgc2NyYXBib29rT3BlbjogdGhpcy5zY3JhcGJvb2tPcGVuLFxuICAgICAgY3VycmVudENpdHlJZDogdGhpcy5jdXJyZW50Q2l0eUlkLFxuICAgICAgY3VycmVudExvY2F0aW9uSWQ6IHRoaXMuc2F2ZS5jdXJyZW50TG9jYXRpb25JZCxcbiAgICAgIHVubG9ja2VkTGVnZW5kczogdGhpcy5zYXZlLnVubG9ja2VkTGVnZW5kcyxcbiAgICAgIGdhdGVzT3BlbmVkOiB0aGlzLnNhdmUuZ2F0ZXNPcGVuZWQsXG4gICAgICBhY3RpdmVTZWFyY2hJdGVtOiB0aGlzLmFjdGl2ZVNlYXJjaEl0ZW0sXG4gICAgICBmb3VuZEl0ZW1zOiBbLi4udGhpcy5mb3VuZEl0ZW1zXSxcbiAgICAgIHBlbmFsdHlBY3RpdmU6IHRoaXMucGVuYWx0eUFjdGl2ZSxcbiAgICAgIGluc2VydGVkTG9ja3M6IFsuLi50aGlzLmluc2VydGVkTG9ja3NdLFxuICAgICAgYWN0aXZlU29uZ0lkOiB0aGlzLmFjdGl2ZVNvbmdJZCxcbiAgICAgIGFjdGl2ZUd1YXJkaWFuczogWy4uLnRoaXMuYWN0aXZlR3VhcmRpYW5zXSxcbiAgICB9O1xuICB9XG59XG5cbmV4cG9ydCBjb25zdCBnYW1lU3RvcmUgPSBuZXcgR2FtZVN0YXRlU3RvcmUoKTtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBzb3VuZCB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB7IGdhbWVTdG9yZSB9IGZyb20gJy4uL2dhbWVTdGF0ZSc7XG5pbXBvcnQgeyBoaWRlVG91Y2hHYW1lcGFkLCBsb2FkU2F2ZSB9IGZyb20gJy4uL3BsYXRmb3JtJztcbmltcG9ydCB7IGRyYXdSb3VuZGVkQm94IH0gZnJvbSAnLi4vdWkva2F3YWlpVWknO1xuXG5leHBvcnQgY2xhc3MgQm9vdFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSByZWFkeVRvVHJhbnNpdGlvbiA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnQm9vdFNjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIGNvbnN0IHsgd2lkdGgsIGhlaWdodCB9ID0gdGhpcy5zY2FsZTtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zZXRCYWNrZ3JvdW5kQ29sb3IoJyM3Y2UyZWInKTtcblxuICAgIGNvbnN0IHBhbmVsVyA9IE1hdGgubWluKDQ2MCwgd2lkdGggLSA0OCk7XG4gICAgY29uc3QgcGFuZWxIID0gMTIwO1xuICAgIGNvbnN0IHB4ID0gd2lkdGggLyAyIC0gcGFuZWxXIC8gMjtcbiAgICBjb25zdCBweSA9IGhlaWdodCAvIDIgLSBwYW5lbEggLyAyO1xuXG4gICAgY29uc3QgcGFuZWwgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIGRyYXdSb3VuZGVkQm94KHBhbmVsLCBweCwgcHksIHBhbmVsVywgcGFuZWxILCAyNCwgMHhmZmY4ZmIsIDAuOTYsIDB4ZmY3ZWI2LCA0KTtcblxuICAgIHRoaXMuYWRkXG4gICAgICAudGV4dCh3aWR0aCAvIDIsIHB5ICsgMzQsIFwiTG9hZGluZyBFbGxpZSdzIEFkdmVudHVyZS4uLlwiLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIFZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcyNHB4JyxcbiAgICAgICAgY29sb3I6ICcjOWQxNzRkJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICBjb25zdCBiYXJCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgY29uc3QgYmFyVyA9IHBhbmVsVyAtIDU2O1xuICAgIGNvbnN0IGJhclggPSB3aWR0aCAvIDIgLSBiYXJXIC8gMjtcbiAgICBjb25zdCBiYXJZID0gcHkgKyA2ODtcbiAgICBkcmF3Um91bmRlZEJveChiYXJCZywgYmFyWCwgYmFyWSwgYmFyVywgMjIsIDExLCAweGZkZTJlZiwgMSwgMHhmOWE4ZDQsIDIpO1xuXG4gICAgY29uc3QgYmFyRmlsbCA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy5sb2FkLm9uKCdwcm9ncmVzcycsICh2YWw6IG51bWJlcikgPT4ge1xuICAgICAgYmFyRmlsbC5jbGVhcigpO1xuICAgICAgY29uc3QgZmlsbFcgPSBNYXRoLm1heCgxNiwgYmFyVyAqIHZhbCk7XG4gICAgICBkcmF3Um91bmRlZEJveChiYXJGaWxsLCBiYXJYLCBiYXJZLCBmaWxsVywgMjIsIDExLCAweGZmNWNhOCwgMSk7XG4gICAgfSk7XG5cbiAgICAvLyBDb3JlIGJhY2tncm91bmRzICYgc3ByaXRlcyBmb3IgaW5zdGFudCBUaXRsZSAmIFdvcmxkIE1hcCBsYXVuY2hcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3dvcmxkX21hcCcsICdhc3NldHMvYmFja2dyb3VuZHMvd29ybGRfbWFwLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZWxsaWUnLCAnYXNzZXRzL3Nwcml0ZXMvZWxsaWUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdhaXJwbGFuZScsICdhc3NldHMvc3ByaXRlcy9haXJwbGFuZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2Nsb3VkJywgJ2Fzc2V0cy9zcHJpdGVzL2Nsb3VkLnBuZycpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICBoaWRlVG91Y2hHYW1lcGFkKCk7XG4gICAgZ2FtZVN0b3JlLnNjZW5lTmFtZSA9ICdCb290U2NlbmUnO1xuICAgIGdhbWVTdG9yZS5zY3JlZW4gPSBnYW1lU3RvcmUudGl0bGVEaXNtaXNzZWQgPyAncGxheWluZycgOiAndGl0bGUnO1xuICAgIGdhbWVTdG9yZS5zeW5jV2luZG93R2FtZSgpO1xuXG4gICAgdm9pZCB0aGlzLmZpbmlzaEJvb3QoKTtcbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgZmluaXNoQm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgUHJvbWlzZS5yYWNlKFtcbiAgICAgICAgZG9jdW1lbnQuZm9udHMucmVhZHksXG4gICAgICAgIG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiBzZXRUaW1lb3V0KHJlc29sdmUsIDYwMCkpLFxuICAgICAgXSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBQcm9jZWVkIGNsZWFubHkgZXZlbiBpZiBmb250cyBBUEkgcmVqZWN0c1xuICAgIH1cblxuICAgIGNvbnN0IGxvYWRlZCA9IGF3YWl0IGxvYWRTYXZlKCk7XG4gICAgZ2FtZVN0b3JlLmh5ZHJhdGUobG9hZGVkKTtcbiAgICBzb3VuZC5zZXRNdXRlZChsb2FkZWQubXV0ZWQpO1xuXG4gICAgaWYgKCF0aGlzLnJlYWR5VG9UcmFuc2l0aW9uICYmIHRoaXMuc2NlbmUuaXNBY3RpdmUoJ0Jvb3RTY2VuZScpKSB7XG4gICAgICB0aGlzLnJlYWR5VG9UcmFuc2l0aW9uID0gdHJ1ZTtcbiAgICAgIHRoaXMuc2NlbmUuc3RhcnQoJ1dvcmxkTWFwU2NlbmUnKTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBDaG9pclNvbmdEZWYsIENpdHlJZCB9IGZyb20gJy4uL3R5cGVzJztcblxuLy8gTUlESSBub3RlIGhlbHBlcnMgZm9yIGNsZWFuIGhhcm1vbnkgd3JpdGluZ1xuY29uc3QgQzMgPSA0OCwgRDMgPSA1MCwgRWIzID0gNTEsIEUzID0gNTIsIEYzID0gNTMsIEczID0gNTUsIEFiMyA9IDU2LCBBMyA9IDU3LCBCYjMgPSA1OCwgQjMgPSA1OTtcbmNvbnN0IEM0ID0gNjAsIEQ0ID0gNjIsIEViNCA9IDYzLCBFNCA9IDY0LCBGNCA9IDY1LCBGczQgPSA2NiwgRzQgPSA2NywgQWI0ID0gNjgsIEE0ID0gNjksIEJiNCA9IDcwLCBCNCA9IDcxO1xuY29uc3QgQzUgPSA3MiwgRDUgPSA3NCwgRWI1ID0gNzUsIEU1ID0gNzYsIEY1ID0gNzcsIEZzNSA9IDc4LCBHNSA9IDc5LCBBYjUgPSA4MCwgQTUgPSA4MSwgQmI1ID0gODIsIEI1ID0gODM7XG5jb25zdCBDNiA9IDg0LCBENiA9IDg2LCBFNiA9IDg4O1xuXG50eXBlIEV2ZW50TGlzdCA9IEFycmF5PFtudW1iZXIsIG51bWJlciwgbnVtYmVyXT47XG5cbmZ1bmN0aW9uIG1ha2VBcnAoY2hvcmRzOiBudW1iZXJbXVtdLCBzdGVwc1BlckJhciA9IDE2KTogRXZlbnRMaXN0IHtcbiAgY29uc3Qgb3V0OiBFdmVudExpc3QgPSBbXTtcbiAgY2hvcmRzLmZvckVhY2goKGNob3JkLCBiYXIpID0+IHtcbiAgICBjb25zdCBiYXNlID0gYmFyICogc3RlcHNQZXJCYXI7XG4gICAgZm9yIChsZXQgcyA9IDA7IHMgPCBzdGVwc1BlckJhcjsgcyArPSAyKSB7XG4gICAgICBvdXQucHVzaChbYmFzZSArIHMsIGNob3JkWyhzIC8gMikgJSBjaG9yZC5sZW5ndGhdLCAyXSk7XG4gICAgfVxuICB9KTtcbiAgcmV0dXJuIG91dDtcbn1cblxuZnVuY3Rpb24gbWFrZUJhc3Mocm9vdHM6IG51bWJlcltdLCBzdGVwc1BlckJhciA9IDE2KTogRXZlbnRMaXN0IHtcbiAgY29uc3Qgb3V0OiBFdmVudExpc3QgPSBbXTtcbiAgcm9vdHMuZm9yRWFjaCgocm9vdCwgYmFyKSA9PiB7XG4gICAgY29uc3QgYmFzZSA9IGJhciAqIHN0ZXBzUGVyQmFyO1xuICAgIG91dC5wdXNoKFtiYXNlLCByb290LCAzXSk7XG4gICAgb3V0LnB1c2goW2Jhc2UgKyA0LCByb290ICsgNywgMl0pO1xuICAgIG91dC5wdXNoKFtiYXNlICsgOCwgcm9vdCwgM10pO1xuICAgIG91dC5wdXNoKFtiYXNlICsgMTIsIHJvb3QgKyA3LCAyXSk7XG4gIH0pO1xuICByZXR1cm4gb3V0O1xufVxuXG5mdW5jdGlvbiBtYWtlUGFkKGNob3JkczogbnVtYmVyW11bXSwgc3RlcHNQZXJCYXIgPSAxNik6IEV2ZW50TGlzdCB7XG4gIGNvbnN0IG91dDogRXZlbnRMaXN0ID0gW107XG4gIGNob3Jkcy5mb3JFYWNoKChjaG9yZCwgYmFyKSA9PiB7XG4gICAgY29uc3QgYmFzZSA9IGJhciAqIHN0ZXBzUGVyQmFyO1xuICAgIGNob3JkLmZvckVhY2goKG4pID0+IG91dC5wdXNoKFtiYXNlLCBuLCBzdGVwc1BlckJhciAtIDFdKSk7XG4gIH0pO1xuICByZXR1cm4gb3V0O1xufVxuXG5mdW5jdGlvbiBtYWtlTWFyaW1iYShjaG9yZHM6IG51bWJlcltdW10sIHN0ZXBzUGVyQmFyID0gMTYpOiBFdmVudExpc3Qge1xuICBjb25zdCBvdXQ6IEV2ZW50TGlzdCA9IFtdO1xuICBjaG9yZHMuZm9yRWFjaCgoY2hvcmQsIGJhcikgPT4ge1xuICAgIGNvbnN0IGJhc2UgPSBiYXIgKiBzdGVwc1BlckJhcjtcbiAgICBbMCwgMywgNiwgOCwgMTEsIDE0XS5mb3JFYWNoKChvZmYsIGlkeCkgPT4ge1xuICAgICAgaWYgKG9mZiA8IHN0ZXBzUGVyQmFyKSB7XG4gICAgICAgIG91dC5wdXNoKFtiYXNlICsgb2ZmLCBjaG9yZFtpZHggJSBjaG9yZC5sZW5ndGhdLCAyXSk7XG4gICAgICB9XG4gICAgfSk7XG4gIH0pO1xuICByZXR1cm4gb3V0O1xufVxuXG5mdW5jdGlvbiBtYWtlQmVsbFNwYXJrbGUodG9wTm90ZXM6IG51bWJlcltdLCBzdGVwc1BlckJhciA9IDE2KTogRXZlbnRMaXN0IHtcbiAgY29uc3Qgb3V0OiBFdmVudExpc3QgPSBbXTtcbiAgdG9wTm90ZXMuZm9yRWFjaCgobiwgYmFyKSA9PiB7XG4gICAgY29uc3QgYmFzZSA9IGJhciAqIHN0ZXBzUGVyQmFyO1xuICAgIG91dC5wdXNoKFtiYXNlICsgMiwgbiwgMl0pO1xuICAgIG91dC5wdXNoKFtiYXNlICsgNiwgbiArIDQsIDJdKTtcbiAgICBvdXQucHVzaChbYmFzZSArIDEwLCBuICsgNywgMl0pO1xuICAgIG91dC5wdXNoKFtiYXNlICsgMTQsIG4gKyAxMiwgMl0pO1xuICB9KTtcbiAgcmV0dXJuIG91dDtcbn1cblxuZXhwb3J0IGNvbnN0IENIT0lSX1NPTkdTOiBDaG9pclNvbmdEZWZbXSA9IFtcbiAge1xuICAgIGlkOiAnc3RhcmxpZ2h0X2V4cGVkaXRpb24nLFxuICAgIHRpdGxlOiAnU3RhcmxpZ2h0IEV4cGVkaXRpb24nLFxuICAgIHN1YnRpdGxlOiAnVXBiZWF0IEFkdmVudHVyZSBNYXJjaCcsXG4gICAgYnBtOiAxMTYsXG4gICAgYmVhdHNQZXJCYXI6IDQsXG4gICAgYmFyczogNCxcbiAgICBjb2xvckhleDogJyNmNDcyYjYnLFxuICAgIHBhcnRzOiB7XG4gICAgICAvLyBDIC0gRyAtIEFtIC0gRiBwcm9ncmVzc2lvbiAoMTYgc3RlcHMvYmFyID0gNjQgc3RlcHMpXG4gICAgICBtYWNodXBpY2NodTogWyAvLyBMZWFkIFBhbmZsdXRlIG1lbG9keVxuICAgICAgICBbMCwgRTUsIDNdLCBbNCwgRzUsIDNdLCBbOCwgQzYsIDRdLCBbMTIsIEc1LCAzXSxcbiAgICAgICAgWzE2LCBCNSwgM10sIFsyMCwgRzUsIDNdLCBbMjQsIEQ1LCA2XSxcbiAgICAgICAgWzMyLCBFNSwgM10sIFszNiwgQTUsIDNdLCBbNDAsIEM2LCA0XSwgWzQ0LCBBNSwgM10sXG4gICAgICAgIFs0OCwgQTUsIDNdLCBbNTIsIEY1LCAzXSwgWzU2LCBHNSwgNl0sXG4gICAgICBdLFxuICAgICAgc2NvdGxhbmQ6IFsgLy8gT2NhcmluYSBjb3VudGVybWVsb2R5XG4gICAgICAgIFsyLCBHNSwgMl0sIFs2LCBFNSwgMl0sIFsxMCwgRTUsIDRdLFxuICAgICAgICBbMTgsIEQ1LCAyXSwgWzIyLCBCNCwgMl0sIFsyNiwgRzUsIDRdLFxuICAgICAgICBbMzQsIEM1LCAyXSwgWzM4LCBFNSwgMl0sIFs0MiwgQTUsIDRdLFxuICAgICAgICBbNTAsIEM1LCAyXSwgWzU0LCBBNCwgMl0sIFs1OCwgRDUsIDRdLFxuICAgICAgXSxcbiAgICAgIGdyZWVubGFuZDogbWFrZUJlbGxTcGFya2xlKFtDNSwgRzQsIEE0LCBGNF0pLFxuICAgICAgY2FuYWRhOiBtYWtlTWFyaW1iYShbW0M0LCBFNCwgRzRdLCBbRzQsIEI0LCBENV0sIFtBNCwgQzUsIEU1XSwgW0Y0LCBBNCwgQzVdXSksXG4gICAgICBhdGxhbnRpczogbWFrZUFycChbW0M0LCBFNCwgRzQsIEM1XSwgW0czLCBCMywgRDQsIEc0XSwgW0EzLCBDNCwgRTQsIEE0XSwgW0YzLCBBMywgQzQsIEY0XV0pLFxuICAgICAgdHVya2V5OiBtYWtlQmFzcyhbQzMsIEczLCBBMywgRjNdKSxcbiAgICAgIG5vcnRoYW1lcmljYTogWyAvLyBXYXJtIHdvb2RsYW5kIGhvcm4gaGFybW9ueVxuICAgICAgICBbMCwgQzQsIDhdLCBbOCwgRzQsIDZdLFxuICAgICAgICBbMTYsIEIzLCA4XSwgWzI0LCBENCwgNl0sXG4gICAgICAgIFszMiwgQzQsIDhdLCBbNDAsIEU0LCA2XSxcbiAgICAgICAgWzQ4LCBBMywgOF0sIFs1NiwgQzQsIDZdLFxuICAgICAgXSxcbiAgICAgIGNoaW5hOiBbIC8vIEd1emhlbmcgcGVudGF0b25pYyBmbG91cmlzaFxuICAgICAgICBbMCwgRzUsIDFdLCBbMSwgQTUsIDFdLCBbMiwgQzYsIDJdLCBbMTIsIEU1LCAyXSwgWzE0LCBHNSwgMl0sXG4gICAgICAgIFsxNiwgRDUsIDFdLCBbMTcsIEU1LCAxXSwgWzE4LCBHNSwgMl0sIFsyOCwgQjQsIDJdLCBbMzAsIEQ1LCAyXSxcbiAgICAgICAgWzMyLCBFNSwgMV0sIFszMywgRzUsIDFdLCBbMzQsIEE1LCAyXSwgWzQ0LCBDNSwgMl0sIFs0NiwgRTUsIDJdLFxuICAgICAgICBbNDgsIEM1LCAxXSwgWzQ5LCBENSwgMV0sIFs1MCwgRjUsIDJdLCBbNjAsIEE0LCAyXSwgWzYyLCBDNSwgMl0sXG4gICAgICBdLFxuICAgICAgYWZyaWNhOiBtYWtlUGFkKFtbRTQsIEc0XSwgW0Q0LCBHNF0sIFtFNCwgQTRdLCBbRjQsIEE0XV0pLFxuICAgICAgYW1hem9uOiBtYWtlQXJwKFtbRzQsIEM1LCBFNSwgRzVdLCBbRDQsIEc0LCBCNCwgRDVdLCBbRTQsIEE0LCBDNSwgRTVdLCBbQzQsIEY0LCBBNCwgQzVdXSksXG4gICAgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnbGFudGVybnNfY29yYWxfc2VhJyxcbiAgICB0aXRsZTogJ0xhbnRlcm5zIE92ZXIgQ29yYWwgU2VhJyxcbiAgICBzdWJ0aXRsZTogJ0RyZWFteSAzLzQgV2FsdHonLFxuICAgIGJwbTogMTAwLFxuICAgIGJlYXRzUGVyQmFyOiAzLFxuICAgIGJhcnM6IDQsXG4gICAgY29sb3JIZXg6ICcjMzhiZGY4JyxcbiAgICAvLyAxMiBzdGVwcyBwZXIgYmFyICg0IGJhcnMgPSA0OCBzdGVwcykgaW4gRiBtYWpvcjogRiAtIERtIC0gQmIgLSBDXG4gICAgcGFydHM6IHtcbiAgICAgIG1hY2h1cGljY2h1OiBbXG4gICAgICAgIFswLCBBNSwgNF0sIFs0LCBGNSwgNF0sIFs4LCBDNSwgM10sXG4gICAgICAgIFsxMiwgQTUsIDRdLCBbMTYsIEY1LCA0XSwgWzIwLCBENSwgM10sXG4gICAgICAgIFsyNCwgQmI1LCA0XSwgWzI4LCBHNSwgNF0sIFszMiwgRDUsIDNdLFxuICAgICAgICBbMzYsIEc1LCA0XSwgWzQwLCBFNSwgNF0sIFs0NCwgQzUsIDNdLFxuICAgICAgXSxcbiAgICAgIHNjb3RsYW5kOiBbXG4gICAgICAgIFsyLCBDNSwgMl0sIFs2LCBBNCwgMl0sIFsxMCwgRjUsIDJdLFxuICAgICAgICBbMTQsIEQ1LCAyXSwgWzE4LCBBNCwgMl0sIFsyMiwgRjUsIDJdLFxuICAgICAgICBbMjYsIEY1LCAyXSwgWzMwLCBENSwgMl0sIFszNCwgQmI0LCAyXSxcbiAgICAgICAgWzM4LCBFNSwgMl0sIFs0MiwgQzUsIDJdLCBbNDYsIEc0LCAyXSxcbiAgICAgIF0sXG4gICAgICBncmVlbmxhbmQ6IFtcbiAgICAgICAgWzAsIEY1LCAyXSwgWzQsIEE1LCAyXSwgWzgsIEM2LCAyXSxcbiAgICAgICAgWzEyLCBENSwgMl0sIFsxNiwgRjUsIDJdLCBbMjAsIEE1LCAyXSxcbiAgICAgICAgWzI0LCBCYjQsIDJdLCBbMjgsIEQ1LCAyXSwgWzMyLCBGNSwgMl0sXG4gICAgICAgIFszNiwgQzUsIDJdLCBbNDAsIEU1LCAyXSwgWzQ0LCBHNSwgMl0sXG4gICAgICBdLFxuICAgICAgY2FuYWRhOiBtYWtlTWFyaW1iYShbW0Y0LCBBNCwgQzVdLCBbRDQsIEY0LCBBNF0sIFtCYjQsIEQ1LCBGNV0sIFtDNCwgRTQsIEc0XV0sIDEyKSxcbiAgICAgIGF0bGFudGlzOiBtYWtlQXJwKFtbRjQsIEE0LCBDNSwgRjVdLCBbRDQsIEY0LCBBNCwgRDVdLCBbQmIzLCBENCwgRjQsIEJiNF0sIFtDNCwgRTQsIEc0LCBDNV1dLCAxMiksXG4gICAgICB0dXJrZXk6IFtcbiAgICAgICAgWzAsIEYzLCA0XSwgWzQsIEM0LCAyXSwgWzgsIEEzLCAyXSxcbiAgICAgICAgWzEyLCBEMywgNF0sIFsxNiwgQTMsIDJdLCBbMjAsIEYzLCAyXSxcbiAgICAgICAgWzI0LCBCYjMsIDRdLCBbMjgsIEY0LCAyXSwgWzMyLCBENCwgMl0sXG4gICAgICAgIFszNiwgQzMsIDRdLCBbNDAsIEczLCAyXSwgWzQ0LCBFMywgMl0sXG4gICAgICBdLFxuICAgICAgbm9ydGhhbWVyaWNhOiBbXG4gICAgICAgIFswLCBGNCwgMTBdLCBbMTIsIEQ0LCAxMF0sIFsyNCwgRDQsIDEwXSwgWzM2LCBFNCwgMTBdLFxuICAgICAgXSxcbiAgICAgIGNoaW5hOiBbXG4gICAgICAgIFswLCBDNSwgMl0sIFszLCBGNSwgMl0sIFs2LCBBNSwgMl0sIFs5LCBDNiwgMl0sXG4gICAgICAgIFsxMiwgQTQsIDJdLCBbMTUsIEQ1LCAyXSwgWzE4LCBGNSwgMl0sIFsyMSwgQTUsIDJdLFxuICAgICAgICBbMjQsIEQ1LCAyXSwgWzI3LCBGNSwgMl0sIFszMCwgQmI1LCAyXSwgWzMzLCBGNSwgMl0sXG4gICAgICAgIFszNiwgRTUsIDJdLCBbMzksIEc1LCAyXSwgWzQyLCBDNiwgMl0sIFs0NSwgRzUsIDJdLFxuICAgICAgXSxcbiAgICAgIGFmcmljYTogbWFrZVBhZChbW0E0LCBDNV0sIFtGNCwgQTRdLCBbRjQsIEJiNF0sIFtHNCwgQzVdXSwgMTIpLFxuICAgICAgYW1hem9uOiBtYWtlQXJwKFtbQzUsIEY1LCBBNV0sIFtBNCwgRDUsIEY1XSwgW0Y0LCBCYjQsIEQ1XSwgW0c0LCBDNSwgRTVdXSwgMTIpLFxuICAgIH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3N1bW1pdF9yYWluYm93X2JlbGxzJyxcbiAgICB0aXRsZTogJ1N1bW1pdCBvZiBSYWluYm93IEJlbGxzJyxcbiAgICBzdWJ0aXRsZTogJ1NwYXJrbGluZyBGZXN0aXZhbCBEYW5jZScsXG4gICAgYnBtOiAxMjQsXG4gICAgYmVhdHNQZXJCYXI6IDQsXG4gICAgYmFyczogNCxcbiAgICBjb2xvckhleDogJyNmYmJmMjQnLFxuICAgIC8vIEcgbWFqb3IgcGVudGF0b25pYyBib3VuY2U6IEcgLSBEIC0gRW0gLSBDXG4gICAgcGFydHM6IHtcbiAgICAgIG1hY2h1cGljY2h1OiBbXG4gICAgICAgIFswLCBENSwgMl0sIFsyLCBFNSwgMl0sIFs0LCBHNSwgNF0sIFs4LCBCNSwgM10sIFsxMiwgQTUsIDNdLFxuICAgICAgICBbMTYsIEZzNSwgM10sIFsyMCwgRDUsIDNdLCBbMjQsIEE1LCA2XSxcbiAgICAgICAgWzMyLCBHNSwgMl0sIFszNCwgQTUsIDJdLCBbMzYsIEI1LCA0XSwgWzQwLCBENiwgM10sIFs0NCwgQjUsIDNdLFxuICAgICAgICBbNDgsIEM2LCAzXSwgWzUyLCBHNSwgM10sIFs1NiwgRTUsIDZdLFxuICAgICAgXSxcbiAgICAgIHNjb3RsYW5kOiBbXG4gICAgICAgIFswLCBCNCwgM10sIFs0LCBENSwgM10sIFs4LCBHNSwgNF0sIFsxMiwgRnM1LCAzXSxcbiAgICAgICAgWzE2LCBENSwgM10sIFsyMCwgQTQsIDNdLCBbMjQsIEZzNSwgNl0sXG4gICAgICAgIFszMiwgRTUsIDNdLCBbMzYsIEc1LCAzXSwgWzQwLCBCNSwgNF0sIFs0NCwgRzUsIDNdLFxuICAgICAgICBbNDgsIEc1LCAzXSwgWzUyLCBFNSwgM10sIFs1NiwgQzUsIDZdLFxuICAgICAgXSxcbiAgICAgIGdyZWVubGFuZDogbWFrZUJlbGxTcGFya2xlKFtHNCwgRDQsIEU0LCBDNF0pLFxuICAgICAgY2FuYWRhOiBtYWtlTWFyaW1iYShbW0c0LCBCNCwgRDVdLCBbRDQsIEZzNCwgQTRdLCBbRTQsIEc0LCBCNF0sIFtDNCwgRTQsIEc0XV0pLFxuICAgICAgYXRsYW50aXM6IG1ha2VBcnAoW1tHNCwgQjQsIEQ1LCBHNV0sIFtENCwgRnM0LCBBNCwgRDVdLCBbRTQsIEc0LCBCNCwgRTVdLCBbQzQsIEU0LCBHNCwgQzVdXSksXG4gICAgICB0dXJrZXk6IG1ha2VCYXNzKFtHMywgRDMsIEUzLCBDM10pLFxuICAgICAgbm9ydGhhbWVyaWNhOiBbXG4gICAgICAgIFswLCBHNCwgN10sIFs4LCBENCwgN10sXG4gICAgICAgIFsxNiwgRnM0LCA3XSwgWzI0LCBBNCwgN10sXG4gICAgICAgIFszMiwgRzQsIDddLCBbNDAsIEI0LCA3XSxcbiAgICAgICAgWzQ4LCBFNCwgN10sIFs1NiwgRzQsIDddLFxuICAgICAgXSxcbiAgICAgIGNoaW5hOiBbXG4gICAgICAgIFswLCBHNSwgMV0sIFsyLCBCNSwgMV0sIFs0LCBENiwgMl0sIFs4LCBCNSwgMl0sIFsxMiwgRzUsIDJdLFxuICAgICAgICBbMTYsIEE1LCAxXSwgWzE4LCBGczUsIDFdLCBbMjAsIEQ1LCAyXSwgWzI0LCBBNSwgMl0sIFsyOCwgRnM1LCAyXSxcbiAgICAgICAgWzMyLCBFNSwgMV0sIFszNCwgRzUsIDFdLCBbMzYsIEI1LCAyXSwgWzQwLCBHNSwgMl0sIFs0NCwgRTUsIDJdLFxuICAgICAgICBbNDgsIEM1LCAxXSwgWzUwLCBFNSwgMV0sIFs1MiwgRzUsIDJdLCBbNTYsIEM2LCAyXSwgWzYwLCBHNSwgMl0sXG4gICAgICBdLFxuICAgICAgYWZyaWNhOiBtYWtlUGFkKFtbQjQsIEQ1XSwgW0E0LCBENV0sIFtCNCwgRTVdLCBbRzQsIEM1XV0pLFxuICAgICAgYW1hem9uOiBtYWtlQXJwKFtbRDUsIEc1LCBCNV0sIFtBNCwgRDUsIEZzNV0sIFtCNCwgRTUsIEc1XSwgW0c0LCBDNSwgRTVdXSksXG4gICAgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnbW9vbmxpdF9mb3Jlc3RfbHVsbGFieScsXG4gICAgdGl0bGU6ICdNb29ubGl0IEZvcmVzdCBMdWxsYWJ5JyxcbiAgICBzdWJ0aXRsZTogJ0NvenkgU3RhcnJ5IEhhcm1vbnknLFxuICAgIGJwbTogODgsXG4gICAgYmVhdHNQZXJCYXI6IDQsXG4gICAgYmFyczogNCxcbiAgICBjb2xvckhleDogJyNhODU1ZjcnLFxuICAgIC8vIEViIG1ham9yOiBFYiAtIENtIC0gQWIgLSBCYlxuICAgIHBhcnRzOiB7XG4gICAgICBtYWNodXBpY2NodTogW1xuICAgICAgICBbMCwgRzUsIDZdLCBbNiwgRWI1LCAyXSwgWzgsIEJiNSwgNl0sIFsxNCwgRzUsIDJdLFxuICAgICAgICBbMTYsIEViNSwgNl0sIFsyMiwgQzUsIDJdLCBbMjQsIEc1LCA2XSxcbiAgICAgICAgWzMyLCBBYjUsIDRdLCBbMzYsIEc1LCA0XSwgWzQwLCBGNSwgNF0sIFs0NCwgRWI1LCA0XSxcbiAgICAgICAgWzQ4LCBGNSwgNl0sIFs1NCwgRzUsIDJdLCBbNTYsIEJiNSwgNl0sXG4gICAgICBdLFxuICAgICAgc2NvdGxhbmQ6IFtcbiAgICAgICAgWzIsIEJiNCwgNF0sIFsxMCwgRzUsIDRdLFxuICAgICAgICBbMTgsIEc0LCA0XSwgWzI2LCBFYjUsIDRdLFxuICAgICAgICBbMzQsIEM1LCA0XSwgWzQyLCBBYjQsIDRdLFxuICAgICAgICBbNTAsIEQ1LCA0XSwgWzU4LCBGNSwgNF0sXG4gICAgICBdLFxuICAgICAgZ3JlZW5sYW5kOiBtYWtlQmVsbFNwYXJrbGUoW0ViNCwgQzQsIEFiMywgQmIzXSksXG4gICAgICBjYW5hZGE6IG1ha2VNYXJpbWJhKFtbRWI0LCBHNCwgQmI0XSwgW0M0LCBFYjQsIEc0XSwgW0FiNCwgQzUsIEViNV0sIFtCYjQsIEQ1LCBGNV1dKSxcbiAgICAgIGF0bGFudGlzOiBtYWtlQXJwKFtbRWI0LCBHNCwgQmI0LCBFYjVdLCBbQzQsIEViNCwgRzQsIEM1XSwgW0FiMywgQzQsIEViNCwgQWI0XSwgW0JiMywgRDQsIEY0LCBCYjRdXSksXG4gICAgICB0dXJrZXk6IG1ha2VCYXNzKFtFYjMsIEMzLCBBYjMsIEJiM10pLFxuICAgICAgbm9ydGhhbWVyaWNhOiBbXG4gICAgICAgIFswLCBFYjQsIDE0XSxcbiAgICAgICAgWzE2LCBDNCwgMTRdLFxuICAgICAgICBbMzIsIEFiMywgMTRdLFxuICAgICAgICBbNDgsIEJiMywgMTRdLFxuICAgICAgXSxcbiAgICAgIGNoaW5hOiBbXG4gICAgICAgIFs0LCBCYjUsIDJdLCBbOCwgRzUsIDJdLCBbMTIsIEViNSwgMl0sXG4gICAgICAgIFsyMCwgRzUsIDJdLCBbMjQsIEViNSwgMl0sIFsyOCwgQzUsIDJdLFxuICAgICAgICBbMzYsIEViNSwgMl0sIFs0MCwgQzUsIDJdLCBbNDQsIEFiNCwgMl0sXG4gICAgICAgIFs1MiwgRjUsIDJdLCBbNTYsIEQ1LCAyXSwgWzYwLCBCYjQsIDJdLFxuICAgICAgXSxcbiAgICAgIGFmcmljYTogbWFrZVBhZChbW0c0LCBCYjRdLCBbRWI0LCBHNF0sIFtDNCwgRWI0XSwgW0Q0LCBGNF1dKSxcbiAgICAgIGFtYXpvbjogbWFrZUFycChbW0JiNCwgRWI1LCBHNV0sIFtHNCwgQzUsIEViNV0sIFtFYjQsIEFiNCwgQzVdLCBbRjQsIEJiNCwgRDVdXSksXG4gICAgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZ3JhbmRfc3ltcGhvbnlfbGVnZW5kcycsXG4gICAgdGl0bGU6ICdHcmFuZCBTeW1waG9ueSBvZiBMZWdlbmRzJyxcbiAgICBzdWJ0aXRsZTogJ1RyaXVtcGhhbnQgRmluYWxlIEFudGhlbScsXG4gICAgYnBtOiAxMjgsXG4gICAgYmVhdHNQZXJCYXI6IDQsXG4gICAgYmFyczogNCxcbiAgICBjb2xvckhleDogJyMyZGQ0YmYnLFxuICAgIC8vIEQgbWFqb3IgYW50aGVtOiBEIC0gQSAtIEJtIC0gR1xuICAgIHBhcnRzOiB7XG4gICAgICBtYWNodXBpY2NodTogW1xuICAgICAgICBbMCwgQTUsIDRdLCBbNCwgRnM1LCAyXSwgWzYsIEc1LCAyXSwgWzgsIEE1LCA0XSwgWzEyLCBENiwgNF0sXG4gICAgICAgIFsxNiwgQzYgKyAxLCA0XSwgWzIwLCBBNSwgNF0sIFsyNCwgRTUsIDZdLFxuICAgICAgICBbMzIsIEI1LCA0XSwgWzM2LCBGczUsIDJdLCBbMzgsIEc1LCAyXSwgWzQwLCBBNSwgNF0sIFs0NCwgQjUsIDRdLFxuICAgICAgICBbNDgsIEc1LCA0XSwgWzUyLCBCNSwgNF0sIFs1NiwgRDYsIDZdLFxuICAgICAgXSxcbiAgICAgIHNjb3RsYW5kOiBbXG4gICAgICAgIFswLCBGczUsIDRdLCBbOCwgQTUsIDRdLCBbMTIsIEZzNSwgNF0sXG4gICAgICAgIFsxNiwgRTUsIDRdLCBbMjAsIEM1ICsgMSwgNF0sIFsyNCwgQTQsIDZdLFxuICAgICAgICBbMzIsIEQ1LCA0XSwgWzQwLCBGczUsIDRdLCBbNDQsIEQ1LCA0XSxcbiAgICAgICAgWzQ4LCBCNCwgNF0sIFs1MiwgRzUsIDRdLCBbNTYsIEI1LCA2XSxcbiAgICAgIF0sXG4gICAgICBncmVlbmxhbmQ6IG1ha2VCZWxsU3BhcmtsZShbRDQsIEEzLCBCMywgRzNdKSxcbiAgICAgIGNhbmFkYTogbWFrZU1hcmltYmEoW1tENCwgRnM0LCBBNF0sIFtBNCwgQzUgKyAxLCBFNV0sIFtCNCwgRDUsIEZzNV0sIFtHNCwgQjQsIEQ1XV0pLFxuICAgICAgYXRsYW50aXM6IG1ha2VBcnAoW1tENCwgRnM0LCBBNCwgRDVdLCBbQTMsIEM0ICsgMSwgRTQsIEE0XSwgW0IzLCBENCwgRnM0LCBCNF0sIFtHMywgQjMsIEQ0LCBHNF1dKSxcbiAgICAgIHR1cmtleTogbWFrZUJhc3MoW0QzLCBBMywgQjMsIEczXSksXG4gICAgICBub3J0aGFtZXJpY2E6IFtcbiAgICAgICAgWzAsIEQ0LCA3XSwgWzgsIEE0LCA3XSxcbiAgICAgICAgWzE2LCBDNCArIDEsIDddLCBbMjQsIEU0LCA3XSxcbiAgICAgICAgWzMyLCBCMywgN10sIFs0MCwgRnM0LCA3XSxcbiAgICAgICAgWzQ4LCBHNCwgN10sIFs1NiwgQjQsIDddLFxuICAgICAgXSxcbiAgICAgIGNoaW5hOiBbXG4gICAgICAgIFswLCBENSwgMV0sIFsyLCBGczUsIDFdLCBbNCwgQTUsIDJdLCBbOCwgRDYsIDJdLCBbMTIsIEE1LCAyXSxcbiAgICAgICAgWzE2LCBFNSwgMV0sIFsxOCwgQTUsIDFdLCBbMjAsIEM2ICsgMSwgMl0sIFsyNCwgQTUsIDJdLCBbMjgsIEU1LCAyXSxcbiAgICAgICAgWzMyLCBGczUsIDFdLCBbMzQsIEI1LCAxXSwgWzM2LCBENiwgMl0sIFs0MCwgQjUsIDJdLCBbNDQsIEZzNSwgMl0sXG4gICAgICAgIFs0OCwgRzUsIDFdLCBbNTAsIEI1LCAxXSwgWzUyLCBENiwgMl0sIFs1NiwgRzUsIDJdLCBbNjAsIEQ1LCAyXSxcbiAgICAgIF0sXG4gICAgICBhZnJpY2E6IG1ha2VQYWQoW1tGczQsIEE0XSwgW0U0LCBBNF0sIFtGczQsIEI0XSwgW0c0LCBCNF1dKSxcbiAgICAgIGFtYXpvbjogbWFrZUFycChbW0E0LCBENSwgRnM1XSwgW0U0LCBBNCwgQzUgKyAxXSwgW0ZzNCwgQjQsIEQ1XSwgW0Q0LCBHNCwgQjRdXSksXG4gICAgfSxcbiAgfSxcbl07XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRDaG9pclNvbmcoaWQ6IHN0cmluZyk6IENob2lyU29uZ0RlZiB7XG4gIHJldHVybiBDSE9JUl9TT05HUy5maW5kKChzKSA9PiBzLmlkID09PSBpZCkgPz8gQ0hPSVJfU09OR1NbMF07XG59XG5cbmV4cG9ydCBjb25zdCBHVUFSRElBTl9PUkRFUjogQ2l0eUlkW10gPSBbXG4gICdncmVlbmxhbmQnLFxuICAnY2FuYWRhJyxcbiAgJ3Njb3RsYW5kJyxcbiAgJ2F0bGFudGlzJyxcbiAgJ21hY2h1cGljY2h1JyxcbiAgJ3R1cmtleScsXG4gICdub3J0aGFtZXJpY2EnLFxuICAnY2hpbmEnLFxuICAnYWZyaWNhJyxcbiAgJ2FtYXpvbicsXG5dO1xuIiwgImltcG9ydCB7IENIT0lSX1NPTkdTLCBnZXRDaG9pclNvbmcgfSBmcm9tICcuL2RhdGEvY2hvaXJTb25ncyc7XG5pbXBvcnQgeyBDaXR5SWQgfSBmcm9tICcuL3R5cGVzJztcblxuZnVuY3Rpb24gbWlkaVRvRnJlcShtaWRpOiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gNDQwICogTWF0aC5wb3coMiwgKG1pZGkgLSA2OSkgLyAxMik7XG59XG5cbmNsYXNzIFNvdW5kRW5naW5lIHtcbiAgcHJpdmF0ZSBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgY2hvaXJCdXM6IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgZGVsYXlOb2RlOiBEZWxheU5vZGUgfCBudWxsID0gbnVsbDtcblxuICBwcml2YXRlIGJnbUF1ZGlvOiBIVE1MQXVkaW9FbGVtZW50IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgY3VycmVudEJnbVRyYWNrOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBtdXRlZCA9IGZhbHNlO1xuICBwcml2YXRlIHVubG9ja2VkID0gZmFsc2U7XG5cbiAgLy8gQ2hvaXIgc2NoZWR1bGVyIHN0YXRlXG4gIHByaXZhdGUgY2hvaXJQbGF5aW5nID0gZmFsc2U7XG4gIHByaXZhdGUgY3VycmVudFNvbmdJZCA9IENIT0lSX1NPTkdTWzBdLmlkO1xuICBwcml2YXRlIGFjdGl2ZUd1YXJkaWFucyA9IG5ldyBTZXQ8Q2l0eUlkPihbXG4gICAgJ2dyZWVubGFuZCcsXG4gICAgJ2NhbmFkYScsXG4gICAgJ3Njb3RsYW5kJyxcbiAgICAnYXRsYW50aXMnLFxuICAgICdtYWNodXBpY2NodScsXG4gICAgJ3R1cmtleScsXG4gICAgJ25vcnRoYW1lcmljYScsXG4gICAgJ2NoaW5hJyxcbiAgICAnYWZyaWNhJyxcbiAgICAnYW1hem9uJyxcbiAgXSk7XG4gIHByaXZhdGUgbmV4dFN0ZXBUaW1lID0gMDtcbiAgcHJpdmF0ZSBjdXJyZW50U3RlcCA9IDA7XG4gIHByaXZhdGUgc2NoZWR1bGVyVGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG9uQmVhdENhbGxiYWNrOiAoKHN0ZXA6IG51bWJlciwgYmVhdFB1bHNlOiBib29sZWFuKSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm11dGVkO1xuICB9XG5cbiAgcHVibGljIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5tdXRlZCA9IG11dGVkO1xuICAgIGlmICh0aGlzLm1hc3RlckdhaW4gJiYgdGhpcy5jdHgpIHtcbiAgICAgIHRoaXMubWFzdGVyR2Fpbi5nYWluLnNldFRhcmdldEF0VGltZShtdXRlZCA/IDAgOiAwLjg1LCB0aGlzLmN0eC5jdXJyZW50VGltZSwgMC4wNCk7XG4gICAgfVxuICAgIGlmICh0aGlzLmJnbUF1ZGlvKSB7XG4gICAgICB0aGlzLmJnbUF1ZGlvLm11dGVkID0gbXV0ZWQ7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVubG9jaygpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuY3R4KSB7XG4gICAgICBjb25zdCBBdWRpb0N0eCA9IHdpbmRvdy5BdWRpb0NvbnRleHQgfHwgKHdpbmRvdyBhcyB1bmtub3duIGFzIHsgd2Via2l0QXVkaW9Db250ZXh0OiB0eXBlb2YgQXVkaW9Db250ZXh0IH0pLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgIGlmIChBdWRpb0N0eCkge1xuICAgICAgICB0aGlzLmN0eCA9IG5ldyBBdWRpb0N0eCgpO1xuICAgICAgICB0aGlzLm1hc3RlckdhaW4gPSB0aGlzLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHRoaXMubWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gdGhpcy5tdXRlZCA/IDAgOiAwLjg1O1xuICAgICAgICB0aGlzLm1hc3RlckdhaW4uY29ubmVjdCh0aGlzLmN0eC5kZXN0aW5hdGlvbik7XG5cbiAgICAgICAgLy8gV2FybSBzdGVyZW8tbGlrZSBkZWxheSBzZW5kIGZvciB0aGUgZ3VhcmRpYW4gY2hvaXJcbiAgICAgICAgdGhpcy5jaG9pckJ1cyA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgdGhpcy5jaG9pckJ1cy5nYWluLnZhbHVlID0gMC43MjtcbiAgICAgICAgdGhpcy5jaG9pckJ1cy5jb25uZWN0KHRoaXMubWFzdGVyR2Fpbik7XG5cbiAgICAgICAgdGhpcy5kZWxheU5vZGUgPSB0aGlzLmN0eC5jcmVhdGVEZWxheSgwLjUpO1xuICAgICAgICB0aGlzLmRlbGF5Tm9kZS5kZWxheVRpbWUudmFsdWUgPSAwLjIyO1xuICAgICAgICBjb25zdCBkZWxheUZiID0gdGhpcy5jdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBkZWxheUZiLmdhaW4udmFsdWUgPSAwLjIyO1xuICAgICAgICBjb25zdCBkZWxheUZpbHRlciA9IHRoaXMuY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgICAgICBkZWxheUZpbHRlci50eXBlID0gJ2xvd3Bhc3MnO1xuICAgICAgICBkZWxheUZpbHRlci5mcmVxdWVuY3kudmFsdWUgPSAyMjAwO1xuICAgICAgICBjb25zdCB3ZXRHYWluID0gdGhpcy5jdHguY3JlYXRlR2FpbigpO1xuICAgICAgICB3ZXRHYWluLmdhaW4udmFsdWUgPSAwLjI0O1xuXG4gICAgICAgIHRoaXMuY2hvaXJCdXMuY29ubmVjdCh0aGlzLmRlbGF5Tm9kZSk7XG4gICAgICAgIHRoaXMuZGVsYXlOb2RlLmNvbm5lY3QoZGVsYXlGaWx0ZXIpO1xuICAgICAgICBkZWxheUZpbHRlci5jb25uZWN0KGRlbGF5RmIpO1xuICAgICAgICBkZWxheUZiLmNvbm5lY3QodGhpcy5kZWxheU5vZGUpO1xuICAgICAgICBkZWxheUZpbHRlci5jb25uZWN0KHdldEdhaW4pO1xuICAgICAgICB3ZXRHYWluLmNvbm5lY3QodGhpcy5tYXN0ZXJHYWluKTtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKHRoaXMuY3R4ICYmIHRoaXMuY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdm9pZCB0aGlzLmN0eC5yZXN1bWUoKTtcbiAgICB9XG4gICAgdGhpcy51bmxvY2tlZCA9IHRydWU7XG4gICAgaWYgKHRoaXMuY3VycmVudEJnbVRyYWNrICYmICF0aGlzLmNob2lyUGxheWluZykge1xuICAgICAgdGhpcy5lbnN1cmVCZ21TdGFydGVkKCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlCZ20odHJhY2s6ICdtYXAnIHwgJ3NlYXJjaCcgfCAnbm9uZScpOiB2b2lkIHtcbiAgICBpZiAodHJhY2sgPT09ICdub25lJykge1xuICAgICAgdGhpcy5jdXJyZW50QmdtVHJhY2sgPSBudWxsO1xuICAgICAgaWYgKHRoaXMuYmdtQXVkaW8pIHtcbiAgICAgICAgdGhpcy5iZ21BdWRpby5wYXVzZSgpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCB1cmwgPSB0cmFjayA9PT0gJ21hcCcgPyAnYXNzZXRzL2F1ZGlvL2JnbV9tYXAubXAzJyA6ICdhc3NldHMvYXVkaW8vYmdtX3NlYXJjaC5tcDMnO1xuICAgIGlmICh0aGlzLmN1cnJlbnRCZ21UcmFjayA9PT0gdXJsICYmIHRoaXMuYmdtQXVkaW8gJiYgIXRoaXMuYmdtQXVkaW8ucGF1c2VkKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuY3VycmVudEJnbVRyYWNrID0gdXJsO1xuICAgIGlmICghdGhpcy51bmxvY2tlZCkgcmV0dXJuO1xuICAgIHRoaXMuZW5zdXJlQmdtU3RhcnRlZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBlbnN1cmVCZ21TdGFydGVkKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdXJyZW50QmdtVHJhY2sgfHwgdGhpcy5jaG9pclBsYXlpbmcpIHJldHVybjtcbiAgICBpZiAodGhpcy5iZ21BdWRpbykge1xuICAgICAgaWYgKHRoaXMuYmdtQXVkaW8uZGF0YXNldC50cmFjayA9PT0gdGhpcy5jdXJyZW50QmdtVHJhY2spIHtcbiAgICAgICAgdGhpcy5iZ21BdWRpby5tdXRlZCA9IHRoaXMubXV0ZWQ7XG4gICAgICAgIGlmICh0aGlzLmJnbUF1ZGlvLnBhdXNlZCkge1xuICAgICAgICAgIHZvaWQgdGhpcy5iZ21BdWRpby5wbGF5KCkuY2F0Y2goKCkgPT4ge30pO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIHRoaXMuYmdtQXVkaW8ucGF1c2UoKTtcbiAgICB9XG4gICAgY29uc3QgYXVkaW8gPSBuZXcgQXVkaW8odGhpcy5jdXJyZW50QmdtVHJhY2spO1xuICAgIGF1ZGlvLmRhdGFzZXQudHJhY2sgPSB0aGlzLmN1cnJlbnRCZ21UcmFjaztcbiAgICBhdWRpby5sb29wID0gdHJ1ZTtcbiAgICBhdWRpby52b2x1bWUgPSAwLjM0O1xuICAgIGF1ZGlvLm11dGVkID0gdGhpcy5tdXRlZDtcbiAgICB0aGlzLmJnbUF1ZGlvID0gYXVkaW87XG4gICAgdm9pZCBhdWRpby5wbGF5KCkuY2F0Y2goKCkgPT4ge30pO1xuICB9XG5cbiAgcHJpdmF0ZSB0b25lKFxuICAgIGZyZXE6IG51bWJlcixcbiAgICBkdXJhdGlvbjogbnVtYmVyLFxuICAgIHR5cGU6IE9zY2lsbGF0b3JUeXBlLFxuICAgIHZvbHVtZTogbnVtYmVyLFxuICAgIGRlbGF5ID0gMCxcbiAgICBmcmVxRW5kPzogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdHggfHwgIXRoaXMubWFzdGVyR2FpbiB8fCB0aGlzLm11dGVkKSByZXR1cm47XG4gICAgY29uc3Qgbm93ID0gdGhpcy5jdHguY3VycmVudFRpbWUgKyBkZWxheTtcbiAgICBjb25zdCBvc2MgPSB0aGlzLmN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZ2FpbiA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBvc2MudHlwZSA9IHR5cGU7XG4gICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxLCBub3cpO1xuICAgIGlmIChmcmVxRW5kICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIG9zYy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZShNYXRoLm1heCg0MCwgZnJlcUVuZCksIG5vdyArIGR1cmF0aW9uKTtcbiAgICB9XG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAwMSwgbm93KTtcbiAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodm9sdW1lLCBub3cgKyAwLjAxNSk7XG4gICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDAxLCBub3cgKyBkdXJhdGlvbik7XG4gICAgb3NjLmNvbm5lY3QoZ2Fpbik7XG4gICAgZ2Fpbi5jb25uZWN0KHRoaXMubWFzdGVyR2Fpbik7XG4gICAgb3NjLnN0YXJ0KG5vdyk7XG4gICAgb3NjLnN0b3Aobm93ICsgZHVyYXRpb24gKyAwLjAyKTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5Q2xpY2soKTogdm9pZCB7XG4gICAgdGhpcy51bmxvY2soKTtcbiAgICB0aGlzLnRvbmUoNjYwLCAwLjA3LCAnc2luZScsIDAuMTYsIDAsIDg4MCk7XG4gIH1cblxuICBwdWJsaWMgcGxheVNlbGVjdEl0ZW0oKTogdm9pZCB7XG4gICAgdGhpcy51bmxvY2soKTtcbiAgICB0aGlzLnRvbmUoNTIzLjI1LCAwLjA5LCAndHJpYW5nbGUnLCAwLjE4LCAwKTtcbiAgICB0aGlzLnRvbmUoNjU5LjI1LCAwLjExLCAnc2luZScsIDAuMTgsIDAuMDQ1KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5SGludCgpOiB2b2lkIHtcbiAgICB0aGlzLnVubG9jaygpO1xuICAgIHRoaXMudG9uZSg2NTkuMjUsIDAuMSwgJ3NpbmUnLCAwLjE2LCAwKTtcbiAgICB0aGlzLnRvbmUoODgwLCAwLjE0LCAndHJpYW5nbGUnLCAwLjE4LCAwLjA1KTtcbiAgICB0aGlzLnRvbmUoMTE3NC42NiwgMC4xNiwgJ3NpbmUnLCAwLjE0LCAwLjEpO1xuICB9XG5cbiAgcHVibGljIHBsYXlGbHlXaG9vc2goKTogdm9pZCB7XG4gICAgdGhpcy51bmxvY2soKTtcbiAgICB0aGlzLnRvbmUoMjQwLCAwLjU1LCAnc2luZScsIDAuMTMsIDAsIDU0MCk7XG4gICAgdGhpcy50b25lKDM2MCwgMC40NSwgJ3RyaWFuZ2xlJywgMC4wOCwgMC4wOCwgNzIwKTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5RmluZFN1Y2Nlc3MoKTogdm9pZCB7XG4gICAgdGhpcy51bmxvY2soKTtcbiAgICB0aGlzLnRvbmUoNTg3LjMzLCAwLjE0LCAndHJpYW5nbGUnLCAwLjIyLCAwKTtcbiAgICB0aGlzLnRvbmUoNzgzLjk5LCAwLjE2LCAndHJpYW5nbGUnLCAwLjIyLCAwLjA3KTtcbiAgICB0aGlzLnRvbmUoMTA0Ni41LCAwLjI0LCAnc2luZScsIDAuMjQsIDAuMTQpO1xuICB9XG5cbiAgcHVibGljIHBsYXlQZW5hbHR5QnV6eigpOiB2b2lkIHtcbiAgICB0aGlzLnVubG9jaygpO1xuICAgIHRoaXMudG9uZSgxODUsIDAuMjIsICdzYXd0b290aCcsIDAuMTIsIDAsIDEzMCk7XG4gICAgdGhpcy50b25lKDE0NSwgMC4yNiwgJ3RyaWFuZ2xlJywgMC4xNiwgMC4xLCAxMTApO1xuICB9XG5cbiAgcHVibGljIHBsYXlLZXlGYW5mYXJlKCk6IHZvaWQge1xuICAgIHRoaXMudW5sb2NrKCk7XG4gICAgY29uc3Qgbm90ZXMgPSBbNTIzLjI1LCA2NTkuMjUsIDc4My45OSwgMTA0Ni41XTtcbiAgICBub3Rlcy5mb3JFYWNoKChuLCBpZHgpID0+IHtcbiAgICAgIHRoaXMudG9uZShuLCAwLjI2ICsgaWR4ICogMC4wNSwgJ3RyaWFuZ2xlJywgMC4yMiwgaWR4ICogMC4wOSk7XG4gICAgICB0aGlzLnRvbmUobiAqIDIsIDAuMjIsICdzaW5lJywgMC4xLCBpZHggKiAwLjA5KTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5TG9ja1NuYXAoaW5kZXg6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMudW5sb2NrKCk7XG4gICAgY29uc3QgYmFzZSA9IDQ0MCAqIE1hdGgucG93KDEuMDYsIGluZGV4KTtcbiAgICB0aGlzLnRvbmUoYmFzZSwgMC4xMiwgJ3RyaWFuZ2xlJywgMC4yMiwgMCk7XG4gICAgdGhpcy50b25lKGJhc2UgKiAxLjUsIDAuMiwgJ3NpbmUnLCAwLjIsIDAuMDUpO1xuICB9XG5cbiAgcHVibGljIHBsYXlMb2NrTWlzbWF0Y2goKTogdm9pZCB7XG4gICAgdGhpcy51bmxvY2soKTtcbiAgICB0aGlzLnRvbmUoMjYwLCAwLjE0LCAnc2luZScsIDAuMTYsIDAsIDE5MCk7XG4gIH1cblxuICBwdWJsaWMgcGxheUdhdGVPcGVuRmFuZmFyZSgpOiB2b2lkIHtcbiAgICB0aGlzLnVubG9jaygpO1xuICAgIGNvbnN0IGZhbmZhcmUgPSBbXG4gICAgICBbNTIzLjI1LCAwXSxcbiAgICAgIFs2NTkuMjUsIDAuMTFdLFxuICAgICAgWzc4My45OSwgMC4yMl0sXG4gICAgICBbMTA0Ni41LCAwLjM0XSxcbiAgICAgIFs5ODcuNzcsIDAuNDhdLFxuICAgICAgWzEwNDYuNSwgMC42Ml0sXG4gICAgICBbMTMxOC41LCAwLjc4XSxcbiAgICBdO1xuICAgIGZhbmZhcmUuZm9yRWFjaCgoW2ZyZXEsIGRlbGF5XSkgPT4ge1xuICAgICAgdGhpcy50b25lKGZyZXEsIDAuNDUsICd0cmlhbmdsZScsIDAuMjIsIGRlbGF5KTtcbiAgICAgIHRoaXMudG9uZShmcmVxICogMC41LCAwLjQ1LCAnc2luZScsIDAuMTQsIGRlbGF5KTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5VG9nZ2xlR3VhcmRpYW4oYWN0aXZlOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy51bmxvY2soKTtcbiAgICBpZiAoYWN0aXZlKSB7XG4gICAgICB0aGlzLnRvbmUoNTg3LjMzLCAwLjEsICdzaW5lJywgMC4xOCwgMCwgNzg0KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50b25lKDQ0MCwgMC4xLCAnc2luZScsIDAuMTQsIDAsIDMxMCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlDYW1lcmFTbmFwKCk6IHZvaWQge1xuICAgIHRoaXMudW5sb2NrKCk7XG4gICAgdGhpcy50b25lKDkyMCwgMC4wNDUsICd0cmlhbmdsZScsIDAuMTgsIDAsIDQyMCk7XG4gICAgdGhpcy50b25lKDExNzQuNjYsIDAuMTIsICdzaW5lJywgMC4xNiwgMC4wNTUsIDE1NjcuOTgpO1xuICB9XG5cbiAgLy8gLS0tLSBJbnRlcmFjdGl2ZSAxMC1HdWFyZGlhbiBIYXJtb255IENob2lyIFNlcXVlbmNlciAtLS0tXG5cbiAgcHVibGljIHN0YXJ0Q2hvaXIoc29uZ0lkPzogc3RyaW5nLCBvbkJlYXQ/OiAoc3RlcDogbnVtYmVyLCBiZWF0UHVsc2U6IGJvb2xlYW4pID0+IHZvaWQpOiB2b2lkIHtcbiAgICB0aGlzLnVubG9jaygpO1xuICAgIHRoaXMucGxheUJnbSgnbm9uZScpO1xuICAgIGlmIChzb25nSWQpIHtcbiAgICAgIHRoaXMuY3VycmVudFNvbmdJZCA9IHNvbmdJZDtcbiAgICB9XG4gICAgdGhpcy5vbkJlYXRDYWxsYmFjayA9IG9uQmVhdCA/PyBudWxsO1xuICAgIGlmICh0aGlzLmNob2lyUGxheWluZykgcmV0dXJuO1xuICAgIHRoaXMuY2hvaXJQbGF5aW5nID0gdHJ1ZTtcbiAgICB0aGlzLmN1cnJlbnRTdGVwID0gMDtcbiAgICB0aGlzLm5leHRTdGVwVGltZSA9IHRoaXMuY3R4ID8gdGhpcy5jdHguY3VycmVudFRpbWUgKyAwLjA4IDogMDtcblxuICAgIGlmICh0aGlzLnNjaGVkdWxlclRpbWVyICE9PSBudWxsKSB7XG4gICAgICB3aW5kb3cuY2xlYXJJbnRlcnZhbCh0aGlzLnNjaGVkdWxlclRpbWVyKTtcbiAgICB9XG4gICAgdGhpcy5zY2hlZHVsZXJUaW1lciA9IHdpbmRvdy5zZXRJbnRlcnZhbCgoKSA9PiB0aGlzLnNjaGVkdWxlQ2hvaXIoKSwgMjUpO1xuICB9XG5cbiAgcHVibGljIHN0b3BDaG9pcigpOiB2b2lkIHtcbiAgICB0aGlzLmNob2lyUGxheWluZyA9IGZhbHNlO1xuICAgIHRoaXMub25CZWF0Q2FsbGJhY2sgPSBudWxsO1xuICAgIGlmICh0aGlzLnNjaGVkdWxlclRpbWVyICE9PSBudWxsKSB7XG4gICAgICB3aW5kb3cuY2xlYXJJbnRlcnZhbCh0aGlzLnNjaGVkdWxlclRpbWVyKTtcbiAgICAgIHRoaXMuc2NoZWR1bGVyVGltZXIgPSBudWxsO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzZXRTb25nKHNvbmdJZDogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5jdXJyZW50U29uZ0lkID0gc29uZ0lkO1xuICAgIHRoaXMuY3VycmVudFN0ZXAgPSAwO1xuICAgIGlmICh0aGlzLmN0eCkge1xuICAgICAgdGhpcy5uZXh0U3RlcFRpbWUgPSB0aGlzLmN0eC5jdXJyZW50VGltZSArIDAuMDU7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGdldEN1cnJlbnRTb25nSWQoKTogc3RyaW5nIHtcbiAgICByZXR1cm4gdGhpcy5jdXJyZW50U29uZ0lkO1xuICB9XG5cbiAgcHVibGljIHNldEd1YXJkaWFuQWN0aXZlKGlkOiBDaXR5SWQsIGFjdGl2ZTogYm9vbGVhbik6IHZvaWQge1xuICAgIGlmIChhY3RpdmUpIHtcbiAgICAgIHRoaXMuYWN0aXZlR3VhcmRpYW5zLmFkZChpZCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYWN0aXZlR3VhcmRpYW5zLmRlbGV0ZShpZCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGlzR3VhcmRpYW5BY3RpdmUoaWQ6IENpdHlJZCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmFjdGl2ZUd1YXJkaWFucy5oYXMoaWQpO1xuICB9XG5cbiAgcHVibGljIGdldEFjdGl2ZUd1YXJkaWFucygpOiBDaXR5SWRbXSB7XG4gICAgcmV0dXJuIEFycmF5LmZyb20odGhpcy5hY3RpdmVHdWFyZGlhbnMpO1xuICB9XG5cbiAgcHVibGljIHNldEFsbEd1YXJkaWFuc0FjdGl2ZShhY3RpdmU6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBpZiAoYWN0aXZlKSB7XG4gICAgICB0aGlzLmFjdGl2ZUd1YXJkaWFucyA9IG5ldyBTZXQ8Q2l0eUlkPihbXG4gICAgICAgICdncmVlbmxhbmQnLFxuICAgICAgICAnY2FuYWRhJyxcbiAgICAgICAgJ3Njb3RsYW5kJyxcbiAgICAgICAgJ2F0bGFudGlzJyxcbiAgICAgICAgJ21hY2h1cGljY2h1JyxcbiAgICAgICAgJ3R1cmtleScsXG4gICAgICAgICdub3J0aGFtZXJpY2EnLFxuICAgICAgICAnY2hpbmEnLFxuICAgICAgICAnYWZyaWNhJyxcbiAgICAgICAgJ2FtYXpvbicsXG4gICAgICBdKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hY3RpdmVHdWFyZGlhbnMuY2xlYXIoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNjaGVkdWxlQ2hvaXIoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmNob2lyUGxheWluZyB8fCAhdGhpcy5jdHgpIHJldHVybjtcbiAgICBjb25zdCBzb25nID0gZ2V0Q2hvaXJTb25nKHRoaXMuY3VycmVudFNvbmdJZCk7XG4gICAgY29uc3QgdG90YWxTdGVwcyA9IHNvbmcuYmVhdHNQZXJCYXIgKiA0ICogc29uZy5iYXJzO1xuICAgIGNvbnN0IHN0ZXBEdXJhdGlvbiA9IDYwIC8gc29uZy5icG0gLyA0OyAvLyAxNnRoLW5vdGUgc3RlcCBkdXJhdGlvblxuXG4gICAgd2hpbGUgKHRoaXMubmV4dFN0ZXBUaW1lIDwgdGhpcy5jdHguY3VycmVudFRpbWUgKyAwLjEyKSB7XG4gICAgICBjb25zdCBzdGVwID0gdGhpcy5jdXJyZW50U3RlcCAlIHRvdGFsU3RlcHM7XG4gICAgICB0aGlzLnRyaWdnZXJTdGVwRXZlbnRzKHNvbmcuaWQsIHN0ZXAsIHRoaXMubmV4dFN0ZXBUaW1lLCBzdGVwRHVyYXRpb24pO1xuICAgICAgaWYgKHRoaXMub25CZWF0Q2FsbGJhY2spIHtcbiAgICAgICAgY29uc3QgYmVhdFB1bHNlID0gc3RlcCAlIDQgPT09IDA7XG4gICAgICAgIHRoaXMub25CZWF0Q2FsbGJhY2soc3RlcCwgYmVhdFB1bHNlKTtcbiAgICAgIH1cbiAgICAgIHRoaXMubmV4dFN0ZXBUaW1lICs9IHN0ZXBEdXJhdGlvbjtcbiAgICAgIHRoaXMuY3VycmVudFN0ZXAgPSAodGhpcy5jdXJyZW50U3RlcCArIDEpICUgdG90YWxTdGVwcztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJTdGVwRXZlbnRzKHNvbmdJZDogc3RyaW5nLCBzdGVwOiBudW1iZXIsIHRpbWU6IG51bWJlciwgc3RlcER1cjogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmN0eCB8fCAhdGhpcy5jaG9pckJ1cyB8fCB0aGlzLm11dGVkKSByZXR1cm47XG4gICAgY29uc3Qgc29uZyA9IGdldENob2lyU29uZyhzb25nSWQpO1xuXG4gICAgZm9yIChjb25zdCBpZCBvZiB0aGlzLmFjdGl2ZUd1YXJkaWFucykge1xuICAgICAgY29uc3QgZXZlbnRzID0gc29uZy5wYXJ0c1tpZF07XG4gICAgICBpZiAoIWV2ZW50cykgY29udGludWU7XG4gICAgICBmb3IgKGNvbnN0IFtldlN0ZXAsIG1pZGksIGR1clN0ZXBzXSBvZiBldmVudHMpIHtcbiAgICAgICAgaWYgKGV2U3RlcCA9PT0gc3RlcCkge1xuICAgICAgICAgIHRoaXMucGxheUd1YXJkaWFuVm9pY2UoaWQsIG1pZGlUb0ZyZXEobWlkaSksIHRpbWUsIGR1clN0ZXBzICogc3RlcER1cik7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHBsYXlHdWFyZGlhblZvaWNlKGlkOiBDaXR5SWQsIGZyZXE6IG51bWJlciwgdGltZTogbnVtYmVyLCBkdXI6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdHggfHwgIXRoaXMuY2hvaXJCdXMpIHJldHVybjtcbiAgICBjb25zdCBvc2MgPSB0aGlzLmN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZ2FpbiA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBjb25zdCBmaWx0ZXIgPSB0aGlzLmN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcblxuICAgIGxldCBhdHRhY2sgPSAwLjAyO1xuICAgIGxldCBwZWFrID0gMC4wOTtcbiAgICBsZXQgcmVsZWFzZSA9IE1hdGgubWF4KDAuMDYsIGR1cik7XG5cbiAgICBzd2l0Y2ggKGlkKSB7XG4gICAgICBjYXNlICdncmVlbmxhbmQnOiAvLyBTcGFya2xpbmcgSWNlIEJlbGxzXG4gICAgICAgIG9zYy50eXBlID0gJ3NpbmUnO1xuICAgICAgICBmcmVxICo9IDI7XG4gICAgICAgIGF0dGFjayA9IDAuMDA1O1xuICAgICAgICBwZWFrID0gMC4wNjU7XG4gICAgICAgIHJlbGVhc2UgPSBNYXRoLm1pbigwLjQ1LCBkdXIgKiAxLjQpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2NhbmFkYSc6IC8vIFdhcm0gTWFwbGUgTWFyaW1iYVxuICAgICAgICBvc2MudHlwZSA9ICd0cmlhbmdsZSc7XG4gICAgICAgIGF0dGFjayA9IDAuMDA2O1xuICAgICAgICBwZWFrID0gMC4xMTtcbiAgICAgICAgcmVsZWFzZSA9IE1hdGgubWluKDAuMjgsIGR1ciAqIDEuMSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnc2NvdGxhbmQnOiAvLyBCdWJibHkgTG9jaCBPY2FyaW5hXG4gICAgICAgIG9zYy50eXBlID0gJ3NpbmUnO1xuICAgICAgICBhdHRhY2sgPSAwLjAzO1xuICAgICAgICBwZWFrID0gMC4wOTU7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnYXRsYW50aXMnOiAvLyBTaGltbWVyaW5nIFBlYXJsIEhhcnBcbiAgICAgICAgb3NjLnR5cGUgPSAndHJpYW5nbGUnO1xuICAgICAgICBhdHRhY2sgPSAwLjAwODtcbiAgICAgICAgcGVhayA9IDAuMDc1O1xuICAgICAgICByZWxlYXNlID0gTWF0aC5taW4oMC41NSwgZHVyICogMS42KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdtYWNodXBpY2NodSc6IC8vIFNvYXJpbmcgU3VuIFBhbmZsdXRlIChicmlnaHQgbGVhZClcbiAgICAgICAgb3NjLnR5cGUgPSAndHJpYW5nbGUnO1xuICAgICAgICBhdHRhY2sgPSAwLjAzNTtcbiAgICAgICAgcGVhayA9IDAuMTE1O1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ3R1cmtleSc6IC8vIEJvdW5jeSBDcnlzdGFsIFBpenppY2F0byBCYXNzXG4gICAgICAgIG9zYy50eXBlID0gJ3RyaWFuZ2xlJztcbiAgICAgICAgYXR0YWNrID0gMC4wMDg7XG4gICAgICAgIHBlYWsgPSAwLjE0O1xuICAgICAgICByZWxlYXNlID0gTWF0aC5taW4oMC4zMiwgZHVyKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdub3J0aGFtZXJpY2EnOiAvLyBXYXJtIFdvb2RsYW5kIEhvcm5cbiAgICAgICAgb3NjLnR5cGUgPSAnc2F3dG9vdGgnO1xuICAgICAgICBmaWx0ZXIudHlwZSA9ICdsb3dwYXNzJztcbiAgICAgICAgZmlsdGVyLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSg1ODAsIHRpbWUpO1xuICAgICAgICBhdHRhY2sgPSAwLjA2O1xuICAgICAgICBwZWFrID0gMC4wNzU7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnY2hpbmEnOiAvLyBQbHVja2VkIEphZGUgR3V6aGVuZ1xuICAgICAgICBvc2MudHlwZSA9ICdzYXd0b290aCc7XG4gICAgICAgIGZpbHRlci50eXBlID0gJ2xvd3Bhc3MnO1xuICAgICAgICBmaWx0ZXIuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDI2MDAsIHRpbWUpO1xuICAgICAgICBmaWx0ZXIuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoNzAwLCB0aW1lICsgTWF0aC5taW4oMC4zNSwgZHVyKSk7XG4gICAgICAgIGF0dGFjayA9IDAuMDA1O1xuICAgICAgICBwZWFrID0gMC4wNzU7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnYWZyaWNhJzogLy8gU3dlZXQgU29wcmFubyBQZXRhbCBQYWRcbiAgICAgICAgb3NjLnR5cGUgPSAnc2luZSc7XG4gICAgICAgIGF0dGFjayA9IDAuMDk7XG4gICAgICAgIHBlYWsgPSAwLjA2O1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2FtYXpvbic6IC8vIENyeXN0YWxsaW5lIFN0YXJsaWdodCBDZWxlc3RhXG4gICAgICAgIG9zYy50eXBlID0gJ3NpbmUnO1xuICAgICAgICBhdHRhY2sgPSAwLjAwNjtcbiAgICAgICAgcGVhayA9IDAuMDY1O1xuICAgICAgICBicmVhaztcbiAgICB9XG5cbiAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZyZXEsIHRpbWUpO1xuICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjAwMDEsIHRpbWUpO1xuICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZShwZWFrLCB0aW1lICsgYXR0YWNrKTtcbiAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMDEsIHRpbWUgKyByZWxlYXNlICsgMC4wMyk7XG5cbiAgICBpZiAoaWQgPT09ICdub3J0aGFtZXJpY2EnIHx8IGlkID09PSAnY2hpbmEnKSB7XG4gICAgICBvc2MuY29ubmVjdChmaWx0ZXIpO1xuICAgICAgZmlsdGVyLmNvbm5lY3QoZ2Fpbik7XG4gICAgfSBlbHNlIHtcbiAgICAgIG9zYy5jb25uZWN0KGdhaW4pO1xuICAgIH1cbiAgICBnYWluLmNvbm5lY3QodGhpcy5jaG9pckJ1cyk7XG4gICAgb3NjLnN0YXJ0KHRpbWUpO1xuICAgIG9zYy5zdG9wKHRpbWUgKyByZWxlYXNlICsgMC4wNSk7XG4gIH1cbn1cblxuZXhwb3J0IGNvbnN0IHNvdW5kID0gbmV3IFNvdW5kRW5naW5lKCk7XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgc291bmQgfSBmcm9tICcuLi9hdWRpbyc7XG5pbXBvcnQgeyBnYW1lU3RvcmUgfSBmcm9tICcuLi9nYW1lU3RhdGUnO1xuXG5leHBvcnQgaW50ZXJmYWNlIEthd2FpaUJ1dHRvbiB7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgYmc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgbGFiZWw6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBzZXRMYWJlbDogKHRleHQ6IHN0cmluZykgPT4gdm9pZDtcbiAgc2V0Q29sb3JzOiAoZmlsbDogbnVtYmVyLCBzdHJva2U6IG51bWJlciwgdGV4dEhleD86IHN0cmluZykgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGRyYXdSb3VuZGVkQm94KFxuICBnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3MsXG4gIHg6IG51bWJlcixcbiAgeTogbnVtYmVyLFxuICB3OiBudW1iZXIsXG4gIGg6IG51bWJlcixcbiAgcmFkaXVzOiBudW1iZXIsXG4gIGZpbGxDb2xvcjogbnVtYmVyLFxuICBmaWxsQWxwaGEgPSAxLFxuICBzdHJva2VDb2xvcj86IG51bWJlcixcbiAgc3Ryb2tlV2lkdGggPSAzLFxuICBzdHJva2VBbHBoYSA9IDFcbik6IHZvaWQge1xuICBnLmZpbGxTdHlsZShmaWxsQ29sb3IsIGZpbGxBbHBoYSk7XG4gIGcuZmlsbFJvdW5kZWRSZWN0KHgsIHksIHcsIGgsIHJhZGl1cyk7XG4gIGlmIChzdHJva2VDb2xvciAhPT0gdW5kZWZpbmVkICYmIHN0cm9rZVdpZHRoID4gMCkge1xuICAgIGcubGluZVN0eWxlKHN0cm9rZVdpZHRoLCBzdHJva2VDb2xvciwgc3Ryb2tlQWxwaGEpO1xuICAgIGcuc3Ryb2tlUm91bmRlZFJlY3QoeCwgeSwgdywgaCwgcmFkaXVzKTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlS2F3YWlpQnV0dG9uKFxuICBzY2VuZTogUGhhc2VyLlNjZW5lLFxuICB4OiBudW1iZXIsXG4gIHk6IG51bWJlcixcbiAgdzogbnVtYmVyLFxuICBoOiBudW1iZXIsXG4gIHRleHQ6IHN0cmluZyxcbiAgZmlsbENvbG9yOiBudW1iZXIsXG4gIHN0cm9rZUNvbG9yOiBudW1iZXIsXG4gIHRleHRIZXggPSAnI2ZmZmZmZicsXG4gIG9uQ2xpY2s6ICgpID0+IHZvaWQsXG4gIGZvbnRTaXplID0gMjAsXG4gIGZvbnRGYW1pbHkgPSAnTGlsaXRhT25lLCBWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZidcbik6IEthd2FpaUJ1dHRvbiB7XG4gIGNvbnN0IGNvbnRhaW5lciA9IHNjZW5lLmFkZC5jb250YWluZXIoeCwgeSk7XG4gIGNvbnN0IHNoYWRvdyA9IHNjZW5lLmFkZC5ncmFwaGljcygpO1xuICBkcmF3Um91bmRlZEJveChzaGFkb3csIC13IC8gMiwgLWggLyAyICsgNCwgdywgaCwgTWF0aC5taW4oMjAsIGggLyAyKSwgMHgyYjE4NDAsIDAuMjgpO1xuXG4gIGxldCBjdXJGaWxsID0gZmlsbENvbG9yO1xuICBsZXQgY3VyU3Ryb2tlID0gc3Ryb2tlQ29sb3I7XG5cbiAgY29uc3QgYmcgPSBzY2VuZS5hZGQuZ3JhcGhpY3MoKTtcbiAgY29uc3QgcmVkcmF3ID0gKGhvdmVyOiBib29sZWFuKSA9PiB7XG4gICAgYmcuY2xlYXIoKTtcbiAgICBkcmF3Um91bmRlZEJveChcbiAgICAgIGJnLFxuICAgICAgLXcgLyAyLFxuICAgICAgLWggLyAyLFxuICAgICAgdyxcbiAgICAgIGgsXG4gICAgICBNYXRoLm1pbigyMCwgaCAvIDIpLFxuICAgICAgY3VyRmlsbCxcbiAgICAgIDEsXG4gICAgICBjdXJTdHJva2UsXG4gICAgICBob3ZlciA/IDQgOiAzXG4gICAgKTtcbiAgICAvLyBDdXRlIHRvcCBoaWdobGlnaHQgc2hlZW5cbiAgICBiZy5maWxsU3R5bGUoMHhmZmZmZmYsIGhvdmVyID8gMC4yOCA6IDAuMTgpO1xuICAgIGJnLmZpbGxSb3VuZGVkUmVjdCgtdyAvIDIgKyA2LCAtaCAvIDIgKyA0LCB3IC0gMTIsIE1hdGgubWF4KDYsIGggKiAwLjI4KSwgTWF0aC5taW4oMTIsIGggLyA0KSk7XG4gIH07XG4gIHJlZHJhdyhmYWxzZSk7XG5cbiAgY29uc3QgbGFiZWwgPSBzY2VuZS5hZGRcbiAgICAudGV4dCgwLCAwLCB0ZXh0LCB7XG4gICAgICBmb250RmFtaWx5LFxuICAgICAgZm9udFNpemU6IGAke2ZvbnRTaXplfXB4YCxcbiAgICAgIGNvbG9yOiB0ZXh0SGV4LFxuICAgICAgc3Ryb2tlOiAnIzNiMWM0YScsXG4gICAgICBzdHJva2VUaGlja25lc3M6IGZvbnRGYW1pbHkuaW5jbHVkZXMoJ0xpbGl0YU9uZScpID8gNCA6IDIsXG4gICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgfSlcbiAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgY29udGFpbmVyLmFkZChbc2hhZG93LCBiZywgbGFiZWxdKTtcbiAgY29udGFpbmVyLnNldFNpemUodywgaCk7XG4gIGNvbnRhaW5lci5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgY29udGFpbmVyLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHtcbiAgICByZWRyYXcodHJ1ZSk7XG4gICAgc2NlbmUudHdlZW5zLmFkZCh7IHRhcmdldHM6IGNvbnRhaW5lciwgc2NhbGU6IDEuMDUsIGR1cmF0aW9uOiA5MCwgZWFzZTogJ1F1YWQuZWFzZU91dCcgfSk7XG4gIH0pO1xuICBjb250YWluZXIub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgcmVkcmF3KGZhbHNlKTtcbiAgICBzY2VuZS50d2VlbnMuYWRkKHsgdGFyZ2V0czogY29udGFpbmVyLCBzY2FsZTogMS4wLCBkdXJhdGlvbjogOTAsIGVhc2U6ICdRdWFkLmVhc2VPdXQnIH0pO1xuICB9KTtcbiAgY29udGFpbmVyLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICBzb3VuZC51bmxvY2soKTtcbiAgICBzb3VuZC5wbGF5Q2xpY2soKTtcbiAgICBzY2VuZS50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IGNvbnRhaW5lcixcbiAgICAgIHNjYWxlOiAwLjk0LFxuICAgICAgZHVyYXRpb246IDU1LFxuICAgICAgeW95bzogdHJ1ZSxcbiAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgIH0pO1xuICAgIG9uQ2xpY2soKTtcbiAgfSk7XG5cbiAgcmV0dXJuIHtcbiAgICBjb250YWluZXIsXG4gICAgYmcsXG4gICAgbGFiZWwsXG4gICAgc2V0TGFiZWw6ICh0OiBzdHJpbmcpID0+IGxhYmVsLnNldFRleHQodCksXG4gICAgc2V0Q29sb3JzOiAoZjogbnVtYmVyLCBzOiBudW1iZXIsIHRIZXg/OiBzdHJpbmcpID0+IHtcbiAgICAgIGN1ckZpbGwgPSBmO1xuICAgICAgY3VyU3Ryb2tlID0gcztcbiAgICAgIGlmICh0SGV4KSBsYWJlbC5zZXRDb2xvcih0SGV4KTtcbiAgICAgIHJlZHJhdyhmYWxzZSk7XG4gICAgfSxcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZU11dGVCdXR0b24oXG4gIHNjZW5lOiBQaGFzZXIuU2NlbmUsXG4gIHg6IG51bWJlcixcbiAgeTogbnVtYmVyXG4pOiBLYXdhaWlCdXR0b24ge1xuICBjb25zdCBnZXRMYWJlbCA9ICgpID0+IChzb3VuZC5pc011dGVkKCkgPyAnU291bmQ6IE9GRicgOiAnU291bmQ6IE9OJyk7XG4gIGNvbnN0IGJ0biA9IGNyZWF0ZUthd2FpaUJ1dHRvbihcbiAgICBzY2VuZSxcbiAgICB4LFxuICAgIHksXG4gICAgMTE4LFxuICAgIDM4LFxuICAgIGdldExhYmVsKCksXG4gICAgc291bmQuaXNNdXRlZCgpID8gMHg2NDc0OGIgOiAweDBlYTVlOSxcbiAgICAweGZmZmZmZixcbiAgICAnI2ZmZmZmZicsXG4gICAgKCkgPT4ge1xuICAgICAgY29uc3QgbmV4dCA9ICFzb3VuZC5pc011dGVkKCk7XG4gICAgICBzb3VuZC5zZXRNdXRlZChuZXh0KTtcbiAgICAgIGdhbWVTdG9yZS5zZXRNdXRlZChuZXh0KTtcbiAgICAgIGJ0bi5zZXRMYWJlbChnZXRMYWJlbCgpKTtcbiAgICAgIGJ0bi5zZXRDb2xvcnMobmV4dCA/IDB4NjQ3NDhiIDogMHgwZWE1ZTksIDB4ZmZmZmZmKTtcbiAgICB9LFxuICAgIDE1LFxuICAgICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZidcbiAgKTtcbiAgcmV0dXJuIGJ0bjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGZpdENvbnRhaW4oXG4gIHNyY1c6IG51bWJlcixcbiAgc3JjSDogbnVtYmVyLFxuICBib3hYOiBudW1iZXIsXG4gIGJveFk6IG51bWJlcixcbiAgYm94VzogbnVtYmVyLFxuICBib3hIOiBudW1iZXJcbik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHc6IG51bWJlcjsgaDogbnVtYmVyOyBzY2FsZTogbnVtYmVyIH0ge1xuICBjb25zdCBzY2FsZSA9IE1hdGgubWluKGJveFcgLyBzcmNXLCBib3hIIC8gc3JjSCk7XG4gIGNvbnN0IHcgPSBzcmNXICogc2NhbGU7XG4gIGNvbnN0IGggPSBzcmNIICogc2NhbGU7XG4gIGNvbnN0IHggPSBib3hYICsgKGJveFcgLSB3KSAvIDI7XG4gIGNvbnN0IHkgPSBib3hZICsgKGJveEggLSBoKSAvIDI7XG4gIHJldHVybiB7IHgsIHksIHcsIGgsIHNjYWxlIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBmaXRDb3ZlcihcbiAgc3JjVzogbnVtYmVyLFxuICBzcmNIOiBudW1iZXIsXG4gIGJveFc6IG51bWJlcixcbiAgYm94SDogbnVtYmVyXG4pOiB7IHNjYWxlOiBudW1iZXI7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICBjb25zdCBzY2FsZSA9IE1hdGgubWF4KGJveFcgLyBzcmNXLCBib3hIIC8gc3JjSCk7XG4gIHJldHVybiB7IHNjYWxlLCB4OiBib3hXIC8gMiwgeTogYm94SCAvIDIgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNwYXduQ29uZmV0dGlCdXJzdChcbiAgc2NlbmU6IFBoYXNlci5TY2VuZSxcbiAgb3JpZ2luWDogbnVtYmVyLFxuICBvcmlnaW5ZOiBudW1iZXIsXG4gIGNvdW50ID0gNDgsXG4gIGRlcHRoID0gNTAwXG4pOiB2b2lkIHtcbiAgY29uc3QgY29sb3JzID0gWzB4ZmY1Y2E4LCAweGZiYmYyNCwgMHgzOGJkZjgsIDB4NGFkZTgwLCAweGMwODRmYywgMHhmYjcxODUsIDB4ZmZmZmZmXTtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSsrKSB7XG4gICAgY29uc3QgYW5nbGUgPSBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMCwgTWF0aC5QSSAqIDIpO1xuICAgIGNvbnN0IHNwZWVkID0gUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDkwLCAzNDApO1xuICAgIGNvbnN0IHNpemUgPSBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oNiwgMTMpO1xuICAgIGNvbnN0IGNvbG9yID0gY29sb3JzW2kgJSBjb2xvcnMubGVuZ3RoXTtcbiAgICBjb25zdCBwID0gc2NlbmUuYWRkLnJlY3RhbmdsZShvcmlnaW5YLCBvcmlnaW5ZLCBzaXplLCBzaXplICogMC42NSwgY29sb3IpLnNldERlcHRoKGRlcHRoKTtcbiAgICBwLnNldFJvdGF0aW9uKFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLCBNYXRoLlBJKSk7XG4gICAgY29uc3QgZHggPSBNYXRoLmNvcyhhbmdsZSkgKiBzcGVlZDtcbiAgICBjb25zdCBkeSA9IE1hdGguc2luKGFuZ2xlKSAqIHNwZWVkIC0gMTIwO1xuICAgIHNjZW5lLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogcCxcbiAgICAgIHg6IG9yaWdpblggKyBkeCxcbiAgICAgIHk6IG9yaWdpblkgKyBkeSArIDI0MCxcbiAgICAgIGFuZ2xlOiBQaGFzZXIuTWF0aC5CZXR3ZWVuKC0zNjAsIDM2MCksXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiBQaGFzZXIuTWF0aC5CZXR3ZWVuKDkwMCwgMTYwMCksXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiBwLmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IHNvdW5kIH0gZnJvbSAnLi4vYXVkaW8nO1xuaW1wb3J0IHsgQ0hPSVJfU09OR1MsIEdVQVJESUFOX09SREVSLCBnZXRDaG9pclNvbmcgfSBmcm9tICcuLi9kYXRhL2Nob2lyU29uZ3MnO1xuaW1wb3J0IHsgZ2V0Q2l0eUJ5SWQgfSBmcm9tICcuLi9kYXRhL2NpdGllcyc7XG5pbXBvcnQgeyBnYW1lU3RvcmUgfSBmcm9tICcuLi9nYW1lU3RhdGUnO1xuaW1wb3J0IHsgaGlkZVRvdWNoR2FtZXBhZCB9IGZyb20gJy4uL3BsYXRmb3JtJztcbmltcG9ydCB7IENpdHlEZWYgfSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQge1xuICBLYXdhaWlCdXR0b24sXG4gIGNyZWF0ZUthd2FpaUJ1dHRvbixcbiAgY3JlYXRlTXV0ZUJ1dHRvbixcbiAgZHJhd1JvdW5kZWRCb3gsXG4gIGZpdENvdmVyLFxuICBzcGF3bkNvbmZldHRpQnVyc3QsXG59IGZyb20gJy4uL3VpL2thd2FpaVVpJztcblxuaW50ZXJmYWNlIEd1YXJkaWFuU3RhZ2VOb2RlIHtcbiAgY2l0eTogQ2l0eURlZjtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgaGFsbzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgYmFkZ2VCZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBzdGF0dXNUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgYmFzZVk6IG51bWJlcjtcbiAgYWN0aXZlOiBib29sZWFuO1xufVxuXG5pbnRlcmZhY2UgU29uZ0J1dHRvbk5vZGUge1xuICBzb25nSWQ6IHN0cmluZztcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBiZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICB0aXRsZVRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBzdWJUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbn1cblxuZXhwb3J0IGNsYXNzIENob2lyU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIGJnSW1nITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGVsbGllSGVybyE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBodWRCYXJCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBzaWRlYmFyQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG5cbiAgcHJpdmF0ZSB0aXRsZVRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBhY3RpdmVDb3VudFRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBzaWRlYmFyVGl0bGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBiYWNrQnRuITogS2F3YWlpQnV0dG9uO1xuICBwcml2YXRlIGFsbE9uQnRuITogS2F3YWlpQnV0dG9uO1xuICBwcml2YXRlIG11dGVCdG4hOiBLYXdhaWlCdXR0b247XG5cbiAgcHJpdmF0ZSBndWFyZGlhbk5vZGVzOiBHdWFyZGlhblN0YWdlTm9kZVtdID0gW107XG4gIHByaXZhdGUgY2VsZWJyYXRpbmdDaXRpemVuczogQXJyYXk8eyBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTsgYmFzZVk6IG51bWJlcjsgcGhhc2U6IG51bWJlciB9PiA9IFtdO1xuICBwcml2YXRlIHNvbmdCdXR0b25zOiBTb25nQnV0dG9uTm9kZVtdID0gW107XG4gIHByaXZhdGUgc3RhZ2VSZWN0ID0geyB4OiAwLCB5OiA3MCwgdzogOTYwLCBoOiA2MzAgfTtcbiAgcHJpdmF0ZSBzaWRlYmFyUmVjdCA9IHsgeDogOTcwLCB5OiA3MCwgdzogMjkwLCBoOiA2MzAgfTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ0Nob2lyU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygnY2l0eV9vZl9sZWdlbmRzX2hhbGwnKSkge1xuICAgICAgdGhpcy5sb2FkLmltYWdlKCdjaXR5X29mX2xlZ2VuZHNfaGFsbCcsICdhc3NldHMvYmFja2dyb3VuZHMvY2l0eV9vZl9sZWdlbmRzX2hhbGwucG5nJyk7XG4gICAgfVxuICAgIGZvciAoY29uc3QgaWQgb2YgR1VBUkRJQU5fT1JERVIpIHtcbiAgICAgIGNvbnN0IGNpdHkgPSBnZXRDaXR5QnlJZChpZCkhO1xuICAgICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cyhjaXR5Lmd1YXJkaWFuS2V5KSkge1xuICAgICAgICB0aGlzLmxvYWQuaW1hZ2UoY2l0eS5ndWFyZGlhbktleSwgY2l0eS5ndWFyZGlhblBhdGgpO1xuICAgICAgfVxuICAgICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cyhjaXR5LnRvd25TaGVldEtleSkpIHtcbiAgICAgICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KGNpdHkudG93blNoZWV0S2V5LCBjaXR5LnRvd25TaGVldFBhdGgsIHtcbiAgICAgICAgICBmcmFtZVdpZHRoOiBjaXR5LnRvd25TaGVldEZyYW1lU2l6ZSxcbiAgICAgICAgICBmcmFtZUhlaWdodDogY2l0eS50b3duU2hlZXRGcmFtZVNpemUsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgaGlkZVRvdWNoR2FtZXBhZCgpO1xuICAgIHRoaXMuZ3VhcmRpYW5Ob2RlcyA9IFtdO1xuICAgIHRoaXMuY2VsZWJyYXRpbmdDaXRpemVucyA9IFtdO1xuICAgIHRoaXMuc29uZ0J1dHRvbnMgPSBbXTtcblxuICAgIHNvdW5kLnNldEFsbEd1YXJkaWFuc0FjdGl2ZSh0cnVlKTtcbiAgICBjb25zdCBzdGFydFNvbmdJZCA9IENIT0lSX1NPTkdTWzBdLmlkO1xuXG4gICAgZ2FtZVN0b3JlLnNjZW5lTmFtZSA9ICdDaG9pclNjZW5lJztcbiAgICBnYW1lU3RvcmUuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIGdhbWVTdG9yZS5hY3RpdmVTb25nSWQgPSBzdGFydFNvbmdJZDtcbiAgICBnYW1lU3RvcmUuYWN0aXZlR3VhcmRpYW5zID0gc291bmQuZ2V0QWN0aXZlR3VhcmRpYW5zKCk7XG4gICAgZ2FtZVN0b3JlLnN5bmNXaW5kb3dHYW1lKCk7XG5cbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zZXRCYWNrZ3JvdW5kQ29sb3IoJyNmY2U3ZjMnKTtcbiAgICB0aGlzLmJnSW1nID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2NpdHlfb2ZfbGVnZW5kc19oYWxsJykuc2V0RGVwdGgoMSk7XG4gICAgdGhpcy5lbGxpZUhlcm8gPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnZWxsaWUnKS5zZXREZXB0aCgyOCk7XG5cbiAgICB0aGlzLmNyZWF0ZUh1ZEFuZFNpZGViYXIoKTtcbiAgICB0aGlzLmNyZWF0ZUd1YXJkaWFucygpO1xuICAgIHRoaXMuY3JlYXRlQ2VsZWJyYXRpbmdDaXRpemVucygpO1xuICAgIHRoaXMubGF5b3V0QWxsKCk7XG4gICAgdGhpcy5yZWZyZXNoU29uZ0J1dHRvbnMoKTtcblxuICAgIHNvdW5kLnN0YXJ0Q2hvaXIoc3RhcnRTb25nSWQsIChfc3RlcCwgYmVhdFB1bHNlKSA9PiB7XG4gICAgICBpZiAoYmVhdFB1bHNlICYmIHRoaXMuc2NlbmUuaXNBY3RpdmUoJ0Nob2lyU2NlbmUnKSkge1xuICAgICAgICB0aGlzLnB1bHNlQWN0aXZlR3VhcmRpYW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICBzcGF3bkNvbmZldHRpQnVyc3QodGhpcywgdGhpcy5zY2FsZS53aWR0aCAqIDAuNCwgdGhpcy5zY2FsZS5oZWlnaHQgKiAwLjQsIDQ4LCA3MCk7XG5cbiAgICBjb25zdCBvblJlc2l6ZSA9ICgpID0+IHRoaXMubGF5b3V0QWxsKCk7XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgb25SZXNpemUpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIG9uUmVzaXplKTtcbiAgICAgIHNvdW5kLnN0b3BDaG9pcigpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVIdWRBbmRTaWRlYmFyKCk6IHZvaWQge1xuICAgIHRoaXMuaHVkQmFyQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDM1KTtcbiAgICB0aGlzLmJhY2tCdG4gPSBjcmVhdGVLYXdhaWlCdXR0b24oXG4gICAgICB0aGlzLFxuICAgICAgNjgsXG4gICAgICAzNCxcbiAgICAgIDEwNCxcbiAgICAgIDM4LFxuICAgICAgJ1x1MjE5MCBNYXAnLFxuICAgICAgMHg4YjVjZjYsXG4gICAgICAweGZmZmZmZixcbiAgICAgICcjZmZmZmZmJyxcbiAgICAgICgpID0+IHtcbiAgICAgICAgc291bmQuc3RvcENob2lyKCk7XG4gICAgICAgIHRoaXMuc2NlbmUuc3RhcnQoJ1dvcmxkTWFwU2NlbmUnKTtcbiAgICAgIH0sXG4gICAgICAxNlxuICAgICk7XG4gICAgdGhpcy5iYWNrQnRuLmNvbnRhaW5lci5zZXREZXB0aCg0MCk7XG5cbiAgICB0aGlzLnRpdGxlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAzNCwgJ0NpdHkgb2YgTGVnZW5kcyBcdTIwMjIgR3VhcmRpYW4gQ2hvaXInLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIFZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcyMHB4JyxcbiAgICAgICAgY29sb3I6ICcjOWQxNzRkJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCg0MCk7XG5cbiAgICB0aGlzLmFjdGl2ZUNvdW50VGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAzNCwgJ1Npbmdpbmc6IDEwIC8gMTAnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIFZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxN3B4JyxcbiAgICAgICAgY29sb3I6ICcjMGY3NjZlJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCg0MCk7XG5cbiAgICB0aGlzLmFsbE9uQnRuID0gY3JlYXRlS2F3YWlpQnV0dG9uKFxuICAgICAgdGhpcyxcbiAgICAgIDAsXG4gICAgICAzNCxcbiAgICAgIDEwNCxcbiAgICAgIDM4LFxuICAgICAgJ0FsbCBPbicsXG4gICAgICAweDE0YjhhNixcbiAgICAgIDB4ZmZmZmZmLFxuICAgICAgJyNmZmZmZmYnLFxuICAgICAgKCkgPT4ge1xuICAgICAgICBzb3VuZC5zZXRBbGxHdWFyZGlhbnNBY3RpdmUodHJ1ZSk7XG4gICAgICAgIGZvciAoY29uc3QgbiBvZiB0aGlzLmd1YXJkaWFuTm9kZXMpIHtcbiAgICAgICAgICBuLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgICAgdGhpcy5yZWZyZXNoR3VhcmRpYW5WaXN1YWwobik7XG4gICAgICAgIH1cbiAgICAgICAgZ2FtZVN0b3JlLmFjdGl2ZUd1YXJkaWFucyA9IHNvdW5kLmdldEFjdGl2ZUd1YXJkaWFucygpO1xuICAgICAgICBnYW1lU3RvcmUuc3luY1dpbmRvd0dhbWUoKTtcbiAgICAgICAgdGhpcy5hY3RpdmVDb3VudFRleHQuc2V0VGV4dChgU2luZ2luZzogJHt0aGlzLmd1YXJkaWFuTm9kZXMubGVuZ3RofSAvIDEwYCk7XG4gICAgICB9LFxuICAgICAgMTVcbiAgICApO1xuICAgIHRoaXMuYWxsT25CdG4uY29udGFpbmVyLnNldERlcHRoKDQwKTtcblxuICAgIHRoaXMubXV0ZUJ0biA9IGNyZWF0ZU11dGVCdXR0b24odGhpcywgMCwgMzQpO1xuICAgIHRoaXMubXV0ZUJ0bi5jb250YWluZXIuc2V0RGVwdGgoNDApO1xuXG4gICAgLy8gU29uZyBTZWxlY3RvciBTaWRlYmFyICg1IFNvbmdzKVxuICAgIHRoaXMuc2lkZWJhckJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgzMik7XG4gICAgdGhpcy5zaWRlYmFyVGl0bGUgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1NlbGVjdCBhIFNvbmcgKDUpJywge1xuICAgICAgICBmb250RmFtaWx5OiAnTGlsaXRhT25lLCBWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMThweCcsXG4gICAgICAgIGNvbG9yOiAnIzlkMTc0ZCcsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMzUpO1xuXG4gICAgZm9yIChjb25zdCBzb25nIG9mIENIT0lSX1NPTkdTKSB7XG4gICAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMzYpO1xuICAgICAgY29uc3QgYmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgY29uc3QgdGl0bGVUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgLTEwLCBzb25nLnRpdGxlLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgICAgY29sb3I6ICcjM2IxYzRhJyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgICAgY29uc3Qgc3ViVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDEwLCBzb25nLnN1YnRpdGxlLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICAgIGNvbG9yOiAnIzY0NzQ4YicsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgICAgY29udGFpbmVyLmFkZChbYmcsIHRpdGxlVGV4dCwgc3ViVGV4dF0pO1xuICAgICAgY29udGFpbmVyLnNldFNpemUoMjIwLCA1Nik7XG4gICAgICBjb250YWluZXIuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgICBjb250YWluZXIub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICBzb3VuZC51bmxvY2soKTtcbiAgICAgICAgc291bmQucGxheUNsaWNrKCk7XG4gICAgICAgIHNvdW5kLnNldFNvbmcoc29uZy5pZCk7XG4gICAgICAgIGdhbWVTdG9yZS5hY3RpdmVTb25nSWQgPSBzb25nLmlkO1xuICAgICAgICBnYW1lU3RvcmUuc3luY1dpbmRvd0dhbWUoKTtcbiAgICAgICAgdGhpcy5yZWZyZXNoU29uZ0J1dHRvbnMoKTtcbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLnNvbmdCdXR0b25zLnB1c2goeyBzb25nSWQ6IHNvbmcuaWQsIGNvbnRhaW5lciwgYmcsIHRpdGxlVGV4dCwgc3ViVGV4dCB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUd1YXJkaWFucygpOiB2b2lkIHtcbiAgICBHVUFSRElBTl9PUkRFUi5mb3JFYWNoKChjaXR5SWQsIGlkeCkgPT4ge1xuICAgICAgY29uc3QgY2l0eSA9IGdldENpdHlCeUlkKGNpdHlJZCkhO1xuICAgICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKGlkeCA8IDUgPyAxOCA6IDIyKTtcblxuICAgICAgY29uc3QgaGFsbyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAtMTgsIDUwLCBjaXR5LnRoZW1lQ29sb3IsIDAuMjgpO1xuICAgICAgY29uc3QgZ0Jvb3N0ID0gY2l0eS5ndWFyZGlhblNjYWxlQm9vc3QgPz8gMTtcbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIC0yNCwgY2l0eS5ndWFyZGlhbktleSkuc2V0U2NhbGUoMC4yMyAqIGdCb29zdCk7XG5cbiAgICAgIGNvbnN0IGJhZGdlQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgY29uc3QgbmFtZVR4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDQ4LCBjaXR5Lmd1YXJkaWFuTmFtZSwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIFZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICAgIGNvbG9yOiAnIzNiMWM0YScsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgICAgY29uc3Qgc3RhdHVzVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDY0LCBgJHtjaXR5Lmluc3RydW1lbnRMYWJlbH1gLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICAgIGNvbG9yOiAnIzBmNzY2ZScsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgICAgY29udGFpbmVyLmFkZChbaGFsbywgc3ByaXRlLCBiYWRnZUJnLCBuYW1lVHh0LCBzdGF0dXNUZXh0XSk7XG4gICAgICBjb250YWluZXIuc2V0U2l6ZSgxMTIsIDEzOCk7XG4gICAgICBjb250YWluZXIuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgICBjb25zdCBub2RlOiBHdWFyZGlhblN0YWdlTm9kZSA9IHtcbiAgICAgICAgY2l0eSxcbiAgICAgICAgY29udGFpbmVyLFxuICAgICAgICBzcHJpdGUsXG4gICAgICAgIGhhbG8sXG4gICAgICAgIGJhZGdlQmcsXG4gICAgICAgIHN0YXR1c1RleHQsXG4gICAgICAgIGJhc2VZOiAwLFxuICAgICAgICBhY3RpdmU6IHRydWUsXG4gICAgICB9O1xuICAgICAgdGhpcy5yZWZyZXNoR3VhcmRpYW5WaXN1YWwobm9kZSk7XG5cbiAgICAgIGNvbnRhaW5lci5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgIHNvdW5kLnVubG9jaygpO1xuICAgICAgICBub2RlLmFjdGl2ZSA9ICFub2RlLmFjdGl2ZTtcbiAgICAgICAgc291bmQuc2V0R3VhcmRpYW5BY3RpdmUoY2l0eS5pZCwgbm9kZS5hY3RpdmUpO1xuICAgICAgICBzb3VuZC5wbGF5VG9nZ2xlR3VhcmRpYW4obm9kZS5hY3RpdmUpO1xuICAgICAgICB0aGlzLnJlZnJlc2hHdWFyZGlhblZpc3VhbChub2RlKTtcbiAgICAgICAgZ2FtZVN0b3JlLmFjdGl2ZUd1YXJkaWFucyA9IHNvdW5kLmdldEFjdGl2ZUd1YXJkaWFucygpO1xuICAgICAgICBnYW1lU3RvcmUuc3luY1dpbmRvd0dhbWUoKTtcbiAgICAgICAgdGhpcy5hY3RpdmVDb3VudFRleHQuc2V0VGV4dChgU2luZ2luZzogJHtnYW1lU3RvcmUuYWN0aXZlR3VhcmRpYW5zLmxlbmd0aH0gLyAxMGApO1xuICAgICAgfSk7XG5cbiAgICAgIHRoaXMuZ3VhcmRpYW5Ob2Rlcy5wdXNoKG5vZGUpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVDZWxlYnJhdGluZ0NpdGl6ZW5zKCk6IHZvaWQge1xuICAgIEdVQVJESUFOX09SREVSLmZvckVhY2goKGNpdHlJZCwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBjaXR5ID0gZ2V0Q2l0eUJ5SWQoY2l0eUlkKSE7XG4gICAgICBjb25zdCBzcCA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSgwLCAwLCBjaXR5LnRvd25TaGVldEtleSwgaWR4ICUgNClcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuOTYpXG4gICAgICAgIC5zZXREZXB0aCgyNilcbiAgICAgICAgLnNldEZsaXBYKGlkeCA+PSA1KTtcbiAgICAgIHRoaXMuY2VsZWJyYXRpbmdDaXRpemVucy5wdXNoKHsgc3ByaXRlOiBzcCwgYmFzZVk6IDAsIHBoYXNlOiBpZHggKiAwLjY1IH0pO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZWZyZXNoR3VhcmRpYW5WaXN1YWwobm9kZTogR3VhcmRpYW5TdGFnZU5vZGUpOiB2b2lkIHtcbiAgICBub2RlLmJhZGdlQmcuY2xlYXIoKTtcbiAgICBkcmF3Um91bmRlZEJveChcbiAgICAgIG5vZGUuYmFkZ2VCZyxcbiAgICAgIC01OCxcbiAgICAgIDM2LFxuICAgICAgMTE2LFxuICAgICAgNDAsXG4gICAgICAxMyxcbiAgICAgIG5vZGUuYWN0aXZlID8gMHhmZmY4ZmMgOiAweGUyZThmMCxcbiAgICAgIDAuOTYsXG4gICAgICBub2RlLmFjdGl2ZSA/IG5vZGUuY2l0eS50aGVtZUNvbG9yIDogMHg5NGEzYjgsXG4gICAgICAyLjVcbiAgICApO1xuICAgIG5vZGUuc3ByaXRlLnNldEFscGhhKG5vZGUuYWN0aXZlID8gMSA6IDAuNCk7XG4gICAgbm9kZS5oYWxvLnNldFZpc2libGUobm9kZS5hY3RpdmUpO1xuICAgIG5vZGUuc3RhdHVzVGV4dC5zZXRUZXh0KG5vZGUuYWN0aXZlID8gYCR7bm9kZS5jaXR5Lmluc3RydW1lbnRMYWJlbH0gKE9OKWAgOiAnTXV0ZWQgKFRhcCknKTtcbiAgICBub2RlLnN0YXR1c1RleHQuc2V0Q29sb3Iobm9kZS5hY3RpdmUgPyAnIzBmNzY2ZScgOiAnIzY0NzQ4YicpO1xuICB9XG5cbiAgcHJpdmF0ZSByZWZyZXNoU29uZ0J1dHRvbnMoKTogdm9pZCB7XG4gICAgY29uc3QgYWN0aXZlSWQgPSBzb3VuZC5nZXRDdXJyZW50U29uZ0lkKCk7XG4gICAgY29uc3QgcG9ydHJhaXQgPSB0aGlzLnNjYWxlLndpZHRoIDwgNzQwO1xuICAgIGNvbnN0IGJ0blcgPSBwb3J0cmFpdFxuICAgICAgPyBNYXRoLm1heCgxMTUsIE1hdGguZmxvb3IoKHRoaXMuc2lkZWJhclJlY3QudyAtIDM2KSAvIDUpKVxuICAgICAgOiB0aGlzLnNpZGViYXJSZWN0LncgLSAyNDtcbiAgICBjb25zdCBidG5IID0gcG9ydHJhaXQgPyBNYXRoLm1heCg1NCwgdGhpcy5zaWRlYmFyUmVjdC5oIC0gNDYpIDogNTY7XG5cbiAgICBmb3IgKGNvbnN0IGJ0biBvZiB0aGlzLnNvbmdCdXR0b25zKSB7XG4gICAgICBjb25zdCBzb25nID0gZ2V0Q2hvaXJTb25nKGJ0bi5zb25nSWQpO1xuICAgICAgY29uc3QgaXNTZWxlY3RlZCA9IGJ0bi5zb25nSWQgPT09IGFjdGl2ZUlkO1xuICAgICAgYnRuLmJnLmNsZWFyKCk7XG4gICAgICBkcmF3Um91bmRlZEJveChcbiAgICAgICAgYnRuLmJnLFxuICAgICAgICAtYnRuVyAvIDIsXG4gICAgICAgIC1idG5IIC8gMixcbiAgICAgICAgYnRuVyxcbiAgICAgICAgYnRuSCxcbiAgICAgICAgMTQsXG4gICAgICAgIGlzU2VsZWN0ZWQgPyAweGZkZjJmOCA6IDB4ZmZmZmZmLFxuICAgICAgICAxLFxuICAgICAgICBpc1NlbGVjdGVkID8gMHhlYzQ4OTkgOiAweGNiZDVlMSxcbiAgICAgICAgaXNTZWxlY3RlZCA/IDMuNSA6IDJcbiAgICAgICk7XG4gICAgICBidG4udGl0bGVUZXh0LnNldENvbG9yKGlzU2VsZWN0ZWQgPyAnI2JlMTg1ZCcgOiAnIzMzNDE1NScpO1xuICAgICAgYnRuLnN1YlRleHQuc2V0VGV4dChpc1NlbGVjdGVkID8gJyogTk9XIFBMQVlJTkcgKicgOiBzb25nLnN1YnRpdGxlKTtcbiAgICAgIGJ0bi5zdWJUZXh0LnNldENvbG9yKGlzU2VsZWN0ZWQgPyAnI2RiMjc3NycgOiAnIzY0NzQ4YicpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcHVsc2VBY3RpdmVHdWFyZGlhbnMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuY2VsZWJyYXRpbmdDaXRpemVucykge1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogYy5zcHJpdGUsXG4gICAgICAgIHk6IGMuYmFzZVkgLSA3LFxuICAgICAgICBkdXJhdGlvbjogMTMwLFxuICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgIH0pO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IG5vZGUgb2YgdGhpcy5ndWFyZGlhbk5vZGVzKSB7XG4gICAgICBpZiAoIW5vZGUuYWN0aXZlKSBjb250aW51ZTtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IG5vZGUuc3ByaXRlLFxuICAgICAgICB5OiAtMzIsXG4gICAgICAgIGR1cmF0aW9uOiAxMjAsXG4gICAgICAgIHlveW86IHRydWUsXG4gICAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgfSk7XG4gICAgICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuMzIpIHtcbiAgICAgICAgY29uc3Qgbm90ZSA9IHRoaXMuYWRkXG4gICAgICAgICAgLmNpcmNsZShcbiAgICAgICAgICAgIG5vZGUuY29udGFpbmVyLnggKyBQaGFzZXIuTWF0aC5CZXR3ZWVuKC0yNCwgMjQpLFxuICAgICAgICAgICAgbm9kZS5jb250YWluZXIueSAtIDQ4LFxuICAgICAgICAgICAgNSxcbiAgICAgICAgICAgIG5vZGUuY2l0eS50aGVtZUNvbG9yLFxuICAgICAgICAgICAgMC45XG4gICAgICAgICAgKVxuICAgICAgICAgIC5zZXREZXB0aCgzMCk7XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogbm90ZSxcbiAgICAgICAgICB5OiBub3RlLnkgLSAzOCxcbiAgICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgICBzY2FsZTogMS41LFxuICAgICAgICAgIGR1cmF0aW9uOiA3NTAsXG4gICAgICAgICAgZWFzZTogJ1F1YWQuZWFzZU91dCcsXG4gICAgICAgICAgb25Db21wbGV0ZTogKCkgPT4gbm90ZS5kZXN0cm95KCksXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0QWxsKCk6IHZvaWQge1xuICAgIGNvbnN0IHsgd2lkdGgsIGhlaWdodCB9ID0gdGhpcy5zY2FsZTtcbiAgICBjb25zdCBwb3J0cmFpdCA9IHdpZHRoIDwgNzQwO1xuICAgIGNvbnN0IHRvcEggPSA2NjtcblxuICAgIGNvbnN0IGJnRml0ID0gZml0Q292ZXIoMjA0OCwgMTAyNCwgd2lkdGgsIGhlaWdodCk7XG4gICAgdGhpcy5iZ0ltZy5zZXRQb3NpdGlvbihiZ0ZpdC54LCBiZ0ZpdC55KS5zZXRTY2FsZShiZ0ZpdC5zY2FsZSk7XG5cbiAgICAvLyBIVURcbiAgICB0aGlzLmh1ZEJhckJnLmNsZWFyKCk7XG4gICAgZHJhd1JvdW5kZWRCb3godGhpcy5odWRCYXJCZywgMTAsIDgsIHdpZHRoIC0gMjAsIDUyLCAyMiwgMHhmZmY4ZmMsIDAuOTQsIDB4ZWM0ODk5LCAzKTtcbiAgICB0aGlzLmJhY2tCdG4uY29udGFpbmVyLnNldFBvc2l0aW9uKDY4LCAzNCk7XG4gICAgdGhpcy5tdXRlQnRuLmNvbnRhaW5lci5zZXRQb3NpdGlvbih3aWR0aCAtIDc2LCAzNCk7XG4gICAgdGhpcy5hbGxPbkJ0bi5jb250YWluZXIuc2V0UG9zaXRpb24od2lkdGggLSAxOTYsIDM0KTtcblxuICAgIGlmIChwb3J0cmFpdCkge1xuICAgICAgdGhpcy50aXRsZVRleHQuc2V0UG9zaXRpb24od2lkdGggKiAwLjQyLCAyNCkuc2V0Rm9udFNpemUoJzE0cHgnKTtcbiAgICAgIHRoaXMuYWN0aXZlQ291bnRUZXh0LnNldFBvc2l0aW9uKHdpZHRoICogMC40MiwgNDQpLnNldEZvbnRTaXplKCcxM3B4Jyk7XG4gICAgICB0aGlzLmFsbE9uQnRuLmNvbnRhaW5lci5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hbGxPbkJ0bi5jb250YWluZXIuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIHRoaXMudGl0bGVUZXh0LnNldFBvc2l0aW9uKHdpZHRoICogMC4zNywgMzQpLnNldEZvbnRTaXplKCcxOXB4Jyk7XG4gICAgICB0aGlzLmFjdGl2ZUNvdW50VGV4dC5zZXRQb3NpdGlvbih3aWR0aCAtIDMzMiwgMzQpLnNldEZvbnRTaXplKCcxNnB4Jyk7XG4gICAgfVxuXG4gICAgLy8gU3RhZ2UgdnMgU29uZyBTaWRlYmFyXG4gICAgaWYgKHBvcnRyYWl0KSB7XG4gICAgICBjb25zdCBzaWRlSCA9IE1hdGgubWluKDEzOCwgTWF0aC5yb3VuZChoZWlnaHQgKiAwLjI0KSk7XG4gICAgICB0aGlzLnN0YWdlUmVjdCA9IHsgeDogOCwgeTogdG9wSCArIDYsIHc6IHdpZHRoIC0gMTYsIGg6IGhlaWdodCAtIHRvcEggLSBzaWRlSCAtIDE4IH07XG4gICAgICB0aGlzLnNpZGViYXJSZWN0ID0geyB4OiA4LCB5OiBoZWlnaHQgLSBzaWRlSCAtIDgsIHc6IHdpZHRoIC0gMTYsIGg6IHNpZGVIIH07XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHNpZGVXID0gTWF0aC5taW4oMjgwLCBNYXRoLm1heCgyMjAsIE1hdGgucm91bmQod2lkdGggKiAwLjIzKSkpO1xuICAgICAgdGhpcy5zdGFnZVJlY3QgPSB7IHg6IDEwLCB5OiB0b3BIICsgNiwgdzogd2lkdGggLSBzaWRlVyAtIDI0LCBoOiBoZWlnaHQgLSB0b3BIIC0gMTYgfTtcbiAgICAgIHRoaXMuc2lkZWJhclJlY3QgPSB7IHg6IHdpZHRoIC0gc2lkZVcgLSAxMCwgeTogdG9wSCArIDYsIHc6IHNpZGVXLCBoOiBoZWlnaHQgLSB0b3BIIC0gMTYgfTtcbiAgICB9XG5cbiAgICAvLyBQb3NpdGlvbiB0aGUgMTAgR3VhcmRpYW5zIGluIGEgMi1yb3cgY2hvaXIgc2VtaWNpcmNsZSBvbiB0aGUgc3RhZ2VcbiAgICBjb25zdCBnU2NhbGUgPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnN0YWdlUmVjdC53IC8gMTAyMCwgMC41NiwgMS4wKTtcbiAgICBjb25zdCBiYWNrUm93WSA9IHRoaXMuc3RhZ2VSZWN0LnkgKyB0aGlzLnN0YWdlUmVjdC5oICogMC4zNjtcbiAgICBjb25zdCBmcm9udFJvd1kgPSB0aGlzLnN0YWdlUmVjdC55ICsgdGhpcy5zdGFnZVJlY3QuaCAqIDAuNjI7XG5cbiAgICB0aGlzLmd1YXJkaWFuTm9kZXMuZm9yRWFjaCgobm9kZSwgaWR4KSA9PiB7XG4gICAgICBjb25zdCByb3cgPSBpZHggPCA1ID8gMCA6IDE7XG4gICAgICBjb25zdCBjb2wgPSBpZHggJSA1O1xuICAgICAgY29uc3Qgc3BhblcgPSB0aGlzLnN0YWdlUmVjdC53ICogKHJvdyA9PT0gMCA/IDAuOCA6IDAuODYpO1xuICAgICAgY29uc3Qgc3RhcnRYID0gdGhpcy5zdGFnZVJlY3QueCArICh0aGlzLnN0YWdlUmVjdC53IC0gc3BhblcpIC8gMjtcbiAgICAgIGNvbnN0IGd4ID0gc3RhcnRYICsgKChjb2wgKyAwLjUpIC8gNSkgKiBzcGFuVztcbiAgICAgIGNvbnN0IGd5ID0gcm93ID09PSAwID8gYmFja1Jvd1kgOiBmcm9udFJvd1k7XG4gICAgICBub2RlLmJhc2VZID0gZ3k7XG4gICAgICBub2RlLmNvbnRhaW5lci5zZXRQb3NpdGlvbihneCwgZ3kpLnNldFNjYWxlKGdTY2FsZSk7XG4gICAgfSk7XG5cbiAgICAvLyAxMCBDZWxlYnJhdGluZyBDaXRpemVucyBmcm9tIGFsbCAxMCBsZWdlbmRhcnkgY2l0aWVzIGZsYW5raW5nIEVsbGllIGFsb25nIHRoZSBzdGFnZSBmb3JlZ3JvdW5kXG4gICAgY29uc3QgY2l0U2NhbGUgPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnN0YWdlUmVjdC5oICogMC4wOTUsIDM2LCA1NikgLyAyNTI7XG4gICAgY29uc3QgY2l0WSA9IHRoaXMuc3RhZ2VSZWN0LnkgKyB0aGlzLnN0YWdlUmVjdC5oICogMC45NjtcbiAgICB0aGlzLmNlbGVicmF0aW5nQ2l0aXplbnMuZm9yRWFjaCgoYywgaWR4KSA9PiB7XG4gICAgICBjb25zdCBsZWZ0U2lkZSA9IGlkeCA8IDU7XG4gICAgICBjb25zdCBzbG90ID0gaWR4ICUgNTtcbiAgICAgIGNvbnN0IGN4ID0gbGVmdFNpZGVcbiAgICAgICAgPyB0aGlzLnN0YWdlUmVjdC54ICsgdGhpcy5zdGFnZVJlY3QudyAqICgwLjA3ICsgc2xvdCAqIDAuMDgyKVxuICAgICAgICA6IHRoaXMuc3RhZ2VSZWN0LnggKyB0aGlzLnN0YWdlUmVjdC53ICogKDAuNjEgKyBzbG90ICogMC4wODIpO1xuICAgICAgYy5iYXNlWSA9IGNpdFk7XG4gICAgICBjLnNwcml0ZS5zZXRQb3NpdGlvbihjeCwgY2l0WSkuc2V0U2NhbGUoY2l0U2NhbGUpO1xuICAgIH0pO1xuXG4gICAgLy8gRWxsaWUgY2hlZXJpbmcgaW4gZm9yZWdyb3VuZCBib3R0b20tY2VudGVyXG4gICAgdGhpcy5lbGxpZUhlcm9cbiAgICAgIC5zZXRQb3NpdGlvbih0aGlzLnN0YWdlUmVjdC54ICsgdGhpcy5zdGFnZVJlY3QudyAvIDIsIHRoaXMuc3RhZ2VSZWN0LnkgKyB0aGlzLnN0YWdlUmVjdC5oICogMC44OClcbiAgICAgIC5zZXRTY2FsZShQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnN0YWdlUmVjdC5oIC8gMTcwMCwgMC4yLCAwLjMyKSk7XG5cbiAgICAvLyBTaWRlYmFyIFNvbmdzXG4gICAgdGhpcy5zaWRlYmFyQmcuY2xlYXIoKTtcbiAgICBkcmF3Um91bmRlZEJveChcbiAgICAgIHRoaXMuc2lkZWJhckJnLFxuICAgICAgdGhpcy5zaWRlYmFyUmVjdC54LFxuICAgICAgdGhpcy5zaWRlYmFyUmVjdC55LFxuICAgICAgdGhpcy5zaWRlYmFyUmVjdC53LFxuICAgICAgdGhpcy5zaWRlYmFyUmVjdC5oLFxuICAgICAgMjIsXG4gICAgICAweGZmZjhmYyxcbiAgICAgIDAuOTUsXG4gICAgICAweGVjNDg5OSxcbiAgICAgIDNcbiAgICApO1xuXG4gICAgaWYgKHBvcnRyYWl0KSB7XG4gICAgICB0aGlzLnNpZGViYXJUaXRsZVxuICAgICAgICAuc2V0UG9zaXRpb24odGhpcy5zaWRlYmFyUmVjdC54ICsgdGhpcy5zaWRlYmFyUmVjdC53IC8gMiwgdGhpcy5zaWRlYmFyUmVjdC55ICsgMTgpXG4gICAgICAgIC5zZXRGb250U2l6ZSgnMTRweCcpO1xuICAgICAgY29uc3QgYnRuVyA9IE1hdGgubWF4KDExNSwgTWF0aC5mbG9vcigodGhpcy5zaWRlYmFyUmVjdC53IC0gMzYpIC8gNSkpO1xuICAgICAgY29uc3QgYnRuSCA9IE1hdGgubWF4KDU0LCB0aGlzLnNpZGViYXJSZWN0LmggLSA0Nik7XG4gICAgICBjb25zdCBzdGFydFggPSB0aGlzLnNpZGViYXJSZWN0LnggKyAxMCArIGJ0blcgLyAyO1xuICAgICAgY29uc3QgY3kgPSB0aGlzLnNpZGViYXJSZWN0LnkgKyAzOCArIGJ0bkggLyAyO1xuICAgICAgdGhpcy5zb25nQnV0dG9ucy5mb3JFYWNoKChidG4sIGlkeCkgPT4ge1xuICAgICAgICBidG4uY29udGFpbmVyLnNldFBvc2l0aW9uKHN0YXJ0WCArIGlkeCAqIChidG5XICsgNCksIGN5KS5zZXRTaXplKGJ0blcsIGJ0bkgpO1xuICAgICAgICBidG4udGl0bGVUZXh0LnNldEZvbnRTaXplKCcxMXB4Jykuc2V0V29yZFdyYXBXaWR0aChidG5XIC0gMTApO1xuICAgICAgICBidG4uc3ViVGV4dC5zZXRGb250U2l6ZSgnOXB4Jyk7XG4gICAgICB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgY3ggPSB0aGlzLnNpZGViYXJSZWN0LnggKyB0aGlzLnNpZGViYXJSZWN0LncgLyAyO1xuICAgICAgdGhpcy5zaWRlYmFyVGl0bGUuc2V0UG9zaXRpb24oY3gsIHRoaXMuc2lkZWJhclJlY3QueSArIDI4KS5zZXRGb250U2l6ZSgnMThweCcpO1xuICAgICAgY29uc3QgYnRuVyA9IHRoaXMuc2lkZWJhclJlY3QudyAtIDI0O1xuICAgICAgY29uc3QgYXZhaWxIID0gTWF0aC5tYXgoMjYwLCB0aGlzLnNpZGViYXJSZWN0LmggLSA2OCk7XG4gICAgICBjb25zdCBzdGVwWSA9IE1hdGgubWluKDcyLCBhdmFpbEggLyA1KTtcbiAgICAgIGNvbnN0IGZpcnN0WSA9IHRoaXMuc2lkZWJhclJlY3QueSArIDU2ICsgc3RlcFkgLyAyO1xuICAgICAgdGhpcy5zb25nQnV0dG9ucy5mb3JFYWNoKChidG4sIGlkeCkgPT4ge1xuICAgICAgICBidG4uY29udGFpbmVyLnNldFBvc2l0aW9uKGN4LCBmaXJzdFkgKyBpZHggKiBzdGVwWSkuc2V0U2l6ZShidG5XLCA1Nik7XG4gICAgICAgIGJ0bi50aXRsZVRleHQuc2V0Rm9udFNpemUoJzE0cHgnKS5zZXRXb3JkV3JhcFdpZHRoKGJ0blcgLSAxNik7XG4gICAgICAgIGJ0bi5zdWJUZXh0LnNldEZvbnRTaXplKCcxMXB4Jyk7XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLnJlZnJlc2hTb25nQnV0dG9ucygpO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgc291bmQgfSBmcm9tICcuLi9hdWRpbyc7XG5pbXBvcnQgeyBDSVRJRVMgfSBmcm9tICcuLi9kYXRhL2NpdGllcyc7XG5pbXBvcnQgeyBnYW1lU3RvcmUgfSBmcm9tICcuLi9nYW1lU3RhdGUnO1xuaW1wb3J0IHsgaGlkZVRvdWNoR2FtZXBhZCB9IGZyb20gJy4uL3BsYXRmb3JtJztcbmltcG9ydCB7IENpdHlEZWYsIENpdHlJZCB9IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7XG4gIEthd2FpaUJ1dHRvbixcbiAgY3JlYXRlS2F3YWlpQnV0dG9uLFxuICBjcmVhdGVNdXRlQnV0dG9uLFxuICBkcmF3Um91bmRlZEJveCxcbiAgZml0Q292ZXIsXG4gIHNwYXduQ29uZmV0dGlCdXJzdCxcbn0gZnJvbSAnLi4vdWkva2F3YWlpVWknO1xuXG5pbnRlcmZhY2UgS2V5aG9sZU5vZGUge1xuICBjaXR5OiBDaXR5RGVmO1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgZmlsbGVkS2V5OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGZpbGxlZDogYm9vbGVhbjtcbn1cblxuaW50ZXJmYWNlIERyYWdnYWJsZUtleSB7XG4gIGNpdHk6IENpdHlEZWY7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGhvbWVYOiBudW1iZXI7XG4gIGhvbWVZOiBudW1iZXI7XG4gIGluc2VydGVkOiBib29sZWFuO1xufVxuXG5leHBvcnQgY2xhc3MgR2F0ZXNTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgYmdJbWchOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgZWxsaWVIZXJvITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGh1ZEJhckJnITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHRyYXlCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB0aXRsZVRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBwcm9ncmVzc1RleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBoaW50VGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIGJhY2tCdG4hOiBLYXdhaWlCdXR0b247XG4gIHByaXZhdGUgbXV0ZUJ0biE6IEthd2FpaUJ1dHRvbjtcblxuICBwcml2YXRlIGtleWhvbGVzOiBLZXlob2xlTm9kZVtdID0gW107XG4gIHByaXZhdGUga2V5czogRHJhZ2dhYmxlS2V5W10gPSBbXTtcbiAgcHJpdmF0ZSBzZWxlY3RlZEtleUlkOiBDaXR5SWQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBpbnNlcnRlZENvdW50ID0gMDtcbiAgcHJpdmF0ZSBnYXRlRmluaXNoZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSB0b2FzdENvbnRhaW5lcj86IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgdmljdG9yeU1vZGFsPzogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ0dhdGVzU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygnY2l0eV9vZl9sZWdlbmRzX2dhdGVzJykpIHtcbiAgICAgIHRoaXMubG9hZC5pbWFnZSgnY2l0eV9vZl9sZWdlbmRzX2dhdGVzJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9jaXR5X29mX2xlZ2VuZHNfZ2F0ZXMucG5nJyk7XG4gICAgfVxuICAgIGZvciAoY29uc3QgY2l0eSBvZiBDSVRJRVMpIHtcbiAgICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoY2l0eS5rZXlTcHJpdGVLZXkpKSB7XG4gICAgICAgIHRoaXMubG9hZC5pbWFnZShjaXR5LmtleVNwcml0ZUtleSwgY2l0eS5rZXlQYXRoKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIGhpZGVUb3VjaEdhbWVwYWQoKTtcbiAgICB0aGlzLmtleWhvbGVzID0gW107XG4gICAgdGhpcy5rZXlzID0gW107XG4gICAgdGhpcy5zZWxlY3RlZEtleUlkID0gbnVsbDtcbiAgICB0aGlzLmluc2VydGVkQ291bnQgPSAwO1xuICAgIHRoaXMuZ2F0ZUZpbmlzaGVkID0gZmFsc2U7XG4gICAgdGhpcy50b2FzdENvbnRhaW5lciA9IHVuZGVmaW5lZDtcbiAgICB0aGlzLnZpY3RvcnlNb2RhbCA9IHVuZGVmaW5lZDtcblxuICAgIGdhbWVTdG9yZS5zY2VuZU5hbWUgPSAnR2F0ZXNTY2VuZSc7XG4gICAgZ2FtZVN0b3JlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICBnYW1lU3RvcmUuaW5zZXJ0ZWRMb2NrcyA9IFtdO1xuICAgIGdhbWVTdG9yZS5zeW5jV2luZG93R2FtZSgpO1xuXG4gICAgc291bmQucGxheUJnbSgnbWFwJyk7XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0QmFja2dyb3VuZENvbG9yKCcjZGJlYWZlJyk7XG5cbiAgICB0aGlzLmJnSW1nID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2NpdHlfb2ZfbGVnZW5kc19nYXRlcycpLnNldERlcHRoKDEpO1xuICAgIHRoaXMuZWxsaWVIZXJvID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2VsbGllJykuc2V0RGVwdGgoMTIpO1xuXG4gICAgdGhpcy5jcmVhdGVIdWQoKTtcbiAgICB0aGlzLmNyZWF0ZUtleWhvbGVzKCk7XG4gICAgdGhpcy5jcmVhdGVLZXlUcmF5KCk7XG4gICAgdGhpcy5sYXlvdXRBbGwoKTtcblxuICAgIGNvbnN0IG9uUmVzaXplID0gKCkgPT4gdGhpcy5sYXlvdXRBbGwoKTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCBvblJlc2l6ZSk7XG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgb25SZXNpemUpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVIdWQoKTogdm9pZCB7XG4gICAgdGhpcy5odWRCYXJCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMzApO1xuICAgIHRoaXMuYmFja0J0biA9IGNyZWF0ZUthd2FpaUJ1dHRvbihcbiAgICAgIHRoaXMsXG4gICAgICA2OCxcbiAgICAgIDM0LFxuICAgICAgMTA0LFxuICAgICAgMzgsXG4gICAgICAnXHUyMTkwIE1hcCcsXG4gICAgICAweDhiNWNmNixcbiAgICAgIDB4ZmZmZmZmLFxuICAgICAgJyNmZmZmZmYnLFxuICAgICAgKCkgPT4gdGhpcy5zY2VuZS5zdGFydCgnV29ybGRNYXBTY2VuZScpLFxuICAgICAgMTZcbiAgICApO1xuICAgIHRoaXMuYmFja0J0bi5jb250YWluZXIuc2V0RGVwdGgoMzUpO1xuXG4gICAgdGhpcy50aXRsZVRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMzQsICdUaGUgQ2l0eSBvZiBMZWdlbmRzIFx1MjAyMiBHcmFuZCBHYXRlcycsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzIxcHgnLFxuICAgICAgICBjb2xvcjogJyM5ZDE3NGQnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDM1KTtcblxuICAgIHRoaXMucHJvZ3Jlc3NUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDM0LCAnTG9ja3M6IDAgLyAxMCcsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE4cHgnLFxuICAgICAgICBjb2xvcjogJyNiNDUzMDknLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDM1KTtcblxuICAgIHRoaXMubXV0ZUJ0biA9IGNyZWF0ZU11dGVCdXR0b24odGhpcywgMCwgMzQpO1xuICAgIHRoaXMubXV0ZUJ0bi5jb250YWluZXIuc2V0RGVwdGgoMzUpO1xuXG4gICAgdGhpcy50cmF5QmcgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIyKTtcbiAgICB0aGlzLmhpbnRUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdEcmFnIGVhY2ggY2l0eSBrZXkgaW50byBpdHMgbWF0Y2hpbmcgdGhlbWVkIGtleWhvbGUgb24gdGhlIGdhdGUhJywge1xuICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE0cHgnLFxuICAgICAgICBjb2xvcjogJyMzYjFjNGEnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDI2KTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlS2V5aG9sZXMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBjaXR5IG9mIENJVElFUykge1xuICAgICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDE2KTtcbiAgICAgIGNvbnN0IHJpbmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgdGhpcy5kcmF3S2V5aG9sZVJpbmcocmluZywgY2l0eS50aGVtZUNvbG9yLCBmYWxzZSwgZmFsc2UpO1xuXG4gICAgICAvLyBTbWFsbCBrZXlob2xlIHNsb3Qgc2hhcGVcbiAgICAgIGNvbnN0IHNsb3QgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgc2xvdC5maWxsU3R5bGUoMHgxZTFiNGIsIDAuOSk7XG4gICAgICBzbG90LmZpbGxDaXJjbGUoMCwgLTQsIDYpO1xuICAgICAgc2xvdC5maWxsVHJpYW5nbGUoMCwgLTQsIC01LCAxMSwgNSwgMTEpO1xuXG4gICAgICAvLyBTdWJ0bGUgdGhlbWVkIGxhYmVsIGJhZGdlXG4gICAgICBjb25zdCB0YWdXID0gODY7XG4gICAgICBjb25zdCB0YWdCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgICBkcmF3Um91bmRlZEJveCh0YWdCZywgLXRhZ1cgLyAyLCAyMywgdGFnVywgMTgsIDksIDB4ZmZmOGZjLCAwLjkyLCBjaXR5LnRoZW1lQ29sb3IsIDIpO1xuICAgICAgY29uc3QgdGFnVHh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoXG4gICAgICAgICAgMCxcbiAgICAgICAgICAzMixcbiAgICAgICAgICBjaXR5LnJlZ2lvbk5hbWUgPT09ICdTdWItU2FoYXJhbiBBZnJpY2EnXG4gICAgICAgICAgICA/ICdBZnJpY2EnXG4gICAgICAgICAgICA6IGNpdHkucmVnaW9uTmFtZSA9PT0gJ05vcnRoIEFtZXJpY2EnXG4gICAgICAgICAgICAgID8gJ1JlZHdvb2RzJ1xuICAgICAgICAgICAgICA6IGNpdHkucmVnaW9uTmFtZSA9PT0gJ0FtYXpvbiBSYWluZm9yZXN0J1xuICAgICAgICAgICAgICAgID8gJ0FtYXpvbidcbiAgICAgICAgICAgICAgICA6IGNpdHkucmVnaW9uTmFtZSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgICAgZm9udFNpemU6ICcxMHB4JyxcbiAgICAgICAgICAgIGNvbG9yOiAnIzNiMWM0YScsXG4gICAgICAgICAgfVxuICAgICAgICApXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgICAgY29uc3QgZmlsbGVkS2V5ID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKDAsIDAsIGNpdHkua2V5U3ByaXRlS2V5KVxuICAgICAgICAuc2V0U2NhbGUoMC4yKVxuICAgICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAgIGNvbnRhaW5lci5hZGQoW3JpbmcsIHNsb3QsIGZpbGxlZEtleSwgdGFnQmcsIHRhZ1R4dF0pO1xuICAgICAgY29udGFpbmVyLnNldFNpemUoNTIsIDUyKTtcbiAgICAgIGNvbnRhaW5lci5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICAgIGNvbnN0IG5vZGU6IEtleWhvbGVOb2RlID0geyBjaXR5LCBjb250YWluZXIsIHJpbmcsIGZpbGxlZEtleSwgZmlsbGVkOiBmYWxzZSB9O1xuXG4gICAgICAvLyBUYXAgZmFsbGJhY2sgaWYgdXNlciB0YXBzIGEga2V5IHRoZW4gdGFwcyBhIGtleWhvbGVcbiAgICAgIGNvbnRhaW5lci5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLmdhdGVGaW5pc2hlZCB8fCBub2RlLmZpbGxlZCB8fCAhdGhpcy5zZWxlY3RlZEtleUlkKSByZXR1cm47XG4gICAgICAgIGNvbnN0IGNob3NlbiA9IHRoaXMua2V5cy5maW5kKChrKSA9PiBrLmNpdHkuaWQgPT09IHRoaXMuc2VsZWN0ZWRLZXlJZCAmJiAhay5pbnNlcnRlZCk7XG4gICAgICAgIGlmIChjaG9zZW4pIHtcbiAgICAgICAgICB0aGlzLnRyeUluc2VydEtleShjaG9zZW4sIG5vZGUpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5rZXlob2xlcy5wdXNoKG5vZGUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0tleWhvbGVSaW5nKFxuICAgIGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcyxcbiAgICBjb2xvcjogbnVtYmVyLFxuICAgIGhpZ2hsaWdodDogYm9vbGVhbixcbiAgICBmaWxsZWQ6IGJvb2xlYW5cbiAgKTogdm9pZCB7XG4gICAgZy5jbGVhcigpO1xuICAgIGcuZmlsbFN0eWxlKGZpbGxlZCA/IDB4ZmVmM2M3IDogY29sb3IsIGZpbGxlZCA/IDEgOiAwLjg4KTtcbiAgICBnLmZpbGxDaXJjbGUoMCwgMCwgaGlnaGxpZ2h0ID8gMjUgOiAyMik7XG4gICAgZy5saW5lU3R5bGUoaGlnaGxpZ2h0ID8gNCA6IDMsIGZpbGxlZCA/IDB4ZjU5ZTBiIDogMHhmZmZmZmYsIDEpO1xuICAgIGcuc3Ryb2tlQ2lyY2xlKDAsIDAsIGhpZ2hsaWdodCA/IDI1IDogMjIpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVLZXlUcmF5KCk6IHZvaWQge1xuICAgIC8vIFNodWZmbGUgdHJheSBvcmRlciBnZW50bHkgc28gbWF0Y2hpbmcgaXMgZnVuIVxuICAgIGNvbnN0IHRyYXlPcmRlciA9IFsuLi5DSVRJRVNdLnNvcnQoKGEsIGIpID0+IGEuY2l0eU5hbWUubG9jYWxlQ29tcGFyZShiLmNpdHlOYW1lKSk7XG4gICAgZm9yIChjb25zdCBjaXR5IG9mIHRyYXlPcmRlcikge1xuICAgICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDM4KTtcbiAgICAgIGNvbnN0IGJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGRyYXdSb3VuZGVkQm94KGJnLCAtMjgsIC0zOCwgNTYsIDc2LCAxNCwgMHhmZmZmZmYsIDAuOTQsIGNpdHkudGhlbWVDb2xvciwgMi41KTtcbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIC02LCBjaXR5LmtleVNwcml0ZUtleSkuc2V0U2NhbGUoMC4yMSk7XG4gICAgICBjb25zdCBzaG9ydFJlZ2lvbiA9XG4gICAgICAgIGNpdHkucmVnaW9uTmFtZSA9PT0gJ1N1Yi1TYWhhcmFuIEFmcmljYSdcbiAgICAgICAgICA/ICdBZnJpY2EnXG4gICAgICAgICAgOiBjaXR5LnJlZ2lvbk5hbWUgPT09ICdOb3J0aCBBbWVyaWNhJ1xuICAgICAgICAgICAgPyAnUmVkd29vZHMnXG4gICAgICAgICAgICA6IGNpdHkucmVnaW9uTmFtZSA9PT0gJ0FtYXpvbiBSYWluZm9yZXN0J1xuICAgICAgICAgICAgICA/ICdBbWF6b24nXG4gICAgICAgICAgICAgIDogY2l0eS5yZWdpb25OYW1lO1xuICAgICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAyNiwgc2hvcnRSZWdpb24sIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTBweCcsXG4gICAgICAgICAgY29sb3I6ICcjM2IxYzRhJyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgICBjb250YWluZXIuYWRkKFtiZywgc3ByaXRlLCBsYWJlbF0pO1xuICAgICAgY29udGFpbmVyLnNldFNpemUoNjAsIDc4KTtcbiAgICAgIGNvbnRhaW5lci5zZXRJbnRlcmFjdGl2ZSh7IGRyYWdnYWJsZTogdHJ1ZSwgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICAgIHRoaXMuaW5wdXQuc2V0RHJhZ2dhYmxlKGNvbnRhaW5lcik7XG5cbiAgICAgIGNvbnN0IGtleU9iajogRHJhZ2dhYmxlS2V5ID0ge1xuICAgICAgICBjaXR5LFxuICAgICAgICBjb250YWluZXIsXG4gICAgICAgIHNwcml0ZSxcbiAgICAgICAgaG9tZVg6IDAsXG4gICAgICAgIGhvbWVZOiAwLFxuICAgICAgICBpbnNlcnRlZDogZmFsc2UsXG4gICAgICB9O1xuXG4gICAgICBsZXQgZHJhZ1N0YXJ0WCA9IDA7XG4gICAgICBsZXQgZHJhZ1N0YXJ0WSA9IDA7XG5cbiAgICAgIGNvbnRhaW5lci5vbignZHJhZ3N0YXJ0JywgKCkgPT4ge1xuICAgICAgICBpZiAoa2V5T2JqLmluc2VydGVkIHx8IHRoaXMuZ2F0ZUZpbmlzaGVkKSByZXR1cm47XG4gICAgICAgIHNvdW5kLnVubG9jaygpO1xuICAgICAgICBzb3VuZC5wbGF5Q2xpY2soKTtcbiAgICAgICAgZHJhZ1N0YXJ0WCA9IGNvbnRhaW5lci54O1xuICAgICAgICBkcmFnU3RhcnRZID0gY29udGFpbmVyLnk7XG4gICAgICAgIGNvbnRhaW5lci5zZXREZXB0aCg2NSk7XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7IHRhcmdldHM6IGNvbnRhaW5lciwgc2NhbGU6IDEuMTgsIGR1cmF0aW9uOiA5MCB9KTtcbiAgICAgIH0pO1xuXG4gICAgICBjb250YWluZXIub24oJ2RyYWcnLCAoX3B0cjogUGhhc2VyLklucHV0LlBvaW50ZXIsIGRyYWdYOiBudW1iZXIsIGRyYWdZOiBudW1iZXIpID0+IHtcbiAgICAgICAgaWYgKGtleU9iai5pbnNlcnRlZCB8fCB0aGlzLmdhdGVGaW5pc2hlZCkgcmV0dXJuO1xuICAgICAgICBjb250YWluZXIuc2V0UG9zaXRpb24oZHJhZ1gsIGRyYWdZKTtcbiAgICAgICAgdGhpcy5oaWdobGlnaHROZWFyZXN0S2V5aG9sZShkcmFnWCwgZHJhZ1kpO1xuICAgICAgfSk7XG5cbiAgICAgIGNvbnRhaW5lci5vbignZHJhZ2VuZCcsICgpID0+IHtcbiAgICAgICAgaWYgKGtleU9iai5pbnNlcnRlZCB8fCB0aGlzLmdhdGVGaW5pc2hlZCkgcmV0dXJuO1xuICAgICAgICB0aGlzLmNsZWFyS2V5aG9sZUhpZ2hsaWdodHMoKTtcbiAgICAgICAgY29udGFpbmVyLnNldERlcHRoKDM4KTtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHsgdGFyZ2V0czogY29udGFpbmVyLCBzY2FsZTogMS4wLCBkdXJhdGlvbjogOTAgfSk7XG5cbiAgICAgICAgY29uc3QgbW92ZWREaXN0ID0gUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2VlbihkcmFnU3RhcnRYLCBkcmFnU3RhcnRZLCBjb250YWluZXIueCwgY29udGFpbmVyLnkpO1xuICAgICAgICBjb25zdCBuZWFyZXN0ID0gdGhpcy5maW5kTmVhcmVzdEtleWhvbGUoY29udGFpbmVyLngsIGNvbnRhaW5lci55LCA1Nik7XG4gICAgICAgIGlmIChuZWFyZXN0KSB7XG4gICAgICAgICAgdGhpcy50cnlJbnNlcnRLZXkoa2V5T2JqLCBuZWFyZXN0KTtcbiAgICAgICAgfSBlbHNlIGlmIChtb3ZlZERpc3QgPCAxMCkge1xuICAgICAgICAgIC8vIFRhcC10by1zZWxlY3QgYWNjZXNzaWJpbGl0eVxuICAgICAgICAgIHRoaXMuc2VsZWN0ZWRLZXlJZCA9IGtleU9iai5jaXR5LmlkO1xuICAgICAgICAgIHRoaXMuc2hvd1RvYXN0KGBTZWxlY3RlZCAke2tleU9iai5jaXR5LmNpdHlOYW1lfSBrZXkhIE5vdyB0YXAgaXRzIGxvY2sgb24gdGhlIGdhdGUuYCk7XG4gICAgICAgICAgdGhpcy50d2VlbnMuYWRkKHsgdGFyZ2V0czogY29udGFpbmVyLCB4OiBrZXlPYmouaG9tZVgsIHk6IGtleU9iai5ob21lWSwgZHVyYXRpb246IDE1MCB9KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgICAgdGFyZ2V0czogY29udGFpbmVyLFxuICAgICAgICAgICAgeDoga2V5T2JqLmhvbWVYLFxuICAgICAgICAgICAgeToga2V5T2JqLmhvbWVZLFxuICAgICAgICAgICAgZHVyYXRpb246IDI0MCxcbiAgICAgICAgICAgIGVhc2U6ICdCYWNrLmVhc2VPdXQnLFxuICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5rZXlzLnB1c2goa2V5T2JqKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGZpbmROZWFyZXN0S2V5aG9sZSh4OiBudW1iZXIsIHk6IG51bWJlciwgbWF4RGlzdDogbnVtYmVyKTogS2V5aG9sZU5vZGUgfCBudWxsIHtcbiAgICBsZXQgYmVzdDogS2V5aG9sZU5vZGUgfCBudWxsID0gbnVsbDtcbiAgICBsZXQgYmVzdEQgPSBtYXhEaXN0O1xuICAgIGZvciAoY29uc3Qgbm9kZSBvZiB0aGlzLmtleWhvbGVzKSB7XG4gICAgICBpZiAobm9kZS5maWxsZWQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgZCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4oeCwgeSwgbm9kZS5jb250YWluZXIueCwgbm9kZS5jb250YWluZXIueSk7XG4gICAgICBpZiAoZCA8IGJlc3REKSB7XG4gICAgICAgIGJlc3REID0gZDtcbiAgICAgICAgYmVzdCA9IG5vZGU7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBiZXN0O1xuICB9XG5cbiAgcHJpdmF0ZSBoaWdobGlnaHROZWFyZXN0S2V5aG9sZSh4OiBudW1iZXIsIHk6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IG5lYXJlc3QgPSB0aGlzLmZpbmROZWFyZXN0S2V5aG9sZSh4LCB5LCA1Nik7XG4gICAgZm9yIChjb25zdCBub2RlIG9mIHRoaXMua2V5aG9sZXMpIHtcbiAgICAgIGlmIChub2RlLmZpbGxlZCkgY29udGludWU7XG4gICAgICB0aGlzLmRyYXdLZXlob2xlUmluZyhub2RlLnJpbmcsIG5vZGUuY2l0eS50aGVtZUNvbG9yLCBuZWFyZXN0ID09PSBub2RlLCBmYWxzZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjbGVhcktleWhvbGVIaWdobGlnaHRzKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3Qgbm9kZSBvZiB0aGlzLmtleWhvbGVzKSB7XG4gICAgICBpZiAoIW5vZGUuZmlsbGVkKSB7XG4gICAgICAgIHRoaXMuZHJhd0tleWhvbGVSaW5nKG5vZGUucmluZywgbm9kZS5jaXR5LnRoZW1lQ29sb3IsIGZhbHNlLCBmYWxzZSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB0cnlJbnNlcnRLZXkoa2V5T2JqOiBEcmFnZ2FibGVLZXksIG5vZGU6IEtleWhvbGVOb2RlKTogdm9pZCB7XG4gICAgaWYgKGtleU9iai5jaXR5LmlkID09PSBub2RlLmNpdHkuaWQpIHtcbiAgICAgIGtleU9iai5pbnNlcnRlZCA9IHRydWU7XG4gICAgICBub2RlLmZpbGxlZCA9IHRydWU7XG4gICAgICB0aGlzLnNlbGVjdGVkS2V5SWQgPSBudWxsO1xuICAgICAgdGhpcy5pbnNlcnRlZENvdW50Kys7XG5cbiAgICAgIGdhbWVTdG9yZS5pbnNlcnRlZExvY2tzID0gWy4uLmdhbWVTdG9yZS5pbnNlcnRlZExvY2tzLCBub2RlLmNpdHkuaWRdO1xuICAgICAgZ2FtZVN0b3JlLnN5bmNXaW5kb3dHYW1lKCk7XG5cbiAgICAgIHNvdW5kLnBsYXlMb2NrU25hcCh0aGlzLmluc2VydGVkQ291bnQgLSAxKTtcbiAgICAgIHRoaXMuZHJhd0tleWhvbGVSaW5nKG5vZGUucmluZywgbm9kZS5jaXR5LnRoZW1lQ29sb3IsIGZhbHNlLCB0cnVlKTtcbiAgICAgIG5vZGUuZmlsbGVkS2V5LnNldFZpc2libGUodHJ1ZSk7XG4gICAgICBzcGF3bkNvbmZldHRpQnVyc3QodGhpcywgbm9kZS5jb250YWluZXIueCwgbm9kZS5jb250YWluZXIueSwgMTYsIDYwKTtcblxuICAgICAga2V5T2JqLmNvbnRhaW5lci5kaXNhYmxlSW50ZXJhY3RpdmUoKTtcbiAgICAgIGtleU9iai5jb250YWluZXIuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAgIHRoaXMucHJvZ3Jlc3NUZXh0LnNldFRleHQoYExvY2tzOiAke3RoaXMuaW5zZXJ0ZWRDb3VudH0gLyAxMGApO1xuXG4gICAgICBpZiAodGhpcy5pbnNlcnRlZENvdW50ID49IDEwKSB7XG4gICAgICAgIHRoaXMub3BlbkdyYW5kR2F0ZXMoKTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgc291bmQucGxheUxvY2tNaXNtYXRjaCgpO1xuICAgICAgdGhpcy5zaG93VG9hc3QoYFRoYXQga2V5IGJlbG9uZ3MgdG8gJHtrZXlPYmouY2l0eS5yZWdpb25OYW1lfSEgTWF0Y2ggdGhlIGNyZXN0IG9uIHRoZSBnYXRlLmApO1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czoga2V5T2JqLmNvbnRhaW5lcixcbiAgICAgICAgeDoga2V5T2JqLmhvbWVYLFxuICAgICAgICB5OiBrZXlPYmouaG9tZVksXG4gICAgICAgIGR1cmF0aW9uOiAyNjAsXG4gICAgICAgIGVhc2U6ICdCYWNrLmVhc2VPdXQnLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBvcGVuR3JhbmRHYXRlcygpOiB2b2lkIHtcbiAgICB0aGlzLmdhdGVGaW5pc2hlZCA9IHRydWU7XG4gICAgZ2FtZVN0b3JlLm1hcmtHYXRlc09wZW5lZCgpO1xuICAgIHNvdW5kLnBsYXlHYXRlT3BlbkZhbmZhcmUoKTtcblxuICAgIGNvbnN0IHsgd2lkdGgsIGhlaWdodCB9ID0gdGhpcy5zY2FsZTtcbiAgICBzcGF3bkNvbmZldHRpQnVyc3QodGhpcywgd2lkdGggKiAwLjUsIGhlaWdodCAqIDAuNDIsIDg1LCA5MCk7XG4gICAgdGhpcy50aW1lLmRlbGF5ZWRDYWxsKDM1MCwgKCkgPT4gc3Bhd25Db25mZXR0aUJ1cnN0KHRoaXMsIHdpZHRoICogMC4zNSwgaGVpZ2h0ICogMC4zNSwgNDUsIDkwKSk7XG4gICAgdGhpcy50aW1lLmRlbGF5ZWRDYWxsKDU1MCwgKCkgPT4gc3Bhd25Db25mZXR0aUJ1cnN0KHRoaXMsIHdpZHRoICogMC42NSwgaGVpZ2h0ICogMC4zNSwgNDUsIDkwKSk7XG5cbiAgICAvLyBHbG93aW5nIGdvbGRlbiBsaWdodCBwb3J0YWwgZWZmZWN0IGluIGNlbnRlciBvZiB0aGUgZG9vcnNcbiAgICBjb25zdCBnbG93ID0gdGhpcy5hZGQuZWxsaXBzZSh3aWR0aCAqIDAuNSwgaGVpZ2h0ICogMC40NSwgNDAsIDI2MCwgMHhmZWY5YzMsIDAuOSkuc2V0RGVwdGgoMjApO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBnbG93LFxuICAgICAgc2NhbGVYOiA3LFxuICAgICAgc2NhbGVZOiAxLjUsXG4gICAgICBhbHBoYTogMC45NixcbiAgICAgIGR1cmF0aW9uOiA5MDAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgfSk7XG5cbiAgICB0aGlzLnRpbWUuZGVsYXllZENhbGwoOTUwLCAoKSA9PiB7XG4gICAgICBjb25zdCBtb2RhbCA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCg5NSk7XG4gICAgICB0aGlzLnZpY3RvcnlNb2RhbCA9IG1vZGFsO1xuICAgICAgY29uc3Qgc2NyaW0gPSB0aGlzLmFkZC5yZWN0YW5nbGUod2lkdGggLyAyLCBoZWlnaHQgLyAyLCB3aWR0aCwgaGVpZ2h0LCAweDFlMTAzOCwgMC40OCk7XG4gICAgICBzY3JpbS5zZXRJbnRlcmFjdGl2ZSgpO1xuXG4gICAgICBjb25zdCBjYXJkVyA9IE1hdGgubWluKDU0MCwgd2lkdGggLSAzNik7XG4gICAgICBjb25zdCBjYXJkSCA9IE1hdGgubWluKDI4MCwgaGVpZ2h0IC0gNDgpO1xuICAgICAgY29uc3QgY3ggPSB3aWR0aCAvIDI7XG4gICAgICBjb25zdCBjeSA9IGhlaWdodCAvIDI7XG5cbiAgICAgIGNvbnN0IGNhcmQgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgZHJhd1JvdW5kZWRCb3goY2FyZCwgY3ggLSBjYXJkVyAvIDIsIGN5IC0gY2FyZEggLyAyLCBjYXJkVywgY2FyZEgsIDMwLCAweGZmZmJlYiwgMC45OCwgMHhmYmJmMjQsIDUpO1xuXG4gICAgICBjb25zdCBoMSA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KGN4LCBjeSAtIDY2LCAnVGhlIEdhdGVzIEFyZSBPcGVuIScsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnTGlsaXRhT25lLCBWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICczMnB4JyxcbiAgICAgICAgICBjb2xvcjogJyNiZTE4NWQnLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAgIGNvbnN0IGJvZHkgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dChcbiAgICAgICAgICBjeCxcbiAgICAgICAgICBjeSAtIDEwLFxuICAgICAgICAgICdBbGwgMTAga2V5cyB1bmxvY2tlZCBUaGUgQ2l0eSBvZiBMZWdlbmRzIVxcbkhlYXIgYWxsIHRlbiBsZWdlbmRhcnkgZ3VhcmRpYW5zIHNpbmcgdG9nZXRoZXIgaW4gaGFybW9ueSEnLFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgICAgICBmb250U2l6ZTogJzE2cHgnLFxuICAgICAgICAgICAgY29sb3I6ICcjNDc1NTY5JyxcbiAgICAgICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgICAgICAgIHdvcmRXcmFwOiB7IHdpZHRoOiBjYXJkVyAtIDQ4IH0sXG4gICAgICAgICAgfVxuICAgICAgICApXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgICAgY29uc3QgZW50ZXJCdG4gPSBjcmVhdGVLYXdhaWlCdXR0b24oXG4gICAgICAgIHRoaXMsXG4gICAgICAgIGN4LFxuICAgICAgICBjeSArIDc0LFxuICAgICAgICAyNTAsXG4gICAgICAgIDUyLFxuICAgICAgICAnRW50ZXIgQ2l0eSBvZiBMZWdlbmRzIScsXG4gICAgICAgIDB4MTRiOGE2LFxuICAgICAgICAweGZmZmZmZixcbiAgICAgICAgJyNmZmZmZmYnLFxuICAgICAgICAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5zY2VuZS5zdGFydCgnQ2hvaXJTY2VuZScpO1xuICAgICAgICB9LFxuICAgICAgICAyMFxuICAgICAgKTtcblxuICAgICAgbW9kYWwuYWRkKFtzY3JpbSwgY2FyZCwgaDEsIGJvZHksIGVudGVyQnRuLmNvbnRhaW5lcl0pO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93VG9hc3QobWVzc2FnZTogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKHRoaXMudG9hc3RDb250YWluZXIpIHtcbiAgICAgIHRoaXMudG9hc3RDb250YWluZXIuZGVzdHJveSgpO1xuICAgIH1cbiAgICBjb25zdCB7IHdpZHRoIH0gPSB0aGlzLnNjYWxlO1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcih3aWR0aCAvIDIsIDg0KS5zZXREZXB0aCg3NSk7XG4gICAgdGhpcy50b2FzdENvbnRhaW5lciA9IGNvbnRhaW5lcjtcblxuICAgIGNvbnN0IHcgPSBNYXRoLm1pbih3aWR0aCAtIDM2LCBNYXRoLm1heCgyNjAsIG1lc3NhZ2UubGVuZ3RoICogNy44ICsgMzgpKTtcbiAgICBjb25zdCBiZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgZHJhd1JvdW5kZWRCb3goYmcsIC13IC8gMiwgLTE3LCB3LCAzNCwgMTcsIDB4M2IxYzRhLCAwLjkyLCAweGZlZjA4YSwgMik7XG4gICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsIG1lc3NhZ2UsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgY29sb3I6ICcjZmZmZmZmJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgY29udGFpbmVyLmFkZChbYmcsIHR4dF0pO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IGNvbnRhaW5lcixcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZGVsYXk6IDIwMDAsXG4gICAgICBkdXJhdGlvbjogMzUwLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy50b2FzdENvbnRhaW5lciA9PT0gY29udGFpbmVyKSB0aGlzLnRvYXN0Q29udGFpbmVyID0gdW5kZWZpbmVkO1xuICAgICAgICBjb250YWluZXIuZGVzdHJveSgpO1xuICAgICAgfSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0QWxsKCk6IHZvaWQge1xuICAgIGNvbnN0IHsgd2lkdGgsIGhlaWdodCB9ID0gdGhpcy5zY2FsZTtcbiAgICBjb25zdCBjb21wYWN0ID0gd2lkdGggPCA3MjA7XG5cbiAgICAvLyBDb3ZlciBiYWNrZ3JvdW5kXG4gICAgY29uc3QgYmdGaXQgPSBmaXRDb3ZlcigyMDQ4LCAxMDI0LCB3aWR0aCwgaGVpZ2h0KTtcbiAgICB0aGlzLmJnSW1nLnNldFBvc2l0aW9uKGJnRml0LngsIGJnRml0LnkpLnNldFNjYWxlKGJnRml0LnNjYWxlKTtcblxuICAgIC8vIEVsbGllIHN0YW5kaW5nIGV4Y2l0ZWRseSBieSB0aGUgbGVmdCBzbm93ZHJpZnRcbiAgICB0aGlzLmVsbGllSGVyb1xuICAgICAgLnNldFBvc2l0aW9uKE1hdGgubWF4KDc2LCB3aWR0aCAqIDAuMTQpLCBoZWlnaHQgKiAwLjY1KVxuICAgICAgLnNldFNjYWxlKFBoYXNlci5NYXRoLkNsYW1wKGhlaWdodCAvIDE0NTAsIDAuMywgMC40OCkpO1xuXG4gICAgLy8gVG9wIEhVRFxuICAgIHRoaXMuaHVkQmFyQmcuY2xlYXIoKTtcbiAgICBkcmF3Um91bmRlZEJveCh0aGlzLmh1ZEJhckJnLCAxMCwgOCwgd2lkdGggLSAyMCwgNTIsIDIyLCAweGZmZjhmYywgMC45NCwgMHhmYmJmMjQsIDMpO1xuICAgIHRoaXMuYmFja0J0bi5jb250YWluZXIuc2V0UG9zaXRpb24oNjgsIDM0KTtcbiAgICB0aGlzLm11dGVCdG4uY29udGFpbmVyLnNldFBvc2l0aW9uKHdpZHRoIC0gNzYsIDM0KTtcblxuICAgIGlmIChjb21wYWN0KSB7XG4gICAgICB0aGlzLnRpdGxlVGV4dC5zZXRQb3NpdGlvbih3aWR0aCAqIDAuNDUsIDI0KS5zZXRGb250U2l6ZSgnMTVweCcpO1xuICAgICAgdGhpcy5wcm9ncmVzc1RleHQuc2V0UG9zaXRpb24od2lkdGggKiAwLjQ1LCA0NCkuc2V0Rm9udFNpemUoJzE0cHgnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50aXRsZVRleHQuc2V0UG9zaXRpb24od2lkdGggKiAwLjQzLCAzNCkuc2V0Rm9udFNpemUoJzIwcHgnKTtcbiAgICAgIHRoaXMucHJvZ3Jlc3NUZXh0LnNldFBvc2l0aW9uKHdpZHRoIC0gMjEwLCAzNCkuc2V0Rm9udFNpemUoJzE4cHgnKTtcbiAgICB9XG5cbiAgICAvLyBQb3NpdGlvbiAxMCBrZXlob2xlcyBvbiB0aGUgZ3JhbmQgZG9vcnMgcmVsYXRpdmUgdG8gdGhlIGNvdmVyLXNjYWxlZCBiYWNrZ3JvdW5kXG4gICAgY29uc3QgaW1nVyA9IDIwNDggKiBiZ0ZpdC5zY2FsZTtcbiAgICBjb25zdCBpbWdIID0gMTAyNCAqIGJnRml0LnNjYWxlO1xuICAgIGNvbnN0IGltZ0xlZnQgPSBiZ0ZpdC54IC0gaW1nVyAvIDI7XG4gICAgY29uc3QgaW1nVG9wID0gYmdGaXQueSAtIGltZ0ggLyAyO1xuXG4gICAgY29uc3QgbG9ja1NjYWxlID0gUGhhc2VyLk1hdGguQ2xhbXAoaGVpZ2h0IC8gODUwLCAwLjcyLCAxLjA1KTtcbiAgICBmb3IgKGNvbnN0IG5vZGUgb2YgdGhpcy5rZXlob2xlcykge1xuICAgICAgY29uc3QgbHggPSBpbWdMZWZ0ICsgbm9kZS5jaXR5LmxvY2tOeCAqIGltZ1c7XG4gICAgICBjb25zdCBseSA9IGltZ1RvcCArIG5vZGUuY2l0eS5sb2NrTnkgKiBpbWdIO1xuICAgICAgbm9kZS5jb250YWluZXIuc2V0UG9zaXRpb24obHgsIGx5KS5zZXRTY2FsZShsb2NrU2NhbGUpO1xuICAgIH1cblxuICAgIC8vIEJvdHRvbSBLZXkgVHJheSAoMiByb3dzIG9uIGNvbXBhY3QsIDEgcm93IG9uIHdpZGUpXG4gICAgY29uc3QgdHdvUm93cyA9IHdpZHRoIDwgNzYwO1xuICAgIGNvbnN0IHRyYXlIID0gdHdvUm93cyA/IDE3NCA6IDExMjtcbiAgICBjb25zdCB0cmF5VyA9IE1hdGgubWluKHdpZHRoIC0gMjQsIHR3b1Jvd3MgPyB3aWR0aCAtIDIwIDogODgwKTtcbiAgICBjb25zdCB0cmF5WCA9IHdpZHRoIC8gMiAtIHRyYXlXIC8gMjtcbiAgICBjb25zdCB0cmF5WSA9IGhlaWdodCAtIHRyYXlIIC0gMTA7XG5cbiAgICB0aGlzLnRyYXlCZy5jbGVhcigpO1xuICAgIGRyYXdSb3VuZGVkQm94KHRoaXMudHJheUJnLCB0cmF5WCwgdHJheVksIHRyYXlXLCB0cmF5SCwgMjIsIDB4ZmZmOGZjLCAwLjk0LCAweGZmN2ViNiwgMyk7XG4gICAgdGhpcy5oaW50VGV4dC5zZXRQb3NpdGlvbih3aWR0aCAvIDIsIHRyYXlZICsgMTYpLnNldEZvbnRTaXplKGNvbXBhY3QgPyAnMTFweCcgOiAnMTRweCcpO1xuXG4gICAgY29uc3QgY29scyA9IHR3b1Jvd3MgPyA1IDogMTA7XG4gICAgY29uc3QgY29sU3BhY2luZyA9ICh0cmF5VyAtIDI0KSAvIGNvbHM7XG4gICAgY29uc3Qga2V5U2NhbGUgPSB0d29Sb3dzID8gMC43OCA6IE1hdGgubWluKDEuMCwgY29sU3BhY2luZyAvIDcyKTtcblxuICAgIHRoaXMua2V5cy5mb3JFYWNoKChrLCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IHJvdyA9IHR3b1Jvd3MgPyBNYXRoLmZsb29yKGlkeCAvIDUpIDogMDtcbiAgICAgIGNvbnN0IGNvbCA9IHR3b1Jvd3MgPyBpZHggJSA1IDogaWR4O1xuICAgICAgY29uc3QgaHggPSB0cmF5WCArIDEyICsgY29sU3BhY2luZyAqIChjb2wgKyAwLjUpO1xuICAgICAgY29uc3QgaHkgPSB0cmF5WSArICh0d29Sb3dzID8gNTYgKyByb3cgKiA3NCA6IDY2KTtcbiAgICAgIGsuaG9tZVggPSBoeDtcbiAgICAgIGsuaG9tZVkgPSBoeTtcbiAgICAgIGlmICghay5pbnNlcnRlZCkge1xuICAgICAgICBrLmNvbnRhaW5lci5zZXRQb3NpdGlvbihoeCwgaHkpLnNldFNjYWxlKGtleVNjYWxlKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IHNvdW5kIH0gZnJvbSAnLi4vYXVkaW8nO1xuaW1wb3J0IHsgZ2V0Q2l0eUJ5SWQgfSBmcm9tICcuLi9kYXRhL2NpdGllcyc7XG5pbXBvcnQgeyBnYW1lU3RvcmUgfSBmcm9tICcuLi9nYW1lU3RhdGUnO1xuaW1wb3J0IHsgaGlkZVRvdWNoR2FtZXBhZCB9IGZyb20gJy4uL3BsYXRmb3JtJztcbmltcG9ydCB7IENpdGl6ZW5BY3RvckRlZiwgQ2l0eURlZiwgQ2l0eUlkLCBIaWRkZW5JdGVtRGVmLCBUb3duUHJvcERlZiB9IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7XG4gIEthd2FpaUJ1dHRvbixcbiAgY3JlYXRlS2F3YWlpQnV0dG9uLFxuICBjcmVhdGVNdXRlQnV0dG9uLFxuICBkcmF3Um91bmRlZEJveCxcbiAgZml0Q29udGFpbixcbiAgc3Bhd25Db25mZXR0aUJ1cnN0LFxufSBmcm9tICcuLi91aS9rYXdhaWlVaSc7XG5cbmludGVyZmFjZSBTY2VuZUl0ZW1FbnRyeSB7XG4gIGRlZjogSGlkZGVuSXRlbURlZjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHNoYWRvdzogUGhhc2VyLkdhbWVPYmplY3RzLkVsbGlwc2U7XG4gIGdsb3c6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgZm91bmQ6IGJvb2xlYW47XG4gIGhpbnRNdWx0aXBsaWVyOiBudW1iZXI7XG4gIGdsb3dBY3RpdmU6IGJvb2xlYW47XG59XG5cbmludGVyZmFjZSBUb3duUHJvcEVudHJ5IHtcbiAgZGVmOiBUb3duUHJvcERlZjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG59XG5cbmludGVyZmFjZSBDaXRpemVuQWN0b3Ige1xuICBkZWY6IENpdGl6ZW5BY3RvckRlZjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHNoYWRvdzogUGhhc2VyLkdhbWVPYmplY3RzLkVsbGlwc2U7XG4gIGN1ck54OiBudW1iZXI7XG4gIGN1ck55OiBudW1iZXI7XG4gIHdwSW5kZXg6IG51bWJlcjtcbiAgZGlyOiAxIHwgLTE7XG4gIHBhdXNlVGltZXI6IG51bWJlcjtcbiAgd2Fsa1BoYXNlOiBudW1iZXI7XG4gIGVtb3RlQ29vbGRvd246IG51bWJlcjtcbiAgaG9wVGltZXI6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFNpZGViYXJDYXJkRW50cnkge1xuICBkZWY6IEhpZGRlbkl0ZW1EZWY7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgYmc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgaWNvbjogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBuYW1lVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHN0YXR1c1RleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xufVxuXG5leHBvcnQgY2xhc3MgU2VhcmNoU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIGNpdHkhOiBDaXR5RGVmO1xuICBwcml2YXRlIHBsYXlSZWN0ID0geyB4OiAwLCB5OiAwLCB3OiA5MDAsIGg6IDYwMCB9O1xuICBwcml2YXRlIGltZ0JvdW5kcyA9IHsgeDogMCwgeTogMCwgdzogOTAwLCBoOiA0NTAsIHNjYWxlOiAxIH07XG4gIHByaXZhdGUgc2lkZWJhclJlY3QgPSB7IHg6IDkyMCwgeTogNzAsIHc6IDM0MCwgaDogNjMwIH07XG5cbiAgcHJpdmF0ZSBiZ0ltYWdlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGZyYW1lR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgaHVkQmFyQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgc2lkZWJhckJnITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuXG4gIHByaXZhdGUgdGl0bGVUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgZm91bmRDb3VudGVyVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHNpZGViYXJQcm9tcHRUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgYmFja0J0biE6IEthd2FpaUJ1dHRvbjtcbiAgcHJpdmF0ZSBtdXRlQnRuITogS2F3YWlpQnV0dG9uO1xuICBwcml2YXRlIGhpbnRCdG4/OiBLYXdhaWlCdXR0b247XG4gIHByaXZhdGUgaGludEJ0blBvcnRyYWl0OiBib29sZWFuIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgZ3VhcmRpYW5NaW5pITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuXG4gIHByaXZhdGUgc2NlbmVJdGVtczogU2NlbmVJdGVtRW50cnlbXSA9IFtdO1xuICBwcml2YXRlIHRvd25Qcm9wczogVG93blByb3BFbnRyeVtdID0gW107XG4gIHByaXZhdGUgY2l0aXplbnM6IENpdGl6ZW5BY3RvcltdID0gW107XG4gIHByaXZhdGUgc2lkZWJhckNhcmRzOiBTaWRlYmFyQ2FyZEVudHJ5W10gPSBbXTtcblxuICBwcml2YXRlIGFjdGl2ZUl0ZW1OYW1lOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBmb3VuZFNldCA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBwcml2YXRlIHBlbmFsdHlBY3RpdmUgPSBmYWxzZTtcbiAgcHJpdmF0ZSBwZW5hbHR5QmFubmVyPzogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSB0b2FzdENvbnRhaW5lcj86IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgbW9kYWxPdmVybGF5PzogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBpbnRyb09wZW4gPSB0cnVlO1xuICBwcml2YXRlIHZpY3RvcnlPcGVuID0gZmFsc2U7XG4gIHByaXZhdGUgcGVuZGluZ0NpdHlJZDogQ2l0eUlkID0gJ2dyZWVubGFuZCc7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdTZWFyY2hTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgaW5pdChkYXRhPzogeyBjaXR5SWQ/OiBDaXR5SWQgfSk6IHZvaWQge1xuICAgIHRoaXMucGVuZGluZ0NpdHlJZCA9IGRhdGE/LmNpdHlJZCA/PyBnYW1lU3RvcmUuY3VycmVudENpdHlJZCA/PyAnZ3JlZW5sYW5kJztcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIGNvbnN0IGNpdHkgPSBnZXRDaXR5QnlJZCh0aGlzLnBlbmRpbmdDaXR5SWQpID8/IGdldENpdHlCeUlkKCdncmVlbmxhbmQnKSE7XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cyhjaXR5LmJnS2V5KSkge1xuICAgICAgdGhpcy5sb2FkLmltYWdlKGNpdHkuYmdLZXksIGNpdHkuYmdQYXRoKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cyhjaXR5Lmd1YXJkaWFuS2V5KSkge1xuICAgICAgdGhpcy5sb2FkLmltYWdlKGNpdHkuZ3VhcmRpYW5LZXksIGNpdHkuZ3VhcmRpYW5QYXRoKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cyhjaXR5LmtleVNwcml0ZUtleSkpIHtcbiAgICAgIHRoaXMubG9hZC5pbWFnZShjaXR5LmtleVNwcml0ZUtleSwgY2l0eS5rZXlQYXRoKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cyhjaXR5Lml0ZW1zU2hlZXRLZXkpKSB7XG4gICAgICB0aGlzLmxvYWQuc3ByaXRlc2hlZXQoY2l0eS5pdGVtc1NoZWV0S2V5LCBjaXR5Lml0ZW1zU2hlZXRQYXRoLCB7XG4gICAgICAgIGZyYW1lV2lkdGg6IDUxMixcbiAgICAgICAgZnJhbWVIZWlnaHQ6IDUxMixcbiAgICAgIH0pO1xuICAgIH1cbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKGNpdHkudG93blNoZWV0S2V5KSkge1xuICAgICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KGNpdHkudG93blNoZWV0S2V5LCBjaXR5LnRvd25TaGVldFBhdGgsIHtcbiAgICAgICAgZnJhbWVXaWR0aDogY2l0eS50b3duU2hlZXRGcmFtZVNpemUsXG4gICAgICAgIGZyYW1lSGVpZ2h0OiBjaXR5LnRvd25TaGVldEZyYW1lU2l6ZSxcbiAgICAgIH0pO1xuICAgIH1cbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKGNpdHkucGhvdG9LZXkpKSB7XG4gICAgICB0aGlzLmxvYWQuaW1hZ2UoY2l0eS5waG90b0tleSwgY2l0eS5waG90b1BhdGgpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoZGF0YT86IHsgY2l0eUlkPzogQ2l0eUlkIH0pOiB2b2lkIHtcbiAgICBoaWRlVG91Y2hHYW1lcGFkKCk7XG4gICAgY29uc3QgY2hvc2VuSWQgPSBkYXRhPy5jaXR5SWQgPz8gdGhpcy5wZW5kaW5nQ2l0eUlkID8/IGdhbWVTdG9yZS5jdXJyZW50Q2l0eUlkID8/ICdncmVlbmxhbmQnO1xuICAgIHRoaXMuY2l0eSA9IGdldENpdHlCeUlkKGNob3NlbklkKSA/PyBnZXRDaXR5QnlJZCgnZ3JlZW5sYW5kJykhO1xuXG4gICAgdGhpcy5zY2VuZUl0ZW1zID0gW107XG4gICAgdGhpcy50b3duUHJvcHMgPSBbXTtcbiAgICB0aGlzLmNpdGl6ZW5zID0gW107XG4gICAgdGhpcy5zaWRlYmFyQ2FyZHMgPSBbXTtcbiAgICB0aGlzLmFjdGl2ZUl0ZW1OYW1lID0gbnVsbDtcbiAgICB0aGlzLmZvdW5kU2V0LmNsZWFyKCk7XG4gICAgdGhpcy5wZW5hbHR5QWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy5pbnRyb09wZW4gPSB0cnVlO1xuICAgIHRoaXMudmljdG9yeU9wZW4gPSBmYWxzZTtcbiAgICB0aGlzLnBlbmFsdHlCYW5uZXIgPSB1bmRlZmluZWQ7XG4gICAgdGhpcy50b2FzdENvbnRhaW5lciA9IHVuZGVmaW5lZDtcbiAgICB0aGlzLm1vZGFsT3ZlcmxheSA9IHVuZGVmaW5lZDtcbiAgICB0aGlzLmhpbnRCdG4gPSB1bmRlZmluZWQ7XG4gICAgdGhpcy5oaW50QnRuUG9ydHJhaXQgPSBudWxsO1xuXG4gICAgZ2FtZVN0b3JlLnNjZW5lTmFtZSA9ICdTZWFyY2hTY2VuZSc7XG4gICAgZ2FtZVN0b3JlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICBnYW1lU3RvcmUuY3VycmVudENpdHlJZCA9IHRoaXMuY2l0eS5pZDtcbiAgICBnYW1lU3RvcmUuYWN0aXZlU2VhcmNoSXRlbSA9IG51bGw7XG4gICAgZ2FtZVN0b3JlLmZvdW5kSXRlbXMgPSBbXTtcbiAgICBnYW1lU3RvcmUucGVuYWx0eUFjdGl2ZSA9IGZhbHNlO1xuICAgIGdhbWVTdG9yZS5zeW5jV2luZG93R2FtZSgpO1xuXG4gICAgc291bmQucGxheUJnbSgnc2VhcmNoJyk7XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0QmFja2dyb3VuZENvbG9yKCcjZmRlYmY0Jyk7XG5cbiAgICAvLyBCdXN0bGluZyBrYXdhaWkgY2l0eSBiYWNrZHJvcCArIGludGVyYWN0aXZlIGNsaWNrIHN1cmZhY2VcbiAgICB0aGlzLmZyYW1lR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIpO1xuICAgIHRoaXMuYmdJbWFnZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsIHRoaXMuY2l0eS5iZ0tleSkuc2V0T3JpZ2luKDAsIDApLnNldERlcHRoKDUpO1xuICAgIHRoaXMuYmdJbWFnZS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgdGhpcy5iZ0ltYWdlLm9uKCdwb2ludGVyZG93bicsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgdGhpcy5oYW5kbGVDaXR5U2NlbmVDbGljayhwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNwYXduVG93blByb3BzKCk7XG4gICAgdGhpcy5lbnN1cmVHbG93VGV4dHVyZSgpO1xuICAgIHRoaXMuc3Bhd25IaWRkZW5JdGVtcygpO1xuICAgIHRoaXMuc3Bhd25CdXN5Q3Jvd2QoKTtcbiAgICB0aGlzLmNyZWF0ZUh1ZEFuZFNpZGViYXIoKTtcbiAgICB0aGlzLmxheW91dEFsbCgpO1xuICAgIHRoaXMucmVmcmVzaFNpZGViYXJTdHlsZXMoKTtcbiAgICB0aGlzLnNob3dJbnRyb01vZGFsKCk7XG5cbiAgICBjb25zdCBvblJlc2l6ZSA9ICgpID0+IHRoaXMubGF5b3V0QWxsKCk7XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgb25SZXNpemUpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIG9uUmVzaXplKTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUodGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbigwLjA1LCBkZWx0YSAvIDEwMDApO1xuICAgIGNvbnN0IHQgPSB0aW1lICogMC4wMDI4O1xuICAgIGNvbnN0IGJhc2VUb3duU2NhbGUgPSB0aGlzLmdldEJhc2VUb3duU3ByaXRlU2NhbGUoKTtcblxuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLmNpdGl6ZW5zKSB7XG4gICAgICBsZXQgYm9iWSA9IDA7XG4gICAgICBsZXQgdGlsdEFuZ2xlID0gMDtcblxuICAgICAgaWYgKGMuaG9wVGltZXIgPiAwKSB7XG4gICAgICAgIGMuaG9wVGltZXIgPSBNYXRoLm1heCgwLCBjLmhvcFRpbWVyIC0gZHQpO1xuICAgICAgICBib2JZIC09IE1hdGguc2luKChjLmhvcFRpbWVyIC8gMC40NSkgKiBNYXRoLlBJKSAqIDE0O1xuICAgICAgfVxuXG4gICAgICBpZiAoYy5kZWYuYmVoYXZpb3IgPT09ICdzdHJvbGwnICYmIGMuZGVmLnBhdGgubGVuZ3RoID4gMSkge1xuICAgICAgICBpZiAoYy5wYXVzZVRpbWVyID4gMCkge1xuICAgICAgICAgIGMucGF1c2VUaW1lciAtPSBkdDtcbiAgICAgICAgICBib2JZICs9IE1hdGguc2luKHQgKiAxLjQgKyBjLndhbGtQaGFzZSkgKiAxLjU7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgY29uc3QgbmV4dElkeCA9IGMud3BJbmRleCArIGMuZGlyO1xuICAgICAgICAgIGNvbnN0IHRhcmdldCA9IGMuZGVmLnBhdGhbbmV4dElkeF07XG4gICAgICAgICAgaWYgKHRhcmdldCkge1xuICAgICAgICAgICAgY29uc3QgZHggPSB0YXJnZXQubnggLSBjLmN1ck54O1xuICAgICAgICAgICAgY29uc3QgZHkgPSB0YXJnZXQubnkgLSBjLmN1ck55O1xuICAgICAgICAgICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QoZHgsIGR5KTtcbiAgICAgICAgICAgIGNvbnN0IHN0ZXAgPSAoYy5kZWYuc3BlZWQgPz8gMC4wMzIpICogZHQ7XG5cbiAgICAgICAgICAgIGlmIChNYXRoLmFicyhkeCkgPiAwLjAwMDUpIHtcbiAgICAgICAgICAgICAgYy5zcHJpdGUuc2V0RmxpcFgoZHggPCAwKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKGRpc3QgPD0gc3RlcCkge1xuICAgICAgICAgICAgICBjLmN1ck54ID0gdGFyZ2V0Lm54O1xuICAgICAgICAgICAgICBjLmN1ck55ID0gdGFyZ2V0Lm55O1xuICAgICAgICAgICAgICBjLndwSW5kZXggPSBuZXh0SWR4O1xuICAgICAgICAgICAgICBjLnBhdXNlVGltZXIgPSBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMC41NSwgMS4zNSk7XG4gICAgICAgICAgICAgIGlmIChjLndwSW5kZXggPT09IGMuZGVmLnBhdGgubGVuZ3RoIC0gMSkge1xuICAgICAgICAgICAgICAgIGMuZGlyID0gLTE7XG4gICAgICAgICAgICAgIH0gZWxzZSBpZiAoYy53cEluZGV4ID09PSAwKSB7XG4gICAgICAgICAgICAgICAgYy5kaXIgPSAxO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICBjLmN1ck54ICs9IChkeCAvIGRpc3QpICogc3RlcDtcbiAgICAgICAgICAgICAgYy5jdXJOeSArPSAoZHkgLyBkaXN0KSAqIHN0ZXA7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGMud2Fsa1BoYXNlICs9IGR0ICogMTAuNTtcbiAgICAgICAgICAgIGJvYlkgLT0gTWF0aC5hYnMoTWF0aC5zaW4oYy53YWxrUGhhc2UpKSAqIDQuMjtcbiAgICAgICAgICAgIHRpbHRBbmdsZSA9IE1hdGguc2luKGMud2Fsa1BoYXNlKSAqIDMuODtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoYy5kZWYuYmVoYXZpb3IgPT09ICdjaGF0Jykge1xuICAgICAgICBjLndhbGtQaGFzZSArPSBkdCAqIDMuNTtcbiAgICAgICAgYm9iWSArPSBNYXRoLnNpbihjLndhbGtQaGFzZSkgKiAyLjI7XG4gICAgICAgIHRpbHRBbmdsZSA9IE1hdGguc2luKGMud2Fsa1BoYXNlICogMC43KSAqIDIuNTtcbiAgICAgICAgYy5lbW90ZUNvb2xkb3duIC09IGR0O1xuICAgICAgICBpZiAoYy5lbW90ZUNvb2xkb3duIDw9IDAgJiYgIXRoaXMuaW50cm9PcGVuICYmICF0aGlzLnZpY3RvcnlPcGVuKSB7XG4gICAgICAgICAgYy5lbW90ZUNvb2xkb3duID0gUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDMuNCwgNi4yKTtcbiAgICAgICAgICB0aGlzLnNwYXduQ2l0aXplbkVtb3RlKGMuc3ByaXRlLngsIGMuc3ByaXRlLnkgLSBjLnNwcml0ZS5kaXNwbGF5SGVpZ2h0ICogMC41Nik7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIFZlbmRvciAvIGxpdmVseSBzdGFsbCBrZWVwZXJcbiAgICAgICAgYy53YWxrUGhhc2UgKz0gZHQgKiA0LjI7XG4gICAgICAgIGJvYlkgKz0gTWF0aC5hYnMoTWF0aC5zaW4oYy53YWxrUGhhc2UpKSAqIC0yLjY7XG4gICAgICAgIHRpbHRBbmdsZSA9IE1hdGguc2luKGMud2Fsa1BoYXNlICogMC44KSAqIDIuODtcbiAgICAgICAgYy5lbW90ZUNvb2xkb3duIC09IGR0O1xuICAgICAgICBpZiAoYy5lbW90ZUNvb2xkb3duIDw9IDAgJiYgIXRoaXMuaW50cm9PcGVuICYmICF0aGlzLnZpY3RvcnlPcGVuKSB7XG4gICAgICAgICAgYy5lbW90ZUNvb2xkb3duID0gUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDQuMiwgNy41KTtcbiAgICAgICAgICB0aGlzLnNwYXduQ2l0aXplbkVtb3RlKGMuc3ByaXRlLngsIGMuc3ByaXRlLnkgLSBjLnNwcml0ZS5kaXNwbGF5SGVpZ2h0ICogMC41OCwgdHJ1ZSk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgY29uc3QgcHggPSB0aGlzLmltZ0JvdW5kcy54ICsgYy5jdXJOeCAqIHRoaXMuaW1nQm91bmRzLnc7XG4gICAgICBjb25zdCBweSA9IHRoaXMuaW1nQm91bmRzLnkgKyBjLmN1ck55ICogdGhpcy5pbWdCb3VuZHMuaDtcbiAgICAgIGNvbnN0IGRlcHRoU2NhbGUgPSAoYy5kZWYuc2NhbGUgPz8gMC45KSAqICgwLjg2ICsgYy5jdXJOeSAqIDAuMjQpO1xuICAgICAgY29uc3Qgc2MgPSBiYXNlVG93blNjYWxlICogZGVwdGhTY2FsZTtcblxuICAgICAgYy5zcHJpdGUuc2V0UG9zaXRpb24ocHgsIHB5ICsgYm9iWSkuc2V0U2NhbGUoc2MpLnNldEFuZ2xlKHRpbHRBbmdsZSk7XG4gICAgICBjLnNwcml0ZS5zZXREZXB0aCgxMyArIE1hdGgucm91bmQoYy5jdXJOeSAqIDgpKTtcbiAgICAgIGMuc2hhZG93LnNldFBvc2l0aW9uKHB4LCBweSAtIDIpLnNldERpc3BsYXlTaXplKE1hdGgubWF4KDE4LCAzNCAqIGRlcHRoU2NhbGUpLCA4KTtcbiAgICAgIGMuc2hhZG93LnNldERlcHRoKDEyICsgTWF0aC5yb3VuZChjLmN1ck55ICogOCkpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZ2V0QmFzZVRvd25TcHJpdGVTY2FsZSgpOiBudW1iZXIge1xuICAgIC8vIEJvdGggMjU2eDI1NiBhbmQgUE9ULXBhZGRlZCA1MTJ4NTEyIGNlbGxzIHJlbmRlciB+MjUycHggdGFsbCBkcmF3biBjaGFyYWN0ZXJzLlxuICAgIC8vIFRhcmdldCB+NS44JSBvZiBpbWdCb3VuZHMgd2lkdGggKGFyb3VuZCA1NnB4IG9uIGEgOTYwcHggc2NlbmUpLlxuICAgIGNvbnN0IHRhcmdldFB4ID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5pbWdCb3VuZHMudyAqIDAuMDU2LCAzMCwgNjIpO1xuICAgIHJldHVybiB0YXJnZXRQeCAvIDI1MjtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25DaXRpemVuRW1vdGUoeDogbnVtYmVyLCB5OiBudW1iZXIsIGlzU3BhcmtsZSA9IGZhbHNlKTogdm9pZCB7XG4gICAgY29uc3QgZ2x5cGhzID0gaXNTcGFya2xlID8gWydcdTI3MjYnLCAnXHUyNjA1JywgJ1x1MjY2QSddIDogWydcdTI2NjUnLCAnXHUyNjZBJywgJ1x1MjcyNicsICchJ107XG4gICAgY29uc3QgY29sb3JzID0gWycjZWM0ODk5JywgJyNmNTllMGInLCAnIzA2YjZkNCcsICcjOGI1Y2Y2J107XG4gICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHgsIHksIGdseXBoc1tQaGFzZXIuTWF0aC5CZXR3ZWVuKDAsIGdseXBocy5sZW5ndGggLSAxKV0sIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGNvbG9yOiBjb2xvcnNbUGhhc2VyLk1hdGguQmV0d2VlbigwLCBjb2xvcnMubGVuZ3RoIC0gMSldLFxuICAgICAgICBzdHJva2U6ICcjZmZmZmZmJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiAzLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDI0KTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0eHQsXG4gICAgICB5OiB5IC0gMjIsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiA5NTAsXG4gICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHR4dC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduVG93blByb3BzKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgcHJvcCBvZiB0aGlzLmNpdHkucHJvcHMpIHtcbiAgICAgIGNvbnN0IHNwID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKDAsIDAsIHRoaXMuY2l0eS50b3duU2hlZXRLZXksIHByb3AuZnJhbWUpXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjk0KVxuICAgICAgICAuc2V0RmxpcFgoQm9vbGVhbihwcm9wLmZsaXBYKSlcbiAgICAgICAgLnNldERlcHRoKDEwICsgTWF0aC5yb3VuZChwcm9wLm55ICogNCkpO1xuICAgICAgdGhpcy50b3duUHJvcHMucHVzaCh7IGRlZjogcHJvcCwgc3ByaXRlOiBzcCB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduQnVzeUNyb3dkKCk6IHZvaWQge1xuICAgIHRoaXMuY2l0eS5jaXRpemVucy5mb3JFYWNoKChkZWYsIGlkeCkgPT4ge1xuICAgICAgY29uc3Qgc3RhcnQgPSBkZWYucGF0aFswXSA/PyB7IG54OiAwLjUsIG55OiAwLjY1IH07XG4gICAgICBjb25zdCBzaGFkb3cgPSB0aGlzLmFkZC5lbGxpcHNlKDAsIDAsIDI4LCA4LCAweDFlMWI0YiwgMC4yKS5zZXREZXB0aCgxMik7XG4gICAgICBjb25zdCBzcCA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSgwLCAwLCB0aGlzLmNpdHkudG93blNoZWV0S2V5LCBkZWYuZnJhbWUpXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjk1KVxuICAgICAgICAuc2V0RmxpcFgoQm9vbGVhbihkZWYuZmxpcFgpKVxuICAgICAgICAuc2V0RGVwdGgoMTUpO1xuXG4gICAgICB0aGlzLmNpdGl6ZW5zLnB1c2goe1xuICAgICAgICBkZWYsXG4gICAgICAgIHNwcml0ZTogc3AsXG4gICAgICAgIHNoYWRvdyxcbiAgICAgICAgY3VyTng6IHN0YXJ0Lm54LFxuICAgICAgICBjdXJOeTogc3RhcnQubnksXG4gICAgICAgIHdwSW5kZXg6IDAsXG4gICAgICAgIGRpcjogMSxcbiAgICAgICAgcGF1c2VUaW1lcjogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAsIDAuOSksXG4gICAgICAgIHdhbGtQaGFzZTogaWR4ICogMS40LFxuICAgICAgICBlbW90ZUNvb2xkb3duOiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMS44LCA1LjIpLFxuICAgICAgICBob3BUaW1lcjogMCxcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRJdGVtQmFzZVNjYWxlKGVudHJ5OiBTY2VuZUl0ZW1FbnRyeSk6IG51bWJlciB7XG4gICAgY29uc3QgYmFzZUl0ZW1TY2FsZSA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMuaW1nQm91bmRzLncgLyA5NTAsIDAuNDgsIDEuMDUpICogMS40NDtcbiAgICByZXR1cm4gKGVudHJ5LmRlZi5zY2FsZSA/PyAwLjA1NCkgKiBiYXNlSXRlbVNjYWxlO1xuICB9XG5cbiAgcHJpdmF0ZSBlbnN1cmVHbG93VGV4dHVyZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy50ZXh0dXJlcy5leGlzdHMoJ3NlYXJjaF9pdGVtX2dsb3cnKSkgcmV0dXJuO1xuICAgIGNvbnN0IHRleCA9IHRoaXMudGV4dHVyZXMuY3JlYXRlQ2FudmFzKCdzZWFyY2hfaXRlbV9nbG93JywgMjU2LCAyNTYpO1xuICAgIGlmICghdGV4KSByZXR1cm47XG4gICAgY29uc3QgY3R4ID0gdGV4LmdldENvbnRleHQoKTtcbiAgICBjb25zdCBncmFkID0gY3R4LmNyZWF0ZVJhZGlhbEdyYWRpZW50KDEyOCwgMTI4LCA4LCAxMjgsIDEyOCwgMTI4KTtcbiAgICBncmFkLmFkZENvbG9yU3RvcCgwLCAncmdiYSgyNTUsIDI1MiwgMjIwLCAwLjkyKScpO1xuICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAuMzUsICdyZ2JhKDI1NCwgMjQwLCAxMzgsIDAuNzIpJyk7XG4gICAgZ3JhZC5hZGRDb2xvclN0b3AoMC42OCwgJ3JnYmEoMjUxLCAxOTEsIDM2LCAwLjM0KScpO1xuICAgIGdyYWQuYWRkQ29sb3JTdG9wKDEsICdyZ2JhKDI1MSwgMTkxLCAzNiwgMCknKTtcbiAgICBjdHguY2xlYXJSZWN0KDAsIDAsIDI1NiwgMjU2KTtcbiAgICBjdHguZmlsbFN0eWxlID0gZ3JhZDtcbiAgICBjdHguZmlsbFJlY3QoMCwgMCwgMjU2LCAyNTYpO1xuICAgIHRleC5yZWZyZXNoKCk7XG4gIH1cblxuICBwcml2YXRlIHN0YXJ0R2xvd1B1bHNlKGVudHJ5OiBTY2VuZUl0ZW1FbnRyeSk6IHZvaWQge1xuICAgIGlmIChlbnRyeS5mb3VuZCkgcmV0dXJuO1xuICAgIHRoaXMudHdlZW5zLmtpbGxUd2VlbnNPZihlbnRyeS5nbG93KTtcbiAgICBjb25zdCB0YXJnZXRTcHJpdGVXaWR0aCA9IHRoaXMuZ2V0SXRlbUJhc2VTY2FsZShlbnRyeSkgKiBlbnRyeS5oaW50TXVsdGlwbGllciAqIDUxMjtcbiAgICBjb25zdCBnbG93U2NhbGUgPSBNYXRoLm1heCgwLjE1LCAodGFyZ2V0U3ByaXRlV2lkdGggKiAwLjk2KSAvIDI1Nik7XG4gICAgZW50cnkuZ2xvd1xuICAgICAgLnNldFBvc2l0aW9uKGVudHJ5LnNwcml0ZS54LCBlbnRyeS5zcHJpdGUueSlcbiAgICAgIC5zZXRWaXNpYmxlKHRydWUpXG4gICAgICAuc2V0U2NhbGUoZ2xvd1NjYWxlICogMC45NSlcbiAgICAgIC5zZXRBbHBoYSgwLjY4KTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogZW50cnkuZ2xvdyxcbiAgICAgIHNjYWxlOiBnbG93U2NhbGUgKiAxLjEsXG4gICAgICBhbHBoYTogMC45NCxcbiAgICAgIGR1cmF0aW9uOiA5NTAsXG4gICAgICB5b3lvOiB0cnVlLFxuICAgICAgcmVwZWF0OiAtMSxcbiAgICAgIGVhc2U6ICdTaW5lLmVhc2VJbk91dCcsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGFjdGl2YXRlSXRlbUdsb3coZW50cnk6IFNjZW5lSXRlbUVudHJ5KTogdm9pZCB7XG4gICAgaWYgKGVudHJ5LmZvdW5kKSByZXR1cm47XG4gICAgY29uc3Qgd2FzQWN0aXZlID0gZW50cnkuZ2xvd0FjdGl2ZTtcbiAgICBlbnRyeS5nbG93QWN0aXZlID0gdHJ1ZTtcbiAgICB0aGlzLnR3ZWVucy5raWxsVHdlZW5zT2YoZW50cnkuZ2xvdyk7XG4gICAgY29uc3QgdGFyZ2V0U3ByaXRlV2lkdGggPSB0aGlzLmdldEl0ZW1CYXNlU2NhbGUoZW50cnkpICogZW50cnkuaGludE11bHRpcGxpZXIgKiA1MTI7XG4gICAgY29uc3QgZ2xvd1NjYWxlID0gTWF0aC5tYXgoMC4xNSwgKHRhcmdldFNwcml0ZVdpZHRoICogMC45NikgLyAyNTYpO1xuICAgIGVudHJ5Lmdsb3cuc2V0UG9zaXRpb24oZW50cnkuc3ByaXRlLngsIGVudHJ5LnNwcml0ZS55KS5zZXRWaXNpYmxlKHRydWUpO1xuICAgIGlmICghd2FzQWN0aXZlKSB7XG4gICAgICBlbnRyeS5nbG93LnNldFNjYWxlKGdsb3dTY2FsZSAqIDAuNykuc2V0QWxwaGEoMCk7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBlbnRyeS5nbG93LFxuICAgICAgICBzY2FsZTogZ2xvd1NjYWxlICogMC45NSxcbiAgICAgICAgYWxwaGE6IDAuODUsXG4gICAgICAgIGR1cmF0aW9uOiAyMjAsXG4gICAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiB0aGlzLnN0YXJ0R2xvd1B1bHNlKGVudHJ5KSxcbiAgICAgIH0pO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnN0YXJ0R2xvd1B1bHNlKGVudHJ5KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduSGlkZGVuSXRlbXMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBkZWYgb2YgdGhpcy5jaXR5Lml0ZW1zKSB7XG4gICAgICBjb25zdCBzaGFkb3cgPSB0aGlzLmFkZFxuICAgICAgICAuZWxsaXBzZSgwLCAwLCAyMiwgOCwgMHgxZTFiNGIsIDAuMTQpXG4gICAgICAgIC5zZXREZXB0aChkZWYuYmVoaW5kUHJvcCA/IDggOiAxMCk7XG4gICAgICBjb25zdCBnbG93ID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKDAsIDAsICdzZWFyY2hfaXRlbV9nbG93JylcbiAgICAgICAgLnNldERlcHRoKGRlZi5iZWhpbmRQcm9wID8gOC41IDogMTAuNSlcbiAgICAgICAgLnNldFZpc2libGUoZmFsc2UpXG4gICAgICAgIC5zZXRBbHBoYSgwKTtcbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSgwLCAwLCB0aGlzLmNpdHkuaXRlbXNTaGVldEtleSwgZGVmLmZyYW1lKVxuICAgICAgICAuc2V0RGVwdGgoZGVmLmJlaGluZFByb3AgPyA5IDogMTEpXG4gICAgICAgIC5zZXRBbmdsZShkZWYuYW5nbGUgPz8gMClcbiAgICAgICAgLnNldEZsaXBYKEJvb2xlYW4oZGVmLmZsaXBYKSlcbiAgICAgICAgLnNldEFscGhhKDEpO1xuXG4gICAgICBpZiAoZGVmLnRpbnQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICBzcHJpdGUuc2V0VGludChkZWYudGludCk7XG4gICAgICB9XG5cbiAgICAgIHNwcml0ZS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgICBzcHJpdGUub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICAgIHRoaXMuaGFuZGxlQ2l0eVNjZW5lQ2xpY2socG9pbnRlci54LCBwb2ludGVyLnksIGRlZi5uYW1lKTtcbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLnNjZW5lSXRlbXMucHVzaCh7XG4gICAgICAgIGRlZixcbiAgICAgICAgc3ByaXRlLFxuICAgICAgICBzaGFkb3csXG4gICAgICAgIGdsb3csXG4gICAgICAgIGZvdW5kOiBmYWxzZSxcbiAgICAgICAgaGludE11bHRpcGxpZXI6IDEuMCxcbiAgICAgICAgZ2xvd0FjdGl2ZTogZmFsc2UsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUh1ZEFuZFNpZGViYXIoKTogdm9pZCB7XG4gICAgLy8gVG9wIEhVRFxuICAgIHRoaXMuaHVkQmFyQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDMwKTtcbiAgICB0aGlzLmJhY2tCdG4gPSBjcmVhdGVLYXdhaWlCdXR0b24oXG4gICAgICB0aGlzLFxuICAgICAgNjgsXG4gICAgICAzNCxcbiAgICAgIDEwNCxcbiAgICAgIDM4LFxuICAgICAgJ1x1MjE5MCBNYXAnLFxuICAgICAgMHg4YjVjZjYsXG4gICAgICAweGZmZmZmZixcbiAgICAgICcjZmZmZmZmJyxcbiAgICAgICgpID0+IHRoaXMuc2NlbmUuc3RhcnQoJ1dvcmxkTWFwU2NlbmUnKSxcbiAgICAgIDE2XG4gICAgKTtcbiAgICB0aGlzLmJhY2tCdG4uY29udGFpbmVyLnNldERlcHRoKDM1KTtcblxuICAgIHRoaXMudGl0bGVUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDM0LCBgJHt0aGlzLmNpdHkuY2l0eU5hbWV9IFx1MjAyMiAke3RoaXMuY2l0eS5yZWdpb25OYW1lfWAsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzIxcHgnLFxuICAgICAgICBjb2xvcjogJyM4MzE4NDMnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDM1KTtcblxuICAgIHRoaXMuZm91bmRDb3VudGVyVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAzNCwgJ0ZvdW5kOiAwIC8gNScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE4cHgnLFxuICAgICAgICBjb2xvcjogJyMwZjc2NmUnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDM1KTtcblxuICAgIHRoaXMubXV0ZUJ0biA9IGNyZWF0ZU11dGVCdXR0b24odGhpcywgMCwgMzQpO1xuICAgIHRoaXMubXV0ZUJ0bi5jb250YWluZXIuc2V0RGVwdGgoMzUpO1xuXG4gICAgLy8gU2lkZWJhclxuICAgIHRoaXMuc2lkZWJhckJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyOCk7XG4gICAgdGhpcy5ndWFyZGlhbk1pbmkgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCB0aGlzLmNpdHkuZ3VhcmRpYW5LZXkpLnNldERlcHRoKDMyKTtcblxuICAgIHRoaXMuc2lkZWJhclByb21wdFRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1BpY2sgYW4gaXRlbSBiZWxvdyEnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIFZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNnB4JyxcbiAgICAgICAgY29sb3I6ICcjOWQxNzRkJyxcbiAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgICB3b3JkV3JhcDogeyB3aWR0aDogMjIwIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMzIpO1xuXG4gICAgZm9yIChjb25zdCBkZWYgb2YgdGhpcy5jaXR5Lml0ZW1zKSB7XG4gICAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMzQpO1xuICAgICAgY29uc3QgYmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgY29uc3QgaWNvbiA9IHRoaXMuYWRkLmltYWdlKDAsIDAsIHRoaXMuY2l0eS5pdGVtc1NoZWV0S2V5LCBkZWYuZnJhbWUpO1xuICAgICAgY29uc3QgbmFtZVRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCBkZWYubmFtZSwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIFZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE2cHgnLFxuICAgICAgICAgIGNvbG9yOiAnIzNiMWM0YScsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMCwgMC41KTtcbiAgICAgIGNvbnN0IHN0YXR1c1RleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCAnVGFwIHRvIHNlYXJjaCcsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgICAgY29sb3I6ICcjNjQ3NDhiJyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLCAwLjUpO1xuXG4gICAgICBjb250YWluZXIuYWRkKFtiZywgaWNvbiwgbmFtZVRleHQsIHN0YXR1c1RleHRdKTtcbiAgICAgIGNvbnRhaW5lci5zZXRTaXplKDI0MCwgNjQpO1xuICAgICAgY29udGFpbmVyLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgICAgY29udGFpbmVyLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuaW50cm9PcGVuIHx8IHRoaXMudmljdG9yeU9wZW4gfHwgdGhpcy5mb3VuZFNldC5oYXMoZGVmLm5hbWUpKSByZXR1cm47XG4gICAgICAgIHNvdW5kLnVubG9jaygpO1xuICAgICAgICBzb3VuZC5wbGF5U2VsZWN0SXRlbSgpO1xuICAgICAgICB0aGlzLmFjdGl2ZUl0ZW1OYW1lID0gZGVmLm5hbWU7XG4gICAgICAgIGdhbWVTdG9yZS5hY3RpdmVTZWFyY2hJdGVtID0gZGVmLm5hbWU7XG4gICAgICAgIGdhbWVTdG9yZS5zeW5jV2luZG93R2FtZSgpO1xuICAgICAgICB0aGlzLnJlZnJlc2hTaWRlYmFyU3R5bGVzKCk7XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5zaWRlYmFyQ2FyZHMucHVzaCh7IGRlZiwgY29udGFpbmVyLCBiZywgaWNvbiwgbmFtZVRleHQsIHN0YXR1c1RleHQgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5lbnN1cmVIaW50QnV0dG9uKHRoaXMuc2NhbGUud2lkdGggPCA3MjApO1xuICB9XG5cbiAgcHJpdmF0ZSBlbnN1cmVIaW50QnV0dG9uKHBvcnRyYWl0OiBib29sZWFuKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuaGludEJ0biAmJiB0aGlzLmhpbnRCdG5Qb3J0cmFpdCA9PT0gcG9ydHJhaXQpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRoaXMuaGludEJ0bikge1xuICAgICAgdGhpcy5oaW50QnRuLmNvbnRhaW5lci5kZXN0cm95KCk7XG4gICAgfVxuICAgIHRoaXMuaGludEJ0blBvcnRyYWl0ID0gcG9ydHJhaXQ7XG4gICAgdGhpcy5oaW50QnRuID0gY3JlYXRlS2F3YWlpQnV0dG9uKFxuICAgICAgdGhpcyxcbiAgICAgIDAsXG4gICAgICAwLFxuICAgICAgcG9ydHJhaXQgPyA5NiA6IDE2OCxcbiAgICAgIHBvcnRyYWl0ID8gMzAgOiAzOCxcbiAgICAgICdIaW50JyxcbiAgICAgIDB4ZjU5ZTBiLFxuICAgICAgMHhmZmZmZmYsXG4gICAgICAnI2ZmZmZmZicsXG4gICAgICAoKSA9PiB0aGlzLmhhbmRsZUhpbnRDbGljaygpLFxuICAgICAgcG9ydHJhaXQgPyAxNCA6IDE4XG4gICAgKTtcbiAgICB0aGlzLmhpbnRCdG4uY29udGFpbmVyLnNldERlcHRoKDM1KTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlSGludENsaWNrKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmludHJvT3BlbiB8fCB0aGlzLnZpY3RvcnlPcGVuKSByZXR1cm47XG5cbiAgICBpZiAodGhpcy5mb3VuZFNldC5zaXplID49IDUpIHtcbiAgICAgIHRoaXMuc2hvd1RvYXN0KCdBbGwgNSBpdGVtcyBoYXZlIGFscmVhZHkgYmVlbiBmb3VuZCEnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoIXRoaXMuYWN0aXZlSXRlbU5hbWUpIHtcbiAgICAgIHRoaXMuc2hvd1RvYXN0KCdQaWNrIGFuIGl0ZW0gZnJvbSB0aGUgc2lkZWJhciBmaXJzdCEnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBlbnRyeSA9IHRoaXMuc2NlbmVJdGVtcy5maW5kKFxuICAgICAgKGUpID0+IGUuZGVmLm5hbWUgPT09IHRoaXMuYWN0aXZlSXRlbU5hbWUgJiYgIWUuZm91bmRcbiAgICApO1xuICAgIGlmICghZW50cnkpIHtcbiAgICAgIHRoaXMuc2hvd1RvYXN0KCdUaGF0IGl0ZW0gaXMgYWxyZWFkeSBmb3VuZCEgUGljayBhbm90aGVyIGl0ZW0uJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKGVudHJ5LmhpbnRNdWx0aXBsaWVyID49IDMuMCkge1xuICAgICAgaWYgKCFlbnRyeS5nbG93QWN0aXZlKSB7XG4gICAgICAgIHRoaXMuYWN0aXZhdGVJdGVtR2xvdyhlbnRyeSk7XG4gICAgICB9XG4gICAgICB0aGlzLnNob3dUb2FzdChgJHtlbnRyeS5kZWYubmFtZX0gaXMgYWxyZWFkeSBhdCBtYXggc2l6ZSAoMzAwJSBNQVgpIWApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHNvdW5kLnBsYXlIaW50KCk7XG4gICAgZW50cnkuaGludE11bHRpcGxpZXIgPSBNYXRoLm1pbigzLjAsIE1hdGgucm91bmQoKGVudHJ5LmhpbnRNdWx0aXBsaWVyICsgMC4xKSAqIDEwMCkgLyAxMDApO1xuICAgIGNvbnN0IHRhcmdldFNjYWxlID0gdGhpcy5nZXRJdGVtQmFzZVNjYWxlKGVudHJ5KSAqIGVudHJ5LmhpbnRNdWx0aXBsaWVyO1xuXG4gICAgdGhpcy50d2VlbnMua2lsbFR3ZWVuc09mKGVudHJ5LnNwcml0ZSk7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IGVudHJ5LnNwcml0ZSxcbiAgICAgIHNjYWxlOiB0YXJnZXRTY2FsZSxcbiAgICAgIGR1cmF0aW9uOiAxODAsXG4gICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICAgIG9uVXBkYXRlOiAoKSA9PiB7XG4gICAgICAgIGVudHJ5LnNoYWRvdy5zZXRQb3NpdGlvbihcbiAgICAgICAgICBlbnRyeS5zcHJpdGUueCxcbiAgICAgICAgICBlbnRyeS5zcHJpdGUueSArIGVudHJ5LnNwcml0ZS5kaXNwbGF5SGVpZ2h0ICogMC4zNFxuICAgICAgICApO1xuICAgICAgICBlbnRyeS5zaGFkb3cuc2V0RGlzcGxheVNpemUoXG4gICAgICAgICAgTWF0aC5tYXgoMTQsIGVudHJ5LnNwcml0ZS5kaXNwbGF5V2lkdGggKiAwLjY4KSxcbiAgICAgICAgICA3XG4gICAgICAgICk7XG4gICAgICB9LFxuICAgIH0pO1xuXG4gICAgaWYgKGVudHJ5LmhpbnRNdWx0aXBsaWVyID49IDMuMCkge1xuICAgICAgdGhpcy5hY3RpdmF0ZUl0ZW1HbG93KGVudHJ5KTtcbiAgICB9XG5cbiAgICB0aGlzLnJlZnJlc2hTaWRlYmFyU3R5bGVzKCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0RGVidWdTbmFwc2hvdCgpIHtcbiAgICByZXR1cm4ge1xuICAgICAgY2l0eUlkOiB0aGlzLmNpdHk/LmlkID8/IG51bGwsXG4gICAgICBhY3RpdmVJdGVtTmFtZTogdGhpcy5hY3RpdmVJdGVtTmFtZSxcbiAgICAgIGl0ZW1zOiB0aGlzLnNjZW5lSXRlbXMubWFwKChlbnRyeSkgPT4gKHtcbiAgICAgICAgbmFtZTogZW50cnkuZGVmLm5hbWUsXG4gICAgICAgIGZvdW5kOiBlbnRyeS5mb3VuZCxcbiAgICAgICAgYWxwaGE6IGVudHJ5LnNwcml0ZS5hbHBoYSxcbiAgICAgICAgc2NhbGU6IGVudHJ5LnNwcml0ZS5zY2FsZVgsXG4gICAgICAgIGJhc2VTY2FsZTogdGhpcy5nZXRJdGVtQmFzZVNjYWxlKGVudHJ5KSxcbiAgICAgICAgaGludE11bHRpcGxpZXI6IGVudHJ5LmhpbnRNdWx0aXBsaWVyLFxuICAgICAgICBnbG93aW5nOiBlbnRyeS5nbG93QWN0aXZlLFxuICAgICAgICBkaXNwbGF5V2lkdGg6IGVudHJ5LnNwcml0ZS5kaXNwbGF5V2lkdGgsXG4gICAgICAgIGRpc3BsYXlIZWlnaHQ6IGVudHJ5LnNwcml0ZS5kaXNwbGF5SGVpZ2h0LFxuICAgICAgICB4OiBlbnRyeS5zcHJpdGUueCxcbiAgICAgICAgeTogZW50cnkuc3ByaXRlLnksXG4gICAgICB9KSksXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlQ2l0eVNjZW5lQ2xpY2soeDogbnVtYmVyLCB5OiBudW1iZXIsIGNsaWNrZWRJdGVtTmFtZT86IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICh0aGlzLmludHJvT3BlbiB8fCB0aGlzLnZpY3RvcnlPcGVuKSByZXR1cm47XG4gICAgc291bmQudW5sb2NrKCk7XG5cbiAgICBpZiAodGhpcy5wZW5hbHR5QWN0aXZlKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKCF0aGlzLmFjdGl2ZUl0ZW1OYW1lKSB7XG4gICAgICBzb3VuZC5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMuc2hvd1RvYXN0KCdQaWNrIGFuIGl0ZW0gZnJvbSB0aGUgc2lkZWJhciBmaXJzdCEnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBDaGVjayBhY2N1cmF0ZSBoaXRib3ggYXJvdW5kIHRoZSBhY3RpdmUgaGlkZGVuIGl0ZW1cbiAgICBjb25zdCBhY3RpdmVFbnRyeSA9IHRoaXMuc2NlbmVJdGVtcy5maW5kKChlKSA9PiBlLmRlZi5uYW1lID09PSB0aGlzLmFjdGl2ZUl0ZW1OYW1lICYmICFlLmZvdW5kKTtcbiAgICBpZiAoYWN0aXZlRW50cnkpIHtcbiAgICAgIGNvbnN0IGRpc3QgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHgsIHksIGFjdGl2ZUVudHJ5LnNwcml0ZS54LCBhY3RpdmVFbnRyeS5zcHJpdGUueSk7XG4gICAgICBjb25zdCBoaXRSYWRpdXMgPSBNYXRoLm1heCgyNCwgYWN0aXZlRW50cnkuc3ByaXRlLmRpc3BsYXlXaWR0aCAqIDAuNjQpO1xuICAgICAgaWYgKGNsaWNrZWRJdGVtTmFtZSA9PT0gdGhpcy5hY3RpdmVJdGVtTmFtZSB8fCBkaXN0IDw9IGhpdFJhZGl1cykge1xuICAgICAgICB0aGlzLmNvbGxlY3RJdGVtKGFjdGl2ZUVudHJ5KTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFdyb25nIGNsaWNrIG9yIHdyb25nIGl0ZW0gY2xpY2tlZCAtPiBicmllZiB0aW1lIHBlbmFsdHkhXG4gICAgdGhpcy50cmlnZ2VyUGVuYWx0eSh4LCB5KTtcbiAgfVxuXG4gIHByaXZhdGUgY29sbGVjdEl0ZW0oZW50cnk6IFNjZW5lSXRlbUVudHJ5KTogdm9pZCB7XG4gICAgZW50cnkuZm91bmQgPSB0cnVlO1xuICAgIHRoaXMuZm91bmRTZXQuYWRkKGVudHJ5LmRlZi5uYW1lKTtcbiAgICB0aGlzLmFjdGl2ZUl0ZW1OYW1lID0gbnVsbDtcbiAgICBnYW1lU3RvcmUuYWN0aXZlU2VhcmNoSXRlbSA9IG51bGw7XG4gICAgZ2FtZVN0b3JlLmZvdW5kSXRlbXMgPSBBcnJheS5mcm9tKHRoaXMuZm91bmRTZXQpO1xuICAgIGdhbWVTdG9yZS5zeW5jV2luZG93R2FtZSgpO1xuXG4gICAgc291bmQucGxheUZpbmRTdWNjZXNzKCk7XG4gICAgc3Bhd25Db25mZXR0aUJ1cnN0KHRoaXMsIGVudHJ5LnNwcml0ZS54LCBlbnRyeS5zcHJpdGUueSwgMjYsIDUwKTtcblxuICAgIC8vIE5lYXJieSBjaXRpemVucyBjaGVlciBoYXBwaWx5IVxuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLmNpdGl6ZW5zKSB7XG4gICAgICBjb25zdCBkID0gUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2VlbihjLnNwcml0ZS54LCBjLnNwcml0ZS55LCBlbnRyeS5zcHJpdGUueCwgZW50cnkuc3ByaXRlLnkpO1xuICAgICAgaWYgKGQgPCAxODApIHtcbiAgICAgICAgYy5ob3BUaW1lciA9IDAuNDU7XG4gICAgICB9XG4gICAgfVxuXG4gICAgZW50cnkuc2hhZG93LnNldFZpc2libGUoZmFsc2UpO1xuICAgIHRoaXMudHdlZW5zLmtpbGxUd2VlbnNPZihlbnRyeS5nbG93KTtcbiAgICBlbnRyeS5nbG93LnNldFZpc2libGUoZmFsc2UpO1xuICAgIGVudHJ5Lmdsb3dBY3RpdmUgPSBmYWxzZTtcbiAgICBlbnRyeS5zcHJpdGUuZGlzYWJsZUludGVyYWN0aXZlKCk7XG4gICAgZW50cnkuc3ByaXRlLmNsZWFyVGludCgpO1xuICAgIGVudHJ5LnNwcml0ZS5zZXRBbHBoYSgxKS5zZXREZXB0aCg2NSk7XG5cbiAgICBjb25zdCB0YXJnZXRDYXJkID0gdGhpcy5zaWRlYmFyQ2FyZHMuZmluZCgoYykgPT4gYy5kZWYubmFtZSA9PT0gZW50cnkuZGVmLm5hbWUpO1xuICAgIGNvbnN0IGRlc3RYID0gdGFyZ2V0Q2FyZCA/IHRhcmdldENhcmQuY29udGFpbmVyLnggOiB0aGlzLnNpZGViYXJSZWN0LnggKyA4MDtcbiAgICBjb25zdCBkZXN0WSA9IHRhcmdldENhcmQgPyB0YXJnZXRDYXJkLmNvbnRhaW5lci55IDogdGhpcy5zaWRlYmFyUmVjdC55ICsgODA7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogZW50cnkuc3ByaXRlLFxuICAgICAgeDogZGVzdFgsXG4gICAgICB5OiBkZXN0WSxcbiAgICAgIHNjYWxlOiBlbnRyeS5zcHJpdGUuc2NhbGUgKiAwLjc1LFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogNDIwLFxuICAgICAgZWFzZTogJ0JhY2suZWFzZUluJyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IGVudHJ5LnNwcml0ZS5zZXRWaXNpYmxlKGZhbHNlKSxcbiAgICB9KTtcblxuICAgIHRoaXMuZm91bmRDb3VudGVyVGV4dC5zZXRUZXh0KGBGb3VuZDogJHt0aGlzLmZvdW5kU2V0LnNpemV9IC8gNWApO1xuICAgIHRoaXMucmVmcmVzaFNpZGViYXJTdHlsZXMoKTtcblxuICAgIGlmICh0aGlzLmZvdW5kU2V0LnNpemUgPj0gNSkge1xuICAgICAgdGhpcy50aW1lLmRlbGF5ZWRDYWxsKDUyMCwgKCkgPT4gdGhpcy5zaG93VmljdG9yeU1vZGFsKCkpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnNob3dUb2FzdChgRm91bmQgJHtlbnRyeS5kZWYubmFtZX0hIFBpY2sgdGhlIG5leHQgaXRlbSFgKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJQZW5hbHR5KHg6IG51bWJlciwgeTogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucGVuYWx0eUFjdGl2ZSkgcmV0dXJuO1xuICAgIHRoaXMucGVuYWx0eUFjdGl2ZSA9IHRydWU7XG4gICAgZ2FtZVN0b3JlLnBlbmFsdHlBY3RpdmUgPSB0cnVlO1xuICAgIGdhbWVTdG9yZS5zeW5jV2luZG93R2FtZSgpO1xuXG4gICAgc291bmQucGxheVBlbmFsdHlCdXp6KCk7XG5cbiAgICBpZiAodGhpcy5wZW5hbHR5QmFubmVyKSB7XG4gICAgICB0aGlzLnBlbmFsdHlCYW5uZXIuZGVzdHJveSgpO1xuICAgIH1cblxuICAgIGNvbnN0IGNsYW1wZWRYID0gUGhhc2VyLk1hdGguQ2xhbXAoeCwgdGhpcy5pbWdCb3VuZHMueCArIDExMCwgdGhpcy5pbWdCb3VuZHMueCArIHRoaXMuaW1nQm91bmRzLncgLSAxMTApO1xuICAgIGNvbnN0IGNsYW1wZWRZID0gUGhhc2VyLk1hdGguQ2xhbXAoeSAtIDI2LCB0aGlzLmltZ0JvdW5kcy55ICsgNDAsIHRoaXMuaW1nQm91bmRzLnkgKyB0aGlzLmltZ0JvdW5kcy5oIC0gNDApO1xuXG4gICAgY29uc3QgYmFubmVyID0gdGhpcy5hZGQuY29udGFpbmVyKGNsYW1wZWRYLCBjbGFtcGVkWSkuc2V0RGVwdGgoNjApO1xuICAgIHRoaXMucGVuYWx0eUJhbm5lciA9IGJhbm5lcjtcblxuICAgIGNvbnN0IGJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBkcmF3Um91bmRlZEJveChiZywgLTEwNCwgLTI2LCAyMDgsIDUyLCAxNiwgMHg5OTFiMWIsIDAuOTQsIDB4ZmVmMDhhLCAzKTtcbiAgICBjb25zdCBsYmwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgLTcsICdPb3BzISBXcm9uZyBzcG90IScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICBjb2xvcjogJyNmZmZmZmYnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICBjb25zdCBiYXJGaWxsID0gdGhpcy5hZGQucmVjdGFuZ2xlKC04MCwgMTQsIDE2MCwgOCwgMHhmZWYwOGEpLnNldE9yaWdpbigwLCAwLjUpO1xuICAgIGJhbm5lci5hZGQoW2JnLCBsYmwsIGJhckZpbGxdKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBiYXJGaWxsLFxuICAgICAgd2lkdGg6IDAsXG4gICAgICBkdXJhdGlvbjogMTY1MCxcbiAgICAgIGVhc2U6ICdMaW5lYXInLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnBlbmFsdHlBY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgZ2FtZVN0b3JlLnBlbmFsdHlBY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgZ2FtZVN0b3JlLnN5bmNXaW5kb3dHYW1lKCk7XG4gICAgICAgIGlmICh0aGlzLnBlbmFsdHlCYW5uZXIgPT09IGJhbm5lcikge1xuICAgICAgICAgIHRoaXMucGVuYWx0eUJhbm5lciA9IHVuZGVmaW5lZDtcbiAgICAgICAgfVxuICAgICAgICBiYW5uZXIuZGVzdHJveSgpO1xuICAgICAgfSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0U2lkZWJhckNhcmREaW1zKHBvcnRyYWl0OiBib29sZWFuKTogeyBjYXJkVzogbnVtYmVyOyBjYXJkSDogbnVtYmVyOyBzdGVwWTogbnVtYmVyIH0ge1xuICAgIGlmIChwb3J0cmFpdCkge1xuICAgICAgY29uc3QgY2FyZFcgPSBNYXRoLm1heCg2NCwgTWF0aC5mbG9vcigodGhpcy5zaWRlYmFyUmVjdC53IC0gMzYpIC8gNSkpO1xuICAgICAgY29uc3QgY2FyZEggPSBNYXRoLm1heCg2NiwgdGhpcy5zaWRlYmFyUmVjdC5oIC0gNTIpO1xuICAgICAgcmV0dXJuIHsgY2FyZFcsIGNhcmRILCBzdGVwWTogY2FyZEggfTtcbiAgICB9XG4gICAgY29uc3QgY2FyZFcgPSB0aGlzLnNpZGViYXJSZWN0LncgLSAyNDtcbiAgICBjb25zdCBhdmFpbEggPSBNYXRoLm1heCgyMTAsIHRoaXMuc2lkZWJhclJlY3QuaCAtIDEzNCAtIDU2KTtcbiAgICBjb25zdCBzdGVwWSA9IE1hdGgubWluKDc2LCBhdmFpbEggLyA1KTtcbiAgICBjb25zdCBjYXJkSCA9IE1hdGgubWluKDY0LCBNYXRoLm1heCg0NCwgTWF0aC5mbG9vcihzdGVwWSAtIDYpKSk7XG4gICAgcmV0dXJuIHsgY2FyZFcsIGNhcmRILCBzdGVwWSB9O1xuICB9XG5cbiAgcHJpdmF0ZSByZWZyZXNoU2lkZWJhclN0eWxlcygpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5hY3RpdmVJdGVtTmFtZSkge1xuICAgICAgdGhpcy5zaWRlYmFyUHJvbXB0VGV4dC5zZXRUZXh0KGBGaW5kOiAke3RoaXMuYWN0aXZlSXRlbU5hbWV9IWApO1xuICAgICAgdGhpcy5zaWRlYmFyUHJvbXB0VGV4dC5zZXRDb2xvcignIzBmNzY2ZScpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5mb3VuZFNldC5zaXplIDwgNSkge1xuICAgICAgdGhpcy5zaWRlYmFyUHJvbXB0VGV4dC5zZXRUZXh0KCdUYXAgYW4gaXRlbSB0byBzZWFyY2g6Jyk7XG4gICAgICB0aGlzLnNpZGViYXJQcm9tcHRUZXh0LnNldENvbG9yKCcjOWQxNzRkJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc2lkZWJhclByb21wdFRleHQuc2V0VGV4dCgnQWxsIDUgaXRlbXMgZm91bmQhJyk7XG4gICAgICB0aGlzLnNpZGViYXJQcm9tcHRUZXh0LnNldENvbG9yKCcjMTU4MDNkJyk7XG4gICAgfVxuXG4gICAgY29uc3QgcG9ydHJhaXQgPSB0aGlzLnNjYWxlLndpZHRoIDwgNzIwO1xuICAgIGNvbnN0IHsgY2FyZFcsIGNhcmRIIH0gPSB0aGlzLmdldFNpZGViYXJDYXJkRGltcyhwb3J0cmFpdCk7XG5cbiAgICBmb3IgKGNvbnN0IGNhcmQgb2YgdGhpcy5zaWRlYmFyQ2FyZHMpIHtcbiAgICAgIGNvbnN0IGlzRm91bmQgPSB0aGlzLmZvdW5kU2V0LmhhcyhjYXJkLmRlZi5uYW1lKTtcbiAgICAgIGNvbnN0IGlzQWN0aXZlID0gdGhpcy5hY3RpdmVJdGVtTmFtZSA9PT0gY2FyZC5kZWYubmFtZTtcbiAgICAgIGNvbnN0IGl0ZW1FbnRyeSA9IHRoaXMuc2NlbmVJdGVtcy5maW5kKChlKSA9PiBlLmRlZi5uYW1lID09PSBjYXJkLmRlZi5uYW1lKTtcbiAgICAgIGNvbnN0IHBjdCA9IGl0ZW1FbnRyeSA/IE1hdGgucm91bmQoaXRlbUVudHJ5LmhpbnRNdWx0aXBsaWVyICogMTAwKSA6IDEwMDtcblxuICAgICAgY2FyZC5iZy5jbGVhcigpO1xuICAgICAgY29uc3QgZmlsbCA9IGlzRm91bmQgPyAweGRjZmNlNyA6IGlzQWN0aXZlID8gMHhmZWYzYzcgOiAweGZmZmZmZjtcbiAgICAgIGNvbnN0IHN0cm9rZSA9IGlzRm91bmQgPyAweDIyYzU1ZSA6IGlzQWN0aXZlID8gMHhmNTllMGIgOiAweGY5YThkNDtcbiAgICAgIGRyYXdSb3VuZGVkQm94KGNhcmQuYmcsIC1jYXJkVyAvIDIsIC1jYXJkSCAvIDIsIGNhcmRXLCBjYXJkSCwgMTYsIGZpbGwsIDEsIHN0cm9rZSwgaXNBY3RpdmUgPyA0IDogMik7XG5cbiAgICAgIGlmIChpc0ZvdW5kKSB7XG4gICAgICAgIGNhcmQuaWNvbi5zZXRBbHBoYSgwLjU1KTtcbiAgICAgICAgY2FyZC5zdGF0dXNUZXh0LnNldFRleHQoJ1x1MjcxMyBGb3VuZCEnKTtcbiAgICAgICAgY2FyZC5zdGF0dXNUZXh0LnNldENvbG9yKCcjMTU4MDNkJyk7XG4gICAgICB9IGVsc2UgaWYgKGlzQWN0aXZlKSB7XG4gICAgICAgIGNhcmQuaWNvbi5zZXRBbHBoYSgxKTtcbiAgICAgICAgY29uc3Qgc3RhdHVzTGFiZWwgPVxuICAgICAgICAgIHBjdCA+PSAzMDBcbiAgICAgICAgICAgID8gKHBvcnRyYWl0ID8gJzMwMCUnIDogJ1NFQVJDSElORy4uLiAoMzAwJSBNQVgpJylcbiAgICAgICAgICAgIDogcGN0ID4gMTAwXG4gICAgICAgICAgICAgID8gKHBvcnRyYWl0ID8gYCR7cGN0fSVgIDogYFNFQVJDSElORy4uLiAoJHtwY3R9JSlgKVxuICAgICAgICAgICAgICA6IChwb3J0cmFpdCA/ICdBQ1RJVkUnIDogJ1NFQVJDSElORy4uLicpO1xuICAgICAgICBjYXJkLnN0YXR1c1RleHQuc2V0VGV4dChzdGF0dXNMYWJlbCk7XG4gICAgICAgIGNhcmQuc3RhdHVzVGV4dC5zZXRDb2xvcignI2I0NTMwOScpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY2FyZC5pY29uLnNldEFscGhhKDEpO1xuICAgICAgICBjYXJkLnN0YXR1c1RleHQuc2V0VGV4dChwb3J0cmFpdCA/ICdUYXAnIDogJ1RhcCB0byBzZWFyY2gnKTtcbiAgICAgICAgY2FyZC5zdGF0dXNUZXh0LnNldENvbG9yKCcjNjQ3NDhiJyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzaG93SW50cm9Nb2RhbCgpOiB2b2lkIHtcbiAgICBjb25zdCB7IHdpZHRoLCBoZWlnaHQgfSA9IHRoaXMuc2NhbGU7XG4gICAgY29uc3Qgb3ZlcmxheSA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCg5MCk7XG4gICAgdGhpcy5tb2RhbE92ZXJsYXkgPSBvdmVybGF5O1xuXG4gICAgY29uc3Qgc2NyaW0gPSB0aGlzLmFkZC5yZWN0YW5nbGUod2lkdGggLyAyLCBoZWlnaHQgLyAyLCB3aWR0aCwgaGVpZ2h0LCAweDFlMTAzOCwgMC41NSk7XG4gICAgc2NyaW0uc2V0SW50ZXJhY3RpdmUoKTtcblxuICAgIGNvbnN0IGNhcmRXID0gTWF0aC5taW4oNTkwLCB3aWR0aCAtIDMyKTtcbiAgICBjb25zdCBjYXJkSCA9IE1hdGgubWluKDM1MCwgaGVpZ2h0IC0gNDApO1xuICAgIGNvbnN0IGN4ID0gd2lkdGggLyAyO1xuICAgIGNvbnN0IGN5ID0gaGVpZ2h0IC8gMjtcblxuICAgIGNvbnN0IGNhcmQgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIGRyYXdSb3VuZGVkQm94KGNhcmQsIGN4IC0gY2FyZFcgLyAyLCBjeSAtIGNhcmRIIC8gMiwgY2FyZFcsIGNhcmRILCAyOCwgMHhmZmY4ZmMsIDAuOTgsIHRoaXMuY2l0eS50aGVtZUNvbG9yLCA1KTtcblxuICAgIGNvbnN0IGdCb29zdCA9IHRoaXMuY2l0eS5ndWFyZGlhblNjYWxlQm9vc3QgPz8gMTtcbiAgICBjb25zdCBnU2NhbGUgPSBNYXRoLm1pbigwLjQyLCAoY2FyZEggLSA3NikgLyA1MTIpICogZ0Jvb3N0O1xuICAgIGNvbnN0IGd1YXJkaWFuSW1nID0gdGhpcy5hZGQuaW1hZ2UoY3ggLSBjYXJkVyAqIDAuMywgY3ksIHRoaXMuY2l0eS5ndWFyZGlhbktleSkuc2V0U2NhbGUoZ1NjYWxlKTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogZ3VhcmRpYW5JbWcsXG4gICAgICB5OiBjeSAtIDgsXG4gICAgICBkdXJhdGlvbjogMTIwMCxcbiAgICAgIHlveW86IHRydWUsXG4gICAgICByZXBlYXQ6IC0xLFxuICAgICAgZWFzZTogJ1NpbmUuZWFzZUluT3V0JyxcbiAgICB9KTtcblxuICAgIGNvbnN0IHRleHRYID0gY3ggKyBjYXJkVyAqIDAuMTM7XG4gICAgY29uc3QgaGVhZGluZyA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh0ZXh0WCwgY3kgLSBjYXJkSCAqIDAuMywgYCR7dGhpcy5jaXR5Lmd1YXJkaWFuTmFtZX1cXG4ke3RoaXMuY2l0eS5ndWFyZGlhblRpdGxlfWAsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogYCR7TWF0aC5taW4oMjEsIE1hdGgucm91bmQoY2FyZFcgKiAwLjAzOCkpfXB4YCxcbiAgICAgICAgY29sb3I6ICcjOWQxNzRkJyxcbiAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIGNvbnN0IG1zZyA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh0ZXh0WCwgY3kgKyA0LCB0aGlzLmNpdHkuZ3JlZXRpbmcsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6IGAke01hdGgubWluKDE1LCBNYXRoLnJvdW5kKGNhcmRXICogMC4wMjUpKX1weGAsXG4gICAgICAgIGNvbG9yOiAnIzMzNDE1NScsXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgICAgd29yZFdyYXA6IHsgd2lkdGg6IGNhcmRXICogMC41NCB9LFxuICAgICAgICBsaW5lU3BhY2luZzogNCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICBjb25zdCBzdGFydEJ0biA9IGNyZWF0ZUthd2FpaUJ1dHRvbihcbiAgICAgIHRoaXMsXG4gICAgICB0ZXh0WCxcbiAgICAgIGN5ICsgY2FyZEggKiAwLjM0LFxuICAgICAgMTkwLFxuICAgICAgNDYsXG4gICAgICBcIkxldCdzIFNlYXJjaCFcIixcbiAgICAgIDB4MTRiOGE2LFxuICAgICAgMHhmZmZmZmYsXG4gICAgICAnI2ZmZmZmZicsXG4gICAgICAoKSA9PiB7XG4gICAgICAgIHRoaXMuaW50cm9PcGVuID0gZmFsc2U7XG4gICAgICAgIG92ZXJsYXkuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLm1vZGFsT3ZlcmxheSA9IHVuZGVmaW5lZDtcbiAgICAgIH0sXG4gICAgICAyMFxuICAgICk7XG5cbiAgICBvdmVybGF5LmFkZChbc2NyaW0sIGNhcmQsIGd1YXJkaWFuSW1nLCBoZWFkaW5nLCBtc2csIHN0YXJ0QnRuLmNvbnRhaW5lcl0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93VmljdG9yeU1vZGFsKCk6IHZvaWQge1xuICAgIHRoaXMudmljdG9yeU9wZW4gPSB0cnVlO1xuICAgIGNvbnN0IGlzTmV3UGhvdG8gPSBnYW1lU3RvcmUuYWRkS2V5KHRoaXMuY2l0eS5pZCk7XG4gICAgc291bmQucGxheUtleUZhbmZhcmUoKTtcblxuICAgIGNvbnN0IHsgd2lkdGgsIGhlaWdodCB9ID0gdGhpcy5zY2FsZTtcbiAgICBzcGF3bkNvbmZldHRpQnVyc3QodGhpcywgd2lkdGggLyAyLCBoZWlnaHQgLyAyLCA1NiwgOTUpO1xuXG4gICAgY29uc3Qgb3ZlcmxheSA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCg5MCk7XG4gICAgdGhpcy5tb2RhbE92ZXJsYXkgPSBvdmVybGF5O1xuXG4gICAgY29uc3Qgc2NyaW0gPSB0aGlzLmFkZC5yZWN0YW5nbGUod2lkdGggLyAyLCBoZWlnaHQgLyAyLCB3aWR0aCwgaGVpZ2h0LCAweDFlMTAzOCwgMC42Mik7XG4gICAgc2NyaW0uc2V0SW50ZXJhY3RpdmUoKTtcblxuICAgIGNvbnN0IGNvbXBhY3QgPSB3aWR0aCA8IDU2MDtcbiAgICBjb25zdCBjYXJkVyA9IE1hdGgubWluKDY4MCwgd2lkdGggLSAyOCk7XG4gICAgY29uc3QgY2FyZEggPSBNYXRoLm1pbihjb21wYWN0ID8gNDcwIDogNDIwLCBoZWlnaHQgLSAyOCk7XG4gICAgY29uc3QgY3ggPSB3aWR0aCAvIDI7XG4gICAgY29uc3QgY3kgPSBoZWlnaHQgLyAyO1xuXG4gICAgY29uc3QgY2FyZCA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgZHJhd1JvdW5kZWRCb3goY2FyZCwgY3ggLSBjYXJkVyAvIDIsIGN5IC0gY2FyZEggLyAyICsgNiwgY2FyZFcsIGNhcmRILCAzMCwgMHgyYjEyNDUsIDAuMzYpO1xuICAgIGRyYXdSb3VuZGVkQm94KGNhcmQsIGN4IC0gY2FyZFcgLyAyLCBjeSAtIGNhcmRIIC8gMiwgY2FyZFcsIGNhcmRILCAzMCwgMHhmZmZiZWIsIDAuOTgsIDB4ZmJiZjI0LCA1KTtcblxuICAgIGNvbnN0IHRpdGxlID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KGN4LCBjeSAtIGNhcmRIICogMC4zOCwgYCR7dGhpcy5jaXR5LmNpdHlOYW1lfSBDbGVhcmVkIWAsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogYCR7Y29tcGFjdCA/IDIyIDogMjd9cHhgLFxuICAgICAgICBjb2xvcjogJyNiNDUzMDknLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIC8vIENoZWVyZnVsIFNjcmFwYm9vayBQaG90byBVbmxvY2tlZCBiYW5uZXIgcGlsbFxuICAgIGNvbnN0IHBpbGxXID0gTWF0aC5taW4oY2FyZFcgLSA0NCwgY29tcGFjdCA/IDI5MCA6IDM1MCk7XG4gICAgY29uc3QgcGlsbFkgPSBjeSAtIGNhcmRIICogMC4yNTtcbiAgICBjb25zdCBub3RpZlBpbGwgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIGRyYXdSb3VuZGVkQm94KFxuICAgICAgbm90aWZQaWxsLFxuICAgICAgY3ggLSBwaWxsVyAvIDIsXG4gICAgICBwaWxsWSAtIDE1LFxuICAgICAgcGlsbFcsXG4gICAgICAzMCxcbiAgICAgIDE1LFxuICAgICAgMHhmZGYyZjgsXG4gICAgICAxLFxuICAgICAgMHhlYzQ4OTksXG4gICAgICAyLjVcbiAgICApO1xuICAgIGNvbnN0IG5vdGlmVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChcbiAgICAgICAgY3gsXG4gICAgICAgIHBpbGxZLFxuICAgICAgICBpc05ld1Bob3RvID8gJ1x1MjYwNSBOZXcgU2NyYXBib29rIFBob3RvIFVubG9ja2VkISBcdTI2MDUnIDogJ1x1MjYwNSBTY3JhcGJvb2sgTWVtb3J5IFNhdmVkISBcdTI2MDUnLFxuICAgICAgICB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiBgJHtjb21wYWN0ID8gMTMgOiAxNX1weGAsXG4gICAgICAgICAgY29sb3I6ICcjYmUxODVkJyxcbiAgICAgICAgfVxuICAgICAgKVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgLy8gUG9sYXJvaWQgUHJldmlldyBDYXJkXG4gICAgY29uc3QgcG9sVyA9IGNvbXBhY3QgPyAxMzIgOiAxNjg7XG4gICAgY29uc3QgcG9sSCA9IGNvbXBhY3QgPyAxNTIgOiAxOTA7XG4gICAgY29uc3QgcG9sWCA9IGNvbXBhY3QgPyBjeCArIGNhcmRXICogMC4yMiA6IGN4ICsgY2FyZFcgKiAwLjMxO1xuICAgIGNvbnN0IHBvbFkgPSBjb21wYWN0ID8gY3kgLSBjYXJkSCAqIDAuMDEgOiBjeSArIDQ7XG5cbiAgICBjb25zdCBwb2xhcm9pZCA9IHRoaXMuYWRkLmNvbnRhaW5lcihwb2xYLCBwb2xZKTtcbiAgICBwb2xhcm9pZC5zZXRBbmdsZSg0LjUpO1xuXG4gICAgY29uc3QgcG9sU2hhZG93ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBkcmF3Um91bmRlZEJveChwb2xTaGFkb3csIC1wb2xXIC8gMiArIDIsIC1wb2xIIC8gMiArIDUsIHBvbFcsIHBvbEgsIDEyLCAweDJiMTI0NSwgMC4yKTtcbiAgICBjb25zdCBwb2xQYXBlciA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgZHJhd1JvdW5kZWRCb3gocG9sUGFwZXIsIC1wb2xXIC8gMiwgLXBvbEggLyAyLCBwb2xXLCBwb2xILCAxMiwgMHhmZmZmZmYsIDEsIHRoaXMuY2l0eS50aGVtZUNvbG9yLCAzKTtcbiAgICBjb25zdCBwb2xUYXBlID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBkcmF3Um91bmRlZEJveChwb2xUYXBlLCAtMjQsIC1wb2xIIC8gMiAtIDUsIDQ4LCAxMSwgNCwgMHhmZjdlYjYsIDAuODIsIDB4ZmZmZmZmLCAxLjUpO1xuXG4gICAgY29uc3QgcFBob3RvVyA9IHBvbFcgLSAxODtcbiAgICBjb25zdCBwUGhvdG9IID0gTWF0aC5yb3VuZChwUGhvdG9XICogKDQ0OCAvIDU5MikpO1xuICAgIGNvbnN0IHBQaG90b1kgPSAtcG9sSCAvIDIgKyAxMSArIHBQaG90b0ggLyAyO1xuICAgIGNvbnN0IHBvbEltZyA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoMCwgcFBob3RvWSwgdGhpcy5jaXR5LnBob3RvS2V5KVxuICAgICAgLnNldERpc3BsYXlTaXplKHBQaG90b1csIHBQaG90b0gpO1xuXG4gICAgY29uc3QgcG9sQ2FwdGlvbiA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCBwUGhvdG9ZICsgcFBob3RvSCAvIDIgKyAoY29tcGFjdCA/IDE0IDogMTgpLCB0aGlzLmNpdHkuY2l0eU5hbWUsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogYCR7Y29tcGFjdCA/IDExIDogMTN9cHhgLFxuICAgICAgICBjb2xvcjogJyM4MzE4NDMnLFxuICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgY29uc3QgcG9sU3ViID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIHBQaG90b1kgKyBwUGhvdG9IIC8gMiArIChjb21wYWN0ID8gMjkgOiAzNiksICdBZGRlZCB0byBTY3JhcGJvb2shJywge1xuICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogYCR7Y29tcGFjdCA/IDkgOiAxMX1weGAsXG4gICAgICAgIGNvbG9yOiAnIzBmNzY2ZScsXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICBwb2xhcm9pZC5hZGQoW3BvbFNoYWRvdywgcG9sUGFwZXIsIHBvbFRhcGUsIHBvbEltZywgcG9sQ2FwdGlvbiwgcG9sU3ViXSk7XG4gICAgcG9sYXJvaWQuc2V0U2NhbGUoMC4zNSk7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHBvbGFyb2lkLFxuICAgICAgc2NhbGU6IDEsXG4gICAgICBkdXJhdGlvbjogMzYwLFxuICAgICAgZGVsYXk6IDE2MCxcbiAgICAgIGVhc2U6ICdCYWNrLmVhc2VPdXQnLFxuICAgIH0pO1xuXG4gICAgY29uc3QgZ0Jvb3N0ID0gdGhpcy5jaXR5Lmd1YXJkaWFuU2NhbGVCb29zdCA/PyAxO1xuICAgIGNvbnN0IGd1YXJkaWFuSW1nID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZShcbiAgICAgICAgY29tcGFjdCA/IGN4IC0gY2FyZFcgKiAwLjI1IDogY3ggLSBjYXJkVyAqIDAuMzIsXG4gICAgICAgIGNvbXBhY3QgPyBjeSAtIGNhcmRIICogMC4wNCA6IGN5ICsgMTIsXG4gICAgICAgIHRoaXMuY2l0eS5ndWFyZGlhbktleVxuICAgICAgKVxuICAgICAgLnNldFNjYWxlKE1hdGgubWluKGNvbXBhY3QgPyAwLjI0IDogMC4zNCwgKGNhcmRIIC0gMTMwKSAvIDUxMikgKiBnQm9vc3QpO1xuXG4gICAgY29uc3Qga2V5SW1nID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZShcbiAgICAgICAgY29tcGFjdCA/IGN4IC0gY2FyZFcgKiAwLjEgOiBjeCAtIGNhcmRXICogMC4wMixcbiAgICAgICAgY29tcGFjdCA/IGN5ICsgY2FyZEggKiAwLjA0IDogY3kgKyBjYXJkSCAqIDAuMTEsXG4gICAgICAgIHRoaXMuY2l0eS5rZXlTcHJpdGVLZXlcbiAgICAgIClcbiAgICAgIC5zZXRTY2FsZShNYXRoLm1pbihjb21wYWN0ID8gMC4zNCA6IDAuNDQsIChjYXJkSCAtIDEyMCkgLyAyNTYpKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBrZXlJbWcsXG4gICAgICBhbmdsZTogeyBmcm9tOiAtNiwgdG86IDYgfSxcbiAgICAgIGR1cmF0aW9uOiA5MDAsXG4gICAgICB5b3lvOiB0cnVlLFxuICAgICAgcmVwZWF0OiAtMSxcbiAgICAgIGVhc2U6ICdTaW5lLmVhc2VJbk91dCcsXG4gICAgfSk7XG5cbiAgICBjb25zdCBxdW90ZSA9IHRoaXMuYWRkXG4gICAgICAudGV4dChcbiAgICAgICAgY29tcGFjdCA/IGN4IDogY3ggLSBjYXJkVyAqIDAuMDIsXG4gICAgICAgIGNvbXBhY3QgPyBjeSArIGNhcmRIICogMC4yMSA6IGN5IC0gY2FyZEggKiAwLjA2LFxuICAgICAgICAnXCJDb25ncmF0dWxhdGlvbnMgRWxsaWUsXFxuWW91IGhhdmUgd29uIHRoZSBrZXkgdG8gdGhlIENpdHkhXCInLFxuICAgICAgICB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiBgJHtjb21wYWN0ID8gMTUgOiAxN31weGAsXG4gICAgICAgICAgY29sb3I6ICcjOWQxNzRkJyxcbiAgICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgICAgd29yZFdyYXA6IHsgd2lkdGg6IGNvbXBhY3QgPyBjYXJkVyAtIDQ4IDogY2FyZFcgKiAwLjM0IH0sXG4gICAgICAgIH1cbiAgICAgIClcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIGNvbnN0IGNvbGxlY3RCdG4gPSBjcmVhdGVLYXdhaWlCdXR0b24oXG4gICAgICB0aGlzLFxuICAgICAgY3gsXG4gICAgICBjeSArIGNhcmRIICogMC4zNyxcbiAgICAgIDI1MCxcbiAgICAgIDQ2LFxuICAgICAgJ0NvbGxlY3QgS2V5ICYgUmV0dXJuJyxcbiAgICAgIDB4ZWM0ODk5LFxuICAgICAgMHhmZmZmZmYsXG4gICAgICAnI2ZmZmZmZicsXG4gICAgICAoKSA9PiB7XG4gICAgICAgIGdhbWVTdG9yZS5hZGRLZXkodGhpcy5jaXR5LmlkKTtcbiAgICAgICAgdGhpcy5zY2VuZS5zdGFydCgnV29ybGRNYXBTY2VuZScpO1xuICAgICAgfSxcbiAgICAgIDE4XG4gICAgKTtcblxuICAgIG92ZXJsYXkuYWRkKFtcbiAgICAgIHNjcmltLFxuICAgICAgY2FyZCxcbiAgICAgIHRpdGxlLFxuICAgICAgbm90aWZQaWxsLFxuICAgICAgbm90aWZUZXh0LFxuICAgICAgZ3VhcmRpYW5JbWcsXG4gICAgICBrZXlJbWcsXG4gICAgICBxdW90ZSxcbiAgICAgIHBvbGFyb2lkLFxuICAgICAgY29sbGVjdEJ0bi5jb250YWluZXIsXG4gICAgXSk7XG4gIH1cblxuICBwcml2YXRlIHNob3dUb2FzdChtZXNzYWdlOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAodGhpcy50b2FzdENvbnRhaW5lcikge1xuICAgICAgdGhpcy50b2FzdENvbnRhaW5lci5kZXN0cm95KCk7XG4gICAgfVxuICAgIGNvbnN0IGN4ID0gdGhpcy5wbGF5UmVjdC54ICsgdGhpcy5wbGF5UmVjdC53IC8gMjtcbiAgICBjb25zdCBjeSA9IHRoaXMucGxheVJlY3QueSArIDM0O1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcihjeCwgY3kpLnNldERlcHRoKDU1KTtcbiAgICB0aGlzLnRvYXN0Q29udGFpbmVyID0gY29udGFpbmVyO1xuXG4gICAgY29uc3QgdyA9IE1hdGgubWluKHRoaXMucGxheVJlY3QudyAtIDI0LCBNYXRoLm1heCgyNDAsIG1lc3NhZ2UubGVuZ3RoICogOCArIDQwKSk7XG4gICAgY29uc3QgYmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIGRyYXdSb3VuZGVkQm94KGJnLCAtdyAvIDIsIC0xOCwgdywgMzYsIDE4LCAweDNiMWM0YSwgMC45LCAweGZlZjA4YSwgMik7XG4gICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsIG1lc3NhZ2UsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgY29sb3I6ICcjZmZmZmZmJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgY29udGFpbmVyLmFkZChbYmcsIHR4dF0pO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IGNvbnRhaW5lcixcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZGVsYXk6IDE5MDAsXG4gICAgICBkdXJhdGlvbjogMzUwLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy50b2FzdENvbnRhaW5lciA9PT0gY29udGFpbmVyKSB0aGlzLnRvYXN0Q29udGFpbmVyID0gdW5kZWZpbmVkO1xuICAgICAgICBjb250YWluZXIuZGVzdHJveSgpO1xuICAgICAgfSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0QWxsKCk6IHZvaWQge1xuICAgIGNvbnN0IHsgd2lkdGgsIGhlaWdodCB9ID0gdGhpcy5zY2FsZTtcbiAgICBjb25zdCB0b3BIID0gNjY7XG4gICAgY29uc3QgcG9ydHJhaXQgPSB3aWR0aCA8IDcyMDtcblxuICAgIC8vIFRvcCBIVURcbiAgICB0aGlzLmh1ZEJhckJnLmNsZWFyKCk7XG4gICAgZHJhd1JvdW5kZWRCb3godGhpcy5odWRCYXJCZywgMTAsIDgsIHdpZHRoIC0gMjAsIDUyLCAyMiwgMHhmZmY4ZmMsIDAuOTYsIHRoaXMuY2l0eS50aGVtZUNvbG9yLCAzKTtcbiAgICB0aGlzLmJhY2tCdG4uY29udGFpbmVyLnNldFBvc2l0aW9uKDY4LCAzNCk7XG4gICAgdGhpcy5tdXRlQnRuLmNvbnRhaW5lci5zZXRQb3NpdGlvbih3aWR0aCAtIDc2LCAzNCk7XG5cbiAgICBpZiAocG9ydHJhaXQpIHtcbiAgICAgIHRoaXMudGl0bGVUZXh0LnNldFBvc2l0aW9uKHdpZHRoICogMC40NCwgMjQpLnNldEZvbnRTaXplKCcxNXB4Jyk7XG4gICAgICB0aGlzLmZvdW5kQ291bnRlclRleHQuc2V0UG9zaXRpb24od2lkdGggKiAwLjQ0LCA0NCkuc2V0Rm9udFNpemUoJzE0cHgnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50aXRsZVRleHQuc2V0UG9zaXRpb24od2lkdGggKiAwLjQzLCAzNCkuc2V0Rm9udFNpemUoJzIwcHgnKTtcbiAgICAgIHRoaXMuZm91bmRDb3VudGVyVGV4dC5zZXRQb3NpdGlvbih3aWR0aCAtIDIxMCwgMzQpLnNldEZvbnRTaXplKCcxOHB4Jyk7XG4gICAgfVxuXG4gICAgLy8gU3BsaXQgcGxheWZpZWxkIGFuZCBzaWRlYmFyIGNsZWFubHlcbiAgICBpZiAocG9ydHJhaXQpIHtcbiAgICAgIGNvbnN0IHNpZGVIID0gTWF0aC5taW4oMTgwLCBNYXRoLnJvdW5kKGhlaWdodCAqIDAuMjcpKTtcbiAgICAgIHRoaXMucGxheVJlY3QgPSB7IHg6IDEwLCB5OiB0b3BIICsgNCwgdzogd2lkdGggLSAyMCwgaDogaGVpZ2h0IC0gdG9wSCAtIHNpZGVIIC0gMTYgfTtcbiAgICAgIHRoaXMuc2lkZWJhclJlY3QgPSB7IHg6IDEwLCB5OiBoZWlnaHQgLSBzaWRlSCAtIDgsIHc6IHdpZHRoIC0gMjAsIGg6IHNpZGVIIH07XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHNpZGVXID0gTWF0aC5taW4oMjkwLCBNYXRoLm1heCgyMzAsIE1hdGgucm91bmQod2lkdGggKiAwLjI0KSkpO1xuICAgICAgdGhpcy5wbGF5UmVjdCA9IHsgeDogMTIsIHk6IHRvcEggKyA2LCB3OiB3aWR0aCAtIHNpZGVXIC0gMzAsIGg6IGhlaWdodCAtIHRvcEggLSAxOCB9O1xuICAgICAgdGhpcy5zaWRlYmFyUmVjdCA9IHsgeDogd2lkdGggLSBzaWRlVyAtIDEwLCB5OiB0b3BIICsgNiwgdzogc2lkZVcsIGg6IGhlaWdodCAtIHRvcEggLSAxOCB9O1xuICAgIH1cblxuICAgIC8vIEZpdCAyMDQ4eDEwMjQgY2l0eSBpbWFnZSBpbnNpZGUgcGxheVJlY3RcbiAgICB0aGlzLmltZ0JvdW5kcyA9IGZpdENvbnRhaW4oXG4gICAgICAyMDQ4LFxuICAgICAgMTAyNCxcbiAgICAgIHRoaXMucGxheVJlY3QueCArIDYsXG4gICAgICB0aGlzLnBsYXlSZWN0LnkgKyA2LFxuICAgICAgdGhpcy5wbGF5UmVjdC53IC0gMTIsXG4gICAgICB0aGlzLnBsYXlSZWN0LmggLSAxMlxuICAgICk7XG4gICAgdGhpcy5iZ0ltYWdlLnNldFBvc2l0aW9uKHRoaXMuaW1nQm91bmRzLngsIHRoaXMuaW1nQm91bmRzLnkpO1xuICAgIHRoaXMuYmdJbWFnZS5zZXREaXNwbGF5U2l6ZSh0aGlzLmltZ0JvdW5kcy53LCB0aGlzLmltZ0JvdW5kcy5oKTtcblxuICAgIHRoaXMuZnJhbWVHcmFwaGljcy5jbGVhcigpO1xuICAgIGRyYXdSb3VuZGVkQm94KFxuICAgICAgdGhpcy5mcmFtZUdyYXBoaWNzLFxuICAgICAgdGhpcy5pbWdCb3VuZHMueCAtIDQsXG4gICAgICB0aGlzLmltZ0JvdW5kcy55IC0gNCxcbiAgICAgIHRoaXMuaW1nQm91bmRzLncgKyA4LFxuICAgICAgdGhpcy5pbWdCb3VuZHMuaCArIDgsXG4gICAgICAxNixcbiAgICAgIDB4ZmZmZmZmLFxuICAgICAgMSxcbiAgICAgIHRoaXMuY2l0eS50aGVtZUNvbG9yLFxuICAgICAgNFxuICAgICk7XG5cbiAgICAvLyBQb3NpdGlvbiBkZW5zZSBsb2NhbCBzY2VuZXJ5IHByb3BzXG4gICAgY29uc3QgYmFzZVRvd25TY2FsZSA9IHRoaXMuZ2V0QmFzZVRvd25TcHJpdGVTY2FsZSgpO1xuICAgIGZvciAoY29uc3QgcHJvcCBvZiB0aGlzLnRvd25Qcm9wcykge1xuICAgICAgY29uc3QgcHggPSB0aGlzLmltZ0JvdW5kcy54ICsgcHJvcC5kZWYubnggKiB0aGlzLmltZ0JvdW5kcy53O1xuICAgICAgY29uc3QgcHkgPSB0aGlzLmltZ0JvdW5kcy55ICsgcHJvcC5kZWYubnkgKiB0aGlzLmltZ0JvdW5kcy5oO1xuICAgICAgY29uc3QgZGVwdGhTY2FsZSA9IChwcm9wLmRlZi5zY2FsZSA/PyAwLjkyKSAqICgwLjg2ICsgcHJvcC5kZWYubnkgKiAwLjI0KTtcbiAgICAgIHByb3Auc3ByaXRlLnNldFBvc2l0aW9uKHB4LCBweSkuc2V0U2NhbGUoYmFzZVRvd25TY2FsZSAqIGRlcHRoU2NhbGUpO1xuICAgIH1cblxuICAgIC8vIFBvc2l0aW9uIGR5bmFtaWMgY2l0aXplbnMgY2xlYW5seSBvbiByZXNpemVcbiAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy5jaXRpemVucykge1xuICAgICAgY29uc3QgcHggPSB0aGlzLmltZ0JvdW5kcy54ICsgYy5jdXJOeCAqIHRoaXMuaW1nQm91bmRzLnc7XG4gICAgICBjb25zdCBweSA9IHRoaXMuaW1nQm91bmRzLnkgKyBjLmN1ck55ICogdGhpcy5pbWdCb3VuZHMuaDtcbiAgICAgIGNvbnN0IGRlcHRoU2NhbGUgPSAoYy5kZWYuc2NhbGUgPz8gMC45KSAqICgwLjg2ICsgYy5jdXJOeSAqIDAuMjQpO1xuICAgICAgYy5zcHJpdGUuc2V0UG9zaXRpb24ocHgsIHB5KS5zZXRTY2FsZShiYXNlVG93blNjYWxlICogZGVwdGhTY2FsZSk7XG4gICAgICBjLnNoYWRvdy5zZXRQb3NpdGlvbihweCwgcHkgLSAyKTtcbiAgICB9XG5cbiAgICAvLyBQb3NpdGlvbiB0aGUgNSBoaWRkZW4gaXRlbXMgaW5zaWRlIHRoZSBidXN5IGNpdHkgc2NlbmUgKGxhcmdlciBiYXNlLCBmdWxseSBvcGFxdWUsIHNjYWxlZCBieSBoaW50TXVsdGlwbGllcilcbiAgICBmb3IgKGNvbnN0IGVudHJ5IG9mIHRoaXMuc2NlbmVJdGVtcykge1xuICAgICAgaWYgKGVudHJ5LmZvdW5kKSBjb250aW51ZTtcbiAgICAgIHRoaXMudHdlZW5zLmtpbGxUd2VlbnNPZihlbnRyeS5zcHJpdGUpO1xuICAgICAgY29uc3QgcHggPSB0aGlzLmltZ0JvdW5kcy54ICsgZW50cnkuZGVmLm54ICogdGhpcy5pbWdCb3VuZHMudztcbiAgICAgIGNvbnN0IHB5ID0gdGhpcy5pbWdCb3VuZHMueSArIGVudHJ5LmRlZi5ueSAqIHRoaXMuaW1nQm91bmRzLmg7XG4gICAgICBjb25zdCBzYyA9IHRoaXMuZ2V0SXRlbUJhc2VTY2FsZShlbnRyeSkgKiBlbnRyeS5oaW50TXVsdGlwbGllcjtcbiAgICAgIGVudHJ5LnNwcml0ZS5zZXRQb3NpdGlvbihweCwgcHkpLnNldFNjYWxlKHNjKS5zZXRBbHBoYSgxKTtcbiAgICAgIGVudHJ5LnNoYWRvdy5zZXRQb3NpdGlvbihweCwgcHkgKyBlbnRyeS5zcHJpdGUuZGlzcGxheUhlaWdodCAqIDAuMzQpO1xuICAgICAgZW50cnkuc2hhZG93LnNldERpc3BsYXlTaXplKE1hdGgubWF4KDE0LCBlbnRyeS5zcHJpdGUuZGlzcGxheVdpZHRoICogMC42OCksIDcpO1xuICAgICAgaWYgKGVudHJ5Lmdsb3dBY3RpdmUpIHtcbiAgICAgICAgdGhpcy5zdGFydEdsb3dQdWxzZShlbnRyeSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBlbnRyeS5nbG93LnNldFBvc2l0aW9uKHB4LCBweSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gTGF5b3V0IHNpZGViYXIgYmFja2dyb3VuZCwgNSBpdGVtIGNhcmRzLCBhbmQgSGludCBidXR0b25cbiAgICB0aGlzLnNpZGViYXJCZy5jbGVhcigpO1xuICAgIGRyYXdSb3VuZGVkQm94KFxuICAgICAgdGhpcy5zaWRlYmFyQmcsXG4gICAgICB0aGlzLnNpZGViYXJSZWN0LngsXG4gICAgICB0aGlzLnNpZGViYXJSZWN0LnksXG4gICAgICB0aGlzLnNpZGViYXJSZWN0LncsXG4gICAgICB0aGlzLnNpZGViYXJSZWN0LmgsXG4gICAgICAyMixcbiAgICAgIDB4ZmZmOGZjLFxuICAgICAgMC45NixcbiAgICAgIHRoaXMuY2l0eS50aGVtZUNvbG9yLFxuICAgICAgM1xuICAgICk7XG5cbiAgICB0aGlzLmVuc3VyZUhpbnRCdXR0b24ocG9ydHJhaXQpO1xuICAgIGNvbnN0IHsgY2FyZFcsIGNhcmRILCBzdGVwWSB9ID0gdGhpcy5nZXRTaWRlYmFyQ2FyZERpbXMocG9ydHJhaXQpO1xuICAgIGNvbnN0IGdCb29zdCA9IHRoaXMuY2l0eS5ndWFyZGlhblNjYWxlQm9vc3QgPz8gMTtcblxuICAgIGlmIChwb3J0cmFpdCkge1xuICAgICAgdGhpcy5ndWFyZGlhbk1pbmlcbiAgICAgICAgLnNldFBvc2l0aW9uKHRoaXMuc2lkZWJhclJlY3QueCArIDM0LCB0aGlzLnNpZGViYXJSZWN0LnkgKyAyMylcbiAgICAgICAgLnNldFNjYWxlKDAuMDg4ICogZ0Jvb3N0KTtcbiAgICAgIHRoaXMuc2lkZWJhclByb21wdFRleHRcbiAgICAgICAgLnNldFBvc2l0aW9uKHRoaXMuc2lkZWJhclJlY3QueCArICh0aGlzLnNpZGViYXJSZWN0LncgLSA0NCkgLyAyLCB0aGlzLnNpZGViYXJSZWN0LnkgKyAyMylcbiAgICAgICAgLnNldEZvbnRTaXplKCcxM3B4JylcbiAgICAgICAgLnNldFdvcmRXcmFwV2lkdGgoTWF0aC5tYXgoMTEwLCB0aGlzLnNpZGViYXJSZWN0LncgLSAxNzYpKTtcbiAgICAgIHRoaXMuaGludEJ0bj8uY29udGFpbmVyLnNldFBvc2l0aW9uKFxuICAgICAgICB0aGlzLnNpZGViYXJSZWN0LnggKyB0aGlzLnNpZGViYXJSZWN0LncgLSA1OCxcbiAgICAgICAgdGhpcy5zaWRlYmFyUmVjdC55ICsgMjNcbiAgICAgICk7XG5cbiAgICAgIGNvbnN0IHRvdGFsQ2FyZHNXID0gNSAqIGNhcmRXICsgNCAqIDQ7XG4gICAgICBjb25zdCBzdGFydFggPSB0aGlzLnNpZGViYXJSZWN0LnggKyAodGhpcy5zaWRlYmFyUmVjdC53IC0gdG90YWxDYXJkc1cpIC8gMiArIGNhcmRXIC8gMjtcbiAgICAgIGNvbnN0IGNhcmRZID0gdGhpcy5zaWRlYmFyUmVjdC55ICsgNDkgKyBjYXJkSCAvIDI7XG4gICAgICB0aGlzLnNpZGViYXJDYXJkcy5mb3JFYWNoKChjYXJkLCBpZHgpID0+IHtcbiAgICAgICAgY2FyZC5jb250YWluZXIuc2V0UG9zaXRpb24oc3RhcnRYICsgaWR4ICogKGNhcmRXICsgNCksIGNhcmRZKTtcbiAgICAgICAgY2FyZC5jb250YWluZXIuc2V0U2l6ZShjYXJkVywgY2FyZEgpO1xuICAgICAgICBjYXJkLmljb24uc2V0UG9zaXRpb24oMCwgLTEwKS5zZXRTY2FsZShNYXRoLm1pbigwLjExNSwgKGNhcmRIIC0gMjIpIC8gNTEyKSk7XG4gICAgICAgIGNhcmQubmFtZVRleHQuc2V0UG9zaXRpb24oMCwgY2FyZEggKiAwLjIzKS5zZXRPcmlnaW4oMC41KS5zZXRGb250U2l6ZSgnMTBweCcpO1xuICAgICAgICBjYXJkLnN0YXR1c1RleHQuc2V0UG9zaXRpb24oMCwgY2FyZEggKiAwLjM5KS5zZXRPcmlnaW4oMC41KS5zZXRGb250U2l6ZSgnOXB4Jyk7XG4gICAgICB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgY3ggPSB0aGlzLnNpZGViYXJSZWN0LnggKyB0aGlzLnNpZGViYXJSZWN0LncgLyAyO1xuICAgICAgdGhpcy5ndWFyZGlhbk1pbmkuc2V0UG9zaXRpb24oY3gsIHRoaXMuc2lkZWJhclJlY3QueSArIDQ4KS5zZXRTY2FsZSgwLjE3ICogZ0Jvb3N0KTtcbiAgICAgIHRoaXMuc2lkZWJhclByb21wdFRleHRcbiAgICAgICAgLnNldFBvc2l0aW9uKGN4LCB0aGlzLnNpZGViYXJSZWN0LnkgKyAxMDgpXG4gICAgICAgIC5zZXRGb250U2l6ZSgnMTZweCcpXG4gICAgICAgIC5zZXRXb3JkV3JhcFdpZHRoKHRoaXMuc2lkZWJhclJlY3QudyAtIDI0KTtcblxuICAgICAgY29uc3QgZmlyc3RZID0gdGhpcy5zaWRlYmFyUmVjdC55ICsgMTM0ICsgc3RlcFkgLyAyO1xuICAgICAgY29uc3QgaWNvblNjYWxlID0gTWF0aC5taW4oMC4xNDUsIChjYXJkSCAtIDEwKSAvIDUxMik7XG4gICAgICB0aGlzLnNpZGViYXJDYXJkcy5mb3JFYWNoKChjYXJkLCBpZHgpID0+IHtcbiAgICAgICAgY2FyZC5jb250YWluZXIuc2V0UG9zaXRpb24oY3gsIGZpcnN0WSArIGlkeCAqIHN0ZXBZKTtcbiAgICAgICAgY2FyZC5jb250YWluZXIuc2V0U2l6ZShjYXJkVywgY2FyZEgpO1xuICAgICAgICBjYXJkLmljb24uc2V0UG9zaXRpb24oLWNhcmRXIC8gMiArIDM0LCAtMikuc2V0U2NhbGUoaWNvblNjYWxlKTtcbiAgICAgICAgY2FyZC5uYW1lVGV4dC5zZXRQb3NpdGlvbigtY2FyZFcgLyAyICsgNzAsIC0xMCkuc2V0T3JpZ2luKDAsIDAuNSkuc2V0Rm9udFNpemUoJzE1cHgnKTtcbiAgICAgICAgY2FyZC5zdGF0dXNUZXh0LnNldFBvc2l0aW9uKC1jYXJkVyAvIDIgKyA3MCwgMTEpLnNldE9yaWdpbigwLCAwLjUpLnNldEZvbnRTaXplKCcxMnB4Jyk7XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5oaW50QnRuPy5jb250YWluZXIuc2V0UG9zaXRpb24oY3gsIHRoaXMuc2lkZWJhclJlY3QueSArIHRoaXMuc2lkZWJhclJlY3QuaCAtIDMwKTtcbiAgICB9XG5cbiAgICB0aGlzLnJlZnJlc2hTaWRlYmFyU3R5bGVzKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBzb3VuZCB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB7IENJVElFUywgQ0lUWV9PRl9MRUdFTkRTLCBTVEFSVF9MT0NBVElPTiwgZ2V0Q2l0eUJ5SWQgfSBmcm9tICcuLi9kYXRhL2NpdGllcyc7XG5pbXBvcnQgeyBnYW1lU3RvcmUgfSBmcm9tICcuLi9nYW1lU3RhdGUnO1xuaW1wb3J0IHsgaGlkZVRvdWNoR2FtZXBhZCB9IGZyb20gJy4uL3BsYXRmb3JtJztcbmltcG9ydCB7IENpdHlEZWYgfSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQge1xuICBLYXdhaWlCdXR0b24sXG4gIGNyZWF0ZUthd2FpaUJ1dHRvbixcbiAgY3JlYXRlTXV0ZUJ1dHRvbixcbiAgZHJhd1JvdW5kZWRCb3gsXG4gIGZpdENvbnRhaW4sXG4gIHNwYXduQ29uZmV0dGlCdXJzdCxcbn0gZnJvbSAnLi4vdWkva2F3YWlpVWknO1xuaW1wb3J0IHsgU2NyYXBib29rTW9kYWwgfSBmcm9tICcuLi91aS9TY3JhcGJvb2tNb2RhbCc7XG5cbmludGVyZmFjZSBQaW5WaXN1YWwge1xuICBjaXR5OiBDaXR5RGVmO1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIGJhZGdlOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIGNoZWNrVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG59XG5cbmV4cG9ydCBjbGFzcyBXb3JsZE1hcFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBtYXBJbWchOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgbWFwQm91bmRzID0geyB4OiAwLCB5OiAwLCB3OiAxMjgwLCBoOiA2NDAsIHNjYWxlOiAxIH07XG4gIHByaXZhdGUgcGluVmlzdWFsczogUGluVmlzdWFsW10gPSBbXTtcbiAgcHJpdmF0ZSBsZWdlbmRzQ29udGFpbmVyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBsZWdlbmRzQmFkZ2UhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgbGVnZW5kc0xhYmVsITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgc3RhcnRQaW4hOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIGVsbGllTWFya2VyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBmbGlnaHRHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXk/OiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIHRvYXN0Q29udGFpbmVyPzogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBrZXlDb3VudGVyVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIGxvY2F0aW9uVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIG11dGVCdG4hOiBLYXdhaWlCdXR0b247XG4gIHByaXZhdGUgc2NyYXBib29rQnRuITogS2F3YWlpQnV0dG9uO1xuICBwcml2YXRlIGNob2lyU2hvcnRjdXRCdG4/OiBLYXdhaWlCdXR0b247XG4gIHByaXZhdGUgc2NyYXBib29rTW9kYWw/OiBTY3JhcGJvb2tNb2RhbDtcbiAgcHJpdmF0ZSBpc1RyYXZlbGluZyA9IGZhbHNlO1xuICBwcml2YXRlIGFtYmllbnRDbG91ZHM6IEFycmF5PHsgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7IHNwZWVkOiBudW1iZXIgfT4gPSBbXTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ1dvcmxkTWFwU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBjaXR5IG9mIENJVElFUykge1xuICAgICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cyhjaXR5LnBob3RvS2V5KSkge1xuICAgICAgICB0aGlzLmxvYWQuaW1hZ2UoY2l0eS5waG90b0tleSwgY2l0eS5waG90b1BhdGgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgaGlkZVRvdWNoR2FtZXBhZCgpO1xuICAgIHRoaXMuaXNUcmF2ZWxpbmcgPSBmYWxzZTtcbiAgICB0aGlzLnBpblZpc3VhbHMgPSBbXTtcbiAgICB0aGlzLmFtYmllbnRDbG91ZHMgPSBbXTtcbiAgICB0aGlzLnRpdGxlT3ZlcmxheSA9IHVuZGVmaW5lZDtcbiAgICB0aGlzLnRvYXN0Q29udGFpbmVyID0gdW5kZWZpbmVkO1xuICAgIHRoaXMuY2hvaXJTaG9ydGN1dEJ0biA9IHVuZGVmaW5lZDtcbiAgICB0aGlzLnNjcmFwYm9va01vZGFsID0gdW5kZWZpbmVkO1xuXG4gICAgZ2FtZVN0b3JlLnNjZW5lTmFtZSA9ICdXb3JsZE1hcFNjZW5lJztcbiAgICBnYW1lU3RvcmUuY3VycmVudENpdHlJZCA9IG51bGw7XG4gICAgZ2FtZVN0b3JlLmFjdGl2ZVNlYXJjaEl0ZW0gPSBudWxsO1xuICAgIGdhbWVTdG9yZS5mb3VuZEl0ZW1zID0gW107XG4gICAgZ2FtZVN0b3JlLnBlbmFsdHlBY3RpdmUgPSBmYWxzZTtcbiAgICBnYW1lU3RvcmUuc2V0U2NyYXBib29rT3BlbihmYWxzZSk7XG4gICAgZ2FtZVN0b3JlLnNjcmVlbiA9IGdhbWVTdG9yZS50aXRsZURpc21pc3NlZCA/ICdwbGF5aW5nJyA6ICd0aXRsZSc7XG4gICAgZ2FtZVN0b3JlLnN5bmNXaW5kb3dHYW1lKCk7XG5cbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zZXRCYWNrZ3JvdW5kQ29sb3IoJyM4OWU2ZWInKTtcblxuICAgIHRoaXMubWFwSW1nID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ3dvcmxkX21hcCcpLnNldE9yaWdpbigwLCAwKTtcbiAgICB0aGlzLmZsaWdodEdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyNSk7XG5cbiAgICB0aGlzLmNyZWF0ZUFtYmllbnRDbG91ZHMoKTtcbiAgICB0aGlzLmNyZWF0ZU1hcmtlcnMoKTtcbiAgICB0aGlzLmNyZWF0ZVRvcEh1ZCgpO1xuXG4gICAgaWYgKCFnYW1lU3RvcmUudGl0bGVEaXNtaXNzZWQpIHtcbiAgICAgIHRoaXMuY3JlYXRlVGl0bGVPdmVybGF5KCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHNvdW5kLnBsYXlCZ20oJ21hcCcpO1xuICAgIH1cblxuICAgIHRoaXMubGF5b3V0QWxsKCk7XG4gICAgY29uc3Qgb25SZXNpemUgPSAoKSA9PiB0aGlzLmxheW91dEFsbCgpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIG9uUmVzaXplKTtcbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCBvblJlc2l6ZSk7XG4gICAgICBpZiAodGhpcy5zY3JhcGJvb2tNb2RhbCAmJiAhdGhpcy5zY3JhcGJvb2tNb2RhbC5pc0Nsb3NlZCgpKSB7XG4gICAgICAgIHRoaXMuc2NyYXBib29rTW9kYWwuY2xvc2UodHJ1ZSk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IGRlbHRhIC8gMTAwMDtcbiAgICBjb25zdCB7IHdpZHRoIH0gPSB0aGlzLnNjYWxlO1xuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLmFtYmllbnRDbG91ZHMpIHtcbiAgICAgIGMuc3ByaXRlLnggKz0gYy5zcGVlZCAqIGR0O1xuICAgICAgaWYgKGMuc3ByaXRlLnggPiB3aWR0aCArIDExMCkge1xuICAgICAgICBjLnNwcml0ZS54ID0gLTExMDtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUFtYmllbnRDbG91ZHMoKTogdm9pZCB7XG4gICAgY29uc3QgeyB3aWR0aCwgaGVpZ2h0IH0gPSB0aGlzLnNjYWxlO1xuICAgIGNvbnN0IGNvdW50ID0gNTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IHNwID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKFxuICAgICAgICAgIFBoYXNlci5NYXRoLkJldHdlZW4oMCwgd2lkdGgpLFxuICAgICAgICAgIFBoYXNlci5NYXRoLkJldHdlZW4oNzYsIE1hdGgubWF4KDE2MCwgaGVpZ2h0IC0gNjApKSxcbiAgICAgICAgICAnY2xvdWQnXG4gICAgICAgIClcbiAgICAgICAgLnNldEFscGhhKDAuMzIpXG4gICAgICAgIC5zZXRTY2FsZShQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMC4yMiwgMC4zNCkpXG4gICAgICAgIC5zZXREZXB0aCg1KTtcbiAgICAgIHRoaXMuYW1iaWVudENsb3Vkcy5wdXNoKHtcbiAgICAgICAgc3ByaXRlOiBzcCxcbiAgICAgICAgc3BlZWQ6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigxMCwgMjIpLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBtYXBOb3JtVG9TY3JlZW4obng6IG51bWJlciwgbnk6IG51bWJlcik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IHRoaXMubWFwQm91bmRzLnggKyBueCAqIHRoaXMubWFwQm91bmRzLncsXG4gICAgICB5OiB0aGlzLm1hcEJvdW5kcy55ICsgbnkgKiB0aGlzLm1hcEJvdW5kcy5oLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGdldEN1cnJlbnRMb2NhdGlvbk5vcm0oKTogeyBueDogbnVtYmVyOyBueTogbnVtYmVyOyBuYW1lOiBzdHJpbmcgfSB7XG4gICAgY29uc3QgbG9jID0gZ2FtZVN0b3JlLnNhdmUuY3VycmVudExvY2F0aW9uSWQ7XG4gICAgaWYgKGxvYyA9PT0gQ0lUWV9PRl9MRUdFTkRTLmlkKSB7XG4gICAgICByZXR1cm4geyBueDogQ0lUWV9PRl9MRUdFTkRTLm54LCBueTogQ0lUWV9PRl9MRUdFTkRTLm55LCBuYW1lOiBDSVRZX09GX0xFR0VORFMubmFtZSB9O1xuICAgIH1cbiAgICBjb25zdCBjaXR5ID0gZ2V0Q2l0eUJ5SWQobG9jKTtcbiAgICBpZiAoY2l0eSkge1xuICAgICAgcmV0dXJuIHsgbng6IGNpdHkubWFwTngsIG55OiBjaXR5Lm1hcE55LCBuYW1lOiBjaXR5LmNpdHlOYW1lIH07XG4gICAgfVxuICAgIHJldHVybiB7IG54OiBTVEFSVF9MT0NBVElPTi5ueCwgbnk6IFNUQVJUX0xPQ0FUSU9OLm55LCBuYW1lOiBTVEFSVF9MT0NBVElPTi5uYW1lIH07XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZU1hcmtlcnMoKTogdm9pZCB7XG4gICAgLy8gTG9uZyBJc2xhbmQsIE5ZIHN0YXJ0aW5nIGRvdFxuICAgIHRoaXMuc3RhcnRQaW4gPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMTgpO1xuICAgIGNvbnN0IHN0YXJ0RG90ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBzdGFydERvdC5maWxsU3R5bGUoMHhmZmZmZmYsIDEpO1xuICAgIHN0YXJ0RG90LmZpbGxDaXJjbGUoMCwgMCwgMTApO1xuICAgIHN0YXJ0RG90LmZpbGxTdHlsZSgweDBlYTVlOSwgMSk7XG4gICAgc3RhcnREb3QuZmlsbENpcmNsZSgwLCAwLCA3KTtcbiAgICBjb25zdCBzdGFydFRhZ0JnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBkcmF3Um91bmRlZEJveChzdGFydFRhZ0JnLCAtNTYsIDEzLCAxMTIsIDIyLCAxMSwgMHgwZjE3MmEsIDAuNzgsIDB4MzhiZGY4LCAyKTtcbiAgICBjb25zdCBzdGFydExibCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAyNCwgJ0xvbmcgSXNsYW5kLCBOWScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgY29sb3I6ICcjZmZmZmZmJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgdGhpcy5zdGFydFBpbi5hZGQoW3N0YXJ0RG90LCBzdGFydFRhZ0JnLCBzdGFydExibF0pO1xuXG4gICAgLy8gMTAgTGVnZW5kYXJ5IENpdHkgTWFya2Vyc1xuICAgIGZvciAoY29uc3QgY2l0eSBvZiBDSVRJRVMpIHtcbiAgICAgIGNvbnN0IGhhc0tleSA9IGdhbWVTdG9yZS5zYXZlLmNvbGxlY3RlZEtleXMuaW5jbHVkZXMoY2l0eS5pZCk7XG4gICAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMjApO1xuXG4gICAgICBjb25zdCBwdWxzZSA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAyMCwgY2l0eS50aGVtZUNvbG9yLCAwLjI4KTtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHB1bHNlLFxuICAgICAgICBzY2FsZTogeyBmcm9tOiAwLjksIHRvOiAxLjQ1IH0sXG4gICAgICAgIGFscGhhOiB7IGZyb206IDAuNDIsIHRvOiAwLjA1IH0sXG4gICAgICAgIGR1cmF0aW9uOiAxNDAwLFxuICAgICAgICByZXBlYXQ6IC0xLFxuICAgICAgICBkZWxheTogUGhhc2VyLk1hdGguQmV0d2VlbigwLCA4MDApLFxuICAgICAgfSk7XG5cbiAgICAgIGNvbnN0IGJhZGdlID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGJhZGdlLmZpbGxTdHlsZShoYXNLZXkgPyAweGZiYmYyNCA6IGNpdHkudGhlbWVDb2xvciwgMSk7XG4gICAgICBiYWRnZS5maWxsQ2lyY2xlKDAsIDAsIDE1KTtcbiAgICAgIGJhZGdlLmxpbmVTdHlsZSgzLCAweGZmZmZmZiwgMSk7XG4gICAgICBiYWRnZS5zdHJva2VDaXJjbGUoMCwgMCwgMTUpO1xuXG4gICAgICBjb25zdCBjaGVja1RleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCBoYXNLZXkgPyAnXHUyNjA1JyA6ICdcdTIwMjInLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgc2Fucy1zZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6IGhhc0tleSA/ICcxNnB4JyA6ICcyMnB4JyxcbiAgICAgICAgICBjb2xvcjogJyNmZmZmZmYnLFxuICAgICAgICAgIHN0cm9rZTogJyMzYjFjNGEnLFxuICAgICAgICAgIHN0cm9rZVRoaWNrbmVzczogMixcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgICBjb25zdCBsYWJlbFkgPSBjaXR5LmlkID09PSAnbWFjaHVwaWNjaHUnID8gMjUgOiBjaXR5LmlkID09PSAnZ3JlZW5sYW5kJyA/IDI0IDogMjQ7XG4gICAgICBjb25zdCBsYmxXID0gTWF0aC5tYXgoOTIsIGNpdHkuY2l0eU5hbWUubGVuZ3RoICogNy4yICsgMTYpO1xuICAgICAgY29uc3QgbGJsQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgZHJhd1JvdW5kZWRCb3goXG4gICAgICAgIGxibEJnLFxuICAgICAgICAtbGJsVyAvIDIsXG4gICAgICAgIGxhYmVsWSAtIDEwLFxuICAgICAgICBsYmxXLFxuICAgICAgICAyMCxcbiAgICAgICAgMTAsXG4gICAgICAgIGhhc0tleSA/IDB4MWUxYjRiIDogMHhmZmY4ZmIsXG4gICAgICAgIDAuOTIsXG4gICAgICAgIGhhc0tleSA/IDB4ZmJiZjI0IDogY2l0eS50aGVtZUNvbG9yLFxuICAgICAgICAyXG4gICAgICApO1xuXG4gICAgICBjb25zdCBsYmwgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCBsYWJlbFksIGhhc0tleSA/IGBcdTI3MTMgJHtjaXR5LmNpdHlOYW1lfWAgOiBjaXR5LmNpdHlOYW1lLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICAgIGNvbG9yOiBoYXNLZXkgPyAnI2ZkZTY4YScgOiAnIzNiMWM0YScsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgICAgY29udGFpbmVyLmFkZChbcHVsc2UsIGJhZGdlLCBjaGVja1RleHQsIGxibEJnLCBsYmxdKTtcbiAgICAgIGNvbnRhaW5lci5zZXRTaXplKDQ4LCA0OCk7XG4gICAgICBjb250YWluZXIuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgICBjb250YWluZXIub24oJ3BvaW50ZXJvdmVyJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5pc1RyYXZlbGluZyB8fCAhZ2FtZVN0b3JlLnRpdGxlRGlzbWlzc2VkIHx8IHRoaXMuc2NyYXBib29rTW9kYWwpIHJldHVybjtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHsgdGFyZ2V0czogY29udGFpbmVyLCBzY2FsZTogMS4xNSwgZHVyYXRpb246IDEwMCB9KTtcbiAgICAgIH0pO1xuICAgICAgY29udGFpbmVyLm9uKCdwb2ludGVyb3V0JywgKCkgPT4ge1xuICAgICAgICB0aGlzLnR3ZWVucy5hZGQoeyB0YXJnZXRzOiBjb250YWluZXIsIHNjYWxlOiAxLjAsIGR1cmF0aW9uOiAxMDAgfSk7XG4gICAgICB9KTtcbiAgICAgIGNvbnRhaW5lci5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLmlzVHJhdmVsaW5nIHx8ICFnYW1lU3RvcmUudGl0bGVEaXNtaXNzZWQgfHwgdGhpcy5zY3JhcGJvb2tNb2RhbCkgcmV0dXJuO1xuICAgICAgICBzb3VuZC51bmxvY2soKTtcbiAgICAgICAgc291bmQucGxheUNsaWNrKCk7XG4gICAgICAgIHRoaXMudHJhdmVsVG9EZXN0aW5hdGlvbihjaXR5Lm1hcE54LCBjaXR5Lm1hcE55LCBjaXR5LmlkLCAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5zY2VuZS5zdGFydCgnU2VhcmNoU2NlbmUnLCB7IGNpdHlJZDogY2l0eS5pZCB9KTtcbiAgICAgICAgfSk7XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5waW5WaXN1YWxzLnB1c2goeyBjaXR5LCBjb250YWluZXIsIGJhZGdlLCBjaGVja1RleHQgfSk7XG4gICAgfVxuXG4gICAgLy8gMTF0aCBGaW5hbCBEZXN0aW5hdGlvbjogVGhlIENpdHkgb2YgTGVnZW5kcyAoSGltYWxheWFzKVxuICAgIGNvbnN0IHVubG9ja2VkID0gZ2FtZVN0b3JlLnNhdmUuY29sbGVjdGVkS2V5cy5sZW5ndGggPj0gMTA7XG4gICAgdGhpcy5sZWdlbmRzQ29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDIyKTtcblxuICAgIGNvbnN0IGxlZ2VuZFB1bHNlID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDI2LCB1bmxvY2tlZCA/IDB4ZmJiZjI0IDogMHg5NGEzYjgsIDAuMzIpO1xuICAgIGlmICh1bmxvY2tlZCkge1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogbGVnZW5kUHVsc2UsXG4gICAgICAgIHNjYWxlOiB7IGZyb206IDAuOSwgdG86IDEuNjUgfSxcbiAgICAgICAgYWxwaGE6IHsgZnJvbTogMC41NSwgdG86IDAuMDUgfSxcbiAgICAgICAgZHVyYXRpb246IDExMDAsXG4gICAgICAgIHJlcGVhdDogLTEsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLmxlZ2VuZHNCYWRnZSA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy5sZWdlbmRzQmFkZ2UuZmlsbFN0eWxlKHVubG9ja2VkID8gMHhmZjVjYTggOiAweDY0NzQ4YiwgMSk7XG4gICAgdGhpcy5sZWdlbmRzQmFkZ2UuZmlsbENpcmNsZSgwLCAwLCAxOSk7XG4gICAgdGhpcy5sZWdlbmRzQmFkZ2UubGluZVN0eWxlKDMsIHVubG9ja2VkID8gMHhmZWYwOGEgOiAweGUyZThmMCwgMSk7XG4gICAgdGhpcy5sZWdlbmRzQmFkZ2Uuc3Ryb2tlQ2lyY2xlKDAsIDAsIDE5KTtcblxuICAgIGNvbnN0IGljb25UeHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgdW5sb2NrZWQgPyAnXHVEODNEXHVEQzUxJyA6ICdcdUQ4M0RcdUREMTInLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTdweCcsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgY29uc3QgcGlsbFcgPSAxNDg7XG4gICAgY29uc3QgcGlsbEJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBkcmF3Um91bmRlZEJveChcbiAgICAgIHBpbGxCZyxcbiAgICAgIC1waWxsVyAvIDIsXG4gICAgICAyMCxcbiAgICAgIHBpbGxXLFxuICAgICAgMjQsXG4gICAgICAxMixcbiAgICAgIHVubG9ja2VkID8gMHg5ZDE3NGQgOiAweDMzNDE1NSxcbiAgICAgIDAuOTQsXG4gICAgICB1bmxvY2tlZCA/IDB4ZmVmMDhhIDogMHhjYmQ1ZTEsXG4gICAgICAyXG4gICAgKTtcblxuICAgIHRoaXMubGVnZW5kc0xhYmVsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KFxuICAgICAgICAwLFxuICAgICAgICAzMixcbiAgICAgICAgdW5sb2NrZWQgPyAnXHUyNjA1IENpdHkgb2YgTGVnZW5kcyBcdTI2MDUnIDogYENpdHkgb2YgTGVnZW5kcyAoJHtnYW1lU3RvcmUuc2F2ZS5jb2xsZWN0ZWRLZXlzLmxlbmd0aH0vMTApYCxcbiAgICAgICAge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgICBjb2xvcjogJyNmZmZmZmYnLFxuICAgICAgICB9XG4gICAgICApXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICB0aGlzLmxlZ2VuZHNDb250YWluZXIuYWRkKFtsZWdlbmRQdWxzZSwgdGhpcy5sZWdlbmRzQmFkZ2UsIGljb25UeHQsIHBpbGxCZywgdGhpcy5sZWdlbmRzTGFiZWxdKTtcbiAgICB0aGlzLmxlZ2VuZHNDb250YWluZXIuc2V0U2l6ZSg2MCwgNjApO1xuICAgIHRoaXMubGVnZW5kc0NvbnRhaW5lci5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICB0aGlzLmxlZ2VuZHNDb250YWluZXIub24oJ3BvaW50ZXJvdmVyJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuaXNUcmF2ZWxpbmcgfHwgIWdhbWVTdG9yZS50aXRsZURpc21pc3NlZCB8fCB0aGlzLnNjcmFwYm9va01vZGFsKSByZXR1cm47XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoeyB0YXJnZXRzOiB0aGlzLmxlZ2VuZHNDb250YWluZXIsIHNjYWxlOiAxLjE0LCBkdXJhdGlvbjogMTAwIH0pO1xuICAgIH0pO1xuICAgIHRoaXMubGVnZW5kc0NvbnRhaW5lci5vbigncG9pbnRlcm91dCcsICgpID0+IHtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7IHRhcmdldHM6IHRoaXMubGVnZW5kc0NvbnRhaW5lciwgc2NhbGU6IDEuMCwgZHVyYXRpb246IDEwMCB9KTtcbiAgICB9KTtcbiAgICB0aGlzLmxlZ2VuZHNDb250YWluZXIub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuaXNUcmF2ZWxpbmcgfHwgIWdhbWVTdG9yZS50aXRsZURpc21pc3NlZCB8fCB0aGlzLnNjcmFwYm9va01vZGFsKSByZXR1cm47XG4gICAgICBzb3VuZC51bmxvY2soKTtcbiAgICAgIGlmIChnYW1lU3RvcmUuc2F2ZS5jb2xsZWN0ZWRLZXlzLmxlbmd0aCA8IDEwKSB7XG4gICAgICAgIHNvdW5kLnBsYXlQZW5hbHR5QnV6eigpO1xuICAgICAgICBjb25zdCByZW1haW5pbmcgPSAxMCAtIGdhbWVTdG9yZS5zYXZlLmNvbGxlY3RlZEtleXMubGVuZ3RoO1xuICAgICAgICB0aGlzLnNob3dUb2FzdChgQ29sbGVjdCAke3JlbWFpbmluZ30gbW9yZSBjaXR5ICR7cmVtYWluaW5nID09PSAxID8gJ2tleScgOiAna2V5cyd9IHRvIHVubG9jayBUaGUgQ2l0eSBvZiBMZWdlbmRzIWApO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBzb3VuZC5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMudHJhdmVsVG9EZXN0aW5hdGlvbihDSVRZX09GX0xFR0VORFMubngsIENJVFlfT0ZfTEVHRU5EUy5ueSwgQ0lUWV9PRl9MRUdFTkRTLmlkLCAoKSA9PiB7XG4gICAgICAgIGlmIChnYW1lU3RvcmUuc2F2ZS5nYXRlc09wZW5lZCkge1xuICAgICAgICAgIHRoaXMuc2NlbmUuc3RhcnQoJ0Nob2lyU2NlbmUnKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLnNjZW5lLnN0YXJ0KCdHYXRlc1NjZW5lJyk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gRWxsaWUncyBFeHBsb3JlciBNYXJrZXIgRG90XG4gICAgdGhpcy5lbGxpZU1hcmtlciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCgzMCk7XG4gICAgY29uc3QgZWxsaWVSaW5nID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDIyLCAweDE0YjhhNiwgMC4zNSk7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IGVsbGllUmluZyxcbiAgICAgIHNjYWxlOiB7IGZyb206IDAuOSwgdG86IDEuMzUgfSxcbiAgICAgIGFscGhhOiB7IGZyb206IDAuNDUsIHRvOiAwLjEgfSxcbiAgICAgIGR1cmF0aW9uOiAxMDAwLFxuICAgICAgcmVwZWF0OiAtMSxcbiAgICB9KTtcbiAgICBjb25zdCBlbGxpZUJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBlbGxpZUJnLmZpbGxTdHlsZSgweDBkOTQ4OCwgMSk7XG4gICAgZWxsaWVCZy5maWxsQ2lyY2xlKDAsIDAsIDE3KTtcbiAgICBlbGxpZUJnLmxpbmVTdHlsZSgzLCAweGZmZmZmZiwgMSk7XG4gICAgZWxsaWVCZy5zdHJva2VDaXJjbGUoMCwgMCwgMTcpO1xuICAgIGNvbnN0IGVsbGllU3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgLTEsICdlbGxpZScpLnNldFNjYWxlKDAuMDY4KTtcbiAgICBjb25zdCBlbGxpZVRhZ0JnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBkcmF3Um91bmRlZEJveChlbGxpZVRhZ0JnLCAtMjYsIC0zNCwgNTIsIDE2LCA4LCAweGZmNWNhOCwgMSwgMHhmZmZmZmYsIDIpO1xuICAgIGNvbnN0IGVsbGllVGFnID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIC0yNiwgJ0VMTElFJywge1xuICAgICAgICBmb250RmFtaWx5OiAnTGlsaXRhT25lLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxMHB4JyxcbiAgICAgICAgY29sb3I6ICcjZmZmZmZmJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICB0aGlzLmVsbGllTWFya2VyLmFkZChbZWxsaWVSaW5nLCBlbGxpZUJnLCBlbGxpZVNwcml0ZSwgZWxsaWVUYWdCZywgZWxsaWVUYWddKTtcbiAgfVxuXG4gIHByaXZhdGUgaHVkQ29udGFpbmVyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBodWRCYXJCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB0aXRsZUJhZGdlVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuXG4gIHByaXZhdGUgY3JlYXRlVG9wSHVkKCk6IHZvaWQge1xuICAgIHRoaXMuaHVkQ29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDQwKTtcbiAgICB0aGlzLmh1ZEJhckJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcblxuICAgIHRoaXMudGl0bGVCYWRnZVRleHQgPSB0aGlzLmFkZC50ZXh0KDI0LCAxNiwgXCJFbGxpZSdzIEFkdmVudHVyZVwiLCB7XG4gICAgICBmb250RmFtaWx5OiAnTGlsaXRhT25lLCBWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICBmb250U2l6ZTogJzI0cHgnLFxuICAgICAgY29sb3I6ICcjOWQxNzRkJyxcbiAgICB9KTtcblxuICAgIGNvbnN0IGN1ckxvYyA9IHRoaXMuZ2V0Q3VycmVudExvY2F0aW9uTm9ybSgpO1xuICAgIHRoaXMubG9jYXRpb25UZXh0ID0gdGhpcy5hZGQudGV4dCgyNCwgNDIsIGBMb2NhdGlvbjogJHtjdXJMb2MubmFtZX1gLCB7XG4gICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgIGNvbG9yOiAnIzQ3NTU2OScsXG4gICAgfSk7XG5cbiAgICB0aGlzLmtleUNvdW50ZXJUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDI4LCBgQ2l0eSBLZXlzOiAke2dhbWVTdG9yZS5zYXZlLmNvbGxlY3RlZEtleXMubGVuZ3RofSAvIDEwYCwge1xuICAgICAgICBmb250RmFtaWx5OiAnTGlsaXRhT25lLCBWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTlweCcsXG4gICAgICAgIGNvbG9yOiAnI2I0NTMwOScsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgY29uc3QgcGhvdG9Db3VudCA9IGdhbWVTdG9yZS5zYXZlLnVubG9ja2VkUGhvdG9zLmxlbmd0aDtcbiAgICB0aGlzLnNjcmFwYm9va0J0biA9IGNyZWF0ZUthd2FpaUJ1dHRvbihcbiAgICAgIHRoaXMsXG4gICAgICAwLFxuICAgICAgMjgsXG4gICAgICAxNzYsXG4gICAgICAzOCxcbiAgICAgIGAgICAgU2NyYXBib29rICR7cGhvdG9Db3VudH0vMTBgLFxuICAgICAgMHg4YjVjZjYsXG4gICAgICAweGZmZmZmZixcbiAgICAgICcjZmZmZmZmJyxcbiAgICAgICgpID0+IHRoaXMub3BlblNjcmFwYm9vaygpLFxuICAgICAgMTUsXG4gICAgICAnTGlsaXRhT25lLCBWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZidcbiAgICApO1xuICAgIC8vIEN1dGUgbWluaSBQb2xhcm9pZCBjYW1lcmEgaWNvbiBpbnNpZGUgbGVmdCBzaWRlIG9mIFNjcmFwYm9vayBidXR0b25cbiAgICBjb25zdCBjYW1JY29uID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBjYW1JY29uLmZpbGxTdHlsZSgweGZmZmZmZiwgMSk7XG4gICAgY2FtSWNvbi5maWxsUm91bmRlZFJlY3QoLTc2LCAtOCwgMTgsIDE1LCA0KTtcbiAgICBjYW1JY29uLmZpbGxTdHlsZSgweGVjNDg5OSwgMSk7XG4gICAgY2FtSWNvbi5maWxsQ2lyY2xlKC02NywgLTAuNSwgNC41KTtcbiAgICBjYW1JY29uLmZpbGxTdHlsZSgweGZlZjA4YSwgMSk7XG4gICAgY2FtSWNvbi5maWxsQ2lyY2xlKC02MSwgLTUsIDEuOCk7XG4gICAgdGhpcy5zY3JhcGJvb2tCdG4uY29udGFpbmVyLmFkZChjYW1JY29uKTtcblxuICAgIHRoaXMubXV0ZUJ0biA9IGNyZWF0ZU11dGVCdXR0b24odGhpcywgMCwgMjgpO1xuXG4gICAgdGhpcy5odWRDb250YWluZXIuYWRkKFtcbiAgICAgIHRoaXMuaHVkQmFyQmcsXG4gICAgICB0aGlzLnRpdGxlQmFkZ2VUZXh0LFxuICAgICAgdGhpcy5sb2NhdGlvblRleHQsXG4gICAgICB0aGlzLmtleUNvdW50ZXJUZXh0LFxuICAgICAgdGhpcy5zY3JhcGJvb2tCdG4uY29udGFpbmVyLFxuICAgICAgdGhpcy5tdXRlQnRuLmNvbnRhaW5lcixcbiAgICBdKTtcblxuICAgIGlmIChnYW1lU3RvcmUuc2F2ZS5nYXRlc09wZW5lZCkge1xuICAgICAgdGhpcy5jaG9pclNob3J0Y3V0QnRuID0gY3JlYXRlS2F3YWlpQnV0dG9uKFxuICAgICAgICB0aGlzLFxuICAgICAgICAwLFxuICAgICAgICAyOCxcbiAgICAgICAgMTMyLFxuICAgICAgICAzOCxcbiAgICAgICAgJ0d1YXJkaWFuIENob2lyJyxcbiAgICAgICAgMHhlYzQ4OTksXG4gICAgICAgIDB4ZmZmZmZmLFxuICAgICAgICAnI2ZmZmZmZicsXG4gICAgICAgICgpID0+IHtcbiAgICAgICAgICBpZiAodGhpcy5zY3JhcGJvb2tNb2RhbCkgcmV0dXJuO1xuICAgICAgICAgIHRoaXMuc2NlbmUuc3RhcnQoJ0Nob2lyU2NlbmUnKTtcbiAgICAgICAgfSxcbiAgICAgICAgMTQsXG4gICAgICAgICdMaWxpdGFPbmUsIFZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJ1xuICAgICAgKTtcbiAgICAgIHRoaXMuaHVkQ29udGFpbmVyLmFkZCh0aGlzLmNob2lyU2hvcnRjdXRCdG4uY29udGFpbmVyKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIG9wZW5TY3JhcGJvb2soKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuaXNUcmF2ZWxpbmcgfHwgIWdhbWVTdG9yZS50aXRsZURpc21pc3NlZCB8fCB0aGlzLnNjcmFwYm9va01vZGFsKSByZXR1cm47XG4gICAgc291bmQudW5sb2NrKCk7XG4gICAgc291bmQucGxheUNhbWVyYVNuYXAoKTtcbiAgICBpZiAodGhpcy50b2FzdENvbnRhaW5lcikge1xuICAgICAgdGhpcy50b2FzdENvbnRhaW5lci5kZXN0cm95KCk7XG4gICAgICB0aGlzLnRvYXN0Q29udGFpbmVyID0gdW5kZWZpbmVkO1xuICAgIH1cbiAgICB0aGlzLnNjcmFwYm9va01vZGFsID0gbmV3IFNjcmFwYm9va01vZGFsKHRoaXMsICgpID0+IHtcbiAgICAgIHRoaXMuc2NyYXBib29rTW9kYWwgPSB1bmRlZmluZWQ7XG4gICAgICB0aGlzLnNjcmFwYm9va0J0bi5zZXRMYWJlbChgICAgIFNjcmFwYm9vayAke2dhbWVTdG9yZS5zYXZlLnVubG9ja2VkUGhvdG9zLmxlbmd0aH0vMTBgKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlVGl0bGVPdmVybGF5KCk6IHZvaWQge1xuICAgIGNvbnN0IHsgd2lkdGgsIGhlaWdodCB9ID0gdGhpcy5zY2FsZTtcbiAgICBjb25zdCBvdmVybGF5ID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDgwKTtcbiAgICB0aGlzLnRpdGxlT3ZlcmxheSA9IG92ZXJsYXk7XG5cbiAgICBjb25zdCBzY3JpbSA9IHRoaXMuYWRkLnJlY3RhbmdsZSh3aWR0aCAvIDIsIGhlaWdodCAvIDIsIHdpZHRoLCBoZWlnaHQsIDB4MWUxMDM4LCAwLjQ2KTtcbiAgICBzY3JpbS5zZXRJbnRlcmFjdGl2ZSgpOyAvLyBCbG9jayBjbGlja3MgYmVoaW5kIHRpdGxlXG5cbiAgICBjb25zdCBjYXJkVyA9IE1hdGgubWluKDYyMCwgd2lkdGggLSAzMik7XG4gICAgY29uc3QgY2FyZEggPSBNYXRoLm1pbigzOTAsIGhlaWdodCAtIDM2KTtcbiAgICBjb25zdCBjeCA9IHdpZHRoIC8gMjtcbiAgICBjb25zdCBjeSA9IGhlaWdodCAvIDI7XG5cbiAgICBjb25zdCBjYXJkID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBkcmF3Um91bmRlZEJveChjYXJkLCBjeCAtIGNhcmRXIC8gMiwgY3kgLSBjYXJkSCAvIDIgKyA2LCBjYXJkVywgY2FyZEgsIDMyLCAweDJiMTI0NSwgMC4zOCk7XG4gICAgZHJhd1JvdW5kZWRCb3goY2FyZCwgY3ggLSBjYXJkVyAvIDIsIGN5IC0gY2FyZEggLyAyLCBjYXJkVywgY2FyZEgsIDMyLCAweGZmZjhmYywgMC45OCwgMHhmZjdlYjYsIDUpO1xuXG4gICAgLy8gRWxsaWUgaWxsdXN0cmF0aW9uIGluc2lkZSBsZWZ0IHNpZGUgb2YgdGl0bGUgY2FyZFxuICAgIGNvbnN0IGVsbGllU2NhbGUgPSBNYXRoLm1pbigwLjQ2LCAoY2FyZEggLSA1MCkgLyA1MTIpO1xuICAgIGNvbnN0IGVsbGllSGVybyA9IHRoaXMuYWRkLmltYWdlKGN4IC0gY2FyZFcgKiAwLjI4LCBjeSArIDgsICdlbGxpZScpLnNldFNjYWxlKGVsbGllU2NhbGUpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBlbGxpZUhlcm8sXG4gICAgICB5OiBjeSAtIDIsXG4gICAgICBkdXJhdGlvbjogMTQwMCxcbiAgICAgIHlveW86IHRydWUsXG4gICAgICByZXBlYXQ6IC0xLFxuICAgICAgZWFzZTogJ1NpbmUuZWFzZUluT3V0JyxcbiAgICB9KTtcblxuICAgIGNvbnN0IHRleHRDZW50ZXJYID0gY3ggKyBjYXJkVyAqIDAuMTQ7XG4gICAgY29uc3QgdGl0bGVUeHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQodGV4dENlbnRlclgsIGN5IC0gY2FyZEggKiAwLjI1LCBcIkVsbGllJ3NcXG5BZHZlbnR1cmVcIiwge1xuICAgICAgICBmb250RmFtaWx5OiAnTGlsaXRhT25lLCBWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiBgJHtNYXRoLm1pbig0NCwgTWF0aC5tYXgoMjgsIE1hdGgucm91bmQoY2FyZFcgKiAwLjA3MikpKX1weGAsXG4gICAgICAgIGNvbG9yOiAnI2JlMTg1ZCcsXG4gICAgICAgIHN0cm9rZTogJyNmZGU2OGEnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDYsXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICBjb25zdCBzdWJUeHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoXG4gICAgICAgIHRleHRDZW50ZXJYLFxuICAgICAgICBjeSAtIGNhcmRIICogMC4wMSxcbiAgICAgICAgJ0ZseSBmcm9tIExvbmcgSXNsYW5kLCBOWSBhY3Jvc3NcXG4xMCBMZWdlbmRhcnkgQ2l0aWVzIHRvIHVubG9ja1xcblRoZSBDaXR5IG9mIExlZ2VuZHMhJyxcbiAgICAgICAge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6IGAke01hdGgubWluKDE2LCBNYXRoLm1heCgxMywgTWF0aC5yb3VuZChjYXJkVyAqIDAuMDI2KSkpfXB4YCxcbiAgICAgICAgICBjb2xvcjogJyM0NzU1NjknLFxuICAgICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgICAgICBsaW5lU3BhY2luZzogNSxcbiAgICAgICAgfVxuICAgICAgKVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgY29uc3QgaGFzUHJvZ3Jlc3MgPSBnYW1lU3RvcmUuc2F2ZS5jb2xsZWN0ZWRLZXlzLmxlbmd0aCA+IDA7XG4gICAgY29uc3QgcGxheUJ0biA9IGNyZWF0ZUthd2FpaUJ1dHRvbihcbiAgICAgIHRoaXMsXG4gICAgICB0ZXh0Q2VudGVyWCxcbiAgICAgIGN5ICsgY2FyZEggKiAwLjI0LFxuICAgICAgTWF0aC5taW4oMjMwLCBjYXJkVyAqIDAuNDQpLFxuICAgICAgNTIsXG4gICAgICBoYXNQcm9ncmVzcyA/ICdDb250aW51ZSBRdWVzdCEnIDogJ1BsYXkgQWR2ZW50dXJlIScsXG4gICAgICAweDE0YjhhNixcbiAgICAgIDB4ZmZmZmZmLFxuICAgICAgJyNmZmZmZmYnLFxuICAgICAgKCkgPT4gdGhpcy5kaXNtaXNzVGl0bGUoKSxcbiAgICAgIDIyXG4gICAgKTtcblxuICAgIG92ZXJsYXkuYWRkKFtzY3JpbSwgY2FyZCwgZWxsaWVIZXJvLCB0aXRsZVR4dCwgc3ViVHh0LCBwbGF5QnRuLmNvbnRhaW5lcl0pO1xuXG4gICAgaWYgKGhhc1Byb2dyZXNzKSB7XG4gICAgICBjb25zdCByZXNldEJ0biA9IGNyZWF0ZUthd2FpaUJ1dHRvbihcbiAgICAgICAgdGhpcyxcbiAgICAgICAgdGV4dENlbnRlclgsXG4gICAgICAgIGN5ICsgY2FyZEggKiAwLjQsXG4gICAgICAgIDE1MCxcbiAgICAgICAgMzQsXG4gICAgICAgICdTdGFydCBOZXcgR2FtZScsXG4gICAgICAgIDB4ZjQzZjVlLFxuICAgICAgICAweGZmZmZmZixcbiAgICAgICAgJyNmZmZmZmYnLFxuICAgICAgICAoKSA9PiB7XG4gICAgICAgICAgZ2FtZVN0b3JlLnJlc2V0UHJvZ3Jlc3MoKTtcbiAgICAgICAgICB0aGlzLmRpc21pc3NUaXRsZSgpO1xuICAgICAgICAgIHRoaXMuc2NlbmUucmVzdGFydCgpO1xuICAgICAgICB9LFxuICAgICAgICAxNCxcbiAgICAgICAgJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJ1xuICAgICAgKTtcbiAgICAgIG92ZXJsYXkuYWRkKHJlc2V0QnRuLmNvbnRhaW5lcik7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkaXNtaXNzVGl0bGUoKTogdm9pZCB7XG4gICAgZ2FtZVN0b3JlLnRpdGxlRGlzbWlzc2VkID0gdHJ1ZTtcbiAgICBnYW1lU3RvcmUuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIGdhbWVTdG9yZS5zeW5jV2luZG93R2FtZSgpO1xuICAgIHNvdW5kLnVubG9jaygpO1xuICAgIHNvdW5kLnBsYXlCZ20oJ21hcCcpO1xuICAgIGlmICh0aGlzLnRpdGxlT3ZlcmxheSkge1xuICAgICAgdGhpcy50aXRsZU92ZXJsYXkuZGVzdHJveSgpO1xuICAgICAgdGhpcy50aXRsZU92ZXJsYXkgPSB1bmRlZmluZWQ7XG4gICAgfVxuICAgIHRoaXMuc2hvd1RvYXN0KCdUYXAgYW55IGdsb3dpbmcgY2l0eSBvbiB0aGUgbWFwIHRvIGZseSB0aGVyZSEnKTtcbiAgfVxuXG4gIHByaXZhdGUgdHJhdmVsVG9EZXN0aW5hdGlvbihcbiAgICBkZXN0Tng6IG51bWJlcixcbiAgICBkZXN0Tnk6IG51bWJlcixcbiAgICBkZXN0SWQ6IHN0cmluZyxcbiAgICBvbkFycml2ZTogKCkgPT4gdm9pZFxuICApOiB2b2lkIHtcbiAgICB0aGlzLmlzVHJhdmVsaW5nID0gdHJ1ZTtcbiAgICBzb3VuZC5wbGF5Rmx5V2hvb3NoKCk7XG5cbiAgICBjb25zdCBzdGFydE5vcm0gPSB0aGlzLmdldEN1cnJlbnRMb2NhdGlvbk5vcm0oKTtcbiAgICBjb25zdCBwMCA9IHRoaXMubWFwTm9ybVRvU2NyZWVuKHN0YXJ0Tm9ybS5ueCwgc3RhcnROb3JtLm55KTtcbiAgICBjb25zdCBwMiA9IHRoaXMubWFwTm9ybVRvU2NyZWVuKGRlc3ROeCwgZGVzdE55KTtcbiAgICBjb25zdCBkaXN0ID0gUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2VlbihwMC54LCBwMC55LCBwMi54LCBwMi55KTtcbiAgICBjb25zdCBhcmNMaWZ0ID0gTWF0aC5taW4oMTMwLCBNYXRoLm1heCg0MCwgZGlzdCAqIDAuMjYpKTtcbiAgICBjb25zdCBwMSA9IHtcbiAgICAgIHg6IChwMC54ICsgcDIueCkgLyAyLFxuICAgICAgeTogTWF0aC5taW4ocDAueSwgcDIueSkgLSBhcmNMaWZ0LFxuICAgIH07XG5cbiAgICBjb25zdCBjdXJ2ZSA9IG5ldyBQaGFzZXIuQ3VydmVzLlF1YWRyYXRpY0JlemllcihcbiAgICAgIG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKHAwLngsIHAwLnkpLFxuICAgICAgbmV3IFBoYXNlci5NYXRoLlZlY3RvcjIocDEueCwgcDEueSksXG4gICAgICBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMihwMi54LCBwMi55KVxuICAgICk7XG5cbiAgICBjb25zdCBwbGFuZSA9IHRoaXMuYWRkLmltYWdlKHAwLngsIHAwLnksICdhaXJwbGFuZScpLnNldFNjYWxlKDAuMjIpLnNldERlcHRoKDM1KTtcbiAgICBjb25zdCBmbGlnaHRDbG91ZHM6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZVtdID0gW107XG4gICAgbGV0IGxhc3RDbG91ZFQgPSAtMC4xNTtcblxuICAgIGNvbnN0IHByb2dyZXNzT2JqID0geyB0OiAwIH07XG4gICAgY29uc3QgdG90YWxEb3RzID0gMjg7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogcHJvZ3Jlc3NPYmosXG4gICAgICB0OiAxLFxuICAgICAgZHVyYXRpb246IE1hdGgubWF4KDk1MCwgTWF0aC5taW4oMTY1MCwgZGlzdCAqIDIuMSArIDcwMCkpLFxuICAgICAgZWFzZTogJ1NpbmUuZWFzZUluT3V0JyxcbiAgICAgIG9uVXBkYXRlOiAoKSA9PiB7XG4gICAgICAgIGNvbnN0IHQgPSBwcm9ncmVzc09iai50O1xuICAgICAgICBjb25zdCBwb3MgPSBjdXJ2ZS5nZXRQb2ludCh0KTtcbiAgICAgICAgY29uc3QgdGFuZ2VudCA9IGN1cnZlLmdldFRhbmdlbnQodCk7XG4gICAgICAgIHBsYW5lLnNldFBvc2l0aW9uKHBvcy54LCBwb3MueSk7XG4gICAgICAgIHBsYW5lLnNldFJvdGF0aW9uKE1hdGguYXRhbjIodGFuZ2VudC55LCB0YW5nZW50LngpICsgTWF0aC5QSSAvIDIpO1xuXG4gICAgICAgIC8vIENsYXNzaWMgZG90dGVkIHRyYWlsIGJlaGluZCBhaXJwbGFuZVxuICAgICAgICB0aGlzLmZsaWdodEdyYXBoaWNzLmNsZWFyKCk7XG4gICAgICAgIHRoaXMuZmxpZ2h0R3JhcGhpY3MuZmlsbFN0eWxlKDB4ZmZmZmZmLCAwLjk1KTtcbiAgICAgICAgdGhpcy5mbGlnaHRHcmFwaGljcy5saW5lU3R5bGUoMiwgMHhiZTE4NWQsIDAuNjUpO1xuICAgICAgICBjb25zdCBtYXhEb3QgPSBNYXRoLmZsb29yKHQgKiB0b3RhbERvdHMpO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8PSBtYXhEb3Q7IGkrKykge1xuICAgICAgICAgIGNvbnN0IGR0ID0gaSAvIHRvdGFsRG90cztcbiAgICAgICAgICBjb25zdCBwdCA9IGN1cnZlLmdldFBvaW50KGR0KTtcbiAgICAgICAgICB0aGlzLmZsaWdodEdyYXBoaWNzLmZpbGxDaXJjbGUocHQueCwgcHQueSwgNCk7XG4gICAgICAgICAgdGhpcy5mbGlnaHRHcmFwaGljcy5zdHJva2VDaXJjbGUocHQueCwgcHQueSwgNCk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBUaW55IGNhcnRvb24gY2xvdWRzIHBvcHBpbmcgYWxvbmcgdGhlIGZsaWdodCBwYXRoXG4gICAgICAgIGlmICh0IC0gbGFzdENsb3VkVCA+PSAwLjE2ICYmIHQgPCAwLjkyKSB7XG4gICAgICAgICAgbGFzdENsb3VkVCA9IHQ7XG4gICAgICAgICAgY29uc3QgYyA9IHRoaXMuYWRkXG4gICAgICAgICAgICAuaW1hZ2UocG9zLnggKyBQaGFzZXIuTWF0aC5CZXR3ZWVuKC0xNCwgMTQpLCBwb3MueSArIFBoYXNlci5NYXRoLkJldHdlZW4oLTEyLCAxMiksICdjbG91ZCcpXG4gICAgICAgICAgICAuc2V0U2NhbGUoMC4wNSlcbiAgICAgICAgICAgIC5zZXRBbHBoYSgwLjkyKVxuICAgICAgICAgICAgLnNldERlcHRoKDI4KTtcbiAgICAgICAgICBmbGlnaHRDbG91ZHMucHVzaChjKTtcbiAgICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgICAgdGFyZ2V0czogYyxcbiAgICAgICAgICAgIHNjYWxlOiAwLjE0LFxuICAgICAgICAgICAgYWxwaGE6IDAsXG4gICAgICAgICAgICB5OiBjLnkgLSAxNixcbiAgICAgICAgICAgIGR1cmF0aW9uOiA5NTAsXG4gICAgICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgICAgICAgIG9uQ29tcGxldGU6ICgpID0+IGMuZGVzdHJveSgpLFxuICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICB0aGlzLmVsbGllTWFya2VyLnNldFBvc2l0aW9uKHAyLngsIHAyLnkpO1xuICAgICAgICBnYW1lU3RvcmUuc2V0TG9jYXRpb24oZGVzdElkKTtcbiAgICAgICAgc3Bhd25Db25mZXR0aUJ1cnN0KHRoaXMsIHAyLngsIHAyLnksIDE4LCAzNik7XG4gICAgICAgIHRoaXMudGltZS5kZWxheWVkQ2FsbCgyNjAsICgpID0+IHtcbiAgICAgICAgICBwbGFuZS5kZXN0cm95KCk7XG4gICAgICAgICAgdGhpcy5mbGlnaHRHcmFwaGljcy5jbGVhcigpO1xuICAgICAgICAgIG9uQXJyaXZlKCk7XG4gICAgICAgIH0pO1xuICAgICAgfSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd1RvYXN0KG1lc3NhZ2U6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICh0aGlzLnRvYXN0Q29udGFpbmVyKSB7XG4gICAgICB0aGlzLnRvYXN0Q29udGFpbmVyLmRlc3Ryb3koKTtcbiAgICB9XG4gICAgY29uc3QgeyB3aWR0aCwgaGVpZ2h0IH0gPSB0aGlzLnNjYWxlO1xuICAgIGNvbnN0IHRvYXN0WSA9IHdpZHRoIDwgNzYwID8gaGVpZ2h0IC0gNzggOiBoZWlnaHQgLSA0MjtcbiAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIod2lkdGggLyAyLCB0b2FzdFkpLnNldERlcHRoKDcwKTtcbiAgICB0aGlzLnRvYXN0Q29udGFpbmVyID0gY29udGFpbmVyO1xuXG4gICAgY29uc3QgdyA9IE1hdGgubWluKHdpZHRoIC0gMzYsIE1hdGgubWF4KDI4MCwgbWVzc2FnZS5sZW5ndGggKiA4LjIgKyA0NCkpO1xuICAgIGNvbnN0IGJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBkcmF3Um91bmRlZEJveChiZywgLXcgLyAyLCAtMjAsIHcsIDQwLCAyMCwgMHgzYjFjNGEsIDAuOTIsIDB4ZmVmMDhhLCAzKTtcbiAgICBjb25zdCB0eHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgbWVzc2FnZSwge1xuICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICBjb2xvcjogJyNmZmZmZmYnLFxuICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgY29udGFpbmVyLmFkZChbYmcsIHR4dF0pO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBjb250YWluZXIsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGRlbGF5OiAyNTAwLFxuICAgICAgZHVyYXRpb246IDQ1MCxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMudG9hc3RDb250YWluZXIgPT09IGNvbnRhaW5lcikge1xuICAgICAgICAgIHRoaXMudG9hc3RDb250YWluZXIgPSB1bmRlZmluZWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29udGFpbmVyLmRlc3Ryb3koKTtcbiAgICAgIH0sXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGxheW91dEFsbCgpOiB2b2lkIHtcbiAgICBjb25zdCB7IHdpZHRoLCBoZWlnaHQgfSA9IHRoaXMuc2NhbGU7XG4gICAgY29uc3QgdG9wQmFySCA9IDY2O1xuICAgIGNvbnN0IGNvbXBhY3QgPSB3aWR0aCA8IDc2MDtcblxuICAgIC8vIEZpdCAyMDQ4eDEwMjQgbWFwIHNhZmVseSBiZWxvdyB0b3AgYmFyIChhbmQgYWJvdmUgYm90dG9tIGFjdGlvbiBiYXIgb24gbmFycm93IHZpZXdwb3J0cylcbiAgICBjb25zdCBwYWRYID0gODtcbiAgICBjb25zdCBwYWRCb3R0b20gPSBjb21wYWN0ID8gNTggOiAxMDtcbiAgICB0aGlzLm1hcEJvdW5kcyA9IGZpdENvbnRhaW4oMjA0OCwgMTAyNCwgcGFkWCwgdG9wQmFySCwgd2lkdGggLSBwYWRYICogMiwgaGVpZ2h0IC0gdG9wQmFySCAtIHBhZEJvdHRvbSk7XG4gICAgdGhpcy5tYXBJbWcuc2V0UG9zaXRpb24odGhpcy5tYXBCb3VuZHMueCwgdGhpcy5tYXBCb3VuZHMueSk7XG4gICAgdGhpcy5tYXBJbWcuc2V0RGlzcGxheVNpemUodGhpcy5tYXBCb3VuZHMudywgdGhpcy5tYXBCb3VuZHMuaCk7XG5cbiAgICAvLyBUb3AgSFVEIEJhclxuICAgIHRoaXMuaHVkQmFyQmcuY2xlYXIoKTtcbiAgICBkcmF3Um91bmRlZEJveCh0aGlzLmh1ZEJhckJnLCAxMCwgOCwgd2lkdGggLSAyMCwgNTIsIDIyLCAweGZmZjhmYywgMC45NCwgMHhmZjdlYjYsIDMpO1xuXG4gICAgdGhpcy50aXRsZUJhZGdlVGV4dC5zZXRGb250U2l6ZShjb21wYWN0ID8gJzE3cHgnIDogd2lkdGggPCA5NjAgPyAnMjBweCcgOiAnMjRweCcpO1xuICAgIHRoaXMudGl0bGVCYWRnZVRleHQuc2V0UG9zaXRpb24oMjQsIGNvbXBhY3QgPyAxNSA6IDEzKTtcbiAgICB0aGlzLmxvY2F0aW9uVGV4dC5zZXRQb3NpdGlvbigyNCwgY29tcGFjdCA/IDM3IDogNDApO1xuXG4gICAgY29uc3QgcmlnaHRFZGdlID0gd2lkdGggLSA4MDtcbiAgICB0aGlzLm11dGVCdG4uY29udGFpbmVyLnNldFBvc2l0aW9uKHJpZ2h0RWRnZSwgMzQpO1xuXG4gICAgaWYgKGNvbXBhY3QpIHtcbiAgICAgIC8vIE5hcnJvdyAvIHBvcnRyYWl0IG1vYmlsZTogS2V5cyBpbiB0b3AgYmFyLCBTY3JhcGJvb2sgKCsgQ2hvaXIpIGluIGJvdHRvbSBiYXJcbiAgICAgIHRoaXMua2V5Q291bnRlclRleHQuc2V0VGV4dChgS2V5czogJHtnYW1lU3RvcmUuc2F2ZS5jb2xsZWN0ZWRLZXlzLmxlbmd0aH0vMTBgKTtcbiAgICAgIHRoaXMua2V5Q291bnRlclRleHQuc2V0UG9zaXRpb24oTWF0aC5taW4od2lkdGggLSAxNzgsIE1hdGgubWF4KDIxNSwgd2lkdGggKiAwLjU0KSksIDM0KTtcbiAgICAgIHRoaXMua2V5Q291bnRlclRleHQuc2V0Rm9udFNpemUoJzE0cHgnKTtcblxuICAgICAgY29uc3QgYm90dG9tWSA9IGhlaWdodCAtIDMwO1xuICAgICAgaWYgKHRoaXMuY2hvaXJTaG9ydGN1dEJ0bikge1xuICAgICAgICB0aGlzLnNjcmFwYm9va0J0bi5jb250YWluZXIuc2V0UG9zaXRpb24od2lkdGggLyAyIC0gODQsIGJvdHRvbVkpO1xuICAgICAgICB0aGlzLmNob2lyU2hvcnRjdXRCdG4uY29udGFpbmVyLnNldFBvc2l0aW9uKHdpZHRoIC8gMiArIDg0LCBib3R0b21ZKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuc2NyYXBib29rQnRuLmNvbnRhaW5lci5zZXRQb3NpdGlvbih3aWR0aCAvIDIsIGJvdHRvbVkpO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICAvLyBEZXNrdG9wIC8gd2lkZSB0YWJsZXQgLyBlZGl0b3IgcGFuZTogYWxsIGJ1dHRvbnMgY2xlYW5seSBzcGFjZWQgaW4gdG9wIGJhclxuICAgICAgY29uc3Qgc2NyYXBib29rQ2VudGVyWCA9IHJpZ2h0RWRnZSAtIDE1NDtcbiAgICAgIHRoaXMuc2NyYXBib29rQnRuLmNvbnRhaW5lci5zZXRQb3NpdGlvbihzY3JhcGJvb2tDZW50ZXJYLCAzNCk7XG5cbiAgICAgIGlmICh0aGlzLmNob2lyU2hvcnRjdXRCdG4pIHtcbiAgICAgICAgY29uc3QgY2hvaXJDZW50ZXJYID0gc2NyYXBib29rQ2VudGVyWCAtIDE2MDtcbiAgICAgICAgdGhpcy5jaG9pclNob3J0Y3V0QnRuLmNvbnRhaW5lci5zZXRQb3NpdGlvbihjaG9pckNlbnRlclgsIDM0KTtcbiAgICAgICAgY29uc3QgdGl0bGVFbmQgPSB3aWR0aCA8IDk2MCA/IDIwMCA6IDIzMDtcbiAgICAgICAgY29uc3QgY2hvaXJMZWZ0ID0gY2hvaXJDZW50ZXJYIC0gNjY7XG4gICAgICAgIGNvbnN0IGtleXNYID0gKHRpdGxlRW5kICsgY2hvaXJMZWZ0KSAvIDI7XG4gICAgICAgIHRoaXMua2V5Q291bnRlclRleHQuc2V0VGV4dChcbiAgICAgICAgICB3aWR0aCA8IDk2MFxuICAgICAgICAgICAgPyBgS2V5czogJHtnYW1lU3RvcmUuc2F2ZS5jb2xsZWN0ZWRLZXlzLmxlbmd0aH0vMTBgXG4gICAgICAgICAgICA6IGBDaXR5IEtleXM6ICR7Z2FtZVN0b3JlLnNhdmUuY29sbGVjdGVkS2V5cy5sZW5ndGh9IC8gMTBgXG4gICAgICAgICk7XG4gICAgICAgIHRoaXMua2V5Q291bnRlclRleHQuc2V0UG9zaXRpb24oa2V5c1gsIDM0KTtcbiAgICAgICAgdGhpcy5rZXlDb3VudGVyVGV4dC5zZXRGb250U2l6ZSh3aWR0aCA8IDk2MCA/ICcxNXB4JyA6ICcxOHB4Jyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCB0aXRsZUVuZCA9IHdpZHRoIDwgOTYwID8gMjAwIDogMjMwO1xuICAgICAgICBjb25zdCBzY3JhcGJvb2tMZWZ0ID0gc2NyYXBib29rQ2VudGVyWCAtIDg0O1xuICAgICAgICBjb25zdCBrZXlzWCA9ICh0aXRsZUVuZCArIHNjcmFwYm9va0xlZnQpIC8gMjtcbiAgICAgICAgdGhpcy5rZXlDb3VudGVyVGV4dC5zZXRUZXh0KGBDaXR5IEtleXM6ICR7Z2FtZVN0b3JlLnNhdmUuY29sbGVjdGVkS2V5cy5sZW5ndGh9IC8gMTBgKTtcbiAgICAgICAgdGhpcy5rZXlDb3VudGVyVGV4dC5zZXRQb3NpdGlvbihrZXlzWCwgMzQpO1xuICAgICAgICB0aGlzLmtleUNvdW50ZXJUZXh0LnNldEZvbnRTaXplKHdpZHRoIDwgOTYwID8gJzE2cHgnIDogJzE5cHgnKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBSZXBvc2l0aW9uIExvbmcgSXNsYW5kIE5ZLCAxMCBjaXRpZXMsIENpdHkgb2YgTGVnZW5kcywgYW5kIEVsbGllXG4gICAgY29uc3Qgc3RhcnRQb3MgPSB0aGlzLm1hcE5vcm1Ub1NjcmVlbihTVEFSVF9MT0NBVElPTi5ueCwgU1RBUlRfTE9DQVRJT04ubnkpO1xuICAgIHRoaXMuc3RhcnRQaW4uc2V0UG9zaXRpb24oc3RhcnRQb3MueCwgc3RhcnRQb3MueSk7XG5cbiAgICBjb25zdCBtYXJrZXJTY2FsZSA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMubWFwQm91bmRzLncgLyAxMTUwLCAwLjY4LCAxLjA1KTtcbiAgICB0aGlzLnN0YXJ0UGluLnNldFNjYWxlKG1hcmtlclNjYWxlKTtcblxuICAgIGZvciAoY29uc3QgcHYgb2YgdGhpcy5waW5WaXN1YWxzKSB7XG4gICAgICBjb25zdCBwdCA9IHRoaXMubWFwTm9ybVRvU2NyZWVuKHB2LmNpdHkubWFwTngsIHB2LmNpdHkubWFwTnkpO1xuICAgICAgcHYuY29udGFpbmVyLnNldFBvc2l0aW9uKHB0LngsIHB0LnkpO1xuICAgICAgcHYuY29udGFpbmVyLnNldFNjYWxlKG1hcmtlclNjYWxlKTtcbiAgICB9XG5cbiAgICBjb25zdCBsZWdQdCA9IHRoaXMubWFwTm9ybVRvU2NyZWVuKENJVFlfT0ZfTEVHRU5EUy5ueCwgQ0lUWV9PRl9MRUdFTkRTLm55KTtcbiAgICB0aGlzLmxlZ2VuZHNDb250YWluZXIuc2V0UG9zaXRpb24obGVnUHQueCwgbGVnUHQueSk7XG4gICAgdGhpcy5sZWdlbmRzQ29udGFpbmVyLnNldFNjYWxlKG1hcmtlclNjYWxlKTtcblxuICAgIGlmICghdGhpcy5pc1RyYXZlbGluZykge1xuICAgICAgY29uc3QgY3VyID0gdGhpcy5nZXRDdXJyZW50TG9jYXRpb25Ob3JtKCk7XG4gICAgICBjb25zdCBlbGxpZVB0ID0gdGhpcy5tYXBOb3JtVG9TY3JlZW4oY3VyLm54LCBjdXIubnkpO1xuICAgICAgdGhpcy5lbGxpZU1hcmtlci5zZXRQb3NpdGlvbihlbGxpZVB0LngsIGVsbGllUHQueSk7XG4gICAgICB0aGlzLmVsbGllTWFya2VyLnNldFNjYWxlKG1hcmtlclNjYWxlKTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBzb3VuZCB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB7IENJVElFUywgZ2V0Q2l0eUJ5SWQgfSBmcm9tICcuLi9kYXRhL2NpdGllcyc7XG5pbXBvcnQgeyBnYW1lU3RvcmUgfSBmcm9tICcuLi9nYW1lU3RhdGUnO1xuaW1wb3J0IHsgQ2l0eURlZiwgQ2l0eUlkIH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgS2F3YWlpQnV0dG9uLCBjcmVhdGVLYXdhaWlCdXR0b24sIGRyYXdSb3VuZGVkQm94IH0gZnJvbSAnLi9rYXdhaWlVaSc7XG5cbmV4cG9ydCBjbGFzcyBTY3JhcGJvb2tNb2RhbCB7XG4gIHByaXZhdGUgc2NlbmU6IFBoYXNlci5TY2VuZTtcbiAgcHJpdmF0ZSByb290OiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIHNjcmltOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcml2YXRlIGJvb2tTaGFkb3c6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBib29rQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBoZWFkZXJSaWJib246IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB0aXRsZVRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHN1YnRpdGxlVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgY291bnRQaWxsQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBjb3VudFRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIGNsb3NlQnRuOiBLYXdhaWlCdXR0b247XG5cbiAgcHJpdmF0ZSBncmlkQ29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIG1hc2tHcmFwaGljczogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGdyaWRNYXNrOiBQaGFzZXIuRGlzcGxheS5NYXNrcy5HZW9tZXRyeU1hc2s7XG4gIHByaXZhdGUgc2Nyb2xsVHJhY2tCZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHNjcm9sbFRodW1iOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG5cbiAgcHJpdmF0ZSB6b29tT3ZlcmxheT86IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgem9vbWVkQ2l0eUlkOiBDaXR5SWQgfCBudWxsID0gbnVsbDtcblxuICBwcml2YXRlIHZpZXdwb3J0UmVjdCA9IHsgeDogMCwgeTogMCwgdzogMTAwMCwgaDogNTAwIH07XG4gIHByaXZhdGUgY29udGVudEhlaWdodCA9IDUwMDtcbiAgcHJpdmF0ZSBzY3JvbGxZID0gMDtcbiAgcHJpdmF0ZSBtYXhTY3JvbGxZID0gMDtcbiAgcHJpdmF0ZSBkcmFnU2Nyb2xsaW5nID0gZmFsc2U7XG4gIHByaXZhdGUgZHJhZ1N0YXJ0WSA9IDA7XG4gIHByaXZhdGUgZHJhZ1N0YXJ0U2Nyb2xsWSA9IDA7XG4gIHByaXZhdGUgZHJhZ01vdmVkID0gZmFsc2U7XG5cbiAgcHJpdmF0ZSBvbkNsb3NlQ2FsbGJhY2s/OiAoKSA9PiB2b2lkO1xuICBwcml2YXRlIGNsb3NlZCA9IGZhbHNlO1xuXG4gIHByaXZhdGUgb25SZXNpemVIYW5kbGVyOiAoKSA9PiB2b2lkO1xuICBwcml2YXRlIG9uV2hlZWxIYW5kbGVyOiAoXG4gICAgcG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIsXG4gICAgY3VycmVudGx5T3ZlcjogUGhhc2VyLkdhbWVPYmplY3RzLkdhbWVPYmplY3RbXSxcbiAgICBkeDogbnVtYmVyLFxuICAgIGR5OiBudW1iZXJcbiAgKSA9PiB2b2lkO1xuICBwcml2YXRlIG9uUG9pbnRlck1vdmVIYW5kbGVyOiAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25Qb2ludGVyVXBIYW5kbGVyOiAoKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKHNjZW5lOiBQaGFzZXIuU2NlbmUsIG9uQ2xvc2U/OiAoKSA9PiB2b2lkKSB7XG4gICAgdGhpcy5zY2VuZSA9IHNjZW5lO1xuICAgIHRoaXMub25DbG9zZUNhbGxiYWNrID0gb25DbG9zZTtcblxuICAgIGdhbWVTdG9yZS5zZXRTY3JhcGJvb2tPcGVuKHRydWUpO1xuXG4gICAgdGhpcy5yb290ID0gc2NlbmUuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCg4NSk7XG4gICAgdGhpcy5zY3JpbSA9IHNjZW5lLmFkZC5yZWN0YW5nbGUoMCwgMCwgMTAwLCAxMDAsIDB4MWUxMDM4LCAwLjc2KS5zZXRPcmlnaW4oMC41KTtcbiAgICB0aGlzLnNjcmltLnNldEludGVyYWN0aXZlKCk7XG4gICAgdGhpcy5zY3JpbS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy56b29tT3ZlcmxheSkgcmV0dXJuO1xuICAgICAgc291bmQucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLmNsb3NlKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJvb2tTaGFkb3cgPSBzY2VuZS5hZGQuZ3JhcGhpY3MoKTtcbiAgICB0aGlzLmJvb2tCZyA9IHNjZW5lLmFkZC5ncmFwaGljcygpO1xuICAgIC8vIEludGVyYWN0aXZlIGJvb2sgc3VyZmFjZSBibG9ja3Mgc2NyaW0gY2xpY2stdGhyb3VnaCBhbmQgZW5hYmxlcyB0b3VjaCBkcmFnIHNjcm9sbGluZ1xuICAgIHRoaXMuaGVhZGVyUmliYm9uID0gc2NlbmUuYWRkLmdyYXBoaWNzKCk7XG5cbiAgICB0aGlzLnRpdGxlVGV4dCA9IHNjZW5lLmFkZFxuICAgICAgLnRleHQoMCwgMCwgXCJFbGxpZSdzIFBob3RvIFNjcmFwYm9va1wiLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIFZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcyOHB4JyxcbiAgICAgICAgY29sb3I6ICcjOWQxNzRkJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAsIDAuNSk7XG5cbiAgICB0aGlzLnN1YnRpdGxlVGV4dCA9IHNjZW5lLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1RhcCBhbnkgdW5sb2NrZWQgUG9sYXJvaWQgZm9yIGEgY2xvc2VyIGxvb2shJywge1xuICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICBjb2xvcjogJyM2NDc0OGInLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMCwgMC41KTtcblxuICAgIHRoaXMuY291bnRQaWxsQmcgPSBzY2VuZS5hZGQuZ3JhcGhpY3MoKTtcbiAgICBjb25zdCB1bmxvY2tlZENvdW50ID0gZ2FtZVN0b3JlLnNhdmUudW5sb2NrZWRQaG90b3MubGVuZ3RoO1xuICAgIHRoaXMuY291bnRUZXh0ID0gc2NlbmUuYWRkXG4gICAgICAudGV4dCgwLCAwLCBgU25hcHNob3RzOiAke3VubG9ja2VkQ291bnR9IC8gJHtDSVRJRVMubGVuZ3RofWAsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE2cHgnLFxuICAgICAgICBjb2xvcjogJyNiNDUzMDknLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIHRoaXMuY2xvc2VCdG4gPSBjcmVhdGVLYXdhaWlCdXR0b24oXG4gICAgICBzY2VuZSxcbiAgICAgIDAsXG4gICAgICAwLFxuICAgICAgMTA2LFxuICAgICAgMzgsXG4gICAgICAnQ2xvc2UnLFxuICAgICAgMHhmNDNmNWUsXG4gICAgICAweGZmZmZmZixcbiAgICAgICcjZmZmZmZmJyxcbiAgICAgICgpID0+IHRoaXMuY2xvc2UoKSxcbiAgICAgIDE2XG4gICAgKTtcblxuICAgIHRoaXMuZ3JpZENvbnRhaW5lciA9IHNjZW5lLmFkZC5jb250YWluZXIoMCwgMCk7XG4gICAgdGhpcy5tYXNrR3JhcGhpY3MgPSBzY2VuZS5tYWtlLmdyYXBoaWNzKHsgeDogMCwgeTogMCB9LCBmYWxzZSk7XG4gICAgdGhpcy5ncmlkTWFzayA9IHRoaXMubWFza0dyYXBoaWNzLmNyZWF0ZUdlb21ldHJ5TWFzaygpO1xuICAgIHRoaXMuZ3JpZENvbnRhaW5lci5zZXRNYXNrKHRoaXMuZ3JpZE1hc2spO1xuXG4gICAgdGhpcy5zY3JvbGxUcmFja0JnID0gc2NlbmUuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy5zY3JvbGxUaHVtYiA9IHNjZW5lLmFkZC5ncmFwaGljcygpO1xuXG4gICAgdGhpcy5yb290LmFkZChbXG4gICAgICB0aGlzLnNjcmltLFxuICAgICAgdGhpcy5ib29rU2hhZG93LFxuICAgICAgdGhpcy5ib29rQmcsXG4gICAgICB0aGlzLmhlYWRlclJpYmJvbixcbiAgICAgIHRoaXMudGl0bGVUZXh0LFxuICAgICAgdGhpcy5zdWJ0aXRsZVRleHQsXG4gICAgICB0aGlzLmNvdW50UGlsbEJnLFxuICAgICAgdGhpcy5jb3VudFRleHQsXG4gICAgICB0aGlzLmdyaWRDb250YWluZXIsXG4gICAgICB0aGlzLnNjcm9sbFRyYWNrQmcsXG4gICAgICB0aGlzLnNjcm9sbFRodW1iLFxuICAgICAgdGhpcy5jbG9zZUJ0bi5jb250YWluZXIsXG4gICAgXSk7XG5cbiAgICB0aGlzLmJ1aWxkQW5kTGF5b3V0KCk7XG5cbiAgICB0aGlzLm9uUmVzaXplSGFuZGxlciA9ICgpID0+IHtcbiAgICAgIGlmICh0aGlzLmNsb3NlZCkgcmV0dXJuO1xuICAgICAgdGhpcy5idWlsZEFuZExheW91dCgpO1xuICAgICAgaWYgKHRoaXMuem9vbWVkQ2l0eUlkKSB7XG4gICAgICAgIHRoaXMub3Blblpvb21Nb2RhbCh0aGlzLnpvb21lZENpdHlJZCwgdHJ1ZSk7XG4gICAgICB9XG4gICAgfTtcblxuICAgIHRoaXMub25XaGVlbEhhbmRsZXIgPSAoX3BvaW50ZXIsIF9vdmVyLCBfZHgsIGR5KSA9PiB7XG4gICAgICBpZiAodGhpcy5jbG9zZWQgfHwgdGhpcy56b29tT3ZlcmxheSB8fCB0aGlzLm1heFNjcm9sbFkgPD0gMCkgcmV0dXJuO1xuICAgICAgdGhpcy5zZXRTY3JvbGwodGhpcy5zY3JvbGxZICsgZHkgKiAwLjU1KTtcbiAgICB9O1xuXG4gICAgdGhpcy5vblBvaW50ZXJNb3ZlSGFuZGxlciA9IChwb2ludGVyKSA9PiB7XG4gICAgICBpZiAodGhpcy5jbG9zZWQgfHwgIXRoaXMuZHJhZ1Njcm9sbGluZyB8fCB0aGlzLm1heFNjcm9sbFkgPD0gMCkgcmV0dXJuO1xuICAgICAgY29uc3QgZHkgPSBwb2ludGVyLnkgLSB0aGlzLmRyYWdTdGFydFk7XG4gICAgICBpZiAoTWF0aC5hYnMoZHkpID4gNikge1xuICAgICAgICB0aGlzLmRyYWdNb3ZlZCA9IHRydWU7XG4gICAgICB9XG4gICAgICB0aGlzLnNldFNjcm9sbCh0aGlzLmRyYWdTdGFydFNjcm9sbFkgLSBkeSk7XG4gICAgfTtcblxuICAgIHRoaXMub25Qb2ludGVyVXBIYW5kbGVyID0gKCkgPT4ge1xuICAgICAgdGhpcy5kcmFnU2Nyb2xsaW5nID0gZmFsc2U7XG4gICAgfTtcblxuICAgIHNjZW5lLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLm9uUmVzaXplSGFuZGxlcik7XG4gICAgc2NlbmUuaW5wdXQub24oJ3doZWVsJywgdGhpcy5vbldoZWVsSGFuZGxlcik7XG4gICAgc2NlbmUuaW5wdXQub24oJ3BvaW50ZXJtb3ZlJywgdGhpcy5vblBvaW50ZXJNb3ZlSGFuZGxlcik7XG4gICAgc2NlbmUuaW5wdXQub24oJ3BvaW50ZXJ1cCcsIHRoaXMub25Qb2ludGVyVXBIYW5kbGVyKTtcbiAgICBzY2VuZS5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB0aGlzLmRlc3Ryb3lMaXN0ZW5lcnMoKSk7XG5cbiAgICAvLyBHZW50bGUgcG9wLWluIGFuaW1hdGlvblxuICAgIHRoaXMucm9vdC5zZXRBbHBoYSgwKTtcbiAgICBzY2VuZS50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHRoaXMucm9vdCxcbiAgICAgIGFscGhhOiAxLFxuICAgICAgZHVyYXRpb246IDE4MCxcbiAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGlzQ2xvc2VkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmNsb3NlZDtcbiAgfVxuXG4gIHB1YmxpYyBjbG9zZShzaWxlbnQgPSBmYWxzZSk6IHZvaWQge1xuICAgIGlmICh0aGlzLmNsb3NlZCkgcmV0dXJuO1xuICAgIHRoaXMuY2xvc2VkID0gdHJ1ZTtcbiAgICBnYW1lU3RvcmUuc2V0U2NyYXBib29rT3BlbihmYWxzZSk7XG4gICAgdGhpcy5kZXN0cm95TGlzdGVuZXJzKCk7XG4gICAgaWYgKHRoaXMuem9vbU92ZXJsYXkpIHtcbiAgICAgIHRoaXMuem9vbU92ZXJsYXkuZGVzdHJveSgpO1xuICAgICAgdGhpcy56b29tT3ZlcmxheSA9IHVuZGVmaW5lZDtcbiAgICB9XG4gICAgdGhpcy5ncmlkQ29udGFpbmVyLmNsZWFyTWFzayh0cnVlKTtcbiAgICB0aGlzLm1hc2tHcmFwaGljcy5kZXN0cm95KCk7XG4gICAgdGhpcy5yb290LmRlc3Ryb3koKTtcbiAgICBpZiAoIXNpbGVudCkge1xuICAgICAgdGhpcy5vbkNsb3NlQ2FsbGJhY2s/LigpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZGVzdHJveUxpc3RlbmVycygpOiB2b2lkIHtcbiAgICB0aGlzLnNjZW5lLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5vblJlc2l6ZUhhbmRsZXIpO1xuICAgIHRoaXMuc2NlbmUuaW5wdXQub2ZmKCd3aGVlbCcsIHRoaXMub25XaGVlbEhhbmRsZXIpO1xuICAgIHRoaXMuc2NlbmUuaW5wdXQub2ZmKCdwb2ludGVybW92ZScsIHRoaXMub25Qb2ludGVyTW92ZUhhbmRsZXIpO1xuICAgIHRoaXMuc2NlbmUuaW5wdXQub2ZmKCdwb2ludGVydXAnLCB0aGlzLm9uUG9pbnRlclVwSGFuZGxlcik7XG4gIH1cblxuICBwcml2YXRlIHNldFNjcm9sbChuZXh0WTogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5zY3JvbGxZID0gUGhhc2VyLk1hdGguQ2xhbXAobmV4dFksIDAsIHRoaXMubWF4U2Nyb2xsWSk7XG4gICAgdGhpcy5ncmlkQ29udGFpbmVyLnkgPSB0aGlzLnZpZXdwb3J0UmVjdC55IC0gdGhpcy5zY3JvbGxZO1xuICAgIHRoaXMuZHJhd1Njcm9sbGJhcigpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3U2Nyb2xsYmFyKCk6IHZvaWQge1xuICAgIHRoaXMuc2Nyb2xsVHJhY2tCZy5jbGVhcigpO1xuICAgIHRoaXMuc2Nyb2xsVGh1bWIuY2xlYXIoKTtcbiAgICBpZiAodGhpcy5tYXhTY3JvbGxZIDw9IDApIHJldHVybjtcblxuICAgIGNvbnN0IHRyYWNrWCA9IHRoaXMudmlld3BvcnRSZWN0LnggKyB0aGlzLnZpZXdwb3J0UmVjdC53IC0gODtcbiAgICBjb25zdCB0cmFja1kgPSB0aGlzLnZpZXdwb3J0UmVjdC55ICsgNDtcbiAgICBjb25zdCB0cmFja0ggPSB0aGlzLnZpZXdwb3J0UmVjdC5oIC0gODtcbiAgICBkcmF3Um91bmRlZEJveCh0aGlzLnNjcm9sbFRyYWNrQmcsIHRyYWNrWCwgdHJhY2tZLCA2LCB0cmFja0gsIDMsIDB4ZmJjZmU4LCAwLjU1KTtcblxuICAgIGNvbnN0IHJhdGlvID0gdGhpcy52aWV3cG9ydFJlY3QuaCAvIHRoaXMuY29udGVudEhlaWdodDtcbiAgICBjb25zdCB0aHVtYkggPSBNYXRoLm1heCgzNiwgdHJhY2tIICogcmF0aW8pO1xuICAgIGNvbnN0IHRodW1iWSA9IHRyYWNrWSArICh0aGlzLnNjcm9sbFkgLyB0aGlzLm1heFNjcm9sbFkpICogKHRyYWNrSCAtIHRodW1iSCk7XG4gICAgZHJhd1JvdW5kZWRCb3godGhpcy5zY3JvbGxUaHVtYiwgdHJhY2tYLCB0aHVtYlksIDYsIHRodW1iSCwgMywgMHhlYzQ4OTksIDAuOSk7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkQW5kTGF5b3V0KCk6IHZvaWQge1xuICAgIGNvbnN0IHsgd2lkdGgsIGhlaWdodCB9ID0gdGhpcy5zY2VuZS5zY2FsZTtcbiAgICBjb25zdCBwb3J0cmFpdCA9IHdpZHRoIDwgNzYwO1xuICAgIGNvbnN0IGNvbXBhY3QgPSB3aWR0aCA8IDk2MDtcblxuICAgIHRoaXMuc2NyaW0uc2V0UG9zaXRpb24od2lkdGggLyAyLCBoZWlnaHQgLyAyKS5zZXRTaXplKHdpZHRoLCBoZWlnaHQpO1xuXG4gICAgY29uc3QgdG9wU2FmZSA9IHBvcnRyYWl0ID8gMTYgOiA2ODtcbiAgICBjb25zdCBib29rVyA9IE1hdGgubWluKDExMjAsIHdpZHRoIC0gKHBvcnRyYWl0ID8gMTggOiAzMikpO1xuICAgIGNvbnN0IGJvb2tIID0gTWF0aC5taW4oNjM0LCBoZWlnaHQgLSB0b3BTYWZlIC0gMTYpO1xuICAgIGNvbnN0IGJvb2tYID0gd2lkdGggLyAyIC0gYm9va1cgLyAyO1xuICAgIGNvbnN0IGJvb2tZID0gdG9wU2FmZSArIE1hdGgubWF4KDAsIChoZWlnaHQgLSB0b3BTYWZlIC0gMTYgLSBib29rSCkgLyAyKTtcblxuICAgIHRoaXMuYm9va1NoYWRvdy5jbGVhcigpO1xuICAgIGRyYXdSb3VuZGVkQm94KHRoaXMuYm9va1NoYWRvdywgYm9va1gsIGJvb2tZICsgNywgYm9va1csIGJvb2tILCAzMCwgMHgyYjEyNDUsIDAuMzYpO1xuXG4gICAgdGhpcy5ib29rQmcuY2xlYXIoKTtcbiAgICBkcmF3Um91bmRlZEJveCh0aGlzLmJvb2tCZywgYm9va1gsIGJvb2tZLCBib29rVywgYm9va0gsIDMwLCAweGZmZjhmYywgMC45OCwgMHhmZjdlYjYsIDUpO1xuXG4gICAgLy8gU3VidGxlIGRlY29yYXRpdmUgc2NyYXBib29rIHN0aXRjaGluZyBib3JkZXIgaW5zaWRlIHBhZ2VcbiAgICB0aGlzLmJvb2tCZy5saW5lU3R5bGUoMiwgMHhmOWE4ZDQsIDAuNDUpO1xuICAgIHRoaXMuYm9va0JnLnN0cm9rZVJvdW5kZWRSZWN0KGJvb2tYICsgMTAsIGJvb2tZICsgMTAsIGJvb2tXIC0gMjAsIGJvb2tIIC0gMjAsIDIyKTtcblxuICAgIC8vIEhlYWRlciBiYXIgaW5zaWRlIGJvb2tcbiAgICBjb25zdCBoZWFkZXJIID0gcG9ydHJhaXQgPyA4NCA6IDY4O1xuICAgIHRoaXMuaGVhZGVyUmliYm9uLmNsZWFyKCk7XG4gICAgZHJhd1JvdW5kZWRCb3goXG4gICAgICB0aGlzLmhlYWRlclJpYmJvbixcbiAgICAgIGJvb2tYICsgMTYsXG4gICAgICBib29rWSArIDE0LFxuICAgICAgYm9va1cgLSAzMixcbiAgICAgIGhlYWRlckggLSA4LFxuICAgICAgMjAsXG4gICAgICAweGZkZjJmOCxcbiAgICAgIDEsXG4gICAgICAweGZiY2ZlOCxcbiAgICAgIDJcbiAgICApO1xuXG4gICAgLy8gTWFrZSBib29rIGJhY2tncm91bmQgaW50ZXJhY3RpdmUgZm9yIGRyYWcgc2Nyb2xsaW5nICYgYmxvY2tpbmcgc2NyaW0gY2xpY2tcbiAgICB0aGlzLmJvb2tCZy5yZW1vdmVJbnRlcmFjdGl2ZSgpO1xuICAgIHRoaXMuYm9va0JnLnNldEludGVyYWN0aXZlKFxuICAgICAgbmV3IFBoYXNlci5HZW9tLlJlY3RhbmdsZShib29rWCwgYm9va1ksIGJvb2tXLCBib29rSCksXG4gICAgICBQaGFzZXIuR2VvbS5SZWN0YW5nbGUuQ29udGFpbnNcbiAgICApO1xuICAgIHRoaXMuYm9va0JnLnJlbW92ZUFsbExpc3RlbmVycygncG9pbnRlcmRvd24nKTtcbiAgICB0aGlzLmJvb2tCZy5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICh0aGlzLm1heFNjcm9sbFkgPiAwICYmIHBvaW50ZXIueSA+PSB0aGlzLnZpZXdwb3J0UmVjdC55KSB7XG4gICAgICAgIHRoaXMuZHJhZ1Njcm9sbGluZyA9IHRydWU7XG4gICAgICAgIHRoaXMuZHJhZ1N0YXJ0WSA9IHBvaW50ZXIueTtcbiAgICAgICAgdGhpcy5kcmFnU3RhcnRTY3JvbGxZID0gdGhpcy5zY3JvbGxZO1xuICAgICAgICB0aGlzLmRyYWdNb3ZlZCA9IGZhbHNlO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgY29uc3QgY2xvc2VXID0gcG9ydHJhaXQgPyA4NiA6IDEwNjtcbiAgICB0aGlzLmNsb3NlQnRuLmNvbnRhaW5lci5zZXRQb3NpdGlvbihib29rWCArIGJvb2tXIC0gMjggLSBjbG9zZVcgLyAyLCBib29rWSArIDE0ICsgKGhlYWRlckggLSA4KSAvIDIpO1xuXG4gICAgaWYgKHBvcnRyYWl0KSB7XG4gICAgICB0aGlzLnRpdGxlVGV4dFxuICAgICAgICAuc2V0UG9zaXRpb24oYm9va1ggKyAyOCwgYm9va1kgKyAzNClcbiAgICAgICAgLnNldEZvbnRTaXplKCcyMHB4Jyk7XG4gICAgICB0aGlzLnN1YnRpdGxlVGV4dFxuICAgICAgICAuc2V0UG9zaXRpb24oYm9va1ggKyAyOCwgYm9va1kgKyA1NilcbiAgICAgICAgLnNldEZvbnRTaXplKCcxMXB4JylcbiAgICAgICAgLnNldFRleHQoJ1RhcCB1bmxvY2tlZCBQb2xhcm9pZHMgdG8gem9vbSEnKTtcblxuICAgICAgY29uc3QgcGlsbFcgPSBNYXRoLm1pbigxNTYsIGJvb2tXIC0gNTYpO1xuICAgICAgY29uc3QgcGlsbFggPSBib29rWCArIDI4O1xuICAgICAgY29uc3QgcGlsbFkgPSBib29rWSArIDY3O1xuICAgICAgdGhpcy5jb3VudFBpbGxCZy5jbGVhcigpO1xuICAgICAgZHJhd1JvdW5kZWRCb3godGhpcy5jb3VudFBpbGxCZywgcGlsbFgsIHBpbGxZLCBwaWxsVywgMjIsIDExLCAweGZlZjNjNywgMSwgMHhmYmJmMjQsIDIpO1xuICAgICAgdGhpcy5jb3VudFRleHRcbiAgICAgICAgLnNldFBvc2l0aW9uKHBpbGxYICsgcGlsbFcgLyAyLCBwaWxsWSArIDExKVxuICAgICAgICAuc2V0Rm9udFNpemUoJzEycHgnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50aXRsZVRleHRcbiAgICAgICAgLnNldFBvc2l0aW9uKGJvb2tYICsgMzIsIGJvb2tZICsgMzYpXG4gICAgICAgIC5zZXRGb250U2l6ZShjb21wYWN0ID8gJzIycHgnIDogJzI3cHgnKTtcbiAgICAgIHRoaXMuc3VidGl0bGVUZXh0XG4gICAgICAgIC5zZXRQb3NpdGlvbihib29rWCArIDMyLCBib29rWSArIDU4KVxuICAgICAgICAuc2V0Rm9udFNpemUoJzEzcHgnKVxuICAgICAgICAuc2V0VGV4dCgnQ29sbGVjdCBhbGwgMTAgZ3VhcmRpYW4gbWVtb3JpZXMgXHUyMDIyIFRhcCBhbnkgdW5sb2NrZWQgUG9sYXJvaWQgdG8gem9vbSEnKTtcblxuICAgICAgY29uc3QgcGlsbFcgPSBjb21wYWN0ID8gMTU2IDogMTc4O1xuICAgICAgY29uc3QgcGlsbENlbnRlclggPSBib29rWCArIGJvb2tXIC0gMzIgLSBjbG9zZVcgLSAxNiAtIHBpbGxXIC8gMjtcbiAgICAgIGNvbnN0IHBpbGxDZW50ZXJZID0gYm9va1kgKyAxNCArIChoZWFkZXJIIC0gOCkgLyAyO1xuICAgICAgdGhpcy5jb3VudFBpbGxCZy5jbGVhcigpO1xuICAgICAgZHJhd1JvdW5kZWRCb3goXG4gICAgICAgIHRoaXMuY291bnRQaWxsQmcsXG4gICAgICAgIHBpbGxDZW50ZXJYIC0gcGlsbFcgLyAyLFxuICAgICAgICBwaWxsQ2VudGVyWSAtIDE4LFxuICAgICAgICBwaWxsVyxcbiAgICAgICAgMzYsXG4gICAgICAgIDE4LFxuICAgICAgICAweGZlZjNjNyxcbiAgICAgICAgMSxcbiAgICAgICAgMHhmYmJmMjQsXG4gICAgICAgIDIuNVxuICAgICAgKTtcbiAgICAgIHRoaXMuY291bnRUZXh0XG4gICAgICAgIC5zZXRQb3NpdGlvbihwaWxsQ2VudGVyWCwgcGlsbENlbnRlclkpXG4gICAgICAgIC5zZXRGb250U2l6ZShjb21wYWN0ID8gJzE0cHgnIDogJzE2cHgnKTtcbiAgICB9XG5cbiAgICBjb25zdCBwYWRYID0gcG9ydHJhaXQgPyAxOCA6IDIyO1xuICAgIGNvbnN0IGdyaWRUb3AgPSBib29rWSArIGhlYWRlckggKyAxNDtcbiAgICBjb25zdCBncmlkVyA9IGJvb2tXIC0gcGFkWCAqIDI7XG4gICAgY29uc3QgZ3JpZEggPSBib29rSCAtIGhlYWRlckggLSAzMDtcbiAgICB0aGlzLnZpZXdwb3J0UmVjdCA9IHsgeDogYm9va1ggKyBwYWRYLCB5OiBncmlkVG9wLCB3OiBncmlkVywgaDogZ3JpZEggfTtcblxuICAgIHRoaXMubWFza0dyYXBoaWNzLmNsZWFyKCk7XG4gICAgdGhpcy5tYXNrR3JhcGhpY3MuZmlsbFN0eWxlKDB4ZmZmZmZmLCAxKTtcbiAgICB0aGlzLm1hc2tHcmFwaGljcy5maWxsUmVjdChcbiAgICAgIHRoaXMudmlld3BvcnRSZWN0LngsXG4gICAgICB0aGlzLnZpZXdwb3J0UmVjdC55LFxuICAgICAgdGhpcy52aWV3cG9ydFJlY3QudyxcbiAgICAgIHRoaXMudmlld3BvcnRSZWN0LmhcbiAgICApO1xuXG4gICAgLy8gUmVidWlsZCAxMCBQb2xhcm9pZCBjYXJkcyBpbnNpZGUgZ3JpZENvbnRhaW5lclxuICAgIHRoaXMuZ3JpZENvbnRhaW5lci5yZW1vdmVBbGwodHJ1ZSk7XG5cbiAgICBjb25zdCBjb2xzID0gcG9ydHJhaXQgPyAyIDogNTtcbiAgICBjb25zdCByb3dzID0gTWF0aC5jZWlsKENJVElFUy5sZW5ndGggLyBjb2xzKTtcbiAgICBjb25zdCBnYXBYID0gcG9ydHJhaXQgPyAxMiA6IGNvbXBhY3QgPyAxMCA6IDE0O1xuICAgIGNvbnN0IGdhcFkgPSBwb3J0cmFpdCA/IDE0IDogMTQ7XG4gICAgY29uc3QgdXNhYmxlVyA9IHBvcnRyYWl0ID8gZ3JpZFcgLSAxNCA6IGdyaWRXO1xuICAgIGNvbnN0IGNhcmRXID0gTWF0aC5mbG9vcigodXNhYmxlVyAtIGdhcFggKiAoY29scyAtIDEpKSAvIGNvbHMpO1xuICAgIGNvbnN0IGNhcmRIID0gcG9ydHJhaXRcbiAgICAgID8gTWF0aC5tYXgoMjEwLCBNYXRoLnJvdW5kKGNhcmRXICogMS4yNCkpXG4gICAgICA6IE1hdGguZmxvb3IoKGdyaWRIIC0gZ2FwWSAqIChyb3dzIC0gMSkpIC8gcm93cyk7XG5cbiAgICB0aGlzLmNvbnRlbnRIZWlnaHQgPSByb3dzICogY2FyZEggKyAocm93cyAtIDEpICogZ2FwWSArIChwb3J0cmFpdCA/IDEwIDogMCk7XG4gICAgdGhpcy5tYXhTY3JvbGxZID0gTWF0aC5tYXgoMCwgdGhpcy5jb250ZW50SGVpZ2h0IC0gdGhpcy52aWV3cG9ydFJlY3QuaCk7XG4gICAgdGhpcy5zY3JvbGxZID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5zY3JvbGxZLCAwLCB0aGlzLm1heFNjcm9sbFkpO1xuICAgIHRoaXMuZ3JpZENvbnRhaW5lci5zZXRQb3NpdGlvbih0aGlzLnZpZXdwb3J0UmVjdC54LCB0aGlzLnZpZXdwb3J0UmVjdC55IC0gdGhpcy5zY3JvbGxZKTtcbiAgICB0aGlzLmRyYXdTY3JvbGxiYXIoKTtcblxuICAgIENJVElFUy5mb3JFYWNoKChjaXR5LCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IGNvbCA9IGlkeCAlIGNvbHM7XG4gICAgICBjb25zdCByb3cgPSBNYXRoLmZsb29yKGlkeCAvIGNvbHMpO1xuICAgICAgY29uc3QgY3ggPSBjb2wgKiAoY2FyZFcgKyBnYXBYKSArIGNhcmRXIC8gMjtcbiAgICAgIGNvbnN0IGN5ID0gcm93ICogKGNhcmRIICsgZ2FwWSkgKyBjYXJkSCAvIDIgKyAocG9ydHJhaXQgPyA0IDogMCk7XG4gICAgICBjb25zdCBpc1VubG9ja2VkID0gZ2FtZVN0b3JlLnNhdmUudW5sb2NrZWRQaG90b3MuaW5jbHVkZXMoY2l0eS5pZCk7XG4gICAgICBjb25zdCB0aWx0ID0gMDtcblxuICAgICAgY29uc3QgY2FyZCA9IHRoaXMuY3JlYXRlUG9sYXJvaWRDYXJkKGNpdHksIGNhcmRXLCBjYXJkSCwgaXNVbmxvY2tlZCwgdGlsdCk7XG4gICAgICBjYXJkLnNldFBvc2l0aW9uKGN4LCBjeSk7XG4gICAgICB0aGlzLmdyaWRDb250YWluZXIuYWRkKGNhcmQpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVQb2xhcm9pZENhcmQoXG4gICAgY2l0eTogQ2l0eURlZixcbiAgICBjYXJkVzogbnVtYmVyLFxuICAgIGNhcmRIOiBudW1iZXIsXG4gICAgdW5sb2NrZWQ6IGJvb2xlYW4sXG4gICAgdGlsdERlZzogbnVtYmVyXG4gICk6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXIge1xuICAgIGNvbnN0IGNhcmQgPSB0aGlzLnNjZW5lLmFkZC5jb250YWluZXIoMCwgMCk7XG4gICAgY2FyZC5zZXRBbmdsZSh0aWx0RGVnKTtcblxuICAgIGNvbnN0IHNoYWRvdyA9IHRoaXMuc2NlbmUuYWRkLmdyYXBoaWNzKCk7XG4gICAgZHJhd1JvdW5kZWRCb3goc2hhZG93LCAtY2FyZFcgLyAyICsgMiwgLWNhcmRIIC8gMiArIDUsIGNhcmRXLCBjYXJkSCwgMTQsIDB4MmIxMjQ1LCAwLjE2KTtcblxuICAgIGNvbnN0IHBhcGVyID0gdGhpcy5zY2VuZS5hZGQuZ3JhcGhpY3MoKTtcbiAgICBkcmF3Um91bmRlZEJveChcbiAgICAgIHBhcGVyLFxuICAgICAgLWNhcmRXIC8gMixcbiAgICAgIC1jYXJkSCAvIDIsXG4gICAgICBjYXJkVyxcbiAgICAgIGNhcmRILFxuICAgICAgMTQsXG4gICAgICB1bmxvY2tlZCA/IDB4ZmZmZmZmIDogMHhmOGZhZmMsXG4gICAgICAxLFxuICAgICAgdW5sb2NrZWQgPyBjaXR5LnRoZW1lQ29sb3IgOiAweGNiZDVlMSxcbiAgICAgIHVubG9ja2VkID8gMyA6IDJcbiAgICApO1xuXG4gICAgLy8gQ3V0ZSBwYXN0ZWwgd2FzaGkgdGFwZSBzdHJpcCBvbiB0b3AgY2VudGVyXG4gICAgY29uc3QgdGFwZVcgPSBNYXRoLm1pbig1NCwgY2FyZFcgKiAwLjM0KTtcbiAgICBjb25zdCB0YXBlID0gdGhpcy5zY2VuZS5hZGQuZ3JhcGhpY3MoKTtcbiAgICBkcmF3Um91bmRlZEJveChcbiAgICAgIHRhcGUsXG4gICAgICAtdGFwZVcgLyAyLFxuICAgICAgLWNhcmRIIC8gMiAtIDUsXG4gICAgICB0YXBlVyxcbiAgICAgIDEyLFxuICAgICAgNCxcbiAgICAgIHVubG9ja2VkID8gY2l0eS50aGVtZUNvbG9yIDogMHg5NGEzYjgsXG4gICAgICAwLjcyLFxuICAgICAgMHhmZmZmZmYsXG4gICAgICAxLjVcbiAgICApO1xuXG4gICAgY29uc3QgaW5uZXJQYWQgPSBNYXRoLm1heCg4LCBNYXRoLnJvdW5kKGNhcmRXICogMC4wNjUpKTtcbiAgICBjb25zdCBwaG90b1cgPSBjYXJkVyAtIGlubmVyUGFkICogMjtcbiAgICBjb25zdCBtYXhQaG90b0ggPSBNYXRoLnJvdW5kKGNhcmRIICogMC41NCk7XG4gICAgY29uc3QgcGhvdG9IID0gTWF0aC5taW4obWF4UGhvdG9ILCBNYXRoLnJvdW5kKHBob3RvVyAqICg0NDggLyA1OTIpKSk7XG4gICAgY29uc3QgcGhvdG9ZID0gLWNhcmRIIC8gMiArIGlubmVyUGFkICsgNiArIHBob3RvSCAvIDI7XG5cbiAgICBjYXJkLmFkZChbc2hhZG93LCBwYXBlciwgdGFwZV0pO1xuXG4gICAgaWYgKHVubG9ja2VkKSB7XG4gICAgICBjb25zdCBwaG90b0ZyYW1lQmcgPSB0aGlzLnNjZW5lLmFkZC5ncmFwaGljcygpO1xuICAgICAgZHJhd1JvdW5kZWRCb3goXG4gICAgICAgIHBob3RvRnJhbWVCZyxcbiAgICAgICAgLXBob3RvVyAvIDIgLSAxLFxuICAgICAgICBwaG90b1kgLSBwaG90b0ggLyAyIC0gMSxcbiAgICAgICAgcGhvdG9XICsgMixcbiAgICAgICAgcGhvdG9IICsgMixcbiAgICAgICAgNixcbiAgICAgICAgMHhmZGUyZWYsXG4gICAgICAgIDFcbiAgICAgICk7XG5cbiAgICAgIGNvbnN0IHBob3RvSW1nID0gdGhpcy5zY2VuZS5hZGRcbiAgICAgICAgLmltYWdlKDAsIHBob3RvWSwgY2l0eS5waG90b0tleSlcbiAgICAgICAgLnNldERpc3BsYXlTaXplKHBob3RvVywgcGhvdG9IKTtcblxuICAgICAgLy8gVGlueSBjb3JuZXIgc3RhciBzdGlja2VyXG4gICAgICBjb25zdCBzdGFyQmFkZ2UgPSB0aGlzLnNjZW5lLmFkZFxuICAgICAgICAudGV4dChwaG90b1cgLyAyIC0gOCwgcGhvdG9ZIC0gcGhvdG9IIC8gMiArIDgsICdcdTI2MDUnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgc2Fucy1zZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgICBjb2xvcjogJyNmYmJmMjQnLFxuICAgICAgICAgIHN0cm9rZTogJyM4MzE4NDMnLFxuICAgICAgICAgIHN0cm9rZVRoaWNrbmVzczogMyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgICBjb25zdCBjaGluVG9wID0gcGhvdG9ZICsgcGhvdG9IIC8gMiArIDY7XG4gICAgICBjb25zdCBjaGluQm90dG9tID0gY2FyZEggLyAyIC0gODtcbiAgICAgIGNvbnN0IGNoaW5IID0gTWF0aC5tYXgoNDAsIGNoaW5Cb3R0b20gLSBjaGluVG9wKTtcblxuICAgICAgY29uc3QgY2l0eVRpdGxlU2l6ZSA9IGNhcmRXIDwgMTU1ID8gMTIgOiAxNDtcbiAgICAgIGNvbnN0IGNpdHlUaXRsZSA9IHRoaXMuc2NlbmUuYWRkXG4gICAgICAgIC50ZXh0KDAsIGNoaW5Ub3AgKyBjaGluSCAqIDAuMjIsIGNpdHkuY2l0eU5hbWUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnTGlsaXRhT25lLCBWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6IGAke2NpdHlUaXRsZVNpemV9cHhgLFxuICAgICAgICAgIGNvbG9yOiAnIzgzMTg0MycsXG4gICAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgICAgIHdvcmRXcmFwOiB7IHdpZHRoOiBwaG90b1cgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgICBjb25zdCBjYXB0aW9uU2l6ZSA9IGNhcmRXIDwgMTU1ID8gMTAgOiAxMTtcbiAgICAgIGNvbnN0IGNhcHRpb24gPSB0aGlzLnNjZW5lLmFkZFxuICAgICAgICAudGV4dCgwLCBjaGluVG9wICsgY2hpbkggKiAwLjY2LCBjaXR5LnNjcmFwYm9va0NhcHRpb24sIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiBgJHtjYXB0aW9uU2l6ZX1weGAsXG4gICAgICAgICAgY29sb3I6ICcjNDc1NTY5JyxcbiAgICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgICAgd29yZFdyYXA6IHsgd2lkdGg6IHBob3RvVyB9LFxuICAgICAgICAgIGxpbmVTcGFjaW5nOiAyLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogNCwgeTogNCB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0UmVzb2x1dGlvbigyKVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAgIGNhcmQuYWRkKFtwaG90b0ZyYW1lQmcsIHBob3RvSW1nLCBzdGFyQmFkZ2UsIGNpdHlUaXRsZSwgY2FwdGlvbl0pO1xuICAgICAgY2FyZC5zZXRTaXplKGNhcmRXLCBjYXJkSCk7XG4gICAgICBjYXJkLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgICAgY2FyZC5vbigncG9pbnRlcm92ZXInLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnpvb21PdmVybGF5KSByZXR1cm47XG4gICAgICAgIHRoaXMuc2NlbmUudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogY2FyZCxcbiAgICAgICAgICBzY2FsZTogMS4wNSxcbiAgICAgICAgICBhbmdsZTogMCxcbiAgICAgICAgICBkdXJhdGlvbjogMTEwLFxuICAgICAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgICB9KTtcbiAgICAgIH0pO1xuICAgICAgY2FyZC5vbigncG9pbnRlcm91dCcsICgpID0+IHtcbiAgICAgICAgdGhpcy5zY2VuZS50d2VlbnMuYWRkKHtcbiAgICAgICAgICB0YXJnZXRzOiBjYXJkLFxuICAgICAgICAgIHNjYWxlOiAxLjAsXG4gICAgICAgICAgYW5nbGU6IHRpbHREZWcsXG4gICAgICAgICAgZHVyYXRpb246IDExMCxcbiAgICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgICAgfSk7XG4gICAgICB9KTtcbiAgICAgIGNhcmQub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnpvb21PdmVybGF5KSByZXR1cm47XG4gICAgICAgIGlmICh0aGlzLm1heFNjcm9sbFkgPiAwKSB7XG4gICAgICAgICAgdGhpcy5kcmFnU2Nyb2xsaW5nID0gdHJ1ZTtcbiAgICAgICAgICB0aGlzLmRyYWdTdGFydFkgPSBwb2ludGVyLnk7XG4gICAgICAgICAgdGhpcy5kcmFnU3RhcnRTY3JvbGxZID0gdGhpcy5zY3JvbGxZO1xuICAgICAgICAgIHRoaXMuZHJhZ01vdmVkID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgICAgY2FyZC5vbigncG9pbnRlcnVwJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy56b29tT3ZlcmxheSB8fCB0aGlzLmRyYWdNb3ZlZCkgcmV0dXJuO1xuICAgICAgICBzb3VuZC51bmxvY2soKTtcbiAgICAgICAgc291bmQucGxheUNhbWVyYVNuYXAoKTtcbiAgICAgICAgdGhpcy5vcGVuWm9vbU1vZGFsKGNpdHkuaWQpO1xuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIExvY2tlZCBQb2xhcm9pZCBzbG90OiBjdXRlIHNpbGhvdWV0dGUgcGxhY2Vob2xkZXIgKyBjaXR5IG5hbWUgKyB1bmxvY2sgaGludFxuICAgICAgY29uc3QgcGhvdG9CZyA9IHRoaXMuc2NlbmUuYWRkLmdyYXBoaWNzKCk7XG4gICAgICBkcmF3Um91bmRlZEJveChcbiAgICAgICAgcGhvdG9CZyxcbiAgICAgICAgLXBob3RvVyAvIDIsXG4gICAgICAgIHBob3RvWSAtIHBob3RvSCAvIDIsXG4gICAgICAgIHBob3RvVyxcbiAgICAgICAgcGhvdG9ILFxuICAgICAgICA4LFxuICAgICAgICAweGUyZThmMCxcbiAgICAgICAgMSxcbiAgICAgICAgMHhjYmQ1ZTEsXG4gICAgICAgIDJcbiAgICAgICk7XG5cbiAgICAgIC8vIEN1dGUgc2lsaG91ZXR0ZSBvZiBFbGxpZSArIG15c3RlcnkgZnJpZW5kXG4gICAgICBjb25zdCBzaWxTY2FsZSA9IE1hdGgubWluKHBob3RvSCAvIDYyMCwgcGhvdG9XIC8gNDYwKSAqIDAuNjI7XG4gICAgICBjb25zdCBlbGxpZVNpbCA9IHRoaXMuc2NlbmUuYWRkXG4gICAgICAgIC5pbWFnZSgtcGhvdG9XICogMC4xNywgcGhvdG9ZICsgcGhvdG9IICogMC4wMiwgJ2VsbGllJylcbiAgICAgICAgLnNldFNjYWxlKHNpbFNjYWxlKVxuICAgICAgICAuc2V0VGludCgweDk0YTNiOClcbiAgICAgICAgLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuRklMTClcbiAgICAgICAgLnNldEFscGhhKDAuNTUpO1xuXG4gICAgICBjb25zdCBteXN0ZXJ5RyA9IHRoaXMuc2NlbmUuYWRkLmdyYXBoaWNzKCk7XG4gICAgICBjb25zdCBteCA9IHBob3RvVyAqIDAuMTc7XG4gICAgICBjb25zdCBteSA9IHBob3RvWSArIHBob3RvSCAqIDAuMDI7XG4gICAgICBjb25zdCBtciA9IE1hdGgubWluKHBob3RvVywgcGhvdG9IKSAqIDAuMTY7XG4gICAgICBteXN0ZXJ5Ry5maWxsU3R5bGUoMHg5NGEzYjgsIDAuNTUpO1xuICAgICAgbXlzdGVyeUcuZmlsbENpcmNsZShteCwgbXkgLSBtciAqIDAuMzUsIG1yICogMC43Mik7XG4gICAgICBteXN0ZXJ5Ry5maWxsUm91bmRlZFJlY3QobXggLSBtciAqIDAuODUsIG15ICsgbXIgKiAwLjIsIG1yICogMS43LCBtciAqIDEuMTUsIG1yICogMC41NSk7XG5cbiAgICAgIC8vIEN1dGUgcGFkbG9jayBiYWRnZSBpbiBjZW50ZXJcbiAgICAgIGNvbnN0IGxvY2tCYWRnZSA9IHRoaXMuc2NlbmUuYWRkLmdyYXBoaWNzKCk7XG4gICAgICBjb25zdCBsb2NrUiA9IE1hdGgubWF4KDE0LCBNYXRoLm1pbigyMCwgcGhvdG9IICogMC4xNikpO1xuICAgICAgbG9ja0JhZGdlLmZpbGxTdHlsZSgweGZmZmZmZiwgMC45Mik7XG4gICAgICBsb2NrQmFkZ2UuZmlsbENpcmNsZSgwLCBwaG90b1ksIGxvY2tSKTtcbiAgICAgIGxvY2tCYWRnZS5saW5lU3R5bGUoMiwgMHg5NGEzYjgsIDEpO1xuICAgICAgbG9ja0JhZGdlLnN0cm9rZUNpcmNsZSgwLCBwaG90b1ksIGxvY2tSKTtcbiAgICAgIC8vIFNoYWNrbGUgKyBsb2NrIGJvZHlcbiAgICAgIGxvY2tCYWRnZS5saW5lU3R5bGUoMi41LCAweDY0NzQ4YiwgMSk7XG4gICAgICBsb2NrQmFkZ2Uuc3Ryb2tlQ2lyY2xlKDAsIHBob3RvWSAtIGxvY2tSICogMC4yNSwgbG9ja1IgKiAwLjMyKTtcbiAgICAgIGxvY2tCYWRnZS5maWxsU3R5bGUoMHg2NDc0OGIsIDEpO1xuICAgICAgbG9ja0JhZGdlLmZpbGxSb3VuZGVkUmVjdCgtbG9ja1IgKiAwLjQyLCBwaG90b1kgLSBsb2NrUiAqIDAuMTIsIGxvY2tSICogMC44NCwgbG9ja1IgKiAwLjY4LCAzKTtcblxuICAgICAgY29uc3QgY2hpblRvcCA9IHBob3RvWSArIHBob3RvSCAvIDIgKyA2O1xuICAgICAgY29uc3QgY2hpbkJvdHRvbSA9IGNhcmRIIC8gMiAtIDg7XG4gICAgICBjb25zdCBjaGluSCA9IE1hdGgubWF4KDQwLCBjaGluQm90dG9tIC0gY2hpblRvcCk7XG5cbiAgICAgIGNvbnN0IGNpdHlUaXRsZVNpemUgPSBjYXJkVyA8IDE1NSA/IDEyIDogMTQ7XG4gICAgICBjb25zdCBjaXR5VGl0bGUgPSB0aGlzLnNjZW5lLmFkZFxuICAgICAgICAudGV4dCgwLCBjaGluVG9wICsgY2hpbkggKiAwLjIyLCBjaXR5LmNpdHlOYW1lLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiBgJHtjaXR5VGl0bGVTaXplfXB4YCxcbiAgICAgICAgICBjb2xvcjogJyM2NDc0OGInLFxuICAgICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgICAgICB3b3JkV3JhcDogeyB3aWR0aDogcGhvdG9XIH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgICAgY29uc3QgaGludFNpemUgPSBjYXJkVyA8IDE1NSA/IDEwIDogMTE7XG4gICAgICBjb25zdCBoaW50VHh0ID0gdGhpcy5zY2VuZS5hZGRcbiAgICAgICAgLnRleHQoMCwgY2hpblRvcCArIGNoaW5IICogMC42NiwgYENvbXBsZXRlICR7Y2l0eS5jaXR5TmFtZX0gdG8gdW5sb2NrIWAsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiBgJHtoaW50U2l6ZX1weGAsXG4gICAgICAgICAgY29sb3I6ICcjNjQ3NDhiJyxcbiAgICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgICAgd29yZFdyYXA6IHsgd2lkdGg6IHBob3RvVyB9LFxuICAgICAgICAgIGxpbmVTcGFjaW5nOiAxLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAgIGNhcmQuYWRkKFtwaG90b0JnLCBlbGxpZVNpbCwgbXlzdGVyeUcsIGxvY2tCYWRnZSwgY2l0eVRpdGxlLCBoaW50VHh0XSk7XG4gICAgfVxuXG4gICAgcmV0dXJuIGNhcmQ7XG4gIH1cblxuICBwcml2YXRlIG9wZW5ab29tTW9kYWwoY2l0eUlkOiBDaXR5SWQsIGluc3RhbnQgPSBmYWxzZSk6IHZvaWQge1xuICAgIGNvbnN0IGNpdHkgPSBnZXRDaXR5QnlJZChjaXR5SWQpO1xuICAgIGlmICghY2l0eSkgcmV0dXJuO1xuICAgIHRoaXMuem9vbWVkQ2l0eUlkID0gY2l0eUlkO1xuXG4gICAgaWYgKHRoaXMuem9vbU92ZXJsYXkpIHtcbiAgICAgIHRoaXMuem9vbU92ZXJsYXkuZGVzdHJveSgpO1xuICAgIH1cblxuICAgIGNvbnN0IHsgd2lkdGgsIGhlaWdodCB9ID0gdGhpcy5zY2VuZS5zY2FsZTtcbiAgICBjb25zdCBvdmVybGF5ID0gdGhpcy5zY2VuZS5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDk1KTtcbiAgICB0aGlzLnpvb21PdmVybGF5ID0gb3ZlcmxheTtcblxuICAgIGNvbnN0IHNjcmltID0gdGhpcy5zY2VuZS5hZGQucmVjdGFuZ2xlKHdpZHRoIC8gMiwgaGVpZ2h0IC8gMiwgd2lkdGgsIGhlaWdodCwgMHgxZTEwMzgsIDAuNzIpO1xuICAgIHNjcmltLnNldEludGVyYWN0aXZlKCk7XG4gICAgc2NyaW0ub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgc291bmQucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLmNsb3NlWm9vbU1vZGFsKCk7XG4gICAgfSk7XG5cbiAgICBjb25zdCBjYXJkVyA9IE1hdGgubWluKDQ2MCwgd2lkdGggLSA1Nik7XG4gICAgY29uc3QgY2FyZEggPSBNYXRoLm1pbig1NDAsIGhlaWdodCAtIDQwKTtcbiAgICBjb25zdCBjeCA9IHdpZHRoIC8gMjtcbiAgICBjb25zdCBjeSA9IGhlaWdodCAvIDI7XG5cbiAgICBjb25zdCBwb2xhcm9pZCA9IHRoaXMuc2NlbmUuYWRkLmNvbnRhaW5lcihjeCwgY3kpO1xuICAgIHBvbGFyb2lkLnNldEFuZ2xlKDApO1xuXG4gICAgY29uc3Qgc2hhZG93ID0gdGhpcy5zY2VuZS5hZGQuZ3JhcGhpY3MoKTtcbiAgICBkcmF3Um91bmRlZEJveChzaGFkb3csIC1jYXJkVyAvIDIgKyA0LCAtY2FyZEggLyAyICsgMTAsIGNhcmRXLCBjYXJkSCwgMjAsIDB4MWUxMDM4LCAwLjQyKTtcblxuICAgIGNvbnN0IHBhcGVyID0gdGhpcy5zY2VuZS5hZGQuZ3JhcGhpY3MoKTtcbiAgICBkcmF3Um91bmRlZEJveChwYXBlciwgLWNhcmRXIC8gMiwgLWNhcmRIIC8gMiwgY2FyZFcsIGNhcmRILCAyMCwgMHhmZmZmZmYsIDEsIGNpdHkudGhlbWVDb2xvciwgNCk7XG5cbiAgICAvLyBCbG9jayBjbGlja3MgdGhyb3VnaCBQb2xhcm9pZCBjYXJkIG9udG8gc2NyaW1cbiAgICBwYXBlci5zZXRJbnRlcmFjdGl2ZShcbiAgICAgIG5ldyBQaGFzZXIuR2VvbS5SZWN0YW5nbGUoLWNhcmRXIC8gMiwgLWNhcmRIIC8gMiwgY2FyZFcsIGNhcmRIKSxcbiAgICAgIFBoYXNlci5HZW9tLlJlY3RhbmdsZS5Db250YWluc1xuICAgICk7XG5cbiAgICAvLyBXYXNoaSB0YXBlIG9uIHRvcFxuICAgIGNvbnN0IHRhcGUgPSB0aGlzLnNjZW5lLmFkZC5ncmFwaGljcygpO1xuICAgIGRyYXdSb3VuZGVkQm94KHRhcGUsIC01NiwgLWNhcmRIIC8gMiAtIDksIDExMiwgMjAsIDYsIGNpdHkudGhlbWVDb2xvciwgMC44LCAweGZmZmZmZiwgMik7XG5cbiAgICBjb25zdCBwYWQgPSBNYXRoLm1heCgxNiwgTWF0aC5yb3VuZChjYXJkVyAqIDAuMDU1KSk7XG4gICAgY29uc3QgcGhvdG9XID0gY2FyZFcgLSBwYWQgKiAyO1xuICAgIGNvbnN0IHBob3RvSCA9IE1hdGgubWluKE1hdGgucm91bmQoY2FyZEggKiAwLjU2KSwgTWF0aC5yb3VuZChwaG90b1cgKiAoNDQ4IC8gNTkyKSkpO1xuICAgIGNvbnN0IHBob3RvWSA9IC1jYXJkSCAvIDIgKyBwYWQgKyAxMCArIHBob3RvSCAvIDI7XG5cbiAgICBjb25zdCBwaG90b0JnID0gdGhpcy5zY2VuZS5hZGQuZ3JhcGhpY3MoKTtcbiAgICBkcmF3Um91bmRlZEJveChwaG90b0JnLCAtcGhvdG9XIC8gMiAtIDIsIHBob3RvWSAtIHBob3RvSCAvIDIgLSAyLCBwaG90b1cgKyA0LCBwaG90b0ggKyA0LCA4LCAweGZkZTJlZiwgMSk7XG5cbiAgICBjb25zdCBwaG90b0ltZyA9IHRoaXMuc2NlbmUuYWRkXG4gICAgICAuaW1hZ2UoMCwgcGhvdG9ZLCBjaXR5LnBob3RvS2V5KVxuICAgICAgLnNldERpc3BsYXlTaXplKHBob3RvVywgcGhvdG9IKTtcblxuICAgIGNvbnN0IHRleHRUb3AgPSBwaG90b1kgKyBwaG90b0ggLyAyICsgMTY7XG5cbiAgICBjb25zdCBoZWFkaW5nID0gdGhpcy5zY2VuZS5hZGRcbiAgICAgIC50ZXh0KDAsIHRleHRUb3AsIGAke2NpdHkuY2l0eU5hbWV9IFx1MjAyMiAke2NpdHkucmVnaW9uTmFtZX1gLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIFZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6IGAke01hdGgubWluKDIyLCBNYXRoLm1heCgxNywgTWF0aC5yb3VuZChjYXJkVyAqIDAuMDQ4KSkpfXB4YCxcbiAgICAgICAgY29sb3I6ICcjOWQxNzRkJyxcbiAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgICB3b3JkV3JhcDogeyB3aWR0aDogcGhvdG9XIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDApO1xuXG4gICAgY29uc3QgZ3VhcmRpYW5MaW5lID0gdGhpcy5zY2VuZS5hZGRcbiAgICAgIC50ZXh0KDAsIHRleHRUb3AgKyAyOCwgYFdpdGggJHtjaXR5Lmd1YXJkaWFuTmFtZX0gXHUyMDE0ICR7Y2l0eS5ndWFyZGlhblRpdGxlfWAsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6IGAke01hdGgubWluKDEzLCBNYXRoLm1heCgxMSwgTWF0aC5yb3VuZChjYXJkVyAqIDAuMDMpKSl9cHhgLFxuICAgICAgICBjb2xvcjogJyMwZjc2NmUnLFxuICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgIHdvcmRXcmFwOiB7IHdpZHRoOiBwaG90b1cgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMCk7XG5cbiAgICBjb25zdCBtZW1vcnkgPSB0aGlzLnNjZW5lLmFkZFxuICAgICAgLnRleHQoMCwgdGV4dFRvcCArIDUyLCBgXCIke2NpdHkuc2NyYXBib29rTWVtb3J5fVwiYCwge1xuICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogYCR7TWF0aC5taW4oMTUsIE1hdGgubWF4KDEyLCBNYXRoLnJvdW5kKGNhcmRXICogMC4wMzMpKSl9cHhgLFxuICAgICAgICBjb2xvcjogJyMzMzQxNTUnLFxuICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgIHdvcmRXcmFwOiB7IHdpZHRoOiBwaG90b1cgLSA4IH0sXG4gICAgICAgIGxpbmVTcGFjaW5nOiA0LFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDQsIHk6IDQgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0UmVzb2x1dGlvbigyKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDApO1xuXG4gICAgY29uc3QgYmFja0FsYnVtQnRuID0gY3JlYXRlS2F3YWlpQnV0dG9uKFxuICAgICAgdGhpcy5zY2VuZSxcbiAgICAgIDAsXG4gICAgICBjYXJkSCAvIDIgLSAzMCxcbiAgICAgIDE3NixcbiAgICAgIDM4LFxuICAgICAgJ0JhY2sgdG8gQWxidW0nLFxuICAgICAgMHhlYzQ4OTksXG4gICAgICAweGZmZmZmZixcbiAgICAgICcjZmZmZmZmJyxcbiAgICAgICgpID0+IHRoaXMuY2xvc2Vab29tTW9kYWwoKSxcbiAgICAgIDE1XG4gICAgKTtcblxuICAgIHBvbGFyb2lkLmFkZChbXG4gICAgICBzaGFkb3csXG4gICAgICBwYXBlcixcbiAgICAgIHRhcGUsXG4gICAgICBwaG90b0JnLFxuICAgICAgcGhvdG9JbWcsXG4gICAgICBoZWFkaW5nLFxuICAgICAgZ3VhcmRpYW5MaW5lLFxuICAgICAgbWVtb3J5LFxuICAgICAgYmFja0FsYnVtQnRuLmNvbnRhaW5lcixcbiAgICBdKTtcblxuICAgIG92ZXJsYXkuYWRkKFtzY3JpbSwgcG9sYXJvaWRdKTtcblxuICAgIC8vIFByZXYgLyBOZXh0IGFycm93cyBpZiBtb3JlIHRoYW4gMSB1bmxvY2tlZCBwaG90b1xuICAgIGNvbnN0IHVubG9ja2VkTGlzdCA9IENJVElFUy5tYXAoKGMpID0+IGMuaWQpLmZpbHRlcigoaWQpID0+XG4gICAgICBnYW1lU3RvcmUuc2F2ZS51bmxvY2tlZFBob3Rvcy5pbmNsdWRlcyhpZClcbiAgICApO1xuICAgIGlmICh1bmxvY2tlZExpc3QubGVuZ3RoID4gMSAmJiB3aWR0aCA+PSA1NDApIHtcbiAgICAgIGNvbnN0IGlkeCA9IHVubG9ja2VkTGlzdC5pbmRleE9mKGNpdHlJZCk7XG4gICAgICBjb25zdCBwcmV2SWQgPSB1bmxvY2tlZExpc3RbKGlkeCAtIDEgKyB1bmxvY2tlZExpc3QubGVuZ3RoKSAlIHVubG9ja2VkTGlzdC5sZW5ndGhdO1xuICAgICAgY29uc3QgbmV4dElkID0gdW5sb2NrZWRMaXN0WyhpZHggKyAxKSAlIHVubG9ja2VkTGlzdC5sZW5ndGhdO1xuXG4gICAgICBjb25zdCBwcmV2QnRuID0gY3JlYXRlS2F3YWlpQnV0dG9uKFxuICAgICAgICB0aGlzLnNjZW5lLFxuICAgICAgICBNYXRoLm1heCgyOCwgY3ggLSBjYXJkVyAvIDIgLSAzNCksXG4gICAgICAgIGN5LFxuICAgICAgICA0NCxcbiAgICAgICAgNDQsXG4gICAgICAgICdcdTIwMzknLFxuICAgICAgICAweDE0YjhhNixcbiAgICAgICAgMHhmZmZmZmYsXG4gICAgICAgICcjZmZmZmZmJyxcbiAgICAgICAgKCkgPT4ge1xuICAgICAgICAgIHNvdW5kLnBsYXlDYW1lcmFTbmFwKCk7XG4gICAgICAgICAgdGhpcy5vcGVuWm9vbU1vZGFsKHByZXZJZCk7XG4gICAgICAgIH0sXG4gICAgICAgIDI0XG4gICAgICApO1xuICAgICAgY29uc3QgbmV4dEJ0biA9IGNyZWF0ZUthd2FpaUJ1dHRvbihcbiAgICAgICAgdGhpcy5zY2VuZSxcbiAgICAgICAgTWF0aC5taW4od2lkdGggLSAyOCwgY3ggKyBjYXJkVyAvIDIgKyAzNCksXG4gICAgICAgIGN5LFxuICAgICAgICA0NCxcbiAgICAgICAgNDQsXG4gICAgICAgICdcdTIwM0EnLFxuICAgICAgICAweDE0YjhhNixcbiAgICAgICAgMHhmZmZmZmYsXG4gICAgICAgICcjZmZmZmZmJyxcbiAgICAgICAgKCkgPT4ge1xuICAgICAgICAgIHNvdW5kLnBsYXlDYW1lcmFTbmFwKCk7XG4gICAgICAgICAgdGhpcy5vcGVuWm9vbU1vZGFsKG5leHRJZCk7XG4gICAgICAgIH0sXG4gICAgICAgIDI0XG4gICAgICApO1xuICAgICAgb3ZlcmxheS5hZGQoW3ByZXZCdG4uY29udGFpbmVyLCBuZXh0QnRuLmNvbnRhaW5lcl0pO1xuICAgIH1cblxuICAgIGlmICghaW5zdGFudCkge1xuICAgICAgcG9sYXJvaWQuc2V0U2NhbGUoMC43NSk7XG4gICAgICB0aGlzLnNjZW5lLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBwb2xhcm9pZCxcbiAgICAgICAgc2NhbGU6IDEsXG4gICAgICAgIGR1cmF0aW9uOiAyMTAsXG4gICAgICAgIGVhc2U6ICdCYWNrLmVhc2VPdXQnLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjbG9zZVpvb21Nb2RhbCgpOiB2b2lkIHtcbiAgICB0aGlzLnpvb21lZENpdHlJZCA9IG51bGw7XG4gICAgaWYgKHRoaXMuem9vbU92ZXJsYXkpIHtcbiAgICAgIHRoaXMuem9vbU92ZXJsYXkuZGVzdHJveSgpO1xuICAgICAgdGhpcy56b29tT3ZlcmxheSA9IHVuZGVmaW5lZDtcbiAgICB9XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCLE1BQUFBLGlCQUFtQjs7O0FDRVosTUFBTSxpQkFBaUI7QUFBQSxJQUM1QixJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixJQUFJO0FBQUEsSUFDSixJQUFJO0FBQUEsRUFDTjtBQUVPLE1BQU0sa0JBQWtCO0FBQUEsSUFDN0IsSUFBSTtBQUFBLElBQ0osTUFBTTtBQUFBLElBQ04sWUFBWTtBQUFBLElBQ1osSUFBSTtBQUFBLElBQ0osSUFBSTtBQUFBLEVBQ047QUFFTyxNQUFNLFNBQW9CO0FBQUEsSUFDL0I7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLFVBQVU7QUFBQSxNQUNWLFlBQVk7QUFBQSxNQUNaLGNBQWM7QUFBQSxNQUNkLGVBQWU7QUFBQSxNQUNmLG9CQUFvQjtBQUFBLE1BQ3BCLFVBQ0U7QUFBQSxNQUNGLFlBQVk7QUFBQSxNQUNaLFdBQVc7QUFBQSxNQUNYLE9BQU87QUFBQSxNQUNQLE9BQU87QUFBQSxNQUNQLFFBQVE7QUFBQSxNQUNSLFFBQVE7QUFBQSxNQUNSLE9BQU87QUFBQSxNQUNQLFFBQVE7QUFBQSxNQUNSLGFBQWE7QUFBQSxNQUNiLGNBQWM7QUFBQSxNQUNkLGNBQWM7QUFBQSxNQUNkLFNBQVM7QUFBQSxNQUNULGVBQWU7QUFBQSxNQUNmLGdCQUFnQjtBQUFBLE1BQ2hCLGNBQWM7QUFBQSxNQUNkLGVBQWU7QUFBQSxNQUNmLG9CQUFvQjtBQUFBLE1BQ3BCLFVBQVU7QUFBQSxNQUNWLFdBQVc7QUFBQSxNQUNYLGtCQUFrQjtBQUFBLE1BQ2xCLGlCQUFpQjtBQUFBLE1BQ2pCLGlCQUFpQjtBQUFBLE1BQ2pCLE9BQU87QUFBQSxRQUNMLEVBQUUsT0FBTyxHQUFHLE1BQU0sZUFBZSxJQUFJLE9BQU8sSUFBSSxPQUFPLE9BQU8sT0FBTyxPQUFPLEtBQUssTUFBTSxVQUFVLE9BQU8sR0FBRyxZQUFZLEtBQUs7QUFBQSxRQUM1SCxFQUFFLE9BQU8sR0FBRyxNQUFNLGFBQWEsSUFBSSxPQUFPLElBQUksT0FBTyxPQUFPLE9BQU8sT0FBTyxHQUFHLE1BQU0sVUFBVSxPQUFPLEVBQUU7QUFBQSxRQUN0RyxFQUFFLE9BQU8sR0FBRyxNQUFNLGNBQWMsSUFBSSxPQUFPLElBQUksT0FBTyxPQUFPLE9BQU8sT0FBTyxLQUFLLE1BQU0sVUFBVSxPQUFPLEVBQUU7QUFBQSxRQUN6RyxFQUFFLE9BQU8sR0FBRyxNQUFNLGFBQWEsSUFBSSxPQUFPLElBQUksT0FBTyxPQUFPLE9BQU8sT0FBTyxJQUFJLE1BQU0sVUFBVSxPQUFPLEdBQUcsWUFBWSxLQUFLO0FBQUEsUUFDekgsRUFBRSxPQUFPLEdBQUcsTUFBTSxlQUFlLElBQUksT0FBTyxJQUFJLE9BQU8sT0FBTyxPQUFPLE9BQU8sSUFBSSxNQUFNLFVBQVUsT0FBTyxFQUFFO0FBQUEsTUFDM0c7QUFBQSxNQUNBLE9BQU87QUFBQSxRQUNMLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLEtBQU0sSUFBSSxNQUFNLE9BQU8sRUFBSTtBQUFBLFFBQzNDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxHQUFLLE9BQU8sS0FBSztBQUFBLFFBQ3hELEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQ3pELEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxJQUFJO0FBQUEsUUFDM0MsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxNQUM5QztBQUFBLE1BQ0EsVUFBVTtBQUFBLFFBQ1IsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sS0FBSztBQUFBLFFBQzVFLEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLEdBQUcsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLEdBQUcsRUFBRSxJQUFJLEtBQU0sSUFBSSxJQUFLLENBQUMsR0FBRyxPQUFPLE9BQU8sT0FBTyxLQUFLO0FBQUEsUUFDMUksRUFBRSxPQUFPLEdBQUcsVUFBVSxRQUFRLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUN2RixFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksSUFBSyxDQUFDLEdBQUcsT0FBTyxPQUFPLE9BQU8sS0FBSztBQUFBLFFBQzFJLEVBQUUsT0FBTyxHQUFHLFVBQVUsUUFBUSxNQUFNLENBQUMsRUFBRSxJQUFJLE1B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QUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQ3pELEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxLQUFNLElBQUksTUFBTSxPQUFPLElBQUk7QUFBQSxRQUMzQyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUN6RCxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUN6RCxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLE1BQzlDO0FBQUEsTUFDQSxVQUFVO0FBQUEsUUFDUixFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxLQUFLO0FBQUEsUUFDNUUsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sT0FBTyxPQUFPLEtBQUs7QUFBQSxRQUMxSSxFQUFFLE9BQU8sR0FBRyxVQUFVLFFBQVEsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxLQUFLO0FBQUEsUUFDMUUsRUFBRSxPQUFPLEdBQUcsVUFBVSxRQUFRLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUN2RixFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxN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RUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDekQsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sRUFBSTtBQUFBLFFBQzNDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sTUFBTSxPQUFPLEtBQUs7QUFBQSxNQUMzRDtBQUFBLE1BQ0EsVUFBVTtBQUFBLFFBQ1IsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLElBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sT0FBTyxPQUFPLEtBQUs7QUFBQSxRQUMxSSxFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQ3pJLEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLEtBQUs7QUFBQSxRQUM1RSxFQUFFLE9BQU8sR0FBRyxVQUFVLFFBQVEsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxLQUFLO0FBQUEsUUFDMUUsRUFBRSxPQUFPLEdBQUcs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QUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxFQUFJO0FBQUEsUUFDM0MsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDekQsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDekQsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxJQUFJO0FBQUEsUUFDM0MsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLE1BQU0sT0FBTyxLQUFLO0FBQUEsTUFDM0Q7QUFBQSxNQUNBLFVBQVU7QUFBQSxRQUNSLEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLElBQUk7QUFBQSxRQUMzRSxFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxPQUFPLE9BQU8sS0FBSztBQUFBLFFBQzFJLEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLEdBQUcsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLE9BQU8sT0FBTyxLQUFLO0FBQUEsUUFDbEgsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUN6RixFQUFFLE9BQU8sR0FBRyxVQUFVLFFBQVEsTUFBTSxDQUFDLEVBQUUsSUFBSSxLQUFNLElBQUksSUFBSyxDQUFDLEdBQUcsT0FBTyxLQUFLO0FBQUEsUUFDMUUsRUFBRSxPQUFPLEdBQUcsVUFBVSxRQUFRLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLElBQUssQ0FBQyxHQUFHLE9BQU8sTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUN2RixFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxPQUFPLE9BQU8sS0FBSztBQUFBLFFBQ2xILEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLEdBQUcsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLE9BQU8sT0FBTyxLQUFLO0FBQUEsUUFDbEgsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sTUFBTSxPQUFPLEtBQUs7QUFBQSxNQUNuSDtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixVQUFVO0FBQUEsTUFDVixZQUFZO0FBQUEsTUFDWixjQUFjO0FBQUEsTUFDZCxlQUFlO0FBQUEsTUFDZixvQkFBb0I7QUFBQSxNQUNwQixVQUNFO0FBQUEsTUFDRixZQUFZO0FBQUEsTUFDWixXQUFXO0FBQUEsTUFDWCxPQUFPO0FBQUEsTUFDUCxPQUFPO0FBQUEsTUFDUCxRQUFRO0FBQUEsTUFDUixRQUFRO0FBQUEsTUFDUixPQUFPO0FBQUEsTUFDUCxRQUFRO0FBQUEsTUFDUixhQUFhO0FBQUEsTUFDYixjQUFjO0FBQUEsTUFDZCxjQUFjO0FBQUEsTUFDZCxTQUFTO0FBQUEsTUFDVCxlQUFlO0FBQUEsTUFDZixnQkFBZ0I7QUFBQSxNQUNoQixjQUFjO0FBQUEsTUFDZCxlQUFlO0FBQUEsTUFDZixvQkFBb0I7QUFBQSxNQUNwQixVQUFVO0FBQUEsTUFDVixXQUFXO0FBQUEsTUFDWCxrQkFBa0I7QUFBQSxNQUNsQixpQkFBaUI7QUFBQSxNQUNqQixpQkFBaUI7QUFBQSxNQUNqQixPQUFPO0FBQUEsUUFDTCxFQUFFLE9BQU8sR0FBRyxNQUFNLFlBQVksSUFBSSxPQUFPLElBQUksT0FBTyxPQUFPLE9BQU8sT0FBTyxLQUFLLE1BQU0sVUFBVSxPQUFPLEdBQUcsWUFBWSxLQUFLO0FBQUEsUUFDekgsRUFBRSxPQUFPLEdBQUcsTUFBTSxpQkFBaUIsSUFBSSxPQUFPLElBQUksT0FBTyxPQUFPLE9BQU8sT0FBTyxJQUFJLE1BQU0sVUFBVSxPQUFPLEVBQUU7QUFBQSxRQUMzRyxFQUFFLE9BQU8sR0FBRyxNQUFNLGlCQUFpQixJQUFJLE9BQU8sSUFBSSxPQUFPLE9BQU8sT0FBTyxPQUFPLEdBQUcsTUFBTSxVQUFVLE9BQU8sRUFBRTtBQUFBLFFBQzFHLEVBQUUsT0FBTyxHQUFHLE1BQU0sY0FBYyxJQUFJLE1BQU0sSUFBSSxLQUFNLE9BQU8sT0FBTyxPQUFPLElBQUksTUFBTSxVQUFVLE9BQU8sR0FBRyxZQUFZLEtBQUs7QUFBQSxRQUN4SCxFQUFFLE9BQU8sR0FBRyxNQUFNLGdCQUFnQixJQUFJLE9BQU8sSUFBSSxPQUFPLE9BQU8sT0FBTyxPQUFPLElBQUksTUFBTSxVQUFVLE9BQU8sRUFBRTtBQUFBLE1BQzVHO0FBQUEsTUFDQSxPQUFPO0FBQUEsUUFDTCxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sRUFBSTtBQUFBLFFBQzNDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQ3pELEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQ3pELEVBQUUsT0FBTyxHQUFHLElBQUksS0FBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsTUFDOUM7QUFBQSxNQUNBLFVBQVU7QUFBQSxRQUNSLEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLEtBQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLEtBQUs7QUFBQSxRQUM1RSxFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxPQUFPLE9BQU8sS0FBSztBQUFBLFFBQzFJLEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLEdBQUcsRUFBRSxJQUFJLEtBQU0sSUFBSSxLQUFLLENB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RUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLElBQUk7QUFBQSxRQUMzQyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxFQUFJO0FBQUEsUUFDM0MsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDekQsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLE1BQzlDO0FBQUEsTUFDQSxVQUFVO0FBQUEsUUFDUixFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxPQUFPLE9BQU8sS0FBSztBQUFBLFFBQzFJLEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLEtBQUs7QUFBQSxRQUM1RSxFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxLQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxPQUFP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RSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUssT0FBTyxLQUFLO0FBQUEsUUFDeEQsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDekQsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxNQUM5QztBQUFBLE1BQ0EsVUFBVTtBQUFBLFFBQ1IsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksS0FBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sT0FBTyxPQUFPLEtBQUs7QUFBQSxRQUMxSSxFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxPQUFPLE9BQU8sS0FBSztBQUFBLFFBQzFJLEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENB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LElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUN6RCxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUN6RCxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLElBQUk7QUFBQSxRQUMzQyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sTUFBTSxPQUFPLEtBQUs7QUFBQSxNQUMzRDtBQUFBLE1BQ0EsVUFBVTtBQUFBLFFBQ1IsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sS0FBSztBQUFBLFFBQzVFLEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLEtBQU0sSUFBSSxJQUFLLEdBQUcsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLEdBQUcsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLE9BQU8sT0FBTyxJQUFJO0FBQUEsUUFDekksRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksS0FBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sT0FBTyxPQUFPLEtBQUs7QUFBQSxRQUMxSSxFQUFFLE9BQU8sR0FBRyxVQUFVLFFBQVEsTUFBTSxDQUFDLEVBQUUsSUFBSSxLQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxLQUFLO0FBQUEsUUFDMUUsRUFBRSxPQUFPLEdBQUcsVUFBVSxRQUFRLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUN2RixFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxPQUFPLE9BQU8sS0FBSztBQUFBLFFBQ2xILEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDekYsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sT0FBTyxPQUFPLEtBQUs7QUFBQSxRQUNsSCxFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxLQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxPQUFPLE9BQU8sS0FBSztBQUFBLFFBQ2xILEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLEdBQUcsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLE9BQU8sT0FBTyxLQUFLO0FBQUEsTUFDcEg7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osVUFBVTtBQUFBLE1BQ1YsWUFBWTtBQUFBLE1BQ1osY0FBYztBQUFBLE1BQ2QsZUFBZTtBQUFBLE1BQ2Ysb0JBQW9CO0FBQUEsTUFDcEIsVUFDRTtBQUFBLE1BQ0YsWUFBWTtBQUFBLE1BQ1osV0FBVztBQUFBLE1BQ1gsT0FBTztBQUFBLE1BQ1AsT0FBTztBQUFBLE1BQ1AsUUFBUTtBQUFBLE1BQ1IsUUFBUTtBQUFBLE1BQ1IsT0FBTztBQUFBLE1BQ1AsUUFBUTtBQUFBLE1BQ1IsYUFBYTtBQUFBLE1BQ2IsY0FBYztBQUFBLE1BQ2QsY0FBYztBQUFBLE1BQ2QsU0FBUztBQUFBLE1BQ1QsZUFBZTtBQUFBLE1BQ2YsZ0JBQWdCO0FBQUEsTUFDaEIsY0FBYztBQUFBLE1BQ2QsZUFBZTtBQUFBLE1BQ2Ysb0JBQW9CO0FBQUEsTUFDcEIsVUFBVTtBQUFBLE1BQ1YsV0FBVztBQUFBLE1BQ1gsa0JBQWtCO0FBQUEsTUFDbEIsaUJBQWlCO0FBQUEsTUFDakIsaUJBQWlCO0FBQUEsTUFDakIsT0FBTztBQUFBLFFBQ0wsRUFBRSxPQUFPLEdBQUcsTUFBTSxlQUFlLElBQUksT0FBTyxJQUFJLE9BQU8sT0FBTyxPQUFPLE9BQU8sS0FBSyxNQUFNLFVBQVUsT0FBTyxHQUFHLFlBQVksS0FBSztBQUFBLFFBQzVILEVBQUUsT0FBTyxHQUFHLE1BQU0sY0FBYyxJQUFJLE9BQU8sSUFBSSxPQUFPLE9BQU8sT0FBTyxPQUFPLElBQUksTUFBTSxVQUFVLE9BQU8sR0FBRyxZQUFZLEtBQUs7QUFBQSxRQUMxSCxFQUFFLE9BQU8sR0FBRyxNQUFNLGlCQUFpQixJQUFJLE9BQU8sSUFBSSxPQUFPLE9BQU8sT0FBTyxPQUFPLEtBQUssTUFBTSxVQUFVLE9BQU8sRUFBRTtBQUFBLFFBQzVHLEVBQUUsT0FBTyxHQUFHLE1BQU0saUJBQWlCLElBQUksT0FBTyxJQUFJLE9BQU8sT0FBTyxPQUFPLE9BQU8sR0FBRyxNQUFNLFVBQVUsT0FBTyxFQUFFO0FBQUEsUUFDMUcsRUFBRSxPQUFPLEdBQUcsTUFBTSxnQkFBZ0IsSUFBSSxPQUFPLElBQUksT0FBTyxPQUFPLE9BQU8sT0FBTyxJQUFJLE1BQU0sVUFBVSxPQUFPLEVBQUU7QUFBQSxNQUM1RztBQUFBLE1BQ0EsT0FBTztBQUFBLFFBQ0wsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLEtBQU0sT0FBTyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUN6RCxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUN6RCxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLE1BQzlDO0FBQUEsTUFDQSxVQUFVO0FBQUEsUUFDUixFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxPQUFPLE9BQU8sS0FBSztBQUFBLFFBQzFJLEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLEtBQUs7QUFBQSxRQUM1RSxFQUFFLE9BQU8sR0FBRyxVQUFVLFFBQVEsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxLQUFLO0FBQUEsUUFDMUUsRUFBRSxPQUFPLEdBQUcsVUFBVSxRQUFRLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUN2RixFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxPQUFPLE9BQU8sS0FBSztBQUFBLFFBQ2xILEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLEdBQUcsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDakgsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sS0FBSztBQUFBLFFBQzVFLEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLEdBQUcsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLE9BQU8sT0FBTyxLQUFLO0FBQUEsUUFDbEgsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksS0FBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sT0FBTyxPQUFPLEtBQUs7QUFBQSxNQUNwSDtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixVQUFVO0FBQUEsTUFDVixZQUFZO0FBQUEsTUFDWixjQUFjO0FBQUEsTUFDZCxlQUFlO0FBQUEsTUFDZixvQkFBb0I7QUFBQSxNQUNwQixVQUNFO0FBQUEsTUFDRixZQUFZO0FBQUEsTUFDWixXQUFXO0FBQUEsTUFDWCxPQUFPO0FBQUEsTUFDUCxPQUFPO0FBQUEsTUFDUCxRQUFRO0FBQUEsTUFDUixRQUFRO0FBQUEsTUFDUixPQUFPO0FBQUEsTUFDUCxRQUFRO0FBQUEsTUFDUixhQUFhO0FBQUEsTUFDYixjQUFjO0FBQUEsTUFDZCxjQUFjO0FBQUEsTUFDZCxTQUFTO0FBQUEsTUFDVCxlQUFlO0FBQUEsTUFDZixnQkFBZ0I7QUFBQSxNQUNoQixjQUFjO0FBQUEsTUFDZCxlQUFlO0FBQUEsTUFDZixvQkFBb0I7QUFBQSxNQUNwQixVQUFVO0FBQUEsTUFDVixXQUFXO0FBQUEsTUFDWCxrQkFBa0I7QUFBQSxNQUNsQixpQkFBaUI7QUFBQSxNQUNqQixpQkFBaUI7QUFBQSxNQUNqQixPQUFPO0FBQUEsUUFDTCxFQUFFLE9BQU8sR0FBRyxNQUFNLGdCQUFnQixJQUFJLE9BQU8sSUFBSSxPQUFPLE9BQU8sT0FBTyxPQUFPLEtBQUssTUFBTSxVQUFVLE9BQU8sRUFBRTtBQUFBLFFBQzNHLEVBQUUsT0FBTyxHQUFHLE1BQU0sY0FBYyxJQUFJLE9BQU8sSUFBSSxPQUFPLE9BQU8sT0FBTyxPQUFPLElBQUksTUFBTSxVQUFVLE9BQU8sR0FBRyxZQUFZLEtBQUs7QUFBQSxRQUMxSCxFQUFFLE9BQU8sR0FBRyxNQUFNLGdCQUFnQixJQUFJLE9BQU8sSUFBSSxPQUFPLE9BQU8sT0FBTyxPQUFPLElBQUksTUFBTSxVQUFVLE9BQU8sRUFBRTtBQUFBLFFBQzFHLEVBQUUsT0FBTyxHQUFHLE1BQU0saUJBQWlCLElBQUksT0FBTyxJQUFJLE9BQU8sT0FBTyxPQUFPLE9BQU8sS0FBSyxNQUFNLFVBQVUsT0FBTyxHQUFHLFlBQVksS0FBSztBQUFBLFFBQzlILEVBQUUsT0FBTyxHQUFHLE1BQU0saUJBQWlCLElBQUksT0FBTyxJQUFJLE9BQU8sT0FBTyxPQUFPLE9BQU8sSUFBSSxNQUFNLFVBQVUsT0FBTyxFQUFFO0FBQUEsTUFDN0c7QUFBQSxNQUNBLE9BQU87QUFBQSxRQUNMLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxLQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sSUFBSTtBQUFBLFFBQzNDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUssT0FBTyxLQUFLO0FBQUEsUUFDeEQsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUN6RCxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxNQUM5QztBQUFBLE1BQ0EsVUFBVTtBQUFBLFFBQ1IsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLElBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sT0FBTyxPQUFPLEtBQUs7QUFBQSxRQUMxSSxFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxLQUFLO0FBQUEsUUFDNUUsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sT0FBTyxPQUFPLElBQUk7QUFBQSxRQUNqSCxFQUFFLE9BQU8sR0FBRyxVQUFVLFFBQVEsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksSUFBSyxDQUFDLEdBQUcsT0FBTyxLQUFLO0FBQUEsUUFDMUUsRUFBRSxPQUFPLEdBQUcsVUFBVSxRQUFRLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUN2RixFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxLQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxPQUFPLE9BQU8sS0FBSztBQUFBLFFBQ2xILEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLEdBQUcsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLE1BQU0sT0FBTyxJQUFJO0FBQUEsUUFDaEgsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sS0FBSyxPQUFPLEtBQUs7QUFBQSxRQUN4RixFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxPQUFPLE9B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QUEsVUFBRyxDQUFDLEdBQUcsSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLEdBQUcsSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFDOUMsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQ3BDLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUNqRCxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsUUFDdEM7QUFBQSxRQUNBLFVBQVU7QUFBQTtBQUFBLFVBQ1IsQ0FBQyxHQUFHLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxHQUFHLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQ2xDLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUNwQyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFDcEMsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFFBQ3RDO0FBQUEsUUFDQSxXQUFXLGdCQUFnQixDQUFDLElBQUksSUFBSSxJQUFJLEVBQUUsQ0FBQztBQUFBLFFBQzNDLFFBQVEsWUFBWSxDQUFDLENBQUMsSUFBSSxJQUFJLEVBQUUsR0FBRyxDQUFDLElBQUksSUFBSSxFQUFFLEdBQUcsQ0FBQyxJQUFJLElBQUksRUFBRSxHQUFHLENBQUMsSUFBSSxJQUFJLEVBQUUsQ0FBQyxDQUFDO0FBQUEsUUFDNUUsVUFBVSxRQUFRLENBQUMsQ0FBQyxJQUFJLElBQUksSUFBSSxFQUFFLEdBQUcsQ0FBQyxJQUFJLElBQUksSUFBSSxFQUFFLEdBQUcsQ0FBQyxJQUFJLElBQUksSUFBSSxFQUFFLEdBQUcsQ0FBQyxJQUFJLElBQUksSUFBSSxFQUFFLENBQUMsQ0FBQztBQUFBLFFBQzFGLFFBQVEsU0FBUyxDQUFDLElBQUksSUFBSSxJQUFJLEVBQUUsQ0FBQztBQUFBLFFBQ2pDLGNBQWM7QUFBQTtBQUFBLFVBQ1osQ0FBQyxHQUFHLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxHQUFHLElBQUksQ0FBQztBQUFBLFVBQ3JCLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUN2QixDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFDdkIsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFFBQ3pCO0FBQUEsUUFDQSxPQUFPO0FBQUE7QUFBQSxVQUNMLENBQUMsR0FBRyxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsR0FBRyxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsR0FBRyxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUMzRCxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFDOUQsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQzlELENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxRQUNoRTtBQUFBLFFBQ0EsUUFBUSxRQUFRLENBQUMsQ0FBQyxJQUFJLEVBQUUsR0FBRyxDQUFDLElBQUksRUFBRSxHQUFHLENBQUMsSUFBSSxFQUFFLEdBQUcsQ0FBQyxJQUFJLEVBQUUsQ0FBQyxDQUFDO0FBQUEsUUFDeEQsUUFBUSxRQUFRLENBQUMsQ0FBQyxJQUFJLElBQUksSUFBSSxFQUFFLEdBQUcsQ0FBQyxJQUFJLElBQUksSUFBSSxFQUFFLEdBQUcsQ0FBQyxJQUFJLElBQUksSUFBSSxFQUFFLEdBQUcsQ0FBQyxJQUFJLElBQUksSUFBSSxFQUFFLENBQUMsQ0FBQztBQUFBLE1BQzFGO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLEtBQUs7QUFBQSxNQUNMLGFBQWE7QUFBQSxNQUNiLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQTtBQUFBLE1BRVYsT0FBTztBQUFBLFFBQ0wsYUFBYTtBQUFBLFVBQ1gsQ0FBQyxHQUFHLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxHQUFHLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxHQUFHLElBQUksQ0FBQztBQUFBLFVBQ2pDLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUNwQyxDQUFDLElBQUksS0FBSyxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFDckMsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFFBQ3RDO0FBQUEsUUFDQSxVQUFVO0FBQUEsVUFDUixDQUFDLEdBQUcsSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLEdBQUcsSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFDbEMsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQ3BDLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxLQUFLLENBQUM7QUFBQSxVQUNyQyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsUUFDdEM7QUFBQSxRQUNBLFdBQVc7QUFBQSxVQUNULENBQUMsR0FBRyxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsR0FBRyxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsR0FBRyxJQUFJLENBQUM7QUFBQSxVQUNqQyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFDcEMsQ0FBQyxJQUFJLEtBQUssQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQ3JDLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxRQUN0QztBQUFBLFFBQ0EsUUFBUSxZQUFZLENBQUMsQ0FBQyxJQUFJLElBQUksRUFBRSxHQUFHLENBQUMsSUFBSSxJQUFJLEVBQUUsR0FBRyxDQUFDLEtBQUssSUFBSSxFQUFFLEdBQUcsQ0FBQyxJQUFJLElBQUksRUFBRSxDQUFDLEdBQUcsRUFBRTtBQUFBLFFBQ2pGLFVBQVUsUUFBUSxDQUFDLENBQUMsSUFBSSxJQUFJLElBQUksRUFBRSxHQUFHLENBQUMsSUFBSSxJQUFJLElBQUksRUFBRSxHQUFHLENBQUMsS0FBSyxJQUFJLElBQUksR0FBRyxHQUFHLENBQUMsSUFBSSxJQUFJLElBQUksRUFBRSxDQUFDLEdBQUcsRUFBRTtBQUFBLFFBQ2hHLFFBQVE7QUFBQSxVQUNOLENBQUMsR0FBRyxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsR0FBRyxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsR0FBRyxJQUFJLENBQUM7QUFBQSxVQUNqQyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFDcEMsQ0FBQyxJQUFJLEtBQUssQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQ3JDLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxRQUN0QztBQUFBLFFBQ0EsY0FBYztBQUFBLFVBQ1osQ0FBQyxHQUFHLElBQUksRUFBRTtBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksRUFBRTtBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksRUFBRTtBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksRUFBRTtBQUFBLFFBQ3REO0FBQUEsUUFDQSxPQUFPO0FBQUEsVUFDTCxDQUFDLEdBQUcsSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLEdBQUcsSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLEdBQUcsSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLEdBQUcsSUFBSSxDQUFDO0FBQUEsVUFDN0MsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQ2pELENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxLQUFLLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUNsRCxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsUUFDbkQ7QUFBQSxRQUNBLFFBQVEsUUFBUSxDQUFDLENBQUMsSUFBSSxFQUFFLEdBQUcsQ0FBQyxJQUFJLEVBQUUsR0FBRyxDQUFDLElBQUksR0FBRyxHQUFHLENBQUMsSUFBSSxFQUFFLENBQUMsR0FBRyxFQUFFO0FBQUEsUUFDN0QsUUFBUSxRQUFRLENBQUMsQ0FBQyxJQUFJLElBQUksRUFBRSxHQUFHLENBQUMsSUFBSSxJQUFJLEVBQUUsR0FBRyxDQUFDLElBQUksS0FBSyxFQUFFLEdBQUcsQ0FBQyxJQUFJLElBQUksRUFBRSxDQUFDLEdBQUcsRUFBRTtBQUFBLE1BQy9FO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLEtBQUs7QUFBQSxNQUNMLGFBQWE7QUFBQSxNQUNiLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQTtBQUFBLE1BRVYsT0FBTztBQUFBLFFBQ0wsYUFBYTtBQUFBLFVBQ1gsQ0FBQyxHQUFHLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxHQUFHLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxHQUFHLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxHQUFHLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQzFELENBQUMsSUFBSSxLQUFLLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUNyQyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFDOUQsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFFBQ3RDO0FBQUEsUUFDQSxVQUFVO0FBQUEsVUFDUixDQUFDLEdBQUcsSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLEdBQUcsSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLEdBQUcsSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksS0FBSyxDQUFDO0FBQUEsVUFDL0MsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLEtBQUssQ0FBQztBQUFBLFVBQ3JDLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUNqRCxDQUFDLElBQUksSUFBSSxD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QUssR0FBRyxHQUFHLENBQUMsSUFBSSxLQUFLLElBQUksRUFBRSxHQUFHLENBQUMsS0FBSyxJQUFJLEtBQUssR0FBRyxHQUFHLENBQUMsS0FBSyxJQUFJLElBQUksR0FBRyxDQUFDLENBQUM7QUFBQSxRQUNuRyxRQUFRLFNBQVMsQ0FBQyxLQUFLLElBQUksS0FBSyxHQUFHLENBQUM7QUFBQSxRQUNwQyxjQUFjO0FBQUEsVUFDWixDQUFDLEdBQUcsS0FBSyxFQUFFO0FBQUEsVUFDWCxDQUFDLElBQUksSUFBSSxFQUFFO0FBQUEsVUFDWCxDQUFDLElBQUksS0FBSyxFQUFFO0FBQUEsVUFDWixDQUFDLElBQUksS0FBSyxFQUFFO0FBQUEsUUFDZDtBQUFBLFFBQ0EsT0FBTztBQUFBLFVBQ0wsQ0FBQyxHQUFHLEtBQUssQ0FBQztBQUFBLFVBQUcsQ0FBQyxHQUFHLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLEtBQUssQ0FBQztBQUFBLFVBQ3BDLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxLQUFLLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUNyQyxDQUFDLElBQUksS0FBSyxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksS0FBSyxDQUFDO0FBQUEsVUFDdEMsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLEtBQUssQ0FBQztBQUFBLFFBQ3ZDO0FBQUEsUUFDQSxRQUFRLFFBQVEsQ0FBQyxDQUFDLElBQUksR0FBRyxHQUFHLENBQUMsS0FBSyxFQUFFLEdBQUcsQ0FBQyxJQUFJLEdBQUcsR0FBRyxDQUFDLElBQUksRUFBRSxDQUFDLENBQUM7QUFBQSxRQUMzRCxRQUFRLFFBQVEsQ0FBQyxDQUFDLEtBQUssS0FBSyxFQUFFLEdBQUcsQ0FBQyxJQUFJLElBQUksR0FBRyxHQUFHLENBQUMsS0FBSyxLQUFLLEVBQUUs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QUFHLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxHQUFHLEtBQUssQ0FBQztBQUFBLFVBQUcsQ0FBQyxHQUFHLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxHQUFHLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQzNELENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxLQUFLLEdBQUcsQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQ2xFLENBQUMsSUFBSSxLQUFLLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxLQUFLLENBQUM7QUFBQSxVQUNoRSxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsUUFDaEU7QUFBQSxRQUNBLFFBQVEsUUFBUSxDQUFDLENBQUMsS0FBSyxFQUFFLEdBQUcsQ0FBQyxJQUFJLEVBQUUsR0FBRyxDQUFDLEtBQUssRUFBRSxHQUFHLENBQUMsSUFBSSxFQUFFLENBQUMsQ0FBQztBQUFBLFFBQzFELFFBQVEsUUFBUSxDQUFDLENBQUMsSUFBSSxJQUFJLEdBQUcsR0FBRyxDQUFDLElBQUksSUFBSSxLQUFLLENBQUMsR0FBRyxDQUFDLEtBQUssSUFBSSxFQUFFLEdBQUcsQ0FBQyxJQUFJLElBQUksRUFBRSxDQUFDLENBQUM7QUFBQSxNQUNoRjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRU8sV0FBUyxhQUFhLElBQTBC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QkFBSSxDQUFDLFVBQVUsV0FBVyxlQUFlLFdBQVcsYUFBYTtBQUMvRCxzQkFBUSxLQUFLLEVBQUUsVUFBVSxRQUFRLE9BQU8sSUFBSSxPQUFPLEtBQUssQ0FBQztBQUFBLFlBQzNEO0FBQUEsVUFDRjtBQUNBLGNBQUksZUFBZSxlQUFBQSxRQUFPLFlBQVksYUFBYSxNQUFNLFFBQVEsSUFBSSxJQUFJLEdBQUc7QUFDMUUsaUJBQUssSUFBSSxNQUFNLFFBQVE7QUFBQSxVQUN6QjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQ0EsaUJBQVcsS0FBSyxRQUFRO0FBQ3RCLGFBQUssRUFBRSxVQUFVLFFBQVEsQ0FBQyxHQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsTUFDMUM7QUFDQSxhQUFPO0FBQUEsUUFDTCxJQUFJLFFBQVEsV0FBVztBQUFBLFFBQ3ZCLGNBQWMsT0FBTyxJQUFJLENBQUMsTUFBTSxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQzNDO0FBQUEsUUFDQTtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFDQSxpQkFBaUI7QUFDZixZQUFNLGNBQWMsV0FBVyxNQUFNLFNBQVMsYUFBYTtBQUMzRCxVQUFJLHVCQUF1QixlQUFlLFlBQVksTUFBTSxTQUFTLEdBQUc7QUFDdEUsZUFBTyxZQUFZLGlCQUFpQjtBQUFBLE1BQ3RDO0FBQ0EsYUFBTztBQUFBLElBQ1Q7QUFBQSxFQUNGO0FBRUEsWUFBVSxlQUFlOyIsCiAgIm5hbWVzIjogWyJpbXBvcnRfcGhhc2VyIiwgImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIlBoYXNlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJjYXJkVyIsICJjYXJkSCIsICJpbXBvcnRfcGhhc2VyIiwgImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIlBoYXNlciIsICJQaGFzZXIiXQp9Cg==
