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

  // ../tmp/pf-build-phaser-shim-J34FVj/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-J34FVj/phaser-global-shim.cjs"(exports, module) {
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
        { frame: 0, name: "Knit Mitten", nx: 0.125, ny: 0.445, scale: 0.056, angle: -28, tint: 14218239, alpha: 0.9, behindProp: true },
        { frame: 1, name: "Snowglobe", nx: 0.625, ny: 0.505, scale: 0.054, angle: 8, tint: 14742270, alpha: 0.9 },
        { frame: 2, name: "Pink Skate", nx: 0.335, ny: 0.785, scale: 0.056, angle: -22, tint: 14870768, alpha: 0.9 },
        { frame: 3, name: "Cocoa Mug", nx: 0.805, ny: 0.655, scale: 0.053, angle: 12, tint: 15857145, alpha: 0.9, behindProp: true },
        { frame: 4, name: "Ice Compass", nx: 0.745, ny: 0.245, scale: 0.053, angle: 34, tint: 13630206, alpha: 0.88 }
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
        { frame: 0, name: "Syrup Jar", nx: 0.265, ny: 0.695, scale: 0.053, angle: -16, tint: 16701354, alpha: 0.9, behindProp: true },
        { frame: 1, name: "Plaid Beanie", nx: 0.145, ny: 0.235, scale: 0.055, angle: 18, tint: 16698058, alpha: 0.89 },
        { frame: 2, name: "Canoe Paddle", nx: 0.465, ny: 0.485, scale: 0.064, angle: 46, tint: 16639626, alpha: 0.9 },
        { frame: 3, name: "Pancakes", nx: 0.365, ny: 0.395, scale: 0.052, angle: -6, tint: 16772565, alpha: 0.9 },
        { frame: 4, name: "Acorn Bell", nx: 0.815, ny: 0.715, scale: 0.052, angle: 22, tint: 16701354, alpha: 0.9, behindProp: true }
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
        { frame: 0, name: "Bagpipes", nx: 0.085, ny: 0.735, scale: 0.058, angle: -20, tint: 15324671, alpha: 0.9, behindProp: true },
        { frame: 1, name: "Heather Bouquet", nx: 0.265, ny: 0.605, scale: 0.056, angle: 24, tint: 14538494, alpha: 0.9 },
        { frame: 2, name: "Shortbread Tin", nx: 0.705, ny: 0.495, scale: 0.052, angle: -10, tint: 16708551, alpha: 0.9, behindProp: true },
        { frame: 3, name: "Spyglass", nx: 0.275, ny: 0.395, scale: 0.056, angle: 34, tint: 14742270, alpha: 0.9 },
        { frame: 4, name: "Loch Brooch", nx: 0.875, ny: 0.795, scale: 0.051, angle: -15, tint: 13433841, alpha: 0.89 }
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
        { frame: 0, name: "Conch Horn", nx: 0.415, ny: 0.495, scale: 0.055, angle: -26, tint: 16502760, alpha: 0.9 },
        { frame: 1, name: "Star Bottle", nx: 0.145, ny: 0.435, scale: 0.053, angle: 14, tint: 13630206, alpha: 0.9 },
        { frame: 2, name: "Trident Pin", nx: 0.795, ny: 0.565, scale: 0.058, angle: -32, tint: 10875900, alpha: 0.9, behindProp: true },
        { frame: 3, name: "Pearl Mirror", nx: 0.455, ny: 0.835, scale: 0.054, angle: 12, tint: 14742270, alpha: 0.9 },
        { frame: 4, name: "Seahorse Charm", nx: 0.915, ny: 0.685, scale: 0.055, angle: 18, tint: 10090212, alpha: 0.89, behindProp: true }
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
        { frame: 0, name: "Panpipes", nx: 0.215, ny: 0.715, scale: 0.055, angle: -22, tint: 16639626, alpha: 0.9, behindProp: true },
        { frame: 1, name: "Rainbow Pouch", nx: 0.585, ny: 0.245, scale: 0.053, angle: 14, tint: 16707722, alpha: 0.9 },
        { frame: 2, name: "Sun Medallion", nx: 0.835, ny: 0.255, scale: 0.052, angle: 0, tint: 16710083, alpha: 0.9 },
        { frame: 3, name: "Alpaca Toy", nx: 0.48, ny: 0.6, scale: 0.055, angle: -8, tint: 15531211, alpha: 0.92, behindProp: true },
        { frame: 4, name: "Condor Quill", nx: 0.775, ny: 0.815, scale: 0.058, angle: 36, tint: 13761253, alpha: 0.9 }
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
        { frame: 0, name: "Mosaic Lamp", nx: 0.695, ny: 0.625, scale: 0.055, angle: 0, tint: 16708551, alpha: 0.9 },
        { frame: 1, name: "Balloon Charm", nx: 0.485, ny: 0.145, scale: 0.051, angle: -10, tint: 15984895, alpha: 0.88 },
        { frame: 2, name: "Tulip Tea Glass", nx: 0.295, ny: 0.815, scale: 0.051, angle: 8, tint: 16772565, alpha: 0.9, behindProp: true },
        { frame: 3, name: "Amethyst Geode", nx: 0.105, ny: 0.185, scale: 0.057, angle: -16, tint: 14202110, alpha: 0.88 },
        { frame: 4, name: "Azure Charm", nx: 0.885, ny: 0.525, scale: 0.049, angle: 18, tint: 14538494, alpha: 0.9 }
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
        { frame: 0, name: "Firefly Lantern", nx: 0.455, ny: 0.435, scale: 0.053, angle: -8, tint: 16708551, alpha: 0.9 },
        { frame: 1, name: "Brass Compass", nx: 0.525, ny: 0.825, scale: 0.052, angle: 24, tint: 14285213, alpha: 0.92, behindProp: true },
        { frame: 2, name: "Pinecone Mug", nx: 0.435, ny: 0.675, scale: 0.051, angle: -10, tint: 16701354, alpha: 0.9 },
        { frame: 3, name: "Ranger Canteen", nx: 0.185, ny: 0.725, scale: 0.054, angle: 16, tint: 13761253, alpha: 0.9, behindProp: true },
        { frame: 4, name: "Amber Pendant", nx: 0.695, ny: 0.315, scale: 0.051, angle: -18, tint: 16707722, alpha: 0.89 }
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
        { frame: 0, name: "Blossom Fan", nx: 0.765, ny: 0.705, scale: 0.055, angle: -24, tint: 16574451, alpha: 0.9 },
        { frame: 1, name: "Bamboo Teapot", nx: 0.315, ny: 0.685, scale: 0.051, angle: 8, tint: 14742270, alpha: 0.9, behindProp: true },
        { frame: 2, name: "Silk Lantern", nx: 0.575, ny: 0.285, scale: 0.054, angle: 0, tint: 16698058, alpha: 0.9 },
        { frame: 3, name: "Jade Medallion", nx: 0.265, ny: 0.345, scale: 0.051, angle: 16, tint: 11006928, alpha: 0.89 },
        { frame: 4, name: "Ink Brush Set", nx: 0.625, ny: 0.855, scale: 0.055, angle: -18, tint: 14870768, alpha: 0.9, behindProp: true }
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
        { frame: 0, name: "Beaded Drum", nx: 0.245, ny: 0.695, scale: 0.055, angle: -14, tint: 16639626, alpha: 0.9, behindProp: true },
        { frame: 1, name: "Sun Basket", nx: 0.725, ny: 0.775, scale: 0.053, angle: 12, tint: 16707722, alpha: 0.9, behindProp: true },
        { frame: 2, name: "Hibiscus Comb", nx: 0.515, ny: 0.325, scale: 0.053, angle: -22, tint: 16698835, alpha: 0.9 },
        { frame: 3, name: "Painted Gourd", nx: 0.775, ny: 0.315, scale: 0.053, angle: 8, tint: 16772565, alpha: 0.9 },
        { frame: 4, name: "Wing Hairpin", nx: 0.875, ny: 0.565, scale: 0.051, angle: 28, tint: 16708551, alpha: 0.9 }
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
        { frame: 0, name: "Orchid Bloom", nx: 0.135, ny: 0.765, scale: 0.056, angle: -14, tint: 16109822, alpha: 0.9 },
        { frame: 1, name: "Morpho Jar", nx: 0.625, ny: 0.685, scale: 0.053, angle: 10, tint: 13630206, alpha: 0.9, behindProp: true },
        { frame: 2, name: "Toucan Plume", nx: 0.485, ny: 0.225, scale: 0.056, angle: 34, tint: 14285213, alpha: 0.9 },
        { frame: 3, name: "Bamboo Maraca", nx: 0.285, ny: 0.555, scale: 0.055, angle: -28, tint: 16639626, alpha: 0.9, behindProp: true },
        { frame: 4, name: "Starfruit Gem", nx: 0.885, ny: 0.795, scale: 0.053, angle: 16, tint: 14285213, alpha: 0.9 }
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
    spawnHiddenItems() {
      for (const def of this.city.items) {
        const shadow = this.add.ellipse(0, 0, 22, 8, 1973067, 0.14).setDepth(def.behindProp ? 8 : 10);
        const sprite = this.add.image(0, 0, this.city.itemsSheetKey, def.frame).setDepth(def.behindProp ? 9 : 11).setAngle(def.angle ?? 0).setFlipX(Boolean(def.flipX)).setAlpha(def.alpha ?? 0.9);
        if (def.tint !== void 0) {
          sprite.setTint(def.tint);
        }
        sprite.setInteractive({ useHandCursor: true });
        sprite.on("pointerdown", (pointer) => {
          this.handleCitySceneClick(pointer.x, pointer.y, def.name);
        });
        this.sceneItems.push({ def, sprite, shadow, found: false });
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
      const cardW = portrait ? Math.max(106, Math.floor((this.sidebarRect.w - 40) / 5)) : this.sidebarRect.w - 24;
      const cardH = portrait ? Math.max(66, this.sidebarRect.h - 46) : 64;
      for (const card of this.sidebarCards) {
        const isFound = this.foundSet.has(card.def.name);
        const isActive = this.activeItemName === card.def.name;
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
          card.statusText.setText("SEARCHING...");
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
      const baseItemScale = import_phaser5.default.Math.Clamp(this.imgBounds.w / 950, 0.48, 1.05);
      for (const entry of this.sceneItems) {
        if (entry.found) continue;
        const px = this.imgBounds.x + entry.def.nx * this.imgBounds.w;
        const py = this.imgBounds.y + entry.def.ny * this.imgBounds.h;
        const sc = (entry.def.scale ?? 0.054) * baseItemScale;
        entry.sprite.setPosition(px, py).setScale(sc);
        entry.shadow.setPosition(px, py + entry.sprite.displayHeight * 0.34);
        entry.shadow.setDisplaySize(Math.max(14, entry.sprite.displayWidth * 0.68), 7);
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
      const gBoost = this.city.guardianScaleBoost ?? 1;
      if (portrait) {
        this.guardianMini.setPosition(this.sidebarRect.x + 36, this.sidebarRect.y + 24).setScale(0.095 * gBoost);
        this.sidebarPromptText.setPosition(this.sidebarRect.x + this.sidebarRect.w / 2 + 16, this.sidebarRect.y + 22).setFontSize("14px");
        const cardW = Math.max(106, Math.floor((this.sidebarRect.w - 40) / 5));
        const cardH = Math.max(66, this.sidebarRect.h - 52);
        const startX = this.sidebarRect.x + 12 + cardW / 2;
        const cardY = this.sidebarRect.y + 44 + cardH / 2;
        this.sidebarCards.forEach((card, idx) => {
          card.container.setPosition(startX + idx * (cardW + 4), cardY);
          card.container.setSize(cardW, cardH);
          card.icon.setPosition(0, -10).setScale(Math.min(0.115, (cardH - 22) / 512));
          card.nameText.setPosition(0, cardH * 0.25).setOrigin(0.5).setFontSize("11px");
          card.statusText.setPosition(0, cardH * 0.4).setOrigin(0.5).setFontSize("10px");
        });
      } else {
        const cx = this.sidebarRect.x + this.sidebarRect.w / 2;
        this.guardianMini.setPosition(cx, this.sidebarRect.y + 52).setScale(0.175 * gBoost);
        this.sidebarPromptText.setPosition(cx, this.sidebarRect.y + 114).setFontSize("16px");
        const cardW = this.sidebarRect.w - 24;
        const availH = Math.max(240, this.sidebarRect.h - 142);
        const stepY = Math.min(76, availH / 5);
        const firstY = this.sidebarRect.y + 142 + stepY / 2;
        this.sidebarCards.forEach((card, idx) => {
          card.container.setPosition(cx, firstY + idx * stepY);
          card.container.setSize(cardW, 64);
          card.icon.setPosition(-cardW / 2 + 34, -4).setScale(0.145);
          card.nameText.setPosition(-cardW / 2 + 72, -10).setOrigin(0, 0.5).setFontSize("15px");
          card.statusText.setPosition(-cardW / 2 + 72, 12).setOrigin(0, 0.5).setFontSize("12px");
        });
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
    }
  };
  gameStore.syncWindowGame();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUozNEZWai9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uL3NyYy9kYXRhL2NpdGllcy50cyIsICIuLi9zcmMvcGxhdGZvcm0udHMiLCAiLi4vc3JjL2dhbWVTdGF0ZS50cyIsICIuLi9zcmMvc2NlbmVzL0Jvb3RTY2VuZS50cyIsICIuLi9zcmMvZGF0YS9jaG9pclNvbmdzLnRzIiwgIi4uL3NyYy9hdWRpby50cyIsICIuLi9zcmMvdWkva2F3YWlpVWkudHMiLCAiLi4vc3JjL3NjZW5lcy9DaG9pclNjZW5lLnRzIiwgIi4uL3NyYy9zY2VuZXMvR2F0ZXNTY2VuZS50cyIsICIuLi9zcmMvc2NlbmVzL1NlYXJjaFNjZW5lLnRzIiwgIi4uL3NyYy9zY2VuZXMvV29ybGRNYXBTY2VuZS50cyIsICIuLi9zcmMvdWkvU2NyYXBib29rTW9kYWwudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgQ0lUSUVTIH0gZnJvbSAnLi9kYXRhL2NpdGllcyc7XG5pbXBvcnQgeyBnYW1lU3RvcmUgfSBmcm9tICcuL2dhbWVTdGF0ZSc7XG5pbXBvcnQgeyBCb290U2NlbmUgfSBmcm9tICcuL3NjZW5lcy9Cb290U2NlbmUnO1xuaW1wb3J0IHsgQ2hvaXJTY2VuZSB9IGZyb20gJy4vc2NlbmVzL0Nob2lyU2NlbmUnO1xuaW1wb3J0IHsgR2F0ZXNTY2VuZSB9IGZyb20gJy4vc2NlbmVzL0dhdGVzU2NlbmUnO1xuaW1wb3J0IHsgU2VhcmNoU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9TZWFyY2hTY2VuZSc7XG5pbXBvcnQgeyBXb3JsZE1hcFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvV29ybGRNYXBTY2VuZSc7XG5cbmNvbnN0IGNvbmZpZzogUGhhc2VyLlR5cGVzLkNvcmUuR2FtZUNvbmZpZyA9IHtcbiAgdHlwZTogUGhhc2VyLkFVVE8sXG4gIHBhcmVudDogJ2dhbWUtY29udGFpbmVyJyxcbiAgYmFja2dyb3VuZENvbG9yOiAnIzg5ZTZlYicsXG4gIHNjYWxlOiB7XG4gICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGggfHwgMTI4MCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCB8fCA3MjAsXG4gIH0sXG4gIHJlbmRlcjoge1xuICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgcm91bmRQaXhlbHM6IGZhbHNlLFxuICB9LFxuICBzY2VuZTogW0Jvb3RTY2VuZSwgV29ybGRNYXBTY2VuZSwgU2VhcmNoU2NlbmUsIEdhdGVzU2NlbmUsIENob2lyU2NlbmVdLFxufTtcblxuY29uc3QgcGhhc2VyR2FtZSA9IG5ldyBQaGFzZXIuR2FtZShjb25maWcpO1xuXG4vLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIHNhZmVseVxucGhhc2VyR2FtZS5ldmVudHMub25jZSgncmVhZHknLCAoKSA9PiB7XG4gIGNvbnN0IGNhbnZhcyA9IHBoYXNlckdhbWUuY2FudmFzO1xuICBpZiAoY2FudmFzKSB7XG4gICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIH0pO1xuICB9XG59KTtcblxubGV0IGxhc3RTaW1UaW1lID0gcGVyZm9ybWFuY2Uubm93KCk7XG5cbndpbmRvdy5nYW1lID0ge1xuICBzdGF0ZToge1xuICAgIHNjcmVlbjogJ3RpdGxlJyxcbiAgICBzY2VuZU5hbWU6ICdCb290U2NlbmUnLFxuICAgIHNjb3JlOiAwLFxuICAgIGNvbGxlY3RlZEtleXM6IFtdLFxuICAgIHVubG9ja2VkUGhvdG9zOiBbXSxcbiAgICBzY3JhcGJvb2tPcGVuOiBmYWxzZSxcbiAgICBjdXJyZW50Q2l0eUlkOiBudWxsLFxuICAgIGN1cnJlbnRMb2NhdGlvbklkOiAnbG9uZ19pc2xhbmQnLFxuICAgIHVubG9ja2VkTGVnZW5kczogZmFsc2UsXG4gICAgZ2F0ZXNPcGVuZWQ6IGZhbHNlLFxuICAgIGFjdGl2ZVNlYXJjaEl0ZW06IG51bGwsXG4gICAgZm91bmRJdGVtczogW10sXG4gICAgcGVuYWx0eUFjdGl2ZTogZmFsc2UsXG4gICAgaW5zZXJ0ZWRMb2NrczogW10sXG4gICAgYWN0aXZlU29uZ0lkOiBudWxsLFxuICAgIGFjdGl2ZUd1YXJkaWFuczogQ0lUSUVTLm1hcCgoYykgPT4gYy5pZCksXG4gIH0sXG4gIHNpbShzZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAqIDYwKSk7XG4gICAgY29uc3QgZHQgPSAoc2Vjb25kcyAqIDEwMDApIC8gc3RlcHM7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICBsYXN0U2ltVGltZSA9IE1hdGgubWF4KHBlcmZvcm1hbmNlLm5vdygpLCBsYXN0U2ltVGltZSArIGR0KTtcbiAgICAgIHBoYXNlckdhbWUuc3RlcChsYXN0U2ltVGltZSwgZHQpO1xuICAgIH1cbiAgfSxcbiAgcGF1c2UoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBzIG9mIHBoYXNlckdhbWUuc2NlbmUuZ2V0U2NlbmVzKHRydWUpKSB7XG4gICAgICBzLnNjZW5lLnBhdXNlKCk7XG4gICAgfVxuICB9LFxuICByZXN1bWUoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBzIG9mIHBoYXNlckdhbWUuc2NlbmUuZ2V0U2NlbmVzKGZhbHNlKSkge1xuICAgICAgaWYgKHMuc2NlbmUuaXNQYXVzZWQoKSkge1xuICAgICAgICBzLnNjZW5lLnJlc3VtZSgpO1xuICAgICAgfVxuICAgIH1cbiAgfSxcbiAgdW5sb2NrQWxsS2V5c0RlYnVnKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgYyBvZiBDSVRJRVMpIHtcbiAgICAgIGdhbWVTdG9yZS5hZGRLZXkoYy5pZCk7XG4gICAgfVxuICAgIGNvbnN0IG1hcFNjZW5lID0gcGhhc2VyR2FtZS5zY2VuZS5nZXRTY2VuZSgnV29ybGRNYXBTY2VuZScpO1xuICAgIGlmIChtYXBTY2VuZSAmJiBtYXBTY2VuZS5zY2VuZS5pc0FjdGl2ZSgpKSB7XG4gICAgICBtYXBTY2VuZS5zY2VuZS5yZXN0YXJ0KCk7XG4gICAgfVxuICB9LFxuICBzdGFydFNjZW5lRGVidWcoc2NlbmVLZXk6IHN0cmluZywgZGF0YT86IHVua25vd24pOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHMgb2YgcGhhc2VyR2FtZS5zY2VuZS5nZXRTY2VuZXModHJ1ZSkpIHtcbiAgICAgIGlmIChzLnNjZW5lLmtleSAhPT0gc2NlbmVLZXkpIHtcbiAgICAgICAgcGhhc2VyR2FtZS5zY2VuZS5zdG9wKHMuc2NlbmUua2V5KTtcbiAgICAgIH1cbiAgICB9XG4gICAgcGhhc2VyR2FtZS5zY2VuZS5zdGFydChzY2VuZUtleSwgZGF0YSBhcyBvYmplY3QgfCB1bmRlZmluZWQpO1xuICB9LFxuICBnZXRUZXh0dXJlSGVhbHRoRGVidWcoKSB7XG4gICAgY29uc3QgYWN0aXZlID0gcGhhc2VyR2FtZS5zY2VuZS5nZXRTY2VuZXModHJ1ZSk7XG4gICAgY29uc3QgbWlzc2luZzogQXJyYXk8eyBzY2VuZUtleTogc3RyaW5nOyB0ZXhLZXk/OiBzdHJpbmc7IGZyYW1lPzogc3RyaW5nIHwgbnVtYmVyIH0+ID0gW107XG4gICAgbGV0IGltYWdlQ291bnQgPSAwO1xuICAgIGNvbnN0IHdhbGsgPSAobGlzdDogUGhhc2VyLkdhbWVPYmplY3RzLkdhbWVPYmplY3RbXSwgc2NlbmVLZXk6IHN0cmluZykgPT4ge1xuICAgICAgZm9yIChjb25zdCBvYmogb2YgbGlzdCkge1xuICAgICAgICBpZiAoIW9iaikgY29udGludWU7XG4gICAgICAgIGlmIChvYmogaW5zdGFuY2VvZiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2UgfHwgb2JqIGluc3RhbmNlb2YgUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZSkge1xuICAgICAgICAgIGltYWdlQ291bnQrKztcbiAgICAgICAgICBjb25zdCB0ZXhLZXkgPSBvYmoudGV4dHVyZT8ua2V5O1xuICAgICAgICAgIGlmICghdGV4S2V5IHx8IHRleEtleSA9PT0gJ19fTUlTU0lORycgfHwgdGV4S2V5ID09PSAnX19ERUZBVUxUJykge1xuICAgICAgICAgICAgbWlzc2luZy5wdXNoKHsgc2NlbmVLZXksIHRleEtleSwgZnJhbWU6IG9iai5mcmFtZT8ubmFtZSB9KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG9iaiBpbnN0YW5jZW9mIFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXIgJiYgQXJyYXkuaXNBcnJheShvYmoubGlzdCkpIHtcbiAgICAgICAgICB3YWxrKG9iai5saXN0LCBzY2VuZUtleSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9O1xuICAgIGZvciAoY29uc3QgcyBvZiBhY3RpdmUpIHtcbiAgICAgIHdhbGsocy5jaGlsZHJlbj8ubGlzdCA/PyBbXSwgcy5zY2VuZS5rZXkpO1xuICAgIH1cbiAgICByZXR1cm4ge1xuICAgICAgb2s6IG1pc3NpbmcubGVuZ3RoID09PSAwLFxuICAgICAgYWN0aXZlU2NlbmVzOiBhY3RpdmUubWFwKChzKSA9PiBzLnNjZW5lLmtleSksXG4gICAgICBpbWFnZUNvdW50LFxuICAgICAgbWlzc2luZyxcbiAgICB9O1xuICB9LFxufTtcblxuZ2FtZVN0b3JlLnN5bmNXaW5kb3dHYW1lKCk7XG4iLCAiaW1wb3J0IHsgQ2l0eURlZiB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IFNUQVJUX0xPQ0FUSU9OID0ge1xuICBpZDogJ2xvbmdfaXNsYW5kJyxcbiAgbmFtZTogJ0xvbmcgSXNsYW5kLCBOWScsXG4gIG54OiAwLjI4NixcbiAgbnk6IDAuMzc1LFxufTtcblxuZXhwb3J0IGNvbnN0IENJVFlfT0ZfTEVHRU5EUyA9IHtcbiAgaWQ6ICdjaXR5X29mX2xlZ2VuZHMnLFxuICBuYW1lOiAnVGhlIENpdHkgb2YgTGVnZW5kcycsXG4gIHJlZ2lvbk5hbWU6ICdIaW1hbGF5YW4gTW91bnRhaW5zJyxcbiAgbng6IDAuNzg1LFxuICBueTogMC40NzIsXG59O1xuXG5leHBvcnQgY29uc3QgQ0lUSUVTOiBDaXR5RGVmW10gPSBbXG4gIHtcbiAgICBpZDogJ2dyZWVubGFuZCcsXG4gICAgY2l0eU5hbWU6ICdGcm9zdHNwaXJlIEhhdmVuJyxcbiAgICByZWdpb25OYW1lOiAnR3JlZW5sYW5kJyxcbiAgICBndWFyZGlhbk5hbWU6ICdZdWtpIFlldGknLFxuICAgIGd1YXJkaWFuVGl0bGU6ICdTbm93IFlldGkgJiBGcm9zdCBHaWFudCBHdWFyZGlhbicsXG4gICAgZ3VhcmRpYW5TY2FsZUJvb3N0OiAwLjk2LFxuICAgIGdyZWV0aW5nOlxuICAgICAgXCJCcnJyLWlsbGlhbnQgdG8gbWVldCB5b3UsIEVsbGllISBXZWxjb21lIHRvIEZyb3N0c3BpcmUgSGF2ZW4hIEZpdmUgd2ludGVyIHRyZWFzdXJlcyBnb3QgdHVja2VkIGF3YXkgaW4gb3VyIGJ1c3RsaW5nIHNub3d5IG1hcmtldC4gUGljayBhbiBpdGVtIG9uIHRoZSByaWdodCBhbmQgc2VhcmNoIGNsb3NlbHkhXCIsXG4gICAgdGhlbWVDb2xvcjogMHg3NGQ4ZmYsXG4gICAgYWNjZW50SGV4OiAnIzM4YmRmOCcsXG4gICAgbWFwTng6IDAuMzgyLFxuICAgIG1hcE55OiAwLjE0OCxcbiAgICBsb2NrTng6IDAuNDIyLFxuICAgIGxvY2tOeTogMC4yNTUsXG4gICAgYmdLZXk6ICdiZ19ncmVlbmxhbmQnLFxuICAgIGJnUGF0aDogJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9jaXR5X2dyZWVubGFuZC5wbmcnLFxuICAgIGd1YXJkaWFuS2V5OiAnZ3VhcmRpYW5fZ3JlZW5sYW5kJyxcbiAgICBndWFyZGlhblBhdGg6ICdhc3NldHMvc3ByaXRlcy9ndWFyZGlhbl9ncmVlbmxhbmQucG5nJyxcbiAgICBrZXlTcHJpdGVLZXk6ICdrZXlfZ3JlZW5sYW5kJyxcbiAgICBrZXlQYXRoOiAnYXNzZXRzL3Nwcml0ZXMva2V5X2dyZWVubGFuZC5wbmcnLFxuICAgIGl0ZW1zU2hlZXRLZXk6ICdpdGVtc19ncmVlbmxhbmQnLFxuICAgIGl0ZW1zU2hlZXRQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvaXRlbXNfZ3JlZW5sYW5kXzR4Mi5wbmcnLFxuICAgIHRvd25TaGVldEtleTogJ3Rvd25fZ3JlZW5sYW5kJyxcbiAgICB0b3duU2hlZXRQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvdG93bl9ncmVlbmxhbmRfNHgyLnBuZycsXG4gICAgdG93blNoZWV0RnJhbWVTaXplOiA1MTIsXG4gICAgcGhvdG9LZXk6ICdwaG90b19ncmVlbmxhbmQnLFxuICAgIHBob3RvUGF0aDogJ2Fzc2V0cy9zY3JhcGJvb2svcGhvdG9fZ3JlZW5sYW5kLmpwZycsXG4gICAgc2NyYXBib29rQ2FwdGlvbjogXCJDb2NvYSAmIHNub3dmbGFrZSBnaWdnbGVzIHdpdGggWXVraSBZZXRpIVwiLFxuICAgIHNjcmFwYm9va01lbW9yeTogXCJTaGFyZWQgd2FybSBtdWdzIG9mIGNvY29hIGFuZCB3YXRjaGVkIHRoZSBhdXJvcmEgcmliYm9ucyBkYW5jZSBvdmVyIEZyb3N0c3BpcmUgSGF2ZW4gd2l0aCBZdWtpIFlldGkhXCIsXG4gICAgaW5zdHJ1bWVudExhYmVsOiAnSWNlIEJlbGxzJyxcbiAgICBpdGVtczogW1xuICAgICAgeyBmcmFtZTogMCwgbmFtZTogJ0tuaXQgTWl0dGVuJywgbng6IDAuMTI1LCBueTogMC40NDUsIHNjYWxlOiAwLjA1NiwgYW5nbGU6IC0yOCwgdGludDogMHhkOGYzZmYsIGFscGhhOiAwLjksIGJlaGluZFByb3A6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDEsIG5hbWU6ICdTbm93Z2xvYmUnLCBueDogMC42MjUsIG55OiAwLjUwNSwgc2NhbGU6IDAuMDU0LCBhbmdsZTogOCwgdGludDogMHhlMGYyZmUsIGFscGhhOiAwLjkgfSxcbiAgICAgIHsgZnJhbWU6IDIsIG5hbWU6ICdQaW5rIFNrYXRlJywgbng6IDAuMzM1LCBueTogMC43ODUsIHNjYWxlOiAwLjA1NiwgYW5nbGU6IC0yMiwgdGludDogMHhlMmU4ZjAsIGFscGhhOiAwLjkgfSxcbiAgICAgIHsgZnJhbWU6IDMsIG5hbWU6ICdDb2NvYSBNdWcnLCBueDogMC44MDUsIG55OiAwLjY1NSwgc2NhbGU6IDAuMDUzLCBhbmdsZTogMTIsIHRpbnQ6IDB4ZjFmNWY5LCBhbHBoYTogMC45LCBiZWhpbmRQcm9wOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiA0LCBuYW1lOiAnSWNlIENvbXBhc3MnLCBueDogMC43NDUsIG55OiAwLjI0NSwgc2NhbGU6IDAuMDUzLCBhbmdsZTogMzQsIHRpbnQ6IDB4Y2ZmYWZlLCBhbHBoYTogMC44OCB9LFxuICAgIF0sXG4gICAgcHJvcHM6IFtcbiAgICAgIHsgZnJhbWU6IDQsIG54OiAwLjE5LCBueTogMC42OCwgc2NhbGU6IDEuMDUgfSxcbiAgICAgIHsgZnJhbWU6IDUsIG54OiAwLjgzLCBueTogMC42OCwgc2NhbGU6IDAuODUgfSxcbiAgICAgIHsgZnJhbWU6IDYsIG54OiAwLjEwLCBueTogMC40OCwgc2NhbGU6IDEuMCB9LFxuICAgICAgeyBmcmFtZTogNywgbng6IDAuNzgsIG55OiAwLjg0LCBzY2FsZTogMS4wLCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogNCwgbng6IDAuNDcsIG55OiAwLjQ5LCBzY2FsZTogMC45MiwgZmxpcFg6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDUsIG54OiAwLjI2LCBueTogMC41NCwgc2NhbGU6IDAuOCB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuOTMsIG55OiAwLjczLCBzY2FsZTogMS4wNSB9LFxuICAgICAgeyBmcmFtZTogNywgbng6IDAuMTUsIG55OiAwLjg2LCBzY2FsZTogMC45NSB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuNjUsIG55OiAwLjYyLCBzY2FsZTogMC43NCB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuNTcsIG55OiAwLjM2LCBzY2FsZTogMC43NiB9LFxuICAgIF0sXG4gICAgY2l0aXplbnM6IFtcbiAgICAgIHsgZnJhbWU6IDAsIGJlaGF2aW9yOiAndmVuZG9yJywgcGF0aDogW3sgbng6IDAuMjEsIG55OiAwLjcxIH1dLCBzY2FsZTogMC45MiB9LFxuICAgICAgeyBmcmFtZTogMSwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC4yNCwgbnk6IDAuODIgfSwgeyBueDogMC40Miwgbnk6IDAuNzQgfSwgeyBueDogMC42MCwgbnk6IDAuODAgfV0sIHNwZWVkOiAwLjAzNiwgc2NhbGU6IDAuOTUgfSxcbiAgICAgIHsgZnJhbWU6IDIsIGJlaGF2aW9yOiAnY2hhdCcsIHBhdGg6IFt7IG54OiAwLjY5LCBueTogMC42MiB9XSwgc2NhbGU6IDAuODgsIGZsaXBYOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiAzLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjM3LCBueTogMC41NSB9LCB7IG54OiAwLjU0LCBueTogMC40OSB9LCB7IG54OiAwLjQ1LCBueTogMC42MCB9XSwgc3BlZWQ6IDAuMDMyLCBzY2FsZTogMC44MiB9LFxuICAgICAgeyBmcmFtZTogMCwgYmVoYXZpb3I6ICdjaGF0JywgcGF0aDogW3sgbng6IDAuNzMsIG55OiAwLjYyIH1dLCBzY2FsZTogMC44OCB9LFxuICAgICAgeyBmcmFtZTogMSwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC4xNiwgbnk6IDAuNTYgfSwgeyBueDogMC4zMSwgbnk6IDAuNjEgfV0sIHNwZWVkOiAwLjAyOCwgc2NhbGU6IDAuODUgfSxcbiAgICAgIHsgZnJhbWU6IDIsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuNzIsIG55OiAwLjc3IH0sIHsgbng6IDAuODgsIG55OiAwLjc5IH1dLCBzcGVlZDogMC4wMywgc2NhbGU6IDAuOTUgfSxcbiAgICAgIHsgZnJhbWU6IDMsIGJlaGF2aW9yOiAndmVuZG9yJywgcGF0aDogW3sgbng6IDAuNTMsIG55OiAwLjc1IH1dLCBzY2FsZTogMC45LCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogMSwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC41NCwgbnk6IDAuMzggfSwgeyBueDogMC43MCwgbnk6IDAuMzggfV0sIHNwZWVkOiAwLjAyNiwgc2NhbGU6IDAuNzIgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjYW5hZGEnLFxuICAgIGNpdHlOYW1lOiAnTWFwbGVsZWFmIEhvbGxvdycsXG4gICAgcmVnaW9uTmFtZTogJ0NhbmFkYScsXG4gICAgZ3VhcmRpYW5OYW1lOiAnQnJhbWJsZWhvcm4nLFxuICAgIGd1YXJkaWFuVGl0bGU6ICdBbnRsZXJlZCBGb3Jlc3QgU3Bpcml0JyxcbiAgICBndWFyZGlhblNjYWxlQm9vc3Q6IDAuOTgsXG4gICAgZ3JlZXRpbmc6XG4gICAgICBcIlN3ZWV0IGF1dHVtbiBncmVldGluZ3MsIEVsbGllISBXZWxjb21lIHRvIE1hcGxlbGVhZiBIb2xsb3chIEZpdmUgd29vZGxhbmQgdHJlYXN1cmVzIHR1bWJsZWQgaW50byBvdXIgYnVzdGxpbmcgdHJlZWhvdXNlIHZpbGxhZ2UuIFBpY2sgYW4gaXRlbSBvbiB0aGUgcmlnaHQgYW5kIGxvb2sgY2FyZWZ1bGx5IVwiLFxuICAgIHRoZW1lQ29sb3I6IDB4ZmY4YTRjLFxuICAgIGFjY2VudEhleDogJyNmYjkyM2MnLFxuICAgIG1hcE54OiAwLjIyOCxcbiAgICBtYXBOeTogMC4yNDUsXG4gICAgbG9ja054OiAwLjQyMixcbiAgICBsb2NrTnk6IDAuMzY1LFxuICAgIGJnS2V5OiAnYmdfY2FuYWRhJyxcbiAgICBiZ1BhdGg6ICdhc3NldHMvYmFja2dyb3VuZHMvY2l0eV9jYW5hZGEucG5nJyxcbiAgICBndWFyZGlhbktleTogJ2d1YXJkaWFuX2NhbmFkYScsXG4gICAgZ3VhcmRpYW5QYXRoOiAnYXNzZXRzL3Nwcml0ZXMvZ3VhcmRpYW5fY2FuYWRhLnBuZycsXG4gICAga2V5U3ByaXRlS2V5OiAna2V5X2NhbmFkYScsXG4gICAga2V5UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2tleV9jYW5hZGEucG5nJyxcbiAgICBpdGVtc1NoZWV0S2V5OiAnaXRlbXNfY2FuYWRhJyxcbiAgICBpdGVtc1NoZWV0UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2l0ZW1zX2NhbmFkYV80eDIucG5nJyxcbiAgICB0b3duU2hlZXRLZXk6ICd0b3duX2NhbmFkYScsXG4gICAgdG93blNoZWV0UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL3Rvd25fY2FuYWRhXzR4Mi5wbmcnLFxuICAgIHRvd25TaGVldEZyYW1lU2l6ZTogNTEyLFxuICAgIHBob3RvS2V5OiAncGhvdG9fY2FuYWRhJyxcbiAgICBwaG90b1BhdGg6ICdhc3NldHMvc2NyYXBib29rL3Bob3RvX2NhbmFkYS5qcGcnLFxuICAgIHNjcmFwYm9va0NhcHRpb246IFwiTWFwbGUgbGVhZiBoaWdoLWZpdmVzIHdpdGggQnJhbWJsZWhvcm4hXCIsXG4gICAgc2NyYXBib29rTWVtb3J5OiBcIk1hZGUgZ29sZGVuIG1hcGxlIHBhbmNha2VzIGFuZCBleHBsb3JlZCBjb3p5IGF1dHVtbiB0cmVlaG91c2VzIHdpdGggc3dlZXQgQnJhbWJsZWhvcm4gaW4gTWFwbGVsZWFmIEhvbGxvdyFcIixcbiAgICBpbnN0cnVtZW50TGFiZWw6ICdNYXBsZSBNYXJpbWJhJyxcbiAgICBpdGVtczogW1xuICAgICAgeyBmcmFtZTogMCwgbmFtZTogJ1N5cnVwIEphcicsIG54OiAwLjI2NSwgbnk6IDAuNjk1LCBzY2FsZTogMC4wNTMsIGFuZ2xlOiAtMTYsIHRpbnQ6IDB4ZmVkN2FhLCBhbHBoYTogMC45LCBiZWhpbmRQcm9wOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiAxLCBuYW1lOiAnUGxhaWQgQmVhbmllJywgbng6IDAuMTQ1LCBueTogMC4yMzUsIHNjYWxlOiAwLjA1NSwgYW5nbGU6IDE4LCB0aW50OiAweGZlY2FjYSwgYWxwaGE6IDAuODkgfSxcbiAgICAgIHsgZnJhbWU6IDIsIG5hbWU6ICdDYW5vZSBQYWRkbGUnLCBueDogMC40NjUsIG55OiAwLjQ4NSwgc2NhbGU6IDAuMDY0LCBhbmdsZTogNDYsIHRpbnQ6IDB4ZmRlNjhhLCBhbHBoYTogMC45IH0sXG4gICAgICB7IGZyYW1lOiAzLCBuYW1lOiAnUGFuY2FrZXMnLCBueDogMC4zNjUsIG55OiAwLjM5NSwgc2NhbGU6IDAuMDUyLCBhbmdsZTogLTYsIHRpbnQ6IDB4ZmZlZGQ1LCBhbHBoYTogMC45IH0sXG4gICAgICB7IGZyYW1lOiA0LCBuYW1lOiAnQWNvcm4gQmVsbCcsIG54OiAwLjgxNSwgbnk6IDAuNzE1LCBzY2FsZTogMC4wNTIsIGFuZ2xlOiAyMiwgdGludDogMHhmZWQ3YWEsIGFscGhhOiAwLjksIGJlaGluZFByb3A6IHRydWUgfSxcbiAgICBdLFxuICAgIHByb3BzOiBbXG4gICAgICB7IGZyYW1lOiA0LCBueDogMC4xNCwgbnk6IDAuNzYsIHNjYWxlOiAxLjAgfSxcbiAgICAgIHsgZnJhbWU6IDUsIG54OiAwLjI4LCBueTogMC43Miwgc2NhbGU6IDAuODggfSxcbiAgICAgIHsgZnJhbWU6IDYsIG54OiAwLjg0LCBueTogMC43NCwgc2NhbGU6IDAuOTUgfSxcbiAgICAgIHsgZnJhbWU6IDcsIG54OiAwLjU2LCBueTogMC44Niwgc2NhbGU6IDAuOTUgfSxcbiAgICAgIHsgZnJhbWU6IDQsIG54OiAwLjYyLCBueTogMC43Miwgc2NhbGU6IDAuODgsIGZsaXBYOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiA1LCBueDogMC40Mywgbnk6IDAuODEsIHNjYWxlOiAwLjkyIH0sXG4gICAgICB7IGZyYW1lOiA2LCBueDogMC4xMCwgbnk6IDAuNTcsIHNjYWxlOiAwLjkgfSxcbiAgICAgIHsgZnJhbWU6IDcsIG54OiAwLjkyLCBueTogMC42MSwgc2NhbGU6IDAuODgsIGZsaXBYOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiA1LCBueDogMC43NCwgbnk6IDAuODQsIHNjYWxlOiAwLjk0LCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuMzUsIG55OiAwLjUyLCBzY2FsZTogMC43NSB9LFxuICAgIF0sXG4gICAgY2l0aXplbnM6IFtcbiAgICAgIHsgZnJhbWU6IDAsIGJlaGF2aW9yOiAndmVuZG9yJywgcGF0aDogW3sgbng6IDAuMTcsIG55OiAwLjc5IH1dLCBzY2FsZTogMC45MiB9LFxuICAgICAgeyBmcmFtZTogMSwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC4yMiwgbnk6IDAuODYgfSwgeyBueDogMC40OCwgbnk6IDAuNzcgfSwgeyBueDogMC42OCwgbnk6IDAuODQgfV0sIHNwZWVkOiAwLjAzNiwgc2NhbGU6IDAuOTYgfSxcbiAgICAgIHsgZnJhbWU6IDIsIGJlaGF2aW9yOiAnY2hhdCcsIHBhdGg6IFt7IG54OiAwLjM4LCBueTogMC42NCB9XSwgc2NhbGU6IDAuODggfSxcbiAgICAgIHsgZnJhbWU6IDMsIGJlaGF2aW9yOiAnY2hhdCcsIHBhdGg6IFt7IG54OiAwLjQyLCBueTogMC42NSB9XSwgc2NhbGU6IDAuODUsIGZsaXBYOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiAwLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjU2LCBueTogMC42NiB9LCB7IG54OiAwLjc1LCBueTogMC42OCB9XSwgc3BlZWQ6IDAuMDMxLCBzY2FsZTogMC44OCB9LFxuICAgICAgeyBmcmFtZTogMSwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC4yNCwgbnk6IDAuNDQgfSwgeyBueDogMC40Miwgbnk6IDAuNDIgfV0sIHNwZWVkOiAwLjAyOCwgc2NhbGU6IDAuNzYgfSxcbiAgICAgIHsgZnJhbWU6IDIsIGJlaGF2aW9yOiAndmVuZG9yJywgcGF0aDogW3sgbng6IDAuNjksIG55OiAwLjY0IH1dLCBzY2FsZTogMC44OCwgZmxpcFg6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDMsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuNzgsIG55OiAwLjg4IH0sIHsgbng6IDAuOTEsIG55OiAwLjgwIH1dLCBzcGVlZDogMC4wMzMsIHNjYWxlOiAwLjk1IH0sXG4gICAgICB7IGZyYW1lOiAyLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjU4LCBueTogMC4yOCB9LCB7IG54OiAwLjc3LCBueTogMC4yOSB9XSwgc3BlZWQ6IDAuMDI1LCBzY2FsZTogMC42OCB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3Njb3RsYW5kJyxcbiAgICBjaXR5TmFtZTogJ1N0YXJsb2NoIEJheScsXG4gICAgcmVnaW9uTmFtZTogJ1Njb3RsYW5kJyxcbiAgICBndWFyZGlhbk5hbWU6ICdMb2NoeScsXG4gICAgZ3VhcmRpYW5UaXRsZTogJ0xha2UgUGxlc2lvc2F1ciBHdWFyZGlhbicsXG4gICAgZ3VhcmRpYW5TY2FsZUJvb3N0OiAwLjk4LFxuICAgIGdyZWV0aW5nOlxuICAgICAgXCJIdWxsbywgRWxsaWUhIFNwbGFzaCByaWdodCBpbnRvIFN0YXJsb2NoIEJheSEgRml2ZSBoaWdobGFuZCBrZWVwc2FrZXMgaGlkIGFtaWRzdCBvdXIgYnVzeSBicmlkZ2VzIGFuZCB0YXJ0YW4gc3RhbGxzLiBQaWNrIG9uZSBvbiB0aGUgc2lkZSBhbmQga2VlcCBzaGFycCBleWVzIVwiLFxuICAgIHRoZW1lQ29sb3I6IDB4MzhkOWE5LFxuICAgIGFjY2VudEhleDogJyMyZGQ0YmYnLFxuICAgIG1hcE54OiAwLjQ5MixcbiAgICBtYXBOeTogMC4yODUsXG4gICAgbG9ja054OiAwLjQyMixcbiAgICBsb2NrTnk6IDAuNDc1LFxuICAgIGJnS2V5OiAnYmdfc2NvdGxhbmQnLFxuICAgIGJnUGF0aDogJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9jaXR5X3Njb3RsYW5kLnBuZycsXG4gICAgZ3VhcmRpYW5LZXk6ICdndWFyZGlhbl9zY290bGFuZCcsXG4gICAgZ3VhcmRpYW5QYXRoOiAnYXNzZXRzL3Nwcml0ZXMvZ3VhcmRpYW5fc2NvdGxhbmQucG5nJyxcbiAgICBrZXlTcHJpdGVLZXk6ICdrZXlfc2NvdGxhbmQnLFxuICAgIGtleVBhdGg6ICdhc3NldHMvc3ByaXRlcy9rZXlfc2NvdGxhbmQucG5nJyxcbiAgICBpdGVtc1NoZWV0S2V5OiAnaXRlbXNfc2NvdGxhbmQnLFxuICAgIGl0ZW1zU2hlZXRQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvaXRlbXNfc2NvdGxhbmRfNHgyLnBuZycsXG4gICAgdG93blNoZWV0S2V5OiAndG93bl9zY290bGFuZCcsXG4gICAgdG93blNoZWV0UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL3Rvd25fc2NvdGxhbmRfNHgyLnBuZycsXG4gICAgdG93blNoZWV0RnJhbWVTaXplOiAyNTYsXG4gICAgcGhvdG9LZXk6ICdwaG90b19zY290bGFuZCcsXG4gICAgcGhvdG9QYXRoOiAnYXNzZXRzL3NjcmFwYm9vay9waG90b19zY290bGFuZC5qcGcnLFxuICAgIHNjcmFwYm9va0NhcHRpb246IFwiU3VubnkgbG9jaHNpZGUgc2VsZmllIHdpdGggTG9jaHkhXCIsXG4gICAgc2NyYXBib29rTWVtb3J5OiBcIlNraW1tZWQgcGViYmxlcyBhY3Jvc3Mgc3BhcmtsaW5nIFN0YXJsb2NoIEJheSB3aGlsZSBMb2NoeSBjaGVlcmVkIHByb3VkbHkgaW4gaGlzIGZhdm9yaXRlIHRhcnRhbiBjYXAhXCIsXG4gICAgaW5zdHJ1bWVudExhYmVsOiAnTG9jaCBPY2FyaW5hJyxcbiAgICBpdGVtczogW1xuICAgICAgeyBmcmFtZTogMCwgbmFtZTogJ0JhZ3BpcGVzJywgbng6IDAuMDg1LCBueTogMC43MzUsIHNjYWxlOiAwLjA1OCwgYW5nbGU6IC0yMCwgdGludDogMHhlOWQ1ZmYsIGFscGhhOiAwLjksIGJlaGluZFByb3A6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDEsIG5hbWU6ICdIZWF0aGVyIEJvdXF1ZXQnLCBueDogMC4yNjUsIG55OiAwLjYwNSwgc2NhbGU6IDAuMDU2LCBhbmdsZTogMjQsIHRpbnQ6IDB4ZGRkNmZlLCBhbHBoYTogMC45IH0sXG4gICAgICB7IGZyYW1lOiAyLCBuYW1lOiAnU2hvcnRicmVhZCBUaW4nLCBueDogMC43MDUsIG55OiAwLjQ5NSwgc2NhbGU6IDAuMDUyLCBhbmdsZTogLTEwLCB0aW50OiAweGZlZjNjNywgYWxwaGE6IDAuOSwgYmVoaW5kUHJvcDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogMywgbmFtZTogJ1NweWdsYXNzJywgbng6IDAuMjc1LCBueTogMC4zOTUsIHNjYWxlOiAwLjA1NiwgYW5nbGU6IDM0LCB0aW50OiAweGUwZjJmZSwgYWxwaGE6IDAuOSB9LFxuICAgICAgeyBmcmFtZTogNCwgbmFtZTogJ0xvY2ggQnJvb2NoJywgbng6IDAuODc1LCBueTogMC43OTUsIHNjYWxlOiAwLjA1MSwgYW5nbGU6IC0xNSwgdGludDogMHhjY2ZiZjEsIGFscGhhOiAwLjg5IH0sXG4gICAgXSxcbiAgICBwcm9wczogW1xuICAgICAgeyBmcmFtZTogNCwgbng6IDAuMzYsIG55OiAwLjc0LCBzY2FsZTogMS4wNSB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuMTEsIG55OiAwLjc3LCBzY2FsZTogMC45MiB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuNzIsIG55OiAwLjUyLCBzY2FsZTogMC44MiB9LFxuICAgICAgeyBmcmFtZTogNywgbng6IDAuNTMsIG55OiAwLjU1LCBzY2FsZTogMC44OCB9LFxuICAgICAgeyBmcmFtZTogNCwgbng6IDAuNzIsIG55OiAwLjcyLCBzY2FsZTogMC45NCwgZmxpcFg6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDUsIG54OiAwLjYxLCBueTogMC42NCwgc2NhbGU6IDAuODggfSxcbiAgICAgIHsgZnJhbWU6IDYsIG54OiAwLjIxLCBueTogMC44Niwgc2NhbGU6IDEuMCB9LFxuICAgICAgeyBmcmFtZTogNywgbng6IDAuOTEsIG55OiAwLjg1LCBzY2FsZTogMC45NCB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuNDYsIG55OiAwLjQ2LCBzY2FsZTogMC43NCB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuMTQsIG55OiAwLjU4LCBzY2FsZTogMC44NiwgZmxpcFg6IHRydWUgfSxcbiAgICBdLFxuICAgIGNpdGl6ZW5zOiBbXG4gICAgICB7IGZyYW1lOiAwLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjI1LCBueTogMC40MSB9LCB7IG54OiAwLjM2LCBueTogMC41MCB9LCB7IG54OiAwLjQ4LCBueTogMC41OCB9XSwgc3BlZWQ6IDAuMDM2LCBzY2FsZTogMC44NCB9LFxuICAgICAgeyBmcmFtZTogMSwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC4zMiwgbnk6IDAuNzkgfSwgeyBueDogMC41Niwgbnk6IDAuNjkgfSwgeyBueDogMC43Niwgbnk6IDAuNzUgfV0sIHNwZWVkOiAwLjA0LCBzY2FsZTogMC45NCB9LFxuICAgICAgeyBmcmFtZTogMiwgYmVoYXZpb3I6ICd2ZW5kb3InLCBwYXRoOiBbeyBueDogMC4zOSwgbnk6IDAuNzYgfV0sIHNjYWxlOiAwLjk1IH0sXG4gICAgICB7IGZyYW1lOiAzLCBiZWhhdmlvcjogJ2NoYXQnLCBwYXRoOiBbeyBueDogMC41NSwgbnk6IDAuNjMgfV0sIHNjYWxlOiAwLjg4IH0sXG4gICAgICB7IGZyYW1lOiAwLCBiZWhhdmlvcjogJ2NoYXQnLCBwYXRoOiBbeyBueDogMC41OSwgbnk6IDAuNjMgfV0sIHNjYWxlOiAwLjg4LCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogMSwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC41NSwgbnk6IDAuNDcgfSwgeyBueDogMC42Nywgbnk6IDAuMzggfV0sIHNwZWVkOiAwLjAzLCBzY2FsZTogMC43NCB9LFxuICAgICAgeyBmcmFtZTogMiwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC43Mywgbnk6IDAuNjYgfSwgeyBueDogMC44OSwgbnk6IDAuNzMgfV0sIHNwZWVkOiAwLjAzNCwgc2NhbGU6IDAuOTIgfSxcbiAgICAgIHsgZnJhbWU6IDMsIGJlaGF2aW9yOiAndmVuZG9yJywgcGF0aDogW3sgbng6IDAuNjksIG55OiAwLjc0IH1dLCBzY2FsZTogMC45LCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogMiwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC4xNCwgbnk6IDAuNjggfSwgeyBueDogMC4yOSwgbnk6IDAuNzEgfV0sIHNwZWVkOiAwLjAyOCwgc2NhbGU6IDAuOSB9LFxuICAgICAgeyBmcmFtZTogMSwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC40Mywgbnk6IDAuNjQgfSwgeyBueDogMC40OCwgbnk6IDAuODYgfV0sIHNwZWVkOiAwLjAzMywgc2NhbGU6IDAuOTIgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdhdGxhbnRpcycsXG4gICAgY2l0eU5hbWU6ICdDb3JhbGlhIFNwaXJlJyxcbiAgICByZWdpb25OYW1lOiAnQXRsYW50aXMnLFxuICAgIGd1YXJkaWFuTmFtZTogJ01hcmluYScsXG4gICAgZ3VhcmRpYW5UaXRsZTogJ0NvcmFsIE1lcm1haWQgR3VhcmRpYW4nLFxuICAgIGd1YXJkaWFuU2NhbGVCb29zdDogMS4wLFxuICAgIGdyZWV0aW5nOlxuICAgICAgXCJCdWJibGUtaGVsbG8sIEVsbGllISBXZWxjb21lIGJlbmVhdGggdGhlIHdhdmVzIHRvIENvcmFsaWEgU3BpcmUhIEZpdmUgb2NlYW4gdHJlYXN1cmVzIGRyaWZ0ZWQgaW50byBvdXIgYnVzdGxpbmcgY29yYWwgYmF6YWFyLiBTZWxlY3QgYW4gaXRlbSBhbmQgc2VhcmNoIGV2ZXJ5IHJlZWYhXCIsXG4gICAgdGhlbWVDb2xvcjogMHhmZjdlYjYsXG4gICAgYWNjZW50SGV4OiAnI2Y0NzJiNicsXG4gICAgbWFwTng6IDAuMzc2LFxuICAgIG1hcE55OiAwLjQ4OCxcbiAgICBsb2NrTng6IDAuNDIyLFxuICAgIGxvY2tOeTogMC41ODUsXG4gICAgYmdLZXk6ICdiZ19hdGxhbnRpcycsXG4gICAgYmdQYXRoOiAnYXNzZXRzL2JhY2tncm91bmRzL2NpdHlfYXRsYW50aXMucG5nJyxcbiAgICBndWFyZGlhbktleTogJ2d1YXJkaWFuX2F0bGFudGlzJyxcbiAgICBndWFyZGlhblBhdGg6ICdhc3NldHMvc3ByaXRlcy9ndWFyZGlhbl9hdGxhbnRpcy5wbmcnLFxuICAgIGtleVNwcml0ZUtleTogJ2tleV9hdGxhbnRpcycsXG4gICAga2V5UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2tleV9hdGxhbnRpcy5wbmcnLFxuICAgIGl0ZW1zU2hlZXRLZXk6ICdpdGVtc19hdGxhbnRpcycsXG4gICAgaXRlbXNTaGVldFBhdGg6ICdhc3NldHMvc3ByaXRlcy9pdGVtc19hdGxhbnRpc180eDIucG5nJyxcbiAgICB0b3duU2hlZXRLZXk6ICd0b3duX2F0bGFudGlzJyxcbiAgICB0b3duU2hlZXRQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvdG93bl9hdGxhbnRpc180eDIucG5nJyxcbiAgICB0b3duU2hlZXRGcmFtZVNpemU6IDUxMixcbiAgICBwaG90b0tleTogJ3Bob3RvX2F0bGFudGlzJyxcbiAgICBwaG90b1BhdGg6ICdhc3NldHMvc2NyYXBib29rL3Bob3RvX2F0bGFudGlzLmpwZycsXG4gICAgc2NyYXBib29rQ2FwdGlvbjogXCJCdWJibGUtd2F2ZSBzbWlsZXMgd2l0aCBNYXJpbmEhXCIsXG4gICAgc2NyYXBib29rTWVtb3J5OiBcIlN3YW0gcGFzdCBnbG93aW5nIHBlYXJsIGFyY2hlcyBhbmQgZGFuY2VkIGFtb25nIHNoaW1tZXJpbmcgc2VhIGJ1YmJsZXMgYWxvbmdzaWRlIE1hcmluYSBpbiBDb3JhbGlhIFNwaXJlIVwiLFxuICAgIGluc3RydW1lbnRMYWJlbDogJ1BlYXJsIEhhcnAnLFxuICAgIGl0ZW1zOiBbXG4gICAgICB7IGZyYW1lOiAwLCBuYW1lOiAnQ29uY2ggSG9ybicsIG54OiAwLjQxNSwgbnk6IDAuNDk1LCBzY2FsZTogMC4wNTUsIGFuZ2xlOiAtMjYsIHRpbnQ6IDB4ZmJjZmU4LCBhbHBoYTogMC45IH0sXG4gICAgICB7IGZyYW1lOiAxLCBuYW1lOiAnU3RhciBCb3R0bGUnLCBueDogMC4xNDUsIG55OiAwLjQzNSwgc2NhbGU6IDAuMDUzLCBhbmdsZTogMTQsIHRpbnQ6IDB4Y2ZmYWZlLCBhbHBoYTogMC45IH0sXG4gICAgICB7IGZyYW1lOiAyLCBuYW1lOiAnVHJpZGVudCBQaW4nLCBueDogMC43OTUsIG55OiAwLjU2NSwgc2NhbGU6IDAuMDU4LCBhbmdsZTogLTMyLCB0aW50OiAweGE1ZjNmYywgYWxwaGE6IDAuOSwgYmVoaW5kUHJvcDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogMywgbmFtZTogJ1BlYXJsIE1pcnJvcicsIG54OiAwLjQ1NSwgbnk6IDAuODM1LCBzY2FsZTogMC4wNTQsIGFuZ2xlOiAxMiwgdGludDogMHhlMGYyZmUsIGFscGhhOiAwLjkgfSxcbiAgICAgIHsgZnJhbWU6IDQsIG5hbWU6ICdTZWFob3JzZSBDaGFybScsIG54OiAwLjkxNSwgbnk6IDAuNjg1LCBzY2FsZTogMC4wNTUsIGFuZ2xlOiAxOCwgdGludDogMHg5OWY2ZTQsIGFscGhhOiAwLjg5LCBiZWhpbmRQcm9wOiB0cnVlIH0sXG4gICAgXSxcbiAgICBwcm9wczogW1xuICAgICAgeyBmcmFtZTogNCwgbng6IDAuOTAsIG55OiAwLjczLCBzY2FsZTogMC45NiB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuNTIsIG55OiAwLjY0LCBzY2FsZTogMC45MiB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuODIsIG55OiAwLjU5LCBzY2FsZTogMC44NSB9LFxuICAgICAgeyBmcmFtZTogNywgbng6IDAuMTEsIG55OiAwLjc5LCBzY2FsZTogMS4wIH0sXG4gICAgICB7IGZyYW1lOiA0LCBueDogMC4yNSwgbnk6IDAuODUsIHNjYWxlOiAwLjk0LCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuNjYsIG55OiAwLjc4LCBzY2FsZTogMC45NiwgZmxpcFg6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDYsIG54OiAwLjMxLCBueTogMC42MSwgc2NhbGU6IDAuODQgfSxcbiAgICAgIHsgZnJhbWU6IDcsIG54OiAwLjc0LCBueTogMC40NCwgc2NhbGU6IDAuODIgfSxcbiAgICAgIHsgZnJhbWU6IDQsIG54OiAwLjU4LCBueTogMC40NSwgc2NhbGU6IDAuOCB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuMTgsIG55OiAwLjY2LCBzY2FsZTogMC44OCwgZmxpcFg6IHRydWUgfSxcbiAgICBdLFxuICAgIGNpdGl6ZW5zOiBbXG4gICAgICB7IGZyYW1lOiAwLCBiZWhhdmlvcjogJ3ZlbmRvcicsIHBhdGg6IFt7IG54OiAwLjU1LCBueTogMC42NiB9XSwgc2NhbGU6IDAuOSB9LFxuICAgICAgeyBmcmFtZTogMSwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC4zNCwgbnk6IDAuNjggfSwgeyBueDogMC41Mywgbnk6IDAuNTUgfSwgeyBueDogMC43Miwgbnk6IDAuNDkgfV0sIHNwZWVkOiAwLjAzNCwgc2NhbGU6IDAuODYgfSxcbiAgICAgIHsgZnJhbWU6IDIsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuNTIsIG55OiAwLjgxIH0sIHsgbng6IDAuNzQsIG55OiAwLjcxIH1dLCBzcGVlZDogMC4wMzUsIHNjYWxlOiAwLjk0IH0sXG4gICAgICB7IGZyYW1lOiAzLCBiZWhhdmlvcjogJ3ZlbmRvcicsIHBhdGg6IFt7IG54OiAwLjY0LCBueTogMC44MSB9XSwgc2NhbGU6IDAuOTQsIGZsaXBYOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiAwLCBiZWhhdmlvcjogJ2NoYXQnLCBwYXRoOiBbeyBueDogMC40MCwgbnk6IDAuNjAgfV0sIHNjYWxlOiAwLjg2IH0sXG4gICAgICB7IGZyYW1lOiAxLCBiZWhhdmlvcjogJ2NoYXQnLCBwYXRoOiBbeyBueDogMC40NCwgbnk6IDAuNjAgfV0sIHNjYWxlOiAwLjg0LCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogMiwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC4yMywgbnk6IDAuNzYgfSwgeyBueDogMC4zOCwgbnk6IDAuODYgfV0sIHNwZWVkOiAwLjAzMSwgc2NhbGU6IDAuOTUgfSxcbiAgICAgIHsgZnJhbWU6IDMsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuNzEsIG55OiAwLjM2IH0sIHsgbng6IDAuODYsIG55OiAwLjI0IH1dLCBzcGVlZDogMC4wMjgsIHNjYWxlOiAwLjcyIH0sXG4gICAgICB7IGZyYW1lOiAyLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjU4LCBueTogMC41MiB9LCB7IG54OiAwLjc0LCBueTogMC42MiB9XSwgc3BlZWQ6IDAuMDMsIHNjYWxlOiAwLjg2IH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnbWFjaHVwaWNjaHUnLFxuICAgIGNpdHlOYW1lOiAnU3VuZmVhdGhlciBUZXJyYWNlJyxcbiAgICByZWdpb25OYW1lOiAnTWFjaHUgUGljY2h1JyxcbiAgICBndWFyZGlhbk5hbWU6ICdJbnRpIENvbmRvcicsXG4gICAgZ3VhcmRpYW5UaXRsZTogJ0xlZ2VuZGFyeSBBbmRlYW4gQ29uZG9yJyxcbiAgICBndWFyZGlhblNjYWxlQm9vc3Q6IDAuOTQsXG4gICAgZ3JlZXRpbmc6XG4gICAgICBcIlNvYXIgaGlnaCwgRWxsaWUhIFdlbGNvbWUgdG8gU3VuZmVhdGhlciBUZXJyYWNlIGluIHRoZSBjbG91ZHMhIEZpdmUgcmFkaWFudCBtb3VudGFpbiByZWxpY3MgaGlkIGFtb25nIG91ciBidXN0bGluZyB0ZXJyYWNlcyBhbmQgc3VuIHRlbXBsZXMuIFBpY2sgYW4gaXRlbSBvbiB0aGUgcmlnaHQhXCIsXG4gICAgdGhlbWVDb2xvcjogMHhmYmJmMjQsXG4gICAgYWNjZW50SGV4OiAnI2Y1OWUwYicsXG4gICAgbWFwTng6IDAuMjY4LFxuICAgIG1hcE55OiAwLjY5NixcbiAgICBsb2NrTng6IDAuNDIyLFxuICAgIGxvY2tOeTogMC42OTUsXG4gICAgYmdLZXk6ICdiZ19tYWNodXBpY2NodScsXG4gICAgYmdQYXRoOiAnYXNzZXRzL2JhY2tncm91bmRzL2NpdHlfbWFjaHVwaWNjaHUucG5nJyxcbiAgICBndWFyZGlhbktleTogJ2d1YXJkaWFuX21hY2h1cGljY2h1JyxcbiAgICBndWFyZGlhblBhdGg6ICdhc3NldHMvc3ByaXRlcy9ndWFyZGlhbl9tYWNodXBpY2NodS5wbmcnLFxuICAgIGtleVNwcml0ZUtleTogJ2tleV9tYWNodXBpY2NodScsXG4gICAga2V5UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2tleV9tYWNodXBpY2NodS5wbmcnLFxuICAgIGl0ZW1zU2hlZXRLZXk6ICdpdGVtc19tYWNodXBpY2NodScsXG4gICAgaXRlbXNTaGVldFBhdGg6ICdhc3NldHMvc3ByaXRlcy9pdGVtc19tYWNodXBpY2NodV80eDIucG5nJyxcbiAgICB0b3duU2hlZXRLZXk6ICd0b3duX21hY2h1cGljY2h1JyxcbiAgICB0b3duU2hlZXRQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvdG93bl9tYWNodXBpY2NodV80eDIucG5nJyxcbiAgICB0b3duU2hlZXRGcmFtZVNpemU6IDI1NixcbiAgICBwaG90b0tleTogJ3Bob3RvX21hY2h1cGljY2h1JyxcbiAgICBwaG90b1BhdGg6ICdhc3NldHMvc2NyYXBib29rL3Bob3RvX21hY2h1cGljY2h1LmpwZycsXG4gICAgc2NyYXBib29rQ2FwdGlvbjogXCJDbG91ZC10b3AgY2hlZXJzIHdpdGggSW50aSBDb25kb3IhXCIsXG4gICAgc2NyYXBib29rTWVtb3J5OiBcIkxpc3RlbmVkIHRvIGdvbGRlbiBwYW5waXBlcyBlY2hvaW5nIGFib3ZlIHRoZSBtaXN0eSBtb3VudGFpbiB0ZXJyYWNlcyB3aXRoIHByb3VkIEludGkgQ29uZG9yIVwiLFxuICAgIGluc3RydW1lbnRMYWJlbDogJ1N1biBQYW5mbHV0ZScsXG4gICAgaXRlbXM6IFtcbiAgICAgIHsgZnJhbWU6IDAsIG5hbWU6ICdQYW5waXBlcycsIG54OiAwLjIxNSwgbnk6IDAuNzE1LCBzY2FsZTogMC4wNTUsIGFuZ2xlOiAtMjIsIHRpbnQ6IDB4ZmRlNjhhLCBhbHBoYTogMC45LCBiZWhpbmRQcm9wOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiAxLCBuYW1lOiAnUmFpbmJvdyBQb3VjaCcsIG54OiAwLjU4NSwgbnk6IDAuMjQ1LCBzY2FsZTogMC4wNTMsIGFuZ2xlOiAxNCwgdGludDogMHhmZWYwOGEsIGFscGhhOiAwLjkgfSxcbiAgICAgIHsgZnJhbWU6IDIsIG5hbWU6ICdTdW4gTWVkYWxsaW9uJywgbng6IDAuODM1LCBueTogMC4yNTUsIHNjYWxlOiAwLjA1MiwgYW5nbGU6IDAsIHRpbnQ6IDB4ZmVmOWMzLCBhbHBoYTogMC45IH0sXG4gICAgICB7IGZyYW1lOiAzLCBuYW1lOiAnQWxwYWNhIFRveScsIG54OiAwLjQ4LCBueTogMC42MCwgc2NhbGU6IDAuMDU1LCBhbmdsZTogLTgsIHRpbnQ6IDB4ZWNmY2NiLCBhbHBoYTogMC45MiwgYmVoaW5kUHJvcDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogNCwgbmFtZTogJ0NvbmRvciBRdWlsbCcsIG54OiAwLjc3NSwgbnk6IDAuODE1LCBzY2FsZTogMC4wNTgsIGFuZ2xlOiAzNiwgdGludDogMHhkMWZhZTUsIGFscGhhOiAwLjkgfSxcbiAgICBdLFxuICAgIHByb3BzOiBbXG4gICAgICB7IGZyYW1lOiA0LCBueDogMC40Nywgbnk6IDAuNzksIHNjYWxlOiAxLjAgfSxcbiAgICAgIHsgZnJhbWU6IDUsIG54OiAwLjIzLCBueTogMC43NCwgc2NhbGU6IDAuODggfSxcbiAgICAgIHsgZnJhbWU6IDYsIG54OiAwLjUyLCBueTogMC42Miwgc2NhbGU6IDAuODYgfSxcbiAgICAgIHsgZnJhbWU6IDcsIG54OiAwLjg4LCBueTogMC44Niwgc2NhbGU6IDAuOTggfSxcbiAgICAgIHsgZnJhbWU6IDQsIG54OiAwLjY4LCBueTogMC42Nywgc2NhbGU6IDAuOTIsIGZsaXBYOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiA1LCBueDogMC4zNiwgbnk6IDAuODYsIHNjYWxlOiAwLjk1IH0sXG4gICAgICB7IGZyYW1lOiA2LCBueDogMC4xNCwgbnk6IDAuODYsIHNjYWxlOiAwLjkyIH0sXG4gICAgICB7IGZyYW1lOiA3LCBueDogMC42Miwgbnk6IDAuNDMsIHNjYWxlOiAwLjgyIH0sXG4gICAgICB7IGZyYW1lOiA1LCBueDogMC43Niwgbnk6IDAuNDksIHNjYWxlOiAwLjg0LCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogNywgbng6IDAuMTAsIG55OiAwLjU2LCBzY2FsZTogMC44NCB9LFxuICAgIF0sXG4gICAgY2l0aXplbnM6IFtcbiAgICAgIHsgZnJhbWU6IDAsIGJlaGF2aW9yOiAndmVuZG9yJywgcGF0aDogW3sgbng6IDAuNTAsIG55OiAwLjgyIH1dLCBzY2FsZTogMC45NCB9LFxuICAgICAgeyBmcmFtZTogMSwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC4yOCwgbnk6IDAuODEgfSwgeyBueDogMC40NCwgbnk6IDAuNzIgfSwgeyBueDogMC42Miwgbnk6IDAuNzUgfV0sIHNwZWVkOiAwLjAzNCwgc2NhbGU6IDAuOTIgfSxcbiAgICAgIHsgZnJhbWU6IDIsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuNDgsIG55OiAwLjM4IH0sIHsgbng6IDAuNzAsIG55OiAwLjMxIH1dLCBzcGVlZDogMC4wNDQsIHNjYWxlOiAwLjc0IH0sXG4gICAgICB7IGZyYW1lOiAzLCBiZWhhdmlvcjogJ3ZlbmRvcicsIHBhdGg6IFt7IG54OiAwLjY1LCBueTogMC42OSB9XSwgc2NhbGU6IDAuOSwgZmxpcFg6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDAsIGJlaGF2aW9yOiAnY2hhdCcsIHBhdGg6IFt7IG54OiAwLjU0LCBueTogMC42NyB9XSwgc2NhbGU6IDAuODYgfSxcbiAgICAgIHsgZnJhbWU6IDEsIGJlaGF2aW9yOiAnY2hhdCcsIHBhdGg6IFt7IG54OiAwLjU4LCBueTogMC42NyB9XSwgc2NhbGU6IDAuODYsIGZsaXBYOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiAyLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjE0LCBueTogMC42NSB9LCB7IG54OiAwLjMxLCBueTogMC41OCB9XSwgc3BlZWQ6IDAuMDM4LCBzY2FsZTogMC44MiB9LFxuICAgICAgeyBmcmFtZTogMywgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC43Mywgbnk6IDAuNTQgfSwgeyBueDogMC44Nywgbnk6IDAuNjIgfV0sIHNwZWVkOiAwLjAyOSwgc2NhbGU6IDAuODUgfSxcbiAgICAgIHsgZnJhbWU6IDAsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuNjAsIG55OiAwLjg5IH0sIHsgbng6IDAuNzYsIG55OiAwLjg5IH1dLCBzcGVlZDogMC4wMzEsIHNjYWxlOiAwLjk2IH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAndHVya2V5JyxcbiAgICBjaXR5TmFtZTogJ1ByaXNtIENhdmVybicsXG4gICAgcmVnaW9uTmFtZTogJ1R1cmtleScsXG4gICAgZ3VhcmRpYW5OYW1lOiAnR2VtbXknLFxuICAgIGd1YXJkaWFuVGl0bGU6ICdMZWdlbmRhcnkgQ3J5c3RhbCBNb2xlJyxcbiAgICBndWFyZGlhblNjYWxlQm9vc3Q6IDEuMCxcbiAgICBncmVldGluZzpcbiAgICAgIFwiRGlnLWEtZGluZywgRWxsaWUhIFdlbGNvbWUgdG8gUHJpc20gQ2F2ZXJuIEJhemFhciEgRml2ZSBzcGFya2x5IGJhemFhciBjdXJpb3NpdGllcyBoaWQgYW1vbmcgb3VyIGxhbnRlcm5zLCBjYXJwZXRzLCBhbmQgY3J5c3RhbHMuIFNlbGVjdCBhbiBpdGVtIGFuZCBzZWFyY2ggY2xvc2VseSFcIixcbiAgICB0aGVtZUNvbG9yOiAweGMwODRmYyxcbiAgICBhY2NlbnRIZXg6ICcjYTg1NWY3JyxcbiAgICBtYXBOeDogMC41OTUsXG4gICAgbWFwTnk6IDAuNDE1LFxuICAgIGxvY2tOeDogMC41NzgsXG4gICAgbG9ja055OiAwLjI1NSxcbiAgICBiZ0tleTogJ2JnX3R1cmtleScsXG4gICAgYmdQYXRoOiAnYXNzZXRzL2JhY2tncm91bmRzL2NpdHlfdHVya2V5LnBuZycsXG4gICAgZ3VhcmRpYW5LZXk6ICdndWFyZGlhbl90dXJrZXknLFxuICAgIGd1YXJkaWFuUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2d1YXJkaWFuX3R1cmtleS5wbmcnLFxuICAgIGtleVNwcml0ZUtleTogJ2tleV90dXJrZXknLFxuICAgIGtleVBhdGg6ICdhc3NldHMvc3ByaXRlcy9rZXlfdHVya2V5LnBuZycsXG4gICAgaXRlbXNTaGVldEtleTogJ2l0ZW1zX3R1cmtleScsXG4gICAgaXRlbXNTaGVldFBhdGg6ICdhc3NldHMvc3ByaXRlcy9pdGVtc190dXJrZXlfNHgyLnBuZycsXG4gICAgdG93blNoZWV0S2V5OiAndG93bl90dXJrZXknLFxuICAgIHRvd25TaGVldFBhdGg6ICdhc3NldHMvc3ByaXRlcy90b3duX3R1cmtleV80eDIucG5nJyxcbiAgICB0b3duU2hlZXRGcmFtZVNpemU6IDUxMixcbiAgICBwaG90b0tleTogJ3Bob3RvX3R1cmtleScsXG4gICAgcGhvdG9QYXRoOiAnYXNzZXRzL3NjcmFwYm9vay9waG90b190dXJrZXkuanBnJyxcbiAgICBzY3JhcGJvb2tDYXB0aW9uOiBcIlNwYXJrbHkgY3J5c3RhbCBodW50IHdpdGggR2VtbXkhXCIsXG4gICAgc2NyYXBib29rTWVtb3J5OiBcIkFkbWlyZWQgZ2xvd2luZyBtb3NhaWMgbGFudGVybnMgYW5kIGdsaXR0ZXJpbmcgYW1ldGh5c3QgZ2VvZGVzIGluc2lkZSBQcmlzbSBDYXZlcm4gd2l0aCBjaGVlcmZ1bCBHZW1teSFcIixcbiAgICBpbnN0cnVtZW50TGFiZWw6ICdDcnlzdGFsIFBpenppY2F0bycsXG4gICAgaXRlbXM6IFtcbiAgICAgIHsgZnJhbWU6IDAsIG5hbWU6ICdNb3NhaWMgTGFtcCcsIG54OiAwLjY5NSwgbnk6IDAuNjI1LCBzY2FsZTogMC4wNTUsIGFuZ2xlOiAwLCB0aW50OiAweGZlZjNjNywgYWxwaGE6IDAuOSB9LFxuICAgICAgeyBmcmFtZTogMSwgbmFtZTogJ0JhbGxvb24gQ2hhcm0nLCBueDogMC40ODUsIG55OiAwLjE0NSwgc2NhbGU6IDAuMDUxLCBhbmdsZTogLTEwLCB0aW50OiAweGYzZThmZiwgYWxwaGE6IDAuODggfSxcbiAgICAgIHsgZnJhbWU6IDIsIG5hbWU6ICdUdWxpcCBUZWEgR2xhc3MnLCBueDogMC4yOTUsIG55OiAwLjgxNSwgc2NhbGU6IDAuMDUxLCBhbmdsZTogOCwgdGludDogMHhmZmVkZDUsIGFscGhhOiAwLjksIGJlaGluZFByb3A6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDMsIG5hbWU6ICdBbWV0aHlzdCBHZW9kZScsIG54OiAwLjEwNSwgbnk6IDAuMTg1LCBzY2FsZTogMC4wNTcsIGFuZ2xlOiAtMTYsIHRpbnQ6IDB4ZDhiNGZlLCBhbHBoYTogMC44OCB9LFxuICAgICAgeyBmcmFtZTogNCwgbmFtZTogJ0F6dXJlIENoYXJtJywgbng6IDAuODg1LCBueTogMC41MjUsIHNjYWxlOiAwLjA0OSwgYW5nbGU6IDE4LCB0aW50OiAweGRkZDZmZSwgYWxwaGE6IDAuOSB9LFxuICAgIF0sXG4gICAgcHJvcHM6IFtcbiAgICAgIHsgZnJhbWU6IDQsIG54OiAwLjE2LCBueTogMC43OCwgc2NhbGU6IDEuMDIgfSxcbiAgICAgIHsgZnJhbWU6IDUsIG54OiAwLjQ1LCBueTogMC42OSwgc2NhbGU6IDAuOSB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuMzIsIG55OiAwLjg0LCBzY2FsZTogMC45MiB9LFxuICAgICAgeyBmcmFtZTogNywgbng6IDAuODgsIG55OiAwLjg0LCBzY2FsZTogMS4wIH0sXG4gICAgICB7IGZyYW1lOiA0LCBueDogMC43Miwgbnk6IDAuODIsIHNjYWxlOiAwLjk4LCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuNjEsIG55OiAwLjY4LCBzY2FsZTogMC44NiB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuNTQsIG55OiAwLjg1LCBzY2FsZTogMC45NiB9LFxuICAgICAgeyBmcmFtZTogNywgbng6IDAuMDgsIG55OiAwLjg2LCBzY2FsZTogMC45NSB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuMjUsIG55OiAwLjY4LCBzY2FsZTogMC44MiB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuODIsIG55OiAwLjY5LCBzY2FsZTogMC44NiB9LFxuICAgIF0sXG4gICAgY2l0aXplbnM6IFtcbiAgICAgIHsgZnJhbWU6IDAsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuMTksIG55OiAwLjgyIH0sIHsgbng6IDAuNDYsIG55OiAwLjc5IH0sIHsgbng6IDAuNjYsIG55OiAwLjgzIH1dLCBzcGVlZDogMC4wMzYsIHNjYWxlOiAwLjk0IH0sXG4gICAgICB7IGZyYW1lOiAxLCBiZWhhdmlvcjogJ3ZlbmRvcicsIHBhdGg6IFt7IG54OiAwLjIxLCBueTogMC43NCB9XSwgc2NhbGU6IDAuODggfSxcbiAgICAgIHsgZnJhbWU6IDIsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuMzYsIG55OiAwLjcxIH0sIHsgbng6IDAuNjAsIG55OiAwLjcyIH1dLCBzcGVlZDogMC4wMzMsIHNjYWxlOiAwLjg2IH0sXG4gICAgICB7IGZyYW1lOiAzLCBiZWhhdmlvcjogJ3ZlbmRvcicsIHBhdGg6IFt7IG54OiAwLjc1LCBueTogMC44MyB9XSwgc2NhbGU6IDAuOTQsIGZsaXBYOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiAwLCBiZWhhdmlvcjogJ2NoYXQnLCBwYXRoOiBbeyBueDogMC40Miwgbnk6IDAuODcgfV0sIHNjYWxlOiAwLjk2IH0sXG4gICAgICB7IGZyYW1lOiAxLCBiZWhhdmlvcjogJ2NoYXQnLCBwYXRoOiBbeyBueDogMC40Niwgbnk6IDAuODcgfV0sIHNjYWxlOiAwLjk0LCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogMiwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC43MSwgbnk6IDAuNzEgfSwgeyBueDogMC44OCwgbnk6IDAuNzUgfV0sIHNwZWVkOiAwLjAzLCBzY2FsZTogMC44OCB9LFxuICAgICAgeyBmcmFtZTogMywgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC40NCwgbnk6IDAuNDggfSwgeyBueDogMC41OCwgbnk6IDAuNDkgfV0sIHNwZWVkOiAwLjAyNSwgc2NhbGU6IDAuNzIgfSxcbiAgICAgIHsgZnJhbWU6IDEsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuMTEsIG55OiAwLjczIH0sIHsgbng6IDAuMjYsIG55OiAwLjczIH1dLCBzcGVlZDogMC4wMjgsIHNjYWxlOiAwLjg2IH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnbm9ydGhhbWVyaWNhJyxcbiAgICBjaXR5TmFtZTogJ1JlZHdvb2QgQ2Fub3B5JyxcbiAgICByZWdpb25OYW1lOiAnTm9ydGggQW1lcmljYScsXG4gICAgZ3VhcmRpYW5OYW1lOiAnVGltYmVyZm9vdCcsXG4gICAgZ3VhcmRpYW5UaXRsZTogJ0ZvcmVzdCBTYXNxdWF0Y2ggR3VhcmRpYW4nLFxuICAgIGd1YXJkaWFuU2NhbGVCb29zdDogMC45NixcbiAgICBncmVldGluZzpcbiAgICAgIFwiV2FybSB3b29kbGFuZCBncmVldGluZ3MsIEVsbGllISBXZWxjb21lIHRvIFJlZHdvb2QgQ2Fub3B5ISBGaXZlIHRyYWlsIGtlZXBzYWtlcyB0dWNrZWQgdGhlbXNlbHZlcyBhbW9uZyBvdXIgdG93ZXJpbmcgcmVkd29vZHMgYW5kIG1hcmtldCBib2FyZHdhbGtzLiBTZWFyY2ggY2FyZWZ1bGx5IVwiLFxuICAgIHRoZW1lQ29sb3I6IDB4ODRjYzE2LFxuICAgIGFjY2VudEhleDogJyM2NWEzMGQnLFxuICAgIG1hcE54OiAwLjE1OCxcbiAgICBtYXBOeTogMC40MDUsXG4gICAgbG9ja054OiAwLjU3OCxcbiAgICBsb2NrTnk6IDAuMzY1LFxuICAgIGJnS2V5OiAnYmdfbm9ydGhhbWVyaWNhJyxcbiAgICBiZ1BhdGg6ICdhc3NldHMvYmFja2dyb3VuZHMvY2l0eV9ub3J0aGFtZXJpY2EucG5nJyxcbiAgICBndWFyZGlhbktleTogJ2d1YXJkaWFuX25vcnRoYW1lcmljYScsXG4gICAgZ3VhcmRpYW5QYXRoOiAnYXNzZXRzL3Nwcml0ZXMvZ3VhcmRpYW5fbm9ydGhhbWVyaWNhLnBuZycsXG4gICAga2V5U3ByaXRlS2V5OiAna2V5X25vcnRoYW1lcmljYScsXG4gICAga2V5UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2tleV9ub3J0aGFtZXJpY2EucG5nJyxcbiAgICBpdGVtc1NoZWV0S2V5OiAnaXRlbXNfbm9ydGhhbWVyaWNhJyxcbiAgICBpdGVtc1NoZWV0UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2l0ZW1zX25vcnRoYW1lcmljYV80eDIucG5nJyxcbiAgICB0b3duU2hlZXRLZXk6ICd0b3duX25vcnRoYW1lcmljYScsXG4gICAgdG93blNoZWV0UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL3Rvd25fbm9ydGhhbWVyaWNhXzR4Mi5wbmcnLFxuICAgIHRvd25TaGVldEZyYW1lU2l6ZTogNTEyLFxuICAgIHBob3RvS2V5OiAncGhvdG9fbm9ydGhhbWVyaWNhJyxcbiAgICBwaG90b1BhdGg6ICdhc3NldHMvc2NyYXBib29rL3Bob3RvX25vcnRoYW1lcmljYS5qcGcnLFxuICAgIHNjcmFwYm9va0NhcHRpb246IFwiR2lhbnQgcmVkd29vZCBodWdzIHdpdGggVGltYmVyZm9vdCFcIixcbiAgICBzY3JhcGJvb2tNZW1vcnk6IFwiRm9sbG93ZWQgZmlyZWZseSBsYW50ZXJucyBhbG9uZyB0aGUgZ2lhbnQgdHJlZWhvdXNlIGJvYXJkd2Fsa3Mgd2l0aCBnZW50bGUgZ3VhcmRpYW4gVGltYmVyZm9vdCFcIixcbiAgICBpbnN0cnVtZW50TGFiZWw6ICdXb29kbGFuZCBIb3JuJyxcbiAgICBpdGVtczogW1xuICAgICAgeyBmcmFtZTogMCwgbmFtZTogJ0ZpcmVmbHkgTGFudGVybicsIG54OiAwLjQ1NSwgbnk6IDAuNDM1LCBzY2FsZTogMC4wNTMsIGFuZ2xlOiAtOCwgdGludDogMHhmZWYzYzcsIGFscGhhOiAwLjkgfSxcbiAgICAgIHsgZnJhbWU6IDEsIG5hbWU6ICdCcmFzcyBDb21wYXNzJywgbng6IDAuNTI1LCBueTogMC44MjUsIHNjYWxlOiAwLjA1MiwgYW5nbGU6IDI0LCB0aW50OiAweGQ5Zjk5ZCwgYWxwaGE6IDAuOTIsIGJlaGluZFByb3A6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDIsIG5hbWU6ICdQaW5lY29uZSBNdWcnLCBueDogMC40MzUsIG55OiAwLjY3NSwgc2NhbGU6IDAuMDUxLCBhbmdsZTogLTEwLCB0aW50OiAweGZlZDdhYSwgYWxwaGE6IDAuOSB9LFxuICAgICAgeyBmcmFtZTogMywgbmFtZTogJ1JhbmdlciBDYW50ZWVuJywgbng6IDAuMTg1LCBueTogMC43MjUsIHNjYWxlOiAwLjA1NCwgYW5nbGU6IDE2LCB0aW50OiAweGQxZmFlNSwgYWxwaGE6IDAuOSwgYmVoaW5kUHJvcDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogNCwgbmFtZTogJ0FtYmVyIFBlbmRhbnQnLCBueDogMC42OTUsIG55OiAwLjMxNSwgc2NhbGU6IDAuMDUxLCBhbmdsZTogLTE4LCB0aW50OiAweGZlZjA4YSwgYWxwaGE6IDAuODkgfSxcbiAgICBdLFxuICAgIHByb3BzOiBbXG4gICAgICB7IGZyYW1lOiA0LCBueDogMC4yOSwgbnk6IDAuNzksIHNjYWxlOiAwLjk4IH0sXG4gICAgICB7IGZyYW1lOiA1LCBueDogMC41Nywgbnk6IDAuODcsIHNjYWxlOiAwLjk0IH0sXG4gICAgICB7IGZyYW1lOiA2LCBueDogMC43OSwgbnk6IDAuODIsIHNjYWxlOiAwLjk2IH0sXG4gICAgICB7IGZyYW1lOiA3LCBueDogMC4xNiwgbnk6IDAuNzUsIHNjYWxlOiAwLjkyIH0sXG4gICAgICB7IGZyYW1lOiA0LCBueDogMC42Mywgbnk6IDAuNzMsIHNjYWxlOiAwLjksIGZsaXBYOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiA1LCBueDogMC4zOSwgbnk6IDAuODgsIHNjYWxlOiAwLjk1LCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuNDgsIG55OiAwLjc1LCBzY2FsZTogMC44OCB9LFxuICAgICAgeyBmcmFtZTogNywgbng6IDAuOTEsIG55OiAwLjc2LCBzY2FsZTogMC45NCB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuNzIsIG55OiAwLjY1LCBzY2FsZTogMC44MiB9LFxuICAgICAgeyBmcmFtZTogNywgbng6IDAuMjQsIG55OiAwLjU2LCBzY2FsZTogMC43OCB9LFxuICAgIF0sXG4gICAgY2l0aXplbnM6IFtcbiAgICAgIHsgZnJhbWU6IDAsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuMjEsIG55OiAwLjgyIH0sIHsgbng6IDAuNDUsIG55OiAwLjc4IH0sIHsgbng6IDAuNzAsIG55OiAwLjgyIH1dLCBzcGVlZDogMC4wMzQsIHNjYWxlOiAwLjk0IH0sXG4gICAgICB7IGZyYW1lOiAxLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjMyLCBueTogMC41MyB9LCB7IG54OiAwLjU0LCBueTogMC41NiB9LCB7IG54OiAwLjY4LCBueTogMC41MiB9XSwgc3BlZWQ6IDAuMDM2LCBzY2FsZTogMC44MiB9LFxuICAgICAgeyBmcmFtZTogMiwgYmVoYXZpb3I6ICd2ZW5kb3InLCBwYXRoOiBbeyBueDogMC4zMiwgbnk6IDAuODEgfV0sIHNjYWxlOiAwLjkyIH0sXG4gICAgICB7IGZyYW1lOiAzLCBiZWhhdmlvcjogJ2NoYXQnLCBwYXRoOiBbeyBueDogMC41MSwgbnk6IDAuNzUgfV0sIHNjYWxlOiAwLjg4IH0sXG4gICAgICB7IGZyYW1lOiAwLCBiZWhhdmlvcjogJ2NoYXQnLCBwYXRoOiBbeyBueDogMC41NSwgbnk6IDAuNzUgfV0sIHNjYWxlOiAwLjg4LCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogMSwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC43Miwgbnk6IDAuODggfSwgeyBueDogMC45MCwgbnk6IDAuODEgfV0sIHNwZWVkOiAwLjAzMywgc2NhbGU6IDAuOTUgfSxcbiAgICAgIHsgZnJhbWU6IDIsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuNDQsIG55OiAwLjI5IH0sIHsgbng6IDAuNjQsIG55OiAwLjI5IH1dLCBzcGVlZDogMC4wMjYsIHNjYWxlOiAwLjY4IH0sXG4gICAgICB7IGZyYW1lOiAzLCBiZWhhdmlvcjogJ3ZlbmRvcicsIHBhdGg6IFt7IG54OiAwLjY2LCBueTogMC43NCB9XSwgc2NhbGU6IDAuODgsIGZsaXBYOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiAxLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjE0LCBueTogMC42MyB9LCB7IG54OiAwLjMyLCBueTogMC42OCB9XSwgc3BlZWQ6IDAuMDI5LCBzY2FsZTogMC44NiB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NoaW5hJyxcbiAgICBjaXR5TmFtZTogJ0phZGUgQ2l0YWRlbCcsXG4gICAgcmVnaW9uTmFtZTogJ0NoaW5hJyxcbiAgICBndWFyZGlhbk5hbWU6ICdKYWRlIFdoaXNrZXJzJyxcbiAgICBndWFyZGlhblRpdGxlOiAnTHVja3kgSmFkZSBEcmFnb24nLFxuICAgIGd1YXJkaWFuU2NhbGVCb29zdDogMS4wLFxuICAgIGdyZWV0aW5nOlxuICAgICAgXCJMdWNreSBzdGFycyBzaGluZSBvbiB5b3UsIEVsbGllISBXZWxjb21lIHRvIEphZGUgQ2l0YWRlbCEgRml2ZSBmZXN0aXZhbCB0cmVhc3VyZXMgc2xpcHBlZCBpbnRvIG91ciBidXN0bGluZyBjYW5hbCBsYW50ZXJuIG1hcmtldC4gUGljayBvbmUgb24gdGhlIHJpZ2h0IGFuZCBsb29rIGNsb3NlbHkhXCIsXG4gICAgdGhlbWVDb2xvcjogMHgyMmM1NWUsXG4gICAgYWNjZW50SGV4OiAnIzEwYjk4MScsXG4gICAgbWFwTng6IDAuODg4LFxuICAgIG1hcE55OiAwLjQyNSxcbiAgICBsb2NrTng6IDAuNTc4LFxuICAgIGxvY2tOeTogMC40NzUsXG4gICAgYmdLZXk6ICdiZ19jaGluYScsXG4gICAgYmdQYXRoOiAnYXNzZXRzL2JhY2tncm91bmRzL2NpdHlfY2hpbmEucG5nJyxcbiAgICBndWFyZGlhbktleTogJ2d1YXJkaWFuX2NoaW5hJyxcbiAgICBndWFyZGlhblBhdGg6ICdhc3NldHMvc3ByaXRlcy9ndWFyZGlhbl9jaGluYS5wbmcnLFxuICAgIGtleVNwcml0ZUtleTogJ2tleV9jaGluYScsXG4gICAga2V5UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2tleV9jaGluYS5wbmcnLFxuICAgIGl0ZW1zU2hlZXRLZXk6ICdpdGVtc19jaGluYScsXG4gICAgaXRlbXNTaGVldFBhdGg6ICdhc3NldHMvc3ByaXRlcy9pdGVtc19jaGluYV80eDIucG5nJyxcbiAgICB0b3duU2hlZXRLZXk6ICd0b3duX2NoaW5hJyxcbiAgICB0b3duU2hlZXRQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvdG93bl9jaGluYV80eDIucG5nJyxcbiAgICB0b3duU2hlZXRGcmFtZVNpemU6IDUxMixcbiAgICBwaG90b0tleTogJ3Bob3RvX2NoaW5hJyxcbiAgICBwaG90b1BhdGg6ICdhc3NldHMvc2NyYXBib29rL3Bob3RvX2NoaW5hLmpwZycsXG4gICAgc2NyYXBib29rQ2FwdGlvbjogXCJMYW50ZXJuIGZlc3RpdmFsIHdpc2hlcyB3aXRoIEphZGUgV2hpc2tlcnMhXCIsXG4gICAgc2NyYXBib29rTWVtb3J5OiBcIkZsb2F0ZWQgbHVja3kgYmxvc3NvbSBsYW50ZXJucyBiZXNpZGUgdGhlIGphZGUgY2FuYWwgYnJpZGdlcyB3aXRoIGZyaWVuZGx5IGRyYWdvbiBKYWRlIFdoaXNrZXJzIVwiLFxuICAgIGluc3RydW1lbnRMYWJlbDogJ0phZGUgR3V6aGVuZycsXG4gICAgaXRlbXM6IFtcbiAgICAgIHsgZnJhbWU6IDAsIG5hbWU6ICdCbG9zc29tIEZhbicsIG54OiAwLjc2NSwgbnk6IDAuNzA1LCBzY2FsZTogMC4wNTUsIGFuZ2xlOiAtMjQsIHRpbnQ6IDB4ZmNlN2YzLCBhbHBoYTogMC45IH0sXG4gICAgICB7IGZyYW1lOiAxLCBuYW1lOiAnQmFtYm9vIFRlYXBvdCcsIG54OiAwLjMxNSwgbnk6IDAuNjg1LCBzY2FsZTogMC4wNTEsIGFuZ2xlOiA4LCB0aW50OiAweGUwZjJmZSwgYWxwaGE6IDAuOSwgYmVoaW5kUHJvcDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogMiwgbmFtZTogJ1NpbGsgTGFudGVybicsIG54OiAwLjU3NSwgbnk6IDAuMjg1LCBzY2FsZTogMC4wNTQsIGFuZ2xlOiAwLCB0aW50OiAweGZlY2FjYSwgYWxwaGE6IDAuOSB9LFxuICAgICAgeyBmcmFtZTogMywgbmFtZTogJ0phZGUgTWVkYWxsaW9uJywgbng6IDAuMjY1LCBueTogMC4zNDUsIHNjYWxlOiAwLjA1MSwgYW5nbGU6IDE2LCB0aW50OiAweGE3ZjNkMCwgYWxwaGE6IDAuODkgfSxcbiAgICAgIHsgZnJhbWU6IDQsIG5hbWU6ICdJbmsgQnJ1c2ggU2V0Jywgbng6IDAuNjI1LCBueTogMC44NTUsIHNjYWxlOiAwLjA1NSwgYW5nbGU6IC0xOCwgdGludDogMHhlMmU4ZjAsIGFscGhhOiAwLjksIGJlaGluZFByb3A6IHRydWUgfSxcbiAgICBdLFxuICAgIHByb3BzOiBbXG4gICAgICB7IGZyYW1lOiA0LCBueDogMC4zMywgbnk6IDAuNzIsIHNjYWxlOiAwLjk2IH0sXG4gICAgICB7IGZyYW1lOiA1LCBueDogMC4xNCwgbnk6IDAuNzcsIHNjYWxlOiAwLjk4IH0sXG4gICAgICB7IGZyYW1lOiA2LCBueDogMC42NCwgbnk6IDAuODgsIHNjYWxlOiAwLjkyIH0sXG4gICAgICB7IGZyYW1lOiA3LCBueDogMC40NSwgbnk6IDAuNjgsIHNjYWxlOiAwLjkyIH0sXG4gICAgICB7IGZyYW1lOiA0LCBueDogMC43OSwgbnk6IDAuMzUsIHNjYWxlOiAwLjgyLCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuODgsIG55OiAwLjg0LCBzY2FsZTogMC45OCwgZmxpcFg6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDYsIG54OiAwLjI0LCBueTogMC44NSwgc2NhbGU6IDAuOTQgfSxcbiAgICAgIHsgZnJhbWU6IDcsIG54OiAwLjU2LCBueTogMC41Niwgc2NhbGU6IDAuODQgfSxcbiAgICAgIHsgZnJhbWU6IDUsIG54OiAwLjQyLCBueTogMC40NCwgc2NhbGU6IDAuOCB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuODQsIG55OiAwLjU2LCBzY2FsZTogMC44NiwgZmxpcFg6IHRydWUgfSxcbiAgICBdLFxuICAgIGNpdGl6ZW5zOiBbXG4gICAgICB7IGZyYW1lOiAwLCBiZWhhdmlvcjogJ3ZlbmRvcicsIHBhdGg6IFt7IG54OiAwLjM2LCBueTogMC43NSB9XSwgc2NhbGU6IDAuOTIgfSxcbiAgICAgIHsgZnJhbWU6IDEsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuNDAsIG55OiAwLjgwIH0sIHsgbng6IDAuNTIsIG55OiAwLjcyIH0sIHsgbng6IDAuNjUsIG55OiAwLjY1IH1dLCBzcGVlZDogMC4wMzUsIHNjYWxlOiAwLjkgfSxcbiAgICAgIHsgZnJhbWU6IDIsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuNDYsIG55OiAwLjQ4IH0sIHsgbng6IDAuNjAsIG55OiAwLjM4IH0sIHsgbng6IDAuNzIsIG55OiAwLjI5IH1dLCBzcGVlZDogMC4wMzIsIHNjYWxlOiAwLjc2IH0sXG4gICAgICB7IGZyYW1lOiAzLCBiZWhhdmlvcjogJ2NoYXQnLCBwYXRoOiBbeyBueDogMC4yMCwgbnk6IDAuNzkgfV0sIHNjYWxlOiAwLjk0IH0sXG4gICAgICB7IGZyYW1lOiAwLCBiZWhhdmlvcjogJ2NoYXQnLCBwYXRoOiBbeyBueDogMC4yNCwgbnk6IDAuNzkgfV0sIHNjYWxlOiAwLjk0LCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogMSwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC4xNiwgbnk6IDAuNjYgfSwgeyBueDogMC41Miwgbnk6IDAuNDQgfV0sIHNwZWVkOiAwLjAzNCwgc2NhbGU6IDAuODIgfSxcbiAgICAgIHsgZnJhbWU6IDIsIGJlaGF2aW9yOiAndmVuZG9yJywgcGF0aDogW3sgbng6IDAuODEsIG55OiAwLjM3IH1dLCBzY2FsZTogMC44MiwgZmxpcFg6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDMsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuNzIsIG55OiAwLjg4IH0sIHsgbng6IDAuODYsIG55OiAwLjc4IH1dLCBzcGVlZDogMC4wMzMsIHNjYWxlOiAwLjk1IH0sXG4gICAgICB7IGZyYW1lOiAxLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjQ4LCBueTogMC44OCB9LCB7IG54OiAwLjYwLCBueTogMC44MiB9XSwgc3BlZWQ6IDAuMDI5LCBzY2FsZTogMC45NCB9LFxuICAgICAgeyBmcmFtZTogMiwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC40NCwgbnk6IDAuMjkgfSwgeyBueDogMC42Miwgbnk6IDAuMjEgfV0sIHNwZWVkOiAwLjAyNywgc2NhbGU6IDAuNzIgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdhZnJpY2EnLFxuICAgIGNpdHlOYW1lOiAnU3VucGV0YWwgT2FzaXMnLFxuICAgIHJlZ2lvbk5hbWU6ICdTdWItU2FoYXJhbiBBZnJpY2EnLFxuICAgIGd1YXJkaWFuTmFtZTogJ1p1cmkgUGV0YWx3aW5nJyxcbiAgICBndWFyZGlhblRpdGxlOiAnRmFpcnkgUHJpbmNlc3MgR3VhcmRpYW4nLFxuICAgIGd1YXJkaWFuU2NhbGVCb29zdDogMS4wLFxuICAgIGdyZWV0aW5nOlxuICAgICAgXCJGbHV0dGVyLXNwYXJrbGUsIEVsbGllISBXZWxjb21lIHRvIFN1bnBldGFsIE9hc2lzISBGaXZlIGNvbG9yZnVsIG1hcmtldCBrZWVwc2FrZXMgdHVja2VkIGFtb25nIG91ciB2aWJyYW50IG9hc2lzIHN0YWxscyBhbmQgaGliaXNjdXMgYmxvb21zLiBQaWNrIGFuIGl0ZW0gb24gdGhlIHJpZ2h0IVwiLFxuICAgIHRoZW1lQ29sb3I6IDB4ZjQzZjVlLFxuICAgIGFjY2VudEhleDogJyNmYjcxODUnLFxuICAgIG1hcE54OiAwLjU3NSxcbiAgICBtYXBOeTogMC42MzUsXG4gICAgbG9ja054OiAwLjU3OCxcbiAgICBsb2NrTnk6IDAuNTg1LFxuICAgIGJnS2V5OiAnYmdfYWZyaWNhJyxcbiAgICBiZ1BhdGg6ICdhc3NldHMvYmFja2dyb3VuZHMvY2l0eV9hZnJpY2EucG5nJyxcbiAgICBndWFyZGlhbktleTogJ2d1YXJkaWFuX2FmcmljYScsXG4gICAgZ3VhcmRpYW5QYXRoOiAnYXNzZXRzL3Nwcml0ZXMvZ3VhcmRpYW5fYWZyaWNhLnBuZycsXG4gICAga2V5U3ByaXRlS2V5OiAna2V5X2FmcmljYScsXG4gICAga2V5UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2tleV9hZnJpY2EucG5nJyxcbiAgICBpdGVtc1NoZWV0S2V5OiAnaXRlbXNfYWZyaWNhJyxcbiAgICBpdGVtc1NoZWV0UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2l0ZW1zX2FmcmljYV80eDIucG5nJyxcbiAgICB0b3duU2hlZXRLZXk6ICd0b3duX2FmcmljYScsXG4gICAgdG93blNoZWV0UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL3Rvd25fYWZyaWNhXzR4Mi5wbmcnLFxuICAgIHRvd25TaGVldEZyYW1lU2l6ZTogMjU2LFxuICAgIHBob3RvS2V5OiAncGhvdG9fYWZyaWNhJyxcbiAgICBwaG90b1BhdGg6ICdhc3NldHMvc2NyYXBib29rL3Bob3RvX2FmcmljYS5qcGcnLFxuICAgIHNjcmFwYm9va0NhcHRpb246IFwiSGliaXNjdXMgYmxvb21zICYgc3BhcmtsZXMgd2l0aCBadXJpIVwiLFxuICAgIHNjcmFwYm9va01lbW9yeTogXCJUd2lybGVkIHRocm91Z2ggc3VubnkgZmxvd2VyIGdhcmRlbnMgYW5kIGNvbG9yZnVsIG9hc2lzIG1hcmtldCBzdGFsbHMgd2l0aCByYWRpYW50IFp1cmkgUGV0YWx3aW5nIVwiLFxuICAgIGluc3RydW1lbnRMYWJlbDogJ1BldGFsIEJlbGwgUGFkJyxcbiAgICBpdGVtczogW1xuICAgICAgeyBmcmFtZTogMCwgbmFtZTogJ0JlYWRlZCBEcnVtJywgbng6IDAuMjQ1LCBueTogMC42OTUsIHNjYWxlOiAwLjA1NSwgYW5nbGU6IC0xNCwgdGludDogMHhmZGU2OGEsIGFscGhhOiAwLjksIGJlaGluZFByb3A6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDEsIG5hbWU6ICdTdW4gQmFza2V0Jywgbng6IDAuNzI1LCBueTogMC43NzUsIHNjYWxlOiAwLjA1MywgYW5nbGU6IDEyLCB0aW50OiAweGZlZjA4YSwgYWxwaGE6IDAuOSwgYmVoaW5kUHJvcDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogMiwgbmFtZTogJ0hpYmlzY3VzIENvbWInLCBueDogMC41MTUsIG55OiAwLjMyNSwgc2NhbGU6IDAuMDUzLCBhbmdsZTogLTIyLCB0aW50OiAweGZlY2RkMywgYWxwaGE6IDAuOSB9LFxuICAgICAgeyBmcmFtZTogMywgbmFtZTogJ1BhaW50ZWQgR291cmQnLCBueDogMC43NzUsIG55OiAwLjMxNSwgc2NhbGU6IDAuMDUzLCBhbmdsZTogOCwgdGludDogMHhmZmVkZDUsIGFscGhhOiAwLjkgfSxcbiAgICAgIHsgZnJhbWU6IDQsIG5hbWU6ICdXaW5nIEhhaXJwaW4nLCBueDogMC44NzUsIG55OiAwLjU2NSwgc2NhbGU6IDAuMDUxLCBhbmdsZTogMjgsIHRpbnQ6IDB4ZmVmM2M3LCBhbHBoYTogMC45IH0sXG4gICAgXSxcbiAgICBwcm9wczogW1xuICAgICAgeyBmcmFtZTogNCwgbng6IDAuMTQsIG55OiAwLjU4LCBzY2FsZTogMC45NCB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuMjYsIG55OiAwLjcyLCBzY2FsZTogMC44OCB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuNzUsIG55OiAwLjgwLCBzY2FsZTogMC45NCB9LFxuICAgICAgeyBmcmFtZTogNywgbng6IDAuNTMsIG55OiAwLjg3LCBzY2FsZTogMC45OCB9LFxuICAgICAgeyBmcmFtZTogNCwgbng6IDAuNjUsIG55OiAwLjI2LCBzY2FsZTogMC44MiwgZmxpcFg6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDUsIG54OiAwLjg1LCBueTogMC43OCwgc2NhbGU6IDAuOTIsIGZsaXBYOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiA2LCBueDogMC4zNiwgbnk6IDAuODYsIHNjYWxlOiAwLjk0IH0sXG4gICAgICB7IGZyYW1lOiA3LCBueDogMC4xMiwgbnk6IDAuODIsIHNjYWxlOiAwLjk1IH0sXG4gICAgICB7IGZyYW1lOiA1LCBueDogMC40Miwgbnk6IDAuMzMsIHNjYWxlOiAwLjc4IH0sXG4gICAgICB7IGZyYW1lOiA2LCBueDogMC45MSwgbnk6IDAuNjIsIHNjYWxlOiAwLjg4IH0sXG4gICAgXSxcbiAgICBjaXRpemVuczogW1xuICAgICAgeyBmcmFtZTogMCwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC40OCwgbnk6IDAuNDggfSwgeyBueDogMC40Nywgbnk6IDAuNjIgfSwgeyBueDogMC40Niwgbnk6IDAuNzMgfV0sIHNwZWVkOiAwLjAzMiwgc2NhbGU6IDAuODYgfSxcbiAgICAgIHsgZnJhbWU6IDEsIGJlaGF2aW9yOiAndmVuZG9yJywgcGF0aDogW3sgbng6IDAuNTYsIG55OiAwLjg4IH1dLCBzY2FsZTogMC45NiB9LFxuICAgICAgeyBmcmFtZTogMiwgYmVoYXZpb3I6ICdjaGF0JywgcGF0aDogW3sgbng6IDAuMzIsIG55OiAwLjc4IH1dLCBzY2FsZTogMC45MiB9LFxuICAgICAgeyBmcmFtZTogMywgYmVoYXZpb3I6ICdjaGF0JywgcGF0aDogW3sgbng6IDAuMzcsIG55OiAwLjc5IH1dLCBzY2FsZTogMC45NCwgZmxpcFg6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDAsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuMTksIG55OiAwLjUyIH0sIHsgbng6IDAuMzYsIG55OiAwLjM3IH1dLCBzcGVlZDogMC4wMzQsIHNjYWxlOiAwLjgyIH0sXG4gICAgICB7IGZyYW1lOiAxLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjU4LCBueTogMC4zNCB9LCB7IG54OiAwLjc0LCBueTogMC4zNyB9XSwgc3BlZWQ6IDAuMDMsIHNjYWxlOiAwLjc4IH0sXG4gICAgICB7IGZyYW1lOiAyLCBiZWhhdmlvcjogJ3ZlbmRvcicsIHBhdGg6IFt7IG54OiAwLjE2LCBueTogMC42MSB9XSwgc2NhbGU6IDAuODggfSxcbiAgICAgIHsgZnJhbWU6IDMsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuNjIsIG55OiAwLjg2IH0sIHsgbng6IDAuNzgsIG55OiAwLjg0IH1dLCBzcGVlZDogMC4wMjksIHNjYWxlOiAwLjk0IH0sXG4gICAgICB7IGZyYW1lOiAwLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjYyLCBueTogMC40NCB9LCB7IG54OiAwLjcwLCBueTogMC42NiB9XSwgc3BlZWQ6IDAuMDMzLCBzY2FsZTogMC44NiB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2FtYXpvbicsXG4gICAgY2l0eU5hbWU6ICdTdGFydmluZSBTYW5jdHVhcnknLFxuICAgIHJlZ2lvbk5hbWU6ICdBbWF6b24gUmFpbmZvcmVzdCcsXG4gICAgZ3VhcmRpYW5OYW1lOiAnU3RhcmxpZ2h0JyxcbiAgICBndWFyZGlhblRpdGxlOiAnU3BhcmtsaW5nIFVuaWNvcm4gR3VhcmRpYW4nLFxuICAgIGd1YXJkaWFuU2NhbGVCb29zdDogMS4wLFxuICAgIGdyZWV0aW5nOlxuICAgICAgXCJSYWluYm93IHNwYXJrbGVzLCBFbGxpZSEgV2VsY29tZSB0byBTdGFydmluZSBTYW5jdHVhcnkhIEZpdmUgcmFpbmZvcmVzdCB3b25kZXJzIGhpZCBhbG9uZyBvdXIgbGl2ZWx5IGJvYXJkd2Fsa3MsIGNhbm9lcywgYW5kIGdpYW50IG9yY2hpZHMuIFBpY2sgYW4gaXRlbSBvbiB0aGUgcmlnaHQhXCIsXG4gICAgdGhlbWVDb2xvcjogMHhlODc5ZjksXG4gICAgYWNjZW50SGV4OiAnI2Q5NDZlZicsXG4gICAgbWFwTng6IDAuMzQyLFxuICAgIG1hcE55OiAwLjYyNSxcbiAgICBsb2NrTng6IDAuNTc4LFxuICAgIGxvY2tOeTogMC42OTUsXG4gICAgYmdLZXk6ICdiZ19hbWF6b24nLFxuICAgIGJnUGF0aDogJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9jaXR5X2FtYXpvbi5wbmcnLFxuICAgIGd1YXJkaWFuS2V5OiAnZ3VhcmRpYW5fYW1hem9uJyxcbiAgICBndWFyZGlhblBhdGg6ICdhc3NldHMvc3ByaXRlcy9ndWFyZGlhbl9hbWF6b24ucG5nJyxcbiAgICBrZXlTcHJpdGVLZXk6ICdrZXlfYW1hem9uJyxcbiAgICBrZXlQYXRoOiAnYXNzZXRzL3Nwcml0ZXMva2V5X2FtYXpvbi5wbmcnLFxuICAgIGl0ZW1zU2hlZXRLZXk6ICdpdGVtc19hbWF6b24nLFxuICAgIGl0ZW1zU2hlZXRQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvaXRlbXNfYW1hem9uXzR4Mi5wbmcnLFxuICAgIHRvd25TaGVldEtleTogJ3Rvd25fYW1hem9uJyxcbiAgICB0b3duU2hlZXRQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvdG93bl9hbWF6b25fNHgyLnBuZycsXG4gICAgdG93blNoZWV0RnJhbWVTaXplOiA1MTIsXG4gICAgcGhvdG9LZXk6ICdwaG90b19hbWF6b24nLFxuICAgIHBob3RvUGF0aDogJ2Fzc2V0cy9zY3JhcGJvb2svcGhvdG9fYW1hem9uLmpwZycsXG4gICAgc2NyYXBib29rQ2FwdGlvbjogXCJSYWluYm93IG9yY2hpZCBtYWdpYyB3aXRoIFN0YXJsaWdodCFcIixcbiAgICBzY3JhcGJvb2tNZW1vcnk6IFwiU3BvdHRlZCBibHVlIG1vcnBobyBidXR0ZXJmbGllcyBhbmQgZ2xvd2luZyBvcmNoaWRzIGluIFN0YXJ2aW5lIFNhbmN0dWFyeSBiZXNpZGUgc3BhcmtsaW5nIFN0YXJsaWdodCFcIixcbiAgICBpbnN0cnVtZW50TGFiZWw6ICdTdGFybGlnaHQgQ2VsZXN0YScsXG4gICAgaXRlbXM6IFtcbiAgICAgIHsgZnJhbWU6IDAsIG5hbWU6ICdPcmNoaWQgQmxvb20nLCBueDogMC4xMzUsIG55OiAwLjc2NSwgc2NhbGU6IDAuMDU2LCBhbmdsZTogLTE0LCB0aW50OiAweGY1ZDBmZSwgYWxwaGE6IDAuOSB9LFxuICAgICAgeyBmcmFtZTogMSwgbmFtZTogJ01vcnBobyBKYXInLCBueDogMC42MjUsIG55OiAwLjY4NSwgc2NhbGU6IDAuMDUzLCBhbmdsZTogMTAsIHRpbnQ6IDB4Y2ZmYWZlLCBhbHBoYTogMC45LCBiZWhpbmRQcm9wOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiAyLCBuYW1lOiAnVG91Y2FuIFBsdW1lJywgbng6IDAuNDg1LCBueTogMC4yMjUsIHNjYWxlOiAwLjA1NiwgYW5nbGU6IDM0LCB0aW50OiAweGQ5Zjk5ZCwgYWxwaGE6IDAuOSB9LFxuICAgICAgeyBmcmFtZTogMywgbmFtZTogJ0JhbWJvbyBNYXJhY2EnLCBueDogMC4yODUsIG55OiAwLjU1NSwgc2NhbGU6IDAuMDU1LCBhbmdsZTogLTI4LCB0aW50OiAweGZkZTY4YSwgYWxwaGE6IDAuOSwgYmVoaW5kUHJvcDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogNCwgbmFtZTogJ1N0YXJmcnVpdCBHZW0nLCBueDogMC44ODUsIG55OiAwLjc5NSwgc2NhbGU6IDAuMDUzLCBhbmdsZTogMTYsIHRpbnQ6IDB4ZDlmOTlkLCBhbHBoYTogMC45IH0sXG4gICAgXSxcbiAgICBwcm9wczogW1xuICAgICAgeyBmcmFtZTogNCwgbng6IDAuNjUsIG55OiAwLjcyLCBzY2FsZTogMC45NSB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuMzAsIG55OiAwLjU4LCBzY2FsZTogMC44NiB9LFxuICAgICAgeyBmcmFtZTogNiwgbng6IDAuNDcsIG55OiAwLjcyLCBzY2FsZTogMC45IH0sXG4gICAgICB7IGZyYW1lOiA3LCBueDogMC4yMSwgbnk6IDAuODIsIHNjYWxlOiAwLjk2IH0sXG4gICAgICB7IGZyYW1lOiA0LCBueDogMC44NSwgbnk6IDAuNjQsIHNjYWxlOiAwLjksIGZsaXBYOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiA1LCBueDogMC43Niwgbnk6IDAuODgsIHNjYWxlOiAwLjk4IH0sXG4gICAgICB7IGZyYW1lOiA2LCBueDogMC41Niwgbnk6IDAuNDgsIHNjYWxlOiAwLjgyLCBmbGlwWDogdHJ1ZSB9LFxuICAgICAgeyBmcmFtZTogNywgbng6IDAuOTIsIG55OiAwLjg2LCBzY2FsZTogMC45NiB9LFxuICAgICAgeyBmcmFtZTogNSwgbng6IDAuMDksIG55OiAwLjYyLCBzY2FsZTogMC44NiB9LFxuICAgICAgeyBmcmFtZTogNywgbng6IDAuNDEsIG55OiAwLjM4LCBzY2FsZTogMC43NiB9LFxuICAgIF0sXG4gICAgY2l0aXplbnM6IFtcbiAgICAgIHsgZnJhbWU6IDAsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuMjgsIG55OiAwLjgxIH0sIHsgbng6IDAuNTIsIG55OiAwLjkwIH0sIHsgbng6IDAuNzQsIG55OiAwLjgyIH1dLCBzcGVlZDogMC4wMzYsIHNjYWxlOiAwLjk2IH0sXG4gICAgICB7IGZyYW1lOiAxLCBiZWhhdmlvcjogJ3ZlbmRvcicsIHBhdGg6IFt7IG54OiAwLjY3LCBueTogMC43NCB9XSwgc2NhbGU6IDAuOTIgfSxcbiAgICAgIHsgZnJhbWU6IDIsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuMjQsIG55OiAwLjQxIH0sIHsgbng6IDAuNDIsIG55OiAwLjQ0IH1dLCBzcGVlZDogMC4wMzEsIHNjYWxlOiAwLjggfSxcbiAgICAgIHsgZnJhbWU6IDMsIGJlaGF2aW9yOiAnY2hhdCcsIHBhdGg6IFt7IG54OiAwLjU5LCBueTogMC42MCB9XSwgc2NhbGU6IDAuODggfSxcbiAgICAgIHsgZnJhbWU6IDAsIGJlaGF2aW9yOiAnY2hhdCcsIHBhdGg6IFt7IG54OiAwLjYzLCBueTogMC42MSB9XSwgc2NhbGU6IDAuODgsIGZsaXBYOiB0cnVlIH0sXG4gICAgICB7IGZyYW1lOiAxLCBiZWhhdmlvcjogJ3N0cm9sbCcsIHBhdGg6IFt7IG54OiAwLjYwLCBueTogMC4zNCB9LCB7IG54OiAwLjc5LCBueTogMC40MiB9XSwgc3BlZWQ6IDAuMDI5LCBzY2FsZTogMC43OCB9LFxuICAgICAgeyBmcmFtZTogMiwgYmVoYXZpb3I6ICdzdHJvbGwnLCBwYXRoOiBbeyBueDogMC4xNiwgbnk6IDAuNjkgfSwgeyBueDogMC4zMSwgbnk6IDAuNzUgfV0sIHNwZWVkOiAwLjAzLCBzY2FsZTogMC45IH0sXG4gICAgICB7IGZyYW1lOiAzLCBiZWhhdmlvcjogJ3ZlbmRvcicsIHBhdGg6IFt7IG54OiAwLjgyLCBueTogMC42NyB9XSwgc2NhbGU6IDAuOSwgZmxpcFg6IHRydWUgfSxcbiAgICAgIHsgZnJhbWU6IDEsIGJlaGF2aW9yOiAnc3Ryb2xsJywgcGF0aDogW3sgbng6IDAuMzYsIG55OiAwLjI3IH0sIHsgbng6IDAuNTMsIG55OiAwLjI4IH1dLCBzcGVlZDogMC4wMjUsIHNjYWxlOiAwLjcgfSxcbiAgICBdLFxuICB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldENpdHlCeUlkKGlkOiBzdHJpbmcgfCBudWxsIHwgdW5kZWZpbmVkKTogQ2l0eURlZiB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiBDSVRJRVMuZmluZCgoYykgPT4gYy5pZCA9PT0gaWQpO1xufVxuIiwgImltcG9ydCB7IENpdHlJZCwgU2F2ZVN0YXRlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmNvbnN0IFNBVkVfS0VZID0gJ2VsbGllX2FkdmVudHVyZV9zYXZlX3YxJztcblxuY29uc3QgVkFMSURfQ0lUWV9JRFMgPSBuZXcgU2V0PENpdHlJZD4oW1xuICAnZ3JlZW5sYW5kJyxcbiAgJ2NhbmFkYScsXG4gICdzY290bGFuZCcsXG4gICdhdGxhbnRpcycsXG4gICdtYWNodXBpY2NodScsXG4gICd0dXJrZXknLFxuICAnbm9ydGhhbWVyaWNhJyxcbiAgJ2NoaW5hJyxcbiAgJ2FmcmljYScsXG4gICdhbWF6b24nLFxuXSk7XG5cbmV4cG9ydCBjb25zdCBERUZBVUxUX1NBVkU6IFNhdmVTdGF0ZSA9IHtcbiAgc2NoZW1hVmVyc2lvbjogMSxcbiAgY3VycmVudExvY2F0aW9uSWQ6ICdsb25nX2lzbGFuZCcsXG4gIGNvbGxlY3RlZEtleXM6IFtdLFxuICB1bmxvY2tlZFBob3RvczogW10sXG4gIHVubG9ja2VkTGVnZW5kczogZmFsc2UsXG4gIGdhdGVzT3BlbmVkOiBmYWxzZSxcbiAgbXV0ZWQ6IGZhbHNlLFxufTtcblxuY29uc3QgbWVtb3J5RmFsbGJhY2sgPSBuZXcgTWFwPHN0cmluZywgdW5rbm93bj4oKTtcblxuZnVuY3Rpb24gcmVhZEZhbGxiYWNrPFQ+KGtleTogc3RyaW5nLCBmYWxsYmFjazogVCk6IFQge1xuICBpZiAobWVtb3J5RmFsbGJhY2suaGFzKGtleSkpIHtcbiAgICByZXR1cm4gbWVtb3J5RmFsbGJhY2suZ2V0KGtleSkgYXMgVDtcbiAgfVxuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IHdpbmRvdy5sb2NhbFN0b3JhZ2UuZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgIT09IG51bGwpIHtcbiAgICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIFNhbmRib3hlZCBpZnJhbWUgdGhyb3dzIFNlY3VyaXR5RXJyb3Igb24gbG9jYWxTdG9yYWdlXG4gIH1cbiAgcmV0dXJuIGZhbGxiYWNrO1xufVxuXG5mdW5jdGlvbiB3cml0ZUZhbGxiYWNrPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IHZvaWQge1xuICBtZW1vcnlGYWxsYmFjay5zZXQoa2V5LCB2YWx1ZSk7XG4gIHRyeSB7XG4gICAgd2luZG93LmxvY2FsU3RvcmFnZS5zZXRJdGVtKGtleSwgSlNPTi5zdHJpbmdpZnkodmFsdWUpKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gU2FuZGJveGVkIGlmcmFtZSB0aHJvd3MgU2VjdXJpdHlFcnJvciBvbiBsb2NhbFN0b3JhZ2VcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gc2FuaXRpemVTYXZlKHJhdzogdW5rbm93bik6IFNhdmVTdGF0ZSB7XG4gIGlmICghcmF3IHx8IHR5cGVvZiByYXcgIT09ICdvYmplY3QnKSB7XG4gICAgcmV0dXJuIHN0cnVjdHVyZWRDbG9uZShERUZBVUxUX1NBVkUpO1xuICB9XG4gIGNvbnN0IG9iaiA9IHJhdyBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcbiAgY29uc3Qga2V5c1JhdyA9IEFycmF5LmlzQXJyYXkob2JqLmNvbGxlY3RlZEtleXMpID8gb2JqLmNvbGxlY3RlZEtleXMgOiBbXTtcbiAgY29uc3QgY29sbGVjdGVkS2V5cyA9IEFycmF5LmZyb20oXG4gICAgbmV3IFNldChrZXlzUmF3LmZpbHRlcigoayk6IGsgaXMgQ2l0eUlkID0+IHR5cGVvZiBrID09PSAnc3RyaW5nJyAmJiBWQUxJRF9DSVRZX0lEUy5oYXMoayBhcyBDaXR5SWQpKSlcbiAgKTtcbiAgY29uc3QgcGhvdG9zUmF3ID0gQXJyYXkuaXNBcnJheShvYmoudW5sb2NrZWRQaG90b3MpID8gb2JqLnVubG9ja2VkUGhvdG9zIDogY29sbGVjdGVkS2V5cztcbiAgY29uc3QgdW5sb2NrZWRQaG90b3MgPSBBcnJheS5mcm9tKFxuICAgIG5ldyBTZXQoW1xuICAgICAgLi4ucGhvdG9zUmF3LmZpbHRlcigoayk6IGsgaXMgQ2l0eUlkID0+IHR5cGVvZiBrID09PSAnc3RyaW5nJyAmJiBWQUxJRF9DSVRZX0lEUy5oYXMoayBhcyBDaXR5SWQpKSxcbiAgICAgIC4uLmNvbGxlY3RlZEtleXMsXG4gICAgXSlcbiAgKTtcbiAgY29uc3QgY3VycmVudExvY2F0aW9uSWQgPVxuICAgIHR5cGVvZiBvYmouY3VycmVudExvY2F0aW9uSWQgPT09ICdzdHJpbmcnICYmIG9iai5jdXJyZW50TG9jYXRpb25JZC5sZW5ndGggPiAwXG4gICAgICA/IG9iai5jdXJyZW50TG9jYXRpb25JZFxuICAgICAgOiAnbG9uZ19pc2xhbmQnO1xuXG4gIHJldHVybiB7XG4gICAgc2NoZW1hVmVyc2lvbjogMSxcbiAgICBjdXJyZW50TG9jYXRpb25JZCxcbiAgICBjb2xsZWN0ZWRLZXlzLFxuICAgIHVubG9ja2VkUGhvdG9zLFxuICAgIHVubG9ja2VkTGVnZW5kczogQm9vbGVhbihvYmoudW5sb2NrZWRMZWdlbmRzKSB8fCBjb2xsZWN0ZWRLZXlzLmxlbmd0aCA+PSAxMCxcbiAgICBnYXRlc09wZW5lZDogQm9vbGVhbihvYmouZ2F0ZXNPcGVuZWQpICYmIGNvbGxlY3RlZEtleXMubGVuZ3RoID49IDEwLFxuICAgIG11dGVkOiBCb29sZWFuKG9iai5tdXRlZCksXG4gIH07XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU2F2ZSgpOiBQcm9taXNlPFNhdmVTdGF0ZT4ge1xuICBjb25zdCBzdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHRpbWVvdXQgPSBuZXcgUHJvbWlzZTxudWxsPigocmVzb2x2ZSkgPT4gc2V0VGltZW91dCgoKSA9PiByZXNvbHZlKG51bGwpLCA2MDApKTtcbiAgICAgIGNvbnN0IHJhdyA9IGF3YWl0IFByb21pc2UucmFjZShbc3RvcmFnZS5nZXQoU0FWRV9LRVksIG51bGwpLCB0aW1lb3V0XSk7XG4gICAgICByZXR1cm4gc2FuaXRpemVTYXZlKHJhdyk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gc3RydWN0dXJlZENsb25lKERFRkFVTFRfU0FWRSk7XG4gICAgfVxuICB9XG4gIHJldHVybiBzYW5pdGl6ZVNhdmUocmVhZEZhbGxiYWNrKFNBVkVfS0VZLCBudWxsKSk7XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBwZXJzaXN0U2F2ZShzdGF0ZTogU2F2ZVN0YXRlKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IGNsZWFuID0gc2FuaXRpemVTYXZlKHN0YXRlKTtcbiAgY29uc3Qgc3RvcmFnZSA9IHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBzdG9yYWdlLnNldChTQVZFX0tFWSwgY2xlYW4pO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCBiYWNrIHNhZmVseVxuICAgIH1cbiAgfVxuICB3cml0ZUZhbGxiYWNrKFNBVkVfS0VZLCBjbGVhbik7XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBjbGVhclNhdmUoKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2UpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgc3RvcmFnZS5kZWxldGUoU0FWRV9LRVkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlXG4gICAgfVxuICB9XG4gIG1lbW9yeUZhbGxiYWNrLmRlbGV0ZShTQVZFX0tFWSk7XG4gIHRyeSB7XG4gICAgd2luZG93LmxvY2FsU3RvcmFnZS5yZW1vdmVJdGVtKFNBVkVfS0VZKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoZ2V0U3RhdGU6ICgpID0+IFNhdmVTdGF0ZSk6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShcbiAgICAgICgpID0+ICh7XG4gICAgICAgIFtTQVZFX0tFWV06IHNhbml0aXplU2F2ZShnZXRTdGF0ZSgpKSxcbiAgICAgIH0pLFxuICAgICAgeyBpbnRlcnZhbE1zOiAxMDAwMCB9XG4gICAgKTtcbiAgfVxuICByZXR1cm4gKCkgPT4ge307XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBoaWRlVG91Y2hHYW1lcGFkKCk6IHZvaWQge1xuICB0cnkge1xuICAgIHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhudWxsKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIHdoZW4gZ2FtZXBhZCBTREsgaXNuJ3QgbG9hZGVkXG4gIH1cbn1cbiIsICJpbXBvcnQgeyBDSVRJRVMsIFNUQVJUX0xPQ0FUSU9OIH0gZnJvbSAnLi9kYXRhL2NpdGllcyc7XG5pbXBvcnQgeyBwZXJzaXN0U2F2ZSwgcmVnaXN0ZXJBdXRvU2F2ZSB9IGZyb20gJy4vcGxhdGZvcm0nO1xuaW1wb3J0IHsgQ2l0eUlkLCBHYW1lU2NyZWVuU3RhdGUsIFNhdmVTdGF0ZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5jbGFzcyBHYW1lU3RhdGVTdG9yZSB7XG4gIHB1YmxpYyBzYXZlOiBTYXZlU3RhdGUgPSB7XG4gICAgc2NoZW1hVmVyc2lvbjogMSxcbiAgICBjdXJyZW50TG9jYXRpb25JZDogU1RBUlRfTE9DQVRJT04uaWQsXG4gICAgY29sbGVjdGVkS2V5czogW10sXG4gICAgdW5sb2NrZWRQaG90b3M6IFtdLFxuICAgIHVubG9ja2VkTGVnZW5kczogZmFsc2UsXG4gICAgZ2F0ZXNPcGVuZWQ6IGZhbHNlLFxuICAgIG11dGVkOiBmYWxzZSxcbiAgfTtcblxuICBwdWJsaWMgdGl0bGVEaXNtaXNzZWQgPSBmYWxzZTtcbiAgcHVibGljIHNjcmFwYm9va09wZW4gPSBmYWxzZTtcbiAgcHVibGljIHNjcmVlbjogR2FtZVNjcmVlblN0YXRlID0gJ3RpdGxlJztcbiAgcHVibGljIHNjZW5lTmFtZSA9ICdCb290U2NlbmUnO1xuICBwdWJsaWMgY3VycmVudENpdHlJZDogQ2l0eUlkIHwgbnVsbCA9IG51bGw7XG4gIHB1YmxpYyBhY3RpdmVTZWFyY2hJdGVtOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHVibGljIGZvdW5kSXRlbXM6IHN0cmluZ1tdID0gW107XG4gIHB1YmxpYyBwZW5hbHR5QWN0aXZlID0gZmFsc2U7XG4gIHB1YmxpYyBpbnNlcnRlZExvY2tzOiBDaXR5SWRbXSA9IFtdO1xuICBwdWJsaWMgYWN0aXZlU29uZ0lkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHVibGljIGFjdGl2ZUd1YXJkaWFuczogQ2l0eUlkW10gPSBDSVRJRVMubWFwKChjKSA9PiBjLmlkKTtcbiAgcHJpdmF0ZSBhdXRvU2F2ZVJlZ2lzdGVyZWQgPSBmYWxzZTtcblxuICBwdWJsaWMgaHlkcmF0ZShsb2FkZWQ6IFNhdmVTdGF0ZSk6IHZvaWQge1xuICAgIHRoaXMuc2F2ZSA9IGxvYWRlZDtcbiAgICBpZiAoIXRoaXMuYXV0b1NhdmVSZWdpc3RlcmVkKSB7XG4gICAgICB0aGlzLmF1dG9TYXZlUmVnaXN0ZXJlZCA9IHRydWU7XG4gICAgICByZWdpc3RlckF1dG9TYXZlKCgpID0+IHRoaXMuc2F2ZSk7XG4gICAgfVxuICAgIHRoaXMuc3luY1dpbmRvd0dhbWUoKTtcbiAgfVxuXG4gIHB1YmxpYyBhZGRLZXkoY2l0eUlkOiBDaXR5SWQpOiBib29sZWFuIHtcbiAgICBjb25zdCBpc05ld1Bob3RvID0gIXRoaXMuc2F2ZS51bmxvY2tlZFBob3Rvcy5pbmNsdWRlcyhjaXR5SWQpO1xuICAgIGlmICghdGhpcy5zYXZlLmNvbGxlY3RlZEtleXMuaW5jbHVkZXMoY2l0eUlkKSkge1xuICAgICAgdGhpcy5zYXZlLmNvbGxlY3RlZEtleXMgPSBbLi4udGhpcy5zYXZlLmNvbGxlY3RlZEtleXMsIGNpdHlJZF07XG4gICAgfVxuICAgIGlmIChpc05ld1Bob3RvKSB7XG4gICAgICB0aGlzLnNhdmUudW5sb2NrZWRQaG90b3MgPSBbLi4udGhpcy5zYXZlLnVubG9ja2VkUGhvdG9zLCBjaXR5SWRdO1xuICAgIH1cbiAgICBpZiAodGhpcy5zYXZlLmNvbGxlY3RlZEtleXMubGVuZ3RoID49IDEwKSB7XG4gICAgICB0aGlzLnNhdmUudW5sb2NrZWRMZWdlbmRzID0gdHJ1ZTtcbiAgICB9XG4gICAgdm9pZCBwZXJzaXN0U2F2ZSh0aGlzLnNhdmUpO1xuICAgIHRoaXMuc3luY1dpbmRvd0dhbWUoKTtcbiAgICByZXR1cm4gaXNOZXdQaG90bztcbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tQaG90byhjaXR5SWQ6IENpdHlJZCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNhdmUudW5sb2NrZWRQaG90b3MuaW5jbHVkZXMoY2l0eUlkKSkge1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0aGlzLnNhdmUudW5sb2NrZWRQaG90b3MgPSBbLi4udGhpcy5zYXZlLnVubG9ja2VkUGhvdG9zLCBjaXR5SWRdO1xuICAgIHZvaWQgcGVyc2lzdFNhdmUodGhpcy5zYXZlKTtcbiAgICB0aGlzLnN5bmNXaW5kb3dHYW1lKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgc2V0U2NyYXBib29rT3BlbihvcGVuOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5zY3JhcGJvb2tPcGVuID0gb3BlbjtcbiAgICB0aGlzLnN5bmNXaW5kb3dHYW1lKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0TG9jYXRpb24obG9jYXRpb25JZDogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5zYXZlLmN1cnJlbnRMb2NhdGlvbklkID0gbG9jYXRpb25JZDtcbiAgICB2b2lkIHBlcnNpc3RTYXZlKHRoaXMuc2F2ZSk7XG4gICAgdGhpcy5zeW5jV2luZG93R2FtZSgpO1xuICB9XG5cbiAgcHVibGljIG1hcmtHYXRlc09wZW5lZCgpOiB2b2lkIHtcbiAgICB0aGlzLnNhdmUuZ2F0ZXNPcGVuZWQgPSB0cnVlO1xuICAgIHZvaWQgcGVyc2lzdFNhdmUodGhpcy5zYXZlKTtcbiAgICB0aGlzLnN5bmNXaW5kb3dHYW1lKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnNhdmUubXV0ZWQgPSBtdXRlZDtcbiAgICB2b2lkIHBlcnNpc3RTYXZlKHRoaXMuc2F2ZSk7XG4gICAgdGhpcy5zeW5jV2luZG93R2FtZSgpO1xuICB9XG5cbiAgcHVibGljIHJlc2V0UHJvZ3Jlc3MoKTogdm9pZCB7XG4gICAgdGhpcy5zYXZlID0ge1xuICAgICAgc2NoZW1hVmVyc2lvbjogMSxcbiAgICAgIGN1cnJlbnRMb2NhdGlvbklkOiBTVEFSVF9MT0NBVElPTi5pZCxcbiAgICAgIGNvbGxlY3RlZEtleXM6IFtdLFxuICAgICAgdW5sb2NrZWRQaG90b3M6IFtdLFxuICAgICAgdW5sb2NrZWRMZWdlbmRzOiBmYWxzZSxcbiAgICAgIGdhdGVzT3BlbmVkOiBmYWxzZSxcbiAgICAgIG11dGVkOiB0aGlzLnNhdmUubXV0ZWQsXG4gICAgfTtcbiAgICB0aGlzLnNjcmFwYm9va09wZW4gPSBmYWxzZTtcbiAgICB0aGlzLmluc2VydGVkTG9ja3MgPSBbXTtcbiAgICB0aGlzLmZvdW5kSXRlbXMgPSBbXTtcbiAgICB0aGlzLmFjdGl2ZVNlYXJjaEl0ZW0gPSBudWxsO1xuICAgIHRoaXMuY3VycmVudENpdHlJZCA9IG51bGw7XG4gICAgdm9pZCBwZXJzaXN0U2F2ZSh0aGlzLnNhdmUpO1xuICAgIHRoaXMuc3luY1dpbmRvd0dhbWUoKTtcbiAgfVxuXG4gIHB1YmxpYyBzeW5jV2luZG93R2FtZSgpOiB2b2lkIHtcbiAgICBpZiAoIXdpbmRvdy5nYW1lKSByZXR1cm47XG4gICAgd2luZG93LmdhbWUuc3RhdGUgPSB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgc2NlbmVOYW1lOiB0aGlzLnNjZW5lTmFtZSxcbiAgICAgIHNjb3JlOiB0aGlzLnNhdmUuY29sbGVjdGVkS2V5cy5sZW5ndGggKiAxMDAgKyAodGhpcy5zYXZlLmdhdGVzT3BlbmVkID8gNTAwIDogMCksXG4gICAgICBjb2xsZWN0ZWRLZXlzOiBbLi4udGhpcy5zYXZlLmNvbGxlY3RlZEtleXNdLFxuICAgICAgdW5sb2NrZWRQaG90b3M6IFsuLi50aGlzLnNhdmUudW5sb2NrZWRQaG90b3NdLFxuICAgICAgc2NyYXBib29rT3BlbjogdGhpcy5zY3JhcGJvb2tPcGVuLFxuICAgICAgY3VycmVudENpdHlJZDogdGhpcy5jdXJyZW50Q2l0eUlkLFxuICAgICAgY3VycmVudExvY2F0aW9uSWQ6IHRoaXMuc2F2ZS5jdXJyZW50TG9jYXRpb25JZCxcbiAgICAgIHVubG9ja2VkTGVnZW5kczogdGhpcy5zYXZlLnVubG9ja2VkTGVnZW5kcyxcbiAgICAgIGdhdGVzT3BlbmVkOiB0aGlzLnNhdmUuZ2F0ZXNPcGVuZWQsXG4gICAgICBhY3RpdmVTZWFyY2hJdGVtOiB0aGlzLmFjdGl2ZVNlYXJjaEl0ZW0sXG4gICAgICBmb3VuZEl0ZW1zOiBbLi4udGhpcy5mb3VuZEl0ZW1zXSxcbiAgICAgIHBlbmFsdHlBY3RpdmU6IHRoaXMucGVuYWx0eUFjdGl2ZSxcbiAgICAgIGluc2VydGVkTG9ja3M6IFsuLi50aGlzLmluc2VydGVkTG9ja3NdLFxuICAgICAgYWN0aXZlU29uZ0lkOiB0aGlzLmFjdGl2ZVNvbmdJZCxcbiAgICAgIGFjdGl2ZUd1YXJkaWFuczogWy4uLnRoaXMuYWN0aXZlR3VhcmRpYW5zXSxcbiAgICB9O1xuICB9XG59XG5cbmV4cG9ydCBjb25zdCBnYW1lU3RvcmUgPSBuZXcgR2FtZVN0YXRlU3RvcmUoKTtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBzb3VuZCB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB7IGdhbWVTdG9yZSB9IGZyb20gJy4uL2dhbWVTdGF0ZSc7XG5pbXBvcnQgeyBoaWRlVG91Y2hHYW1lcGFkLCBsb2FkU2F2ZSB9IGZyb20gJy4uL3BsYXRmb3JtJztcbmltcG9ydCB7IGRyYXdSb3VuZGVkQm94IH0gZnJvbSAnLi4vdWkva2F3YWlpVWknO1xuXG5leHBvcnQgY2xhc3MgQm9vdFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSByZWFkeVRvVHJhbnNpdGlvbiA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnQm9vdFNjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIGNvbnN0IHsgd2lkdGgsIGhlaWdodCB9ID0gdGhpcy5zY2FsZTtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zZXRCYWNrZ3JvdW5kQ29sb3IoJyM3Y2UyZWInKTtcblxuICAgIGNvbnN0IHBhbmVsVyA9IE1hdGgubWluKDQ2MCwgd2lkdGggLSA0OCk7XG4gICAgY29uc3QgcGFuZWxIID0gMTIwO1xuICAgIGNvbnN0IHB4ID0gd2lkdGggLyAyIC0gcGFuZWxXIC8gMjtcbiAgICBjb25zdCBweSA9IGhlaWdodCAvIDIgLSBwYW5lbEggLyAyO1xuXG4gICAgY29uc3QgcGFuZWwgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIGRyYXdSb3VuZGVkQm94KHBhbmVsLCBweCwgcHksIHBhbmVsVywgcGFuZWxILCAyNCwgMHhmZmY4ZmIsIDAuOTYsIDB4ZmY3ZWI2LCA0KTtcblxuICAgIHRoaXMuYWRkXG4gICAgICAudGV4dCh3aWR0aCAvIDIsIHB5ICsgMzQsIFwiTG9hZGluZyBFbGxpZSdzIEFkdmVudHVyZS4uLlwiLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIFZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcyNHB4JyxcbiAgICAgICAgY29sb3I6ICcjOWQxNzRkJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICBjb25zdCBiYXJCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgY29uc3QgYmFyVyA9IHBhbmVsVyAtIDU2O1xuICAgIGNvbnN0IGJhclggPSB3aWR0aCAvIDIgLSBiYXJXIC8gMjtcbiAgICBjb25zdCBiYXJZID0gcHkgKyA2ODtcbiAgICBkcmF3Um91bmRlZEJveChiYXJCZywgYmFyWCwgYmFyWSwgYmFyVywgMjIsIDExLCAweGZkZTJlZiwgMSwgMHhmOWE4ZDQsIDIpO1xuXG4gICAgY29uc3QgYmFyRmlsbCA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy5sb2FkLm9uKCdwcm9ncmVzcycsICh2YWw6IG51bWJlcikgPT4ge1xuICAgICAgYmFyRmlsbC5jbGVhcigpO1xuICAgICAgY29uc3QgZmlsbFcgPSBNYXRoLm1heCgxNiwgYmFyVyAqIHZhbCk7XG4gICAgICBkcmF3Um91bmRlZEJveChiYXJGaWxsLCBiYXJYLCBiYXJZLCBmaWxsVywgMjIsIDExLCAweGZmNWNhOCwgMSk7XG4gICAgfSk7XG5cbiAgICAvLyBDb3JlIGJhY2tncm91bmRzICYgc3ByaXRlcyBmb3IgaW5zdGFudCBUaXRsZSAmIFdvcmxkIE1hcCBsYXVuY2hcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3dvcmxkX21hcCcsICdhc3NldHMvYmFja2dyb3VuZHMvd29ybGRfbWFwLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZWxsaWUnLCAnYXNzZXRzL3Nwcml0ZXMvZWxsaWUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdhaXJwbGFuZScsICdhc3NldHMvc3ByaXRlcy9haXJwbGFuZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2Nsb3VkJywgJ2Fzc2V0cy9zcHJpdGVzL2Nsb3VkLnBuZycpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICBoaWRlVG91Y2hHYW1lcGFkKCk7XG4gICAgZ2FtZVN0b3JlLnNjZW5lTmFtZSA9ICdCb290U2NlbmUnO1xuICAgIGdhbWVTdG9yZS5zY3JlZW4gPSBnYW1lU3RvcmUudGl0bGVEaXNtaXNzZWQgPyAncGxheWluZycgOiAndGl0bGUnO1xuICAgIGdhbWVTdG9yZS5zeW5jV2luZG93R2FtZSgpO1xuXG4gICAgdm9pZCB0aGlzLmZpbmlzaEJvb3QoKTtcbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgZmluaXNoQm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgUHJvbWlzZS5yYWNlKFtcbiAgICAgICAgZG9jdW1lbnQuZm9udHMucmVhZHksXG4gICAgICAgIG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiBzZXRUaW1lb3V0KHJlc29sdmUsIDYwMCkpLFxuICAgICAgXSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBQcm9jZWVkIGNsZWFubHkgZXZlbiBpZiBmb250cyBBUEkgcmVqZWN0c1xuICAgIH1cblxuICAgIGNvbnN0IGxvYWRlZCA9IGF3YWl0IGxvYWRTYXZlKCk7XG4gICAgZ2FtZVN0b3JlLmh5ZHJhdGUobG9hZGVkKTtcbiAgICBzb3VuZC5zZXRNdXRlZChsb2FkZWQubXV0ZWQpO1xuXG4gICAgaWYgKCF0aGlzLnJlYWR5VG9UcmFuc2l0aW9uICYmIHRoaXMuc2NlbmUuaXNBY3RpdmUoJ0Jvb3RTY2VuZScpKSB7XG4gICAgICB0aGlzLnJlYWR5VG9UcmFuc2l0aW9uID0gdHJ1ZTtcbiAgICAgIHRoaXMuc2NlbmUuc3RhcnQoJ1dvcmxkTWFwU2NlbmUnKTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBDaG9pclNvbmdEZWYsIENpdHlJZCB9IGZyb20gJy4uL3R5cGVzJztcblxuLy8gTUlESSBub3RlIGhlbHBlcnMgZm9yIGNsZWFuIGhhcm1vbnkgd3JpdGluZ1xuY29uc3QgQzMgPSA0OCwgRDMgPSA1MCwgRWIzID0gNTEsIEUzID0gNTIsIEYzID0gNTMsIEczID0gNTUsIEFiMyA9IDU2LCBBMyA9IDU3LCBCYjMgPSA1OCwgQjMgPSA1OTtcbmNvbnN0IEM0ID0gNjAsIEQ0ID0gNjIsIEViNCA9IDYzLCBFNCA9IDY0LCBGNCA9IDY1LCBGczQgPSA2NiwgRzQgPSA2NywgQWI0ID0gNjgsIEE0ID0gNjksIEJiNCA9IDcwLCBCNCA9IDcxO1xuY29uc3QgQzUgPSA3MiwgRDUgPSA3NCwgRWI1ID0gNzUsIEU1ID0gNzYsIEY1ID0gNzcsIEZzNSA9IDc4LCBHNSA9IDc5LCBBYjUgPSA4MCwgQTUgPSA4MSwgQmI1ID0gODIsIEI1ID0gODM7XG5jb25zdCBDNiA9IDg0LCBENiA9IDg2LCBFNiA9IDg4O1xuXG50eXBlIEV2ZW50TGlzdCA9IEFycmF5PFtudW1iZXIsIG51bWJlciwgbnVtYmVyXT47XG5cbmZ1bmN0aW9uIG1ha2VBcnAoY2hvcmRzOiBudW1iZXJbXVtdLCBzdGVwc1BlckJhciA9IDE2KTogRXZlbnRMaXN0IHtcbiAgY29uc3Qgb3V0OiBFdmVudExpc3QgPSBbXTtcbiAgY2hvcmRzLmZvckVhY2goKGNob3JkLCBiYXIpID0+IHtcbiAgICBjb25zdCBiYXNlID0gYmFyICogc3RlcHNQZXJCYXI7XG4gICAgZm9yIChsZXQgcyA9IDA7IHMgPCBzdGVwc1BlckJhcjsgcyArPSAyKSB7XG4gICAgICBvdXQucHVzaChbYmFzZSArIHMsIGNob3JkWyhzIC8gMikgJSBjaG9yZC5sZW5ndGhdLCAyXSk7XG4gICAgfVxuICB9KTtcbiAgcmV0dXJuIG91dDtcbn1cblxuZnVuY3Rpb24gbWFrZUJhc3Mocm9vdHM6IG51bWJlcltdLCBzdGVwc1BlckJhciA9IDE2KTogRXZlbnRMaXN0IHtcbiAgY29uc3Qgb3V0OiBFdmVudExpc3QgPSBbXTtcbiAgcm9vdHMuZm9yRWFjaCgocm9vdCwgYmFyKSA9PiB7XG4gICAgY29uc3QgYmFzZSA9IGJhciAqIHN0ZXBzUGVyQmFyO1xuICAgIG91dC5wdXNoKFtiYXNlLCByb290LCAzXSk7XG4gICAgb3V0LnB1c2goW2Jhc2UgKyA0LCByb290ICsgNywgMl0pO1xuICAgIG91dC5wdXNoKFtiYXNlICsgOCwgcm9vdCwgM10pO1xuICAgIG91dC5wdXNoKFtiYXNlICsgMTIsIHJvb3QgKyA3LCAyXSk7XG4gIH0pO1xuICByZXR1cm4gb3V0O1xufVxuXG5mdW5jdGlvbiBtYWtlUGFkKGNob3JkczogbnVtYmVyW11bXSwgc3RlcHNQZXJCYXIgPSAxNik6IEV2ZW50TGlzdCB7XG4gIGNvbnN0IG91dDogRXZlbnRMaXN0ID0gW107XG4gIGNob3Jkcy5mb3JFYWNoKChjaG9yZCwgYmFyKSA9PiB7XG4gICAgY29uc3QgYmFzZSA9IGJhciAqIHN0ZXBzUGVyQmFyO1xuICAgIGNob3JkLmZvckVhY2goKG4pID0+IG91dC5wdXNoKFtiYXNlLCBuLCBzdGVwc1BlckJhciAtIDFdKSk7XG4gIH0pO1xuICByZXR1cm4gb3V0O1xufVxuXG5mdW5jdGlvbiBtYWtlTWFyaW1iYShjaG9yZHM6IG51bWJlcltdW10sIHN0ZXBzUGVyQmFyID0gMTYpOiBFdmVudExpc3Qge1xuICBjb25zdCBvdXQ6IEV2ZW50TGlzdCA9IFtdO1xuICBjaG9yZHMuZm9yRWFjaCgoY2hvcmQsIGJhcikgPT4ge1xuICAgIGNvbnN0IGJhc2UgPSBiYXIgKiBzdGVwc1BlckJhcjtcbiAgICBbMCwgMywgNiwgOCwgMTEsIDE0XS5mb3JFYWNoKChvZmYsIGlkeCkgPT4ge1xuICAgICAgaWYgKG9mZiA8IHN0ZXBzUGVyQmFyKSB7XG4gICAgICAgIG91dC5wdXNoKFtiYXNlICsgb2ZmLCBjaG9yZFtpZHggJSBjaG9yZC5sZW5ndGhdLCAyXSk7XG4gICAgICB9XG4gICAgfSk7XG4gIH0pO1xuICByZXR1cm4gb3V0O1xufVxuXG5mdW5jdGlvbiBtYWtlQmVsbFNwYXJrbGUodG9wTm90ZXM6IG51bWJlcltdLCBzdGVwc1BlckJhciA9IDE2KTogRXZlbnRMaXN0IHtcbiAgY29uc3Qgb3V0OiBFdmVudExpc3QgPSBbXTtcbiAgdG9wTm90ZXMuZm9yRWFjaCgobiwgYmFyKSA9PiB7XG4gICAgY29uc3QgYmFzZSA9IGJhciAqIHN0ZXBzUGVyQmFyO1xuICAgIG91dC5wdXNoKFtiYXNlICsgMiwgbiwgMl0pO1xuICAgIG91dC5wdXNoKFtiYXNlICsgNiwgbiArIDQsIDJdKTtcbiAgICBvdXQucHVzaChbYmFzZSArIDEwLCBuICsgNywgMl0pO1xuICAgIG91dC5wdXNoKFtiYXNlICsgMTQsIG4gKyAxMiwgMl0pO1xuICB9KTtcbiAgcmV0dXJuIG91dDtcbn1cblxuZXhwb3J0IGNvbnN0IENIT0lSX1NPTkdTOiBDaG9pclNvbmdEZWZbXSA9IFtcbiAge1xuICAgIGlkOiAnc3RhcmxpZ2h0X2V4cGVkaXRpb24nLFxuICAgIHRpdGxlOiAnU3RhcmxpZ2h0IEV4cGVkaXRpb24nLFxuICAgIHN1YnRpdGxlOiAnVXBiZWF0IEFkdmVudHVyZSBNYXJjaCcsXG4gICAgYnBtOiAxMTYsXG4gICAgYmVhdHNQZXJCYXI6IDQsXG4gICAgYmFyczogNCxcbiAgICBjb2xvckhleDogJyNmNDcyYjYnLFxuICAgIHBhcnRzOiB7XG4gICAgICAvLyBDIC0gRyAtIEFtIC0gRiBwcm9ncmVzc2lvbiAoMTYgc3RlcHMvYmFyID0gNjQgc3RlcHMpXG4gICAgICBtYWNodXBpY2NodTogWyAvLyBMZWFkIFBhbmZsdXRlIG1lbG9keVxuICAgICAgICBbMCwgRTUsIDNdLCBbNCwgRzUsIDNdLCBbOCwgQzYsIDRdLCBbMTIsIEc1LCAzXSxcbiAgICAgICAgWzE2LCBCNSwgM10sIFsyMCwgRzUsIDNdLCBbMjQsIEQ1LCA2XSxcbiAgICAgICAgWzMyLCBFNSwgM10sIFszNiwgQTUsIDNdLCBbNDAsIEM2LCA0XSwgWzQ0LCBBNSwgM10sXG4gICAgICAgIFs0OCwgQTUsIDNdLCBbNTIsIEY1LCAzXSwgWzU2LCBHNSwgNl0sXG4gICAgICBdLFxuICAgICAgc2NvdGxhbmQ6IFsgLy8gT2NhcmluYSBjb3VudGVybWVsb2R5XG4gICAgICAgIFsyLCBHNSwgMl0sIFs2LCBFNSwgMl0sIFsxMCwgRTUsIDRdLFxuICAgICAgICBbMTgsIEQ1LCAyXSwgWzIyLCBCNCwgMl0sIFsyNiwgRzUsIDRdLFxuICAgICAgICBbMzQsIEM1LCAyXSwgWzM4LCBFNSwgMl0sIFs0MiwgQTUsIDRdLFxuICAgICAgICBbNTAsIEM1LCAyXSwgWzU0LCBBNCwgMl0sIFs1OCwgRDUsIDRdLFxuICAgICAgXSxcbiAgICAgIGdyZWVubGFuZDogbWFrZUJlbGxTcGFya2xlKFtDNSwgRzQsIEE0LCBGNF0pLFxuICAgICAgY2FuYWRhOiBtYWtlTWFyaW1iYShbW0M0LCBFNCwgRzRdLCBbRzQsIEI0LCBENV0sIFtBNCwgQzUsIEU1XSwgW0Y0LCBBNCwgQzVdXSksXG4gICAgICBhdGxhbnRpczogbWFrZUFycChbW0M0LCBFNCwgRzQsIEM1XSwgW0czLCBCMywgRDQsIEc0XSwgW0EzLCBDNCwgRTQsIEE0XSwgW0YzLCBBMywgQzQsIEY0XV0pLFxuICAgICAgdHVya2V5OiBtYWtlQmFzcyhbQzMsIEczLCBBMywgRjNdKSxcbiAgICAgIG5vcnRoYW1lcmljYTogWyAvLyBXYXJtIHdvb2RsYW5kIGhvcm4gaGFybW9ueVxuICAgICAgICBbMCwgQzQsIDhdLCBbOCwgRzQsIDZdLFxuICAgICAgICBbMTYsIEIzLCA4XSwgWzI0LCBENCwgNl0sXG4gICAgICAgIFszMiwgQzQsIDhdLCBbNDAsIEU0LCA2XSxcbiAgICAgICAgWzQ4LCBBMywgOF0sIFs1NiwgQzQsIDZdLFxuICAgICAgXSxcbiAgICAgIGNoaW5hOiBbIC8vIEd1emhlbmcgcGVudGF0b25pYyBmbG91cmlzaFxuICAgICAgICBbMCwgRzUsIDFdLCBbMSwgQTUsIDFdLCBbMiwgQzYsIDJdLCBbMTIsIEU1LCAyXSwgWzE0LCBHNSwgMl0sXG4gICAgICAgIFsxNiwgRDUsIDFdLCBbMTcsIEU1LCAxXSwgWzE4LCBHNSwgMl0sIFsyOCwgQjQsIDJdLCBbMzAsIEQ1LCAyXSxcbiAgICAgICAgWzMyLCBFNSwgMV0sIFszMywgRzUsIDFdLCBbMzQsIEE1LCAyXSwgWzQ0LCBDNSwgMl0sIFs0NiwgRTUsIDJdLFxuICAgICAgICBbNDgsIEM1LCAxXSwgWzQ5LCBENSwgMV0sIFs1MCwgRjUsIDJdLCBbNjAsIEE0LCAyXSwgWzYyLCBDNSwgMl0sXG4gICAgICBdLFxuICAgICAgYWZyaWNhOiBtYWtlUGFkKFtbRTQsIEc0XSwgW0Q0LCBHNF0sIFtFNCwgQTRdLCBbRjQsIEE0XV0pLFxuICAgICAgYW1hem9uOiBtYWtlQXJwKFtbRzQsIEM1LCBFNSwgRzVdLCBbRDQsIEc0LCBCNCwgRDVdLCBbRTQsIEE0LCBDNSwgRTVdLCBbQzQsIEY0LCBBNCwgQzVdXSksXG4gICAgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnbGFudGVybnNfY29yYWxfc2VhJyxcbiAgICB0aXRsZTogJ0xhbnRlcm5zIE92ZXIgQ29yYWwgU2VhJyxcbiAgICBzdWJ0aXRsZTogJ0RyZWFteSAzLzQgV2FsdHonLFxuICAgIGJwbTogMTAwLFxuICAgIGJlYXRzUGVyQmFyOiAzLFxuICAgIGJhcnM6IDQsXG4gICAgY29sb3JIZXg6ICcjMzhiZGY4JyxcbiAgICAvLyAxMiBzdGVwcyBwZXIgYmFyICg0IGJhcnMgPSA0OCBzdGVwcykgaW4gRiBtYWpvcjogRiAtIERtIC0gQmIgLSBDXG4gICAgcGFydHM6IHtcbiAgICAgIG1hY2h1cGljY2h1OiBbXG4gICAgICAgIFswLCBBNSwgNF0sIFs0LCBGNSwgNF0sIFs4LCBDNSwgM10sXG4gICAgICAgIFsxMiwgQTUsIDRdLCBbMTYsIEY1LCA0XSwgWzIwLCBENSwgM10sXG4gICAgICAgIFsyNCwgQmI1LCA0XSwgWzI4LCBHNSwgNF0sIFszMiwgRDUsIDNdLFxuICAgICAgICBbMzYsIEc1LCA0XSwgWzQwLCBFNSwgNF0sIFs0NCwgQzUsIDNdLFxuICAgICAgXSxcbiAgICAgIHNjb3RsYW5kOiBbXG4gICAgICAgIFsyLCBDNSwgMl0sIFs2LCBBNCwgMl0sIFsxMCwgRjUsIDJdLFxuICAgICAgICBbMTQsIEQ1LCAyXSwgWzE4LCBBNCwgMl0sIFsyMiwgRjUsIDJdLFxuICAgICAgICBbMjYsIEY1LCAyXSwgWzMwLCBENSwgMl0sIFszNCwgQmI0LCAyXSxcbiAgICAgICAgWzM4LCBFNSwgMl0sIFs0MiwgQzUsIDJdLCBbNDYsIEc0LCAyXSxcbiAgICAgIF0sXG4gICAgICBncmVlbmxhbmQ6IFtcbiAgICAgICAgWzAsIEY1LCAyXSwgWzQsIEE1LCAyXSwgWzgsIEM2LCAyXSxcbiAgICAgICAgWzEyLCBENSwgMl0sIFsxNiwgRjUsIDJdLCBbMjAsIEE1LCAyXSxcbiAgICAgICAgWzI0LCBCYjQsIDJdLCBbMjgsIEQ1LCAyXSwgWzMyLCBGNSwgMl0sXG4gICAgICAgIFszNiwgQzUsIDJdLCBbNDAsIEU1LCAyXSwgWzQ0LCBHNSwgMl0sXG4gICAgICBdLFxuICAgICAgY2FuYWRhOiBtYWtlTWFyaW1iYShbW0Y0LCBBNCwgQzVdLCBbRDQsIEY0LCBBNF0sIFtCYjQsIEQ1LCBGNV0sIFtDNCwgRTQsIEc0XV0sIDEyKSxcbiAgICAgIGF0bGFudGlzOiBtYWtlQXJwKFtbRjQsIEE0LCBDNSwgRjVdLCBbRDQsIEY0LCBBNCwgRDVdLCBbQmIzLCBENCwgRjQsIEJiNF0sIFtDNCwgRTQsIEc0LCBDNV1dLCAxMiksXG4gICAgICB0dXJrZXk6IFtcbiAgICAgICAgWzAsIEYzLCA0XSwgWzQsIEM0LCAyXSwgWzgsIEEzLCAyXSxcbiAgICAgICAgWzEyLCBEMywgNF0sIFsxNiwgQTMsIDJdLCBbMjAsIEYzLCAyXSxcbiAgICAgICAgWzI0LCBCYjMsIDRdLCBbMjgsIEY0LCAyXSwgWzMyLCBENCwgMl0sXG4gICAgICAgIFszNiwgQzMsIDRdLCBbNDAsIEczLCAyXSwgWzQ0LCBFMywgMl0sXG4gICAgICBdLFxuICAgICAgbm9ydGhhbWVyaWNhOiBbXG4gICAgICAgIFswLCBGNCwgMTBdLCBbMTIsIEQ0LCAxMF0sIFsyNCwgRDQsIDEwXSwgWzM2LCBFNCwgMTBdLFxuICAgICAgXSxcbiAgICAgIGNoaW5hOiBbXG4gICAgICAgIFswLCBDNSwgMl0sIFszLCBGNSwgMl0sIFs2LCBBNSwgMl0sIFs5LCBDNiwgMl0sXG4gICAgICAgIFsxMiwgQTQsIDJdLCBbMTUsIEQ1LCAyXSwgWzE4LCBGNSwgMl0sIFsyMSwgQTUsIDJdLFxuICAgICAgICBbMjQsIEQ1LCAyXSwgWzI3LCBGNSwgMl0sIFszMCwgQmI1LCAyXSwgWzMzLCBGNSwgMl0sXG4gICAgICAgIFszNiwgRTUsIDJdLCBbMzksIEc1LCAyXSwgWzQyLCBDNiwgMl0sIFs0NSwgRzUsIDJdLFxuICAgICAgXSxcbiAgICAgIGFmcmljYTogbWFrZVBhZChbW0E0LCBDNV0sIFtGNCwgQTRdLCBbRjQsIEJiNF0sIFtHNCwgQzVdXSwgMTIpLFxuICAgICAgYW1hem9uOiBtYWtlQXJwKFtbQzUsIEY1LCBBNV0sIFtBNCwgRDUsIEY1XSwgW0Y0LCBCYjQsIEQ1XSwgW0c0LCBDNSwgRTVdXSwgMTIpLFxuICAgIH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3N1bW1pdF9yYWluYm93X2JlbGxzJyxcbiAgICB0aXRsZTogJ1N1bW1pdCBvZiBSYWluYm93IEJlbGxzJyxcbiAgICBzdWJ0aXRsZTogJ1NwYXJrbGluZyBGZXN0aXZhbCBEYW5jZScsXG4gICAgYnBtOiAxMjQsXG4gICAgYmVhdHNQZXJCYXI6IDQsXG4gICAgYmFyczogNCxcbiAgICBjb2xvckhleDogJyNmYmJmMjQnLFxuICAgIC8vIEcgbWFqb3IgcGVudGF0b25pYyBib3VuY2U6IEcgLSBEIC0gRW0gLSBDXG4gICAgcGFydHM6IHtcbiAgICAgIG1hY2h1cGljY2h1OiBbXG4gICAgICAgIFswLCBENSwgMl0sIFsyLCBFNSwgMl0sIFs0LCBHNSwgNF0sIFs4LCBCNSwgM10sIFsxMiwgQTUsIDNdLFxuICAgICAgICBbMTYsIEZzNSwgM10sIFsyMCwgRDUsIDNdLCBbMjQsIEE1LCA2XSxcbiAgICAgICAgWzMyLCBHNSwgMl0sIFszNCwgQTUsIDJdLCBbMzYsIEI1LCA0XSwgWzQwLCBENiwgM10sIFs0NCwgQjUsIDNdLFxuICAgICAgICBbNDgsIEM2LCAzXSwgWzUyLCBHNSwgM10sIFs1NiwgRTUsIDZdLFxuICAgICAgXSxcbiAgICAgIHNjb3RsYW5kOiBbXG4gICAgICAgIFswLCBCNCwgM10sIFs0LCBENSwgM10sIFs4LCBHNSwgNF0sIFsxMiwgRnM1LCAzXSxcbiAgICAgICAgWzE2LCBENSwgM10sIFsyMCwgQTQsIDNdLCBbMjQsIEZzNSwgNl0sXG4gICAgICAgIFszMiwgRTUsIDNdLCBbMzYsIEc1LCAzXSwgWzQwLCBCNSwgNF0sIFs0NCwgRzUsIDNdLFxuICAgICAgICBbNDgsIEc1LCAzXSwgWzUyLCBFNSwgM10sIFs1NiwgQzUsIDZdLFxuICAgICAgXSxcbiAgICAgIGdyZWVubGFuZDogbWFrZUJlbGxTcGFya2xlKFtHNCwgRDQsIEU0LCBDNF0pLFxuICAgICAgY2FuYWRhOiBtYWtlTWFyaW1iYShbW0c0LCBCNCwgRDVdLCBbRDQsIEZzNCwgQTRdLCBbRTQsIEc0LCBCNF0sIFtDNCwgRTQsIEc0XV0pLFxuICAgICAgYXRsYW50aXM6IG1ha2VBcnAoW1tHNCwgQjQsIEQ1LCBHNV0sIFtENCwgRnM0LCBBNCwgRDVdLCBbRTQsIEc0LCBCNCwgRTVdLCBbQzQsIEU0LCBHNCwgQzVdXSksXG4gICAgICB0dXJrZXk6IG1ha2VCYXNzKFtHMywgRDMsIEUzLCBDM10pLFxuICAgICAgbm9ydGhhbWVyaWNhOiBbXG4gICAgICAgIFswLCBHNCwgN10sIFs4LCBENCwgN10sXG4gICAgICAgIFsxNiwgRnM0LCA3XSwgWzI0LCBBNCwgN10sXG4gICAgICAgIFszMiwgRzQsIDddLCBbNDAsIEI0LCA3XSxcbiAgICAgICAgWzQ4LCBFNCwgN10sIFs1NiwgRzQsIDddLFxuICAgICAgXSxcbiAgICAgIGNoaW5hOiBbXG4gICAgICAgIFswLCBHNSwgMV0sIFsyLCBCNSwgMV0sIFs0LCBENiwgMl0sIFs4LCBCNSwgMl0sIFsxMiwgRzUsIDJdLFxuICAgICAgICBbMTYsIEE1LCAxXSwgWzE4LCBGczUsIDFdLCBbMjAsIEQ1LCAyXSwgWzI0LCBBNSwgMl0sIFsyOCwgRnM1LCAyXSxcbiAgICAgICAgWzMyLCBFNSwgMV0sIFszNCwgRzUsIDFdLCBbMzYsIEI1LCAyXSwgWzQwLCBHNSwgMl0sIFs0NCwgRTUsIDJdLFxuICAgICAgICBbNDgsIEM1LCAxXSwgWzUwLCBFNSwgMV0sIFs1MiwgRzUsIDJdLCBbNTYsIEM2LCAyXSwgWzYwLCBHNSwgMl0sXG4gICAgICBdLFxuICAgICAgYWZyaWNhOiBtYWtlUGFkKFtbQjQsIEQ1XSwgW0E0LCBENV0sIFtCNCwgRTVdLCBbRzQsIEM1XV0pLFxuICAgICAgYW1hem9uOiBtYWtlQXJwKFtbRDUsIEc1LCBCNV0sIFtBNCwgRDUsIEZzNV0sIFtCNCwgRTUsIEc1XSwgW0c0LCBDNSwgRTVdXSksXG4gICAgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnbW9vbmxpdF9mb3Jlc3RfbHVsbGFieScsXG4gICAgdGl0bGU6ICdNb29ubGl0IEZvcmVzdCBMdWxsYWJ5JyxcbiAgICBzdWJ0aXRsZTogJ0NvenkgU3RhcnJ5IEhhcm1vbnknLFxuICAgIGJwbTogODgsXG4gICAgYmVhdHNQZXJCYXI6IDQsXG4gICAgYmFyczogNCxcbiAgICBjb2xvckhleDogJyNhODU1ZjcnLFxuICAgIC8vIEViIG1ham9yOiBFYiAtIENtIC0gQWIgLSBCYlxuICAgIHBhcnRzOiB7XG4gICAgICBtYWNodXBpY2NodTogW1xuICAgICAgICBbMCwgRzUsIDZdLCBbNiwgRWI1LCAyXSwgWzgsIEJiNSwgNl0sIFsxNCwgRzUsIDJdLFxuICAgICAgICBbMTYsIEViNSwgNl0sIFsyMiwgQzUsIDJdLCBbMjQsIEc1LCA2XSxcbiAgICAgICAgWzMyLCBBYjUsIDRdLCBbMzYsIEc1LCA0XSwgWzQwLCBGNSwgNF0sIFs0NCwgRWI1LCA0XSxcbiAgICAgICAgWzQ4LCBGNSwgNl0sIFs1NCwgRzUsIDJdLCBbNTYsIEJiNSwgNl0sXG4gICAgICBdLFxuICAgICAgc2NvdGxhbmQ6IFtcbiAgICAgICAgWzIsIEJiNCwgNF0sIFsxMCwgRzUsIDRdLFxuICAgICAgICBbMTgsIEc0LCA0XSwgWzI2LCBFYjUsIDRdLFxuICAgICAgICBbMzQsIEM1LCA0XSwgWzQyLCBBYjQsIDRdLFxuICAgICAgICBbNTAsIEQ1LCA0XSwgWzU4LCBGNSwgNF0sXG4gICAgICBdLFxuICAgICAgZ3JlZW5sYW5kOiBtYWtlQmVsbFNwYXJrbGUoW0ViNCwgQzQsIEFiMywgQmIzXSksXG4gICAgICBjYW5hZGE6IG1ha2VNYXJpbWJhKFtbRWI0LCBHNCwgQmI0XSwgW0M0LCBFYjQsIEc0XSwgW0FiNCwgQzUsIEViNV0sIFtCYjQsIEQ1LCBGNV1dKSxcbiAgICAgIGF0bGFudGlzOiBtYWtlQXJwKFtbRWI0LCBHNCwgQmI0LCBFYjVdLCBbQzQsIEViNCwgRzQsIEM1XSwgW0FiMywgQzQsIEViNCwgQWI0XSwgW0JiMywgRDQsIEY0LCBCYjRdXSksXG4gICAgICB0dXJrZXk6IG1ha2VCYXNzKFtFYjMsIEMzLCBBYjMsIEJiM10pLFxuICAgICAgbm9ydGhhbWVyaWNhOiBbXG4gICAgICAgIFswLCBFYjQsIDE0XSxcbiAgICAgICAgWzE2LCBDNCwgMTRdLFxuICAgICAgICBbMzIsIEFiMywgMTRdLFxuICAgICAgICBbNDgsIEJiMywgMTRdLFxuICAgICAgXSxcbiAgICAgIGNoaW5hOiBbXG4gICAgICAgIFs0LCBCYjUsIDJdLCBbOCwgRzUsIDJdLCBbMTIsIEViNSwgMl0sXG4gICAgICAgIFsyMCwgRzUsIDJdLCBbMjQsIEViNSwgMl0sIFsyOCwgQzUsIDJdLFxuICAgICAgICBbMzYsIEViNSwgMl0sIFs0MCwgQzUsIDJdLCBbNDQsIEFiNCwgMl0sXG4gICAgICAgIFs1MiwgRjUsIDJdLCBbNTYsIEQ1LCAyXSwgWzYwLCBCYjQsIDJdLFxuICAgICAgXSxcbiAgICAgIGFmcmljYTogbWFrZVBhZChbW0c0LCBCYjRdLCBbRWI0LCBHNF0sIFtDNCwgRWI0XSwgW0Q0LCBGNF1dKSxcbiAgICAgIGFtYXpvbjogbWFrZUFycChbW0JiNCwgRWI1LCBHNV0sIFtHNCwgQzUsIEViNV0sIFtFYjQsIEFiNCwgQzVdLCBbRjQsIEJiNCwgRDVdXSksXG4gICAgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZ3JhbmRfc3ltcGhvbnlfbGVnZW5kcycsXG4gICAgdGl0bGU6ICdHcmFuZCBTeW1waG9ueSBvZiBMZWdlbmRzJyxcbiAgICBzdWJ0aXRsZTogJ1RyaXVtcGhhbnQgRmluYWxlIEFudGhlbScsXG4gICAgYnBtOiAxMjgsXG4gICAgYmVhdHNQZXJCYXI6IDQsXG4gICAgYmFyczogNCxcbiAgICBjb2xvckhleDogJyMyZGQ0YmYnLFxuICAgIC8vIEQgbWFqb3IgYW50aGVtOiBEIC0gQSAtIEJtIC0gR1xuICAgIHBhcnRzOiB7XG4gICAgICBtYWNodXBpY2NodTogW1xuICAgICAgICBbMCwgQTUsIDRdLCBbNCwgRnM1LCAyXSwgWzYsIEc1LCAyXSwgWzgsIEE1LCA0XSwgWzEyLCBENiwgNF0sXG4gICAgICAgIFsxNiwgQzYgKyAxLCA0XSwgWzIwLCBBNSwgNF0sIFsyNCwgRTUsIDZdLFxuICAgICAgICBbMzIsIEI1LCA0XSwgWzM2LCBGczUsIDJdLCBbMzgsIEc1LCAyXSwgWzQwLCBBNSwgNF0sIFs0NCwgQjUsIDRdLFxuICAgICAgICBbNDgsIEc1LCA0XSwgWzUyLCBCNSwgNF0sIFs1NiwgRDYsIDZdLFxuICAgICAgXSxcbiAgICAgIHNjb3RsYW5kOiBbXG4gICAgICAgIFswLCBGczUsIDRdLCBbOCwgQTUsIDRdLCBbMTIsIEZzNSwgNF0sXG4gICAgICAgIFsxNiwgRTUsIDRdLCBbMjAsIEM1ICsgMSwgNF0sIFsyNCwgQTQsIDZdLFxuICAgICAgICBbMzIsIEQ1LCA0XSwgWzQwLCBGczUsIDRdLCBbNDQsIEQ1LCA0XSxcbiAgICAgICAgWzQ4LCBCNCwgNF0sIFs1MiwgRzUsIDRdLCBbNTYsIEI1LCA2XSxcbiAgICAgIF0sXG4gICAgICBncmVlbmxhbmQ6IG1ha2VCZWxsU3BhcmtsZShbRDQsIEEzLCBCMywgRzNdKSxcbiAgICAgIGNhbmFkYTogbWFrZU1hcmltYmEoW1tENCwgRnM0LCBBNF0sIFtBNCwgQzUgKyAxLCBFNV0sIFtCNCwgRDUsIEZzNV0sIFtHNCwgQjQsIEQ1XV0pLFxuICAgICAgYXRsYW50aXM6IG1ha2VBcnAoW1tENCwgRnM0LCBBNCwgRDVdLCBbQTMsIEM0ICsgMSwgRTQsIEE0XSwgW0IzLCBENCwgRnM0LCBCNF0sIFtHMywgQjMsIEQ0LCBHNF1dKSxcbiAgICAgIHR1cmtleTogbWFrZUJhc3MoW0QzLCBBMywgQjMsIEczXSksXG4gICAgICBub3J0aGFtZXJpY2E6IFtcbiAgICAgICAgWzAsIEQ0LCA3XSwgWzgsIEE0LCA3XSxcbiAgICAgICAgWzE2LCBDNCArIDEsIDddLCBbMjQsIEU0LCA3XSxcbiAgICAgICAgWzMyLCBCMywgN10sIFs0MCwgRnM0LCA3XSxcbiAgICAgICAgWzQ4LCBHNCwgN10sIFs1NiwgQjQsIDddLFxuICAgICAgXSxcbiAgICAgIGNoaW5hOiBbXG4gICAgICAgIFswLCBENSwgMV0sIFsyLCBGczUsIDFdLCBbNCwgQTUsIDJdLCBbOCwgRDYsIDJdLCBbMTIsIEE1LCAyXSxcbiAgICAgICAgWzE2LCBFNSwgMV0sIFsxOCwgQTUsIDFdLCBbMjAsIEM2ICsgMSwgMl0sIFsyNCwgQTUsIDJdLCBbMjgsIEU1LCAyXSxcbiAgICAgICAgWzMyLCBGczUsIDFdLCBbMzQsIEI1LCAxXSwgWzM2LCBENiwgMl0sIFs0MCwgQjUsIDJdLCBbNDQsIEZzNSwgMl0sXG4gICAgICAgIFs0OCwgRzUsIDFdLCBbNTAsIEI1LCAxXSwgWzUyLCBENiwgMl0sIFs1NiwgRzUsIDJdLCBbNjAsIEQ1LCAyXSxcbiAgICAgIF0sXG4gICAgICBhZnJpY2E6IG1ha2VQYWQoW1tGczQsIEE0XSwgW0U0LCBBNF0sIFtGczQsIEI0XSwgW0c0LCBCNF1dKSxcbiAgICAgIGFtYXpvbjogbWFrZUFycChbW0E0LCBENSwgRnM1XSwgW0U0LCBBNCwgQzUgKyAxXSwgW0ZzNCwgQjQsIEQ1XSwgW0Q0LCBHNCwgQjRdXSksXG4gICAgfSxcbiAgfSxcbl07XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRDaG9pclNvbmcoaWQ6IHN0cmluZyk6IENob2lyU29uZ0RlZiB7XG4gIHJldHVybiBDSE9JUl9TT05HUy5maW5kKChzKSA9PiBzLmlkID09PSBpZCkgPz8gQ0hPSVJfU09OR1NbMF07XG59XG5cbmV4cG9ydCBjb25zdCBHVUFSRElBTl9PUkRFUjogQ2l0eUlkW10gPSBbXG4gICdncmVlbmxhbmQnLFxuICAnY2FuYWRhJyxcbiAgJ3Njb3RsYW5kJyxcbiAgJ2F0bGFudGlzJyxcbiAgJ21hY2h1cGljY2h1JyxcbiAgJ3R1cmtleScsXG4gICdub3J0aGFtZXJpY2EnLFxuICAnY2hpbmEnLFxuICAnYWZyaWNhJyxcbiAgJ2FtYXpvbicsXG5dO1xuIiwgImltcG9ydCB7IENIT0lSX1NPTkdTLCBnZXRDaG9pclNvbmcgfSBmcm9tICcuL2RhdGEvY2hvaXJTb25ncyc7XG5pbXBvcnQgeyBDaXR5SWQgfSBmcm9tICcuL3R5cGVzJztcblxuZnVuY3Rpb24gbWlkaVRvRnJlcShtaWRpOiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gNDQwICogTWF0aC5wb3coMiwgKG1pZGkgLSA2OSkgLyAxMik7XG59XG5cbmNsYXNzIFNvdW5kRW5naW5lIHtcbiAgcHJpdmF0ZSBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgY2hvaXJCdXM6IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgZGVsYXlOb2RlOiBEZWxheU5vZGUgfCBudWxsID0gbnVsbDtcblxuICBwcml2YXRlIGJnbUF1ZGlvOiBIVE1MQXVkaW9FbGVtZW50IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgY3VycmVudEJnbVRyYWNrOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBtdXRlZCA9IGZhbHNlO1xuICBwcml2YXRlIHVubG9ja2VkID0gZmFsc2U7XG5cbiAgLy8gQ2hvaXIgc2NoZWR1bGVyIHN0YXRlXG4gIHByaXZhdGUgY2hvaXJQbGF5aW5nID0gZmFsc2U7XG4gIHByaXZhdGUgY3VycmVudFNvbmdJZCA9IENIT0lSX1NPTkdTWzBdLmlkO1xuICBwcml2YXRlIGFjdGl2ZUd1YXJkaWFucyA9IG5ldyBTZXQ8Q2l0eUlkPihbXG4gICAgJ2dyZWVubGFuZCcsXG4gICAgJ2NhbmFkYScsXG4gICAgJ3Njb3RsYW5kJyxcbiAgICAnYXRsYW50aXMnLFxuICAgICdtYWNodXBpY2NodScsXG4gICAgJ3R1cmtleScsXG4gICAgJ25vcnRoYW1lcmljYScsXG4gICAgJ2NoaW5hJyxcbiAgICAnYWZyaWNhJyxcbiAgICAnYW1hem9uJyxcbiAgXSk7XG4gIHByaXZhdGUgbmV4dFN0ZXBUaW1lID0gMDtcbiAgcHJpdmF0ZSBjdXJyZW50U3RlcCA9IDA7XG4gIHByaXZhdGUgc2NoZWR1bGVyVGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG9uQmVhdENhbGxiYWNrOiAoKHN0ZXA6IG51bWJlciwgYmVhdFB1bHNlOiBib29sZWFuKSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm11dGVkO1xuICB9XG5cbiAgcHVibGljIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5tdXRlZCA9IG11dGVkO1xuICAgIGlmICh0aGlzLm1hc3RlckdhaW4gJiYgdGhpcy5jdHgpIHtcbiAgICAgIHRoaXMubWFzdGVyR2Fpbi5nYWluLnNldFRhcmdldEF0VGltZShtdXRlZCA/IDAgOiAwLjg1LCB0aGlzLmN0eC5jdXJyZW50VGltZSwgMC4wNCk7XG4gICAgfVxuICAgIGlmICh0aGlzLmJnbUF1ZGlvKSB7XG4gICAgICB0aGlzLmJnbUF1ZGlvLm11dGVkID0gbXV0ZWQ7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVubG9jaygpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuY3R4KSB7XG4gICAgICBjb25zdCBBdWRpb0N0eCA9IHdpbmRvdy5BdWRpb0NvbnRleHQgfHwgKHdpbmRvdyBhcyB1bmtub3duIGFzIHsgd2Via2l0QXVkaW9Db250ZXh0OiB0eXBlb2YgQXVkaW9Db250ZXh0IH0pLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgIGlmIChBdWRpb0N0eCkge1xuICAgICAgICB0aGlzLmN0eCA9IG5ldyBBdWRpb0N0eCgpO1xuICAgICAgICB0aGlzLm1hc3RlckdhaW4gPSB0aGlzLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHRoaXMubWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gdGhpcy5tdXRlZCA/IDAgOiAwLjg1O1xuICAgICAgICB0aGlzLm1hc3RlckdhaW4uY29ubmVjdCh0aGlzLmN0eC5kZXN0aW5hdGlvbik7XG5cbiAgICAgICAgLy8gV2FybSBzdGVyZW8tbGlrZSBkZWxheSBzZW5kIGZvciB0aGUgZ3VhcmRpYW4gY2hvaXJcbiAgICAgICAgdGhpcy5jaG9pckJ1cyA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgdGhpcy5jaG9pckJ1cy5nYWluLnZhbHVlID0gMC43MjtcbiAgICAgICAgdGhpcy5jaG9pckJ1cy5jb25uZWN0KHRoaXMubWFzdGVyR2Fpbik7XG5cbiAgICAgICAgdGhpcy5kZWxheU5vZGUgPSB0aGlzLmN0eC5jcmVhdGVEZWxheSgwLjUpO1xuICAgICAgICB0aGlzLmRlbGF5Tm9kZS5kZWxheVRpbWUudmFsdWUgPSAwLjIyO1xuICAgICAgICBjb25zdCBkZWxheUZiID0gdGhpcy5jdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBkZWxheUZiLmdhaW4udmFsdWUgPSAwLjIyO1xuICAgICAgICBjb25zdCBkZWxheUZpbHRlciA9IHRoaXMuY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgICAgICBkZWxheUZpbHRlci50eXBlID0gJ2xvd3Bhc3MnO1xuICAgICAgICBkZWxheUZpbHRlci5mcmVxdWVuY3kudmFsdWUgPSAyMjAwO1xuICAgICAgICBjb25zdCB3ZXRHYWluID0gdGhpcy5jdHguY3JlYXRlR2FpbigpO1xuICAgICAgICB3ZXRHYWluLmdhaW4udmFsdWUgPSAwLjI0O1xuXG4gICAgICAgIHRoaXMuY2hvaXJCdXMuY29ubmVjdCh0aGlzLmRlbGF5Tm9kZSk7XG4gICAgICAgIHRoaXMuZGVsYXlOb2RlLmNvbm5lY3QoZGVsYXlGaWx0ZXIpO1xuICAgICAgICBkZWxheUZpbHRlci5jb25uZWN0KGRlbGF5RmIpO1xuICAgICAgICBkZWxheUZiLmNvbm5lY3QodGhpcy5kZWxheU5vZGUpO1xuICAgICAgICBkZWxheUZpbHRlci5jb25uZWN0KHdldEdhaW4pO1xuICAgICAgICB3ZXRHYWluLmNvbm5lY3QodGhpcy5tYXN0ZXJHYWluKTtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKHRoaXMuY3R4ICYmIHRoaXMuY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdm9pZCB0aGlzLmN0eC5yZXN1bWUoKTtcbiAgICB9XG4gICAgdGhpcy51bmxvY2tlZCA9IHRydWU7XG4gICAgaWYgKHRoaXMuY3VycmVudEJnbVRyYWNrICYmICF0aGlzLmNob2lyUGxheWluZykge1xuICAgICAgdGhpcy5lbnN1cmVCZ21TdGFydGVkKCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlCZ20odHJhY2s6ICdtYXAnIHwgJ3NlYXJjaCcgfCAnbm9uZScpOiB2b2lkIHtcbiAgICBpZiAodHJhY2sgPT09ICdub25lJykge1xuICAgICAgdGhpcy5jdXJyZW50QmdtVHJhY2sgPSBudWxsO1xuICAgICAgaWYgKHRoaXMuYmdtQXVkaW8pIHtcbiAgICAgICAgdGhpcy5iZ21BdWRpby5wYXVzZSgpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCB1cmwgPSB0cmFjayA9PT0gJ21hcCcgPyAnYXNzZXRzL2F1ZGlvL2JnbV9tYXAubXAzJyA6ICdhc3NldHMvYXVkaW8vYmdtX3NlYXJjaC5tcDMnO1xuICAgIGlmICh0aGlzLmN1cnJlbnRCZ21UcmFjayA9PT0gdXJsICYmIHRoaXMuYmdtQXVkaW8gJiYgIXRoaXMuYmdtQXVkaW8ucGF1c2VkKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuY3VycmVudEJnbVRyYWNrID0gdXJsO1xuICAgIGlmICghdGhpcy51bmxvY2tlZCkgcmV0dXJuO1xuICAgIHRoaXMuZW5zdXJlQmdtU3RhcnRlZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBlbnN1cmVCZ21TdGFydGVkKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdXJyZW50QmdtVHJhY2sgfHwgdGhpcy5jaG9pclBsYXlpbmcpIHJldHVybjtcbiAgICBpZiAodGhpcy5iZ21BdWRpbykge1xuICAgICAgaWYgKHRoaXMuYmdtQXVkaW8uZGF0YXNldC50cmFjayA9PT0gdGhpcy5jdXJyZW50QmdtVHJhY2spIHtcbiAgICAgICAgdGhpcy5iZ21BdWRpby5tdXRlZCA9IHRoaXMubXV0ZWQ7XG4gICAgICAgIGlmICh0aGlzLmJnbUF1ZGlvLnBhdXNlZCkge1xuICAgICAgICAgIHZvaWQgdGhpcy5iZ21BdWRpby5wbGF5KCkuY2F0Y2goKCkgPT4ge30pO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIHRoaXMuYmdtQXVkaW8ucGF1c2UoKTtcbiAgICB9XG4gICAgY29uc3QgYXVkaW8gPSBuZXcgQXVkaW8odGhpcy5jdXJyZW50QmdtVHJhY2spO1xuICAgIGF1ZGlvLmRhdGFzZXQudHJhY2sgPSB0aGlzLmN1cnJlbnRCZ21UcmFjaztcbiAgICBhdWRpby5sb29wID0gdHJ1ZTtcbiAgICBhdWRpby52b2x1bWUgPSAwLjM0O1xuICAgIGF1ZGlvLm11dGVkID0gdGhpcy5tdXRlZDtcbiAgICB0aGlzLmJnbUF1ZGlvID0gYXVkaW87XG4gICAgdm9pZCBhdWRpby5wbGF5KCkuY2F0Y2goKCkgPT4ge30pO1xuICB9XG5cbiAgcHJpdmF0ZSB0b25lKFxuICAgIGZyZXE6IG51bWJlcixcbiAgICBkdXJhdGlvbjogbnVtYmVyLFxuICAgIHR5cGU6IE9zY2lsbGF0b3JUeXBlLFxuICAgIHZvbHVtZTogbnVtYmVyLFxuICAgIGRlbGF5ID0gMCxcbiAgICBmcmVxRW5kPzogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdHggfHwgIXRoaXMubWFzdGVyR2FpbiB8fCB0aGlzLm11dGVkKSByZXR1cm47XG4gICAgY29uc3Qgbm93ID0gdGhpcy5jdHguY3VycmVudFRpbWUgKyBkZWxheTtcbiAgICBjb25zdCBvc2MgPSB0aGlzLmN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZ2FpbiA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBvc2MudHlwZSA9IHR5cGU7XG4gICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxLCBub3cpO1xuICAgIGlmIChmcmVxRW5kICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIG9zYy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZShNYXRoLm1heCg0MCwgZnJlcUVuZCksIG5vdyArIGR1cmF0aW9uKTtcbiAgICB9XG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAwMSwgbm93KTtcbiAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodm9sdW1lLCBub3cgKyAwLjAxNSk7XG4gICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDAxLCBub3cgKyBkdXJhdGlvbik7XG4gICAgb3NjLmNvbm5lY3QoZ2Fpbik7XG4gICAgZ2Fpbi5jb25uZWN0KHRoaXMubWFzdGVyR2Fpbik7XG4gICAgb3NjLnN0YXJ0KG5vdyk7XG4gICAgb3NjLnN0b3Aobm93ICsgZHVyYXRpb24gKyAwLjAyKTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5Q2xpY2soKTogdm9pZCB7XG4gICAgdGhpcy51bmxvY2soKTtcbiAgICB0aGlzLnRvbmUoNjYwLCAwLjA3LCAnc2luZScsIDAuMTYsIDAsIDg4MCk7XG4gIH1cblxuICBwdWJsaWMgcGxheVNlbGVjdEl0ZW0oKTogdm9pZCB7XG4gICAgdGhpcy51bmxvY2soKTtcbiAgICB0aGlzLnRvbmUoNTIzLjI1LCAwLjA5LCAndHJpYW5nbGUnLCAwLjE4LCAwKTtcbiAgICB0aGlzLnRvbmUoNjU5LjI1LCAwLjExLCAnc2luZScsIDAuMTgsIDAuMDQ1KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5Rmx5V2hvb3NoKCk6IHZvaWQge1xuICAgIHRoaXMudW5sb2NrKCk7XG4gICAgdGhpcy50b25lKDI0MCwgMC41NSwgJ3NpbmUnLCAwLjEzLCAwLCA1NDApO1xuICAgIHRoaXMudG9uZSgzNjAsIDAuNDUsICd0cmlhbmdsZScsIDAuMDgsIDAuMDgsIDcyMCk7XG4gIH1cblxuICBwdWJsaWMgcGxheUZpbmRTdWNjZXNzKCk6IHZvaWQge1xuICAgIHRoaXMudW5sb2NrKCk7XG4gICAgdGhpcy50b25lKDU4Ny4zMywgMC4xNCwgJ3RyaWFuZ2xlJywgMC4yMiwgMCk7XG4gICAgdGhpcy50b25lKDc4My45OSwgMC4xNiwgJ3RyaWFuZ2xlJywgMC4yMiwgMC4wNyk7XG4gICAgdGhpcy50b25lKDEwNDYuNSwgMC4yNCwgJ3NpbmUnLCAwLjI0LCAwLjE0KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5UGVuYWx0eUJ1enooKTogdm9pZCB7XG4gICAgdGhpcy51bmxvY2soKTtcbiAgICB0aGlzLnRvbmUoMTg1LCAwLjIyLCAnc2F3dG9vdGgnLCAwLjEyLCAwLCAxMzApO1xuICAgIHRoaXMudG9uZSgxNDUsIDAuMjYsICd0cmlhbmdsZScsIDAuMTYsIDAuMSwgMTEwKTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5S2V5RmFuZmFyZSgpOiB2b2lkIHtcbiAgICB0aGlzLnVubG9jaygpO1xuICAgIGNvbnN0IG5vdGVzID0gWzUyMy4yNSwgNjU5LjI1LCA3ODMuOTksIDEwNDYuNV07XG4gICAgbm90ZXMuZm9yRWFjaCgobiwgaWR4KSA9PiB7XG4gICAgICB0aGlzLnRvbmUobiwgMC4yNiArIGlkeCAqIDAuMDUsICd0cmlhbmdsZScsIDAuMjIsIGlkeCAqIDAuMDkpO1xuICAgICAgdGhpcy50b25lKG4gKiAyLCAwLjIyLCAnc2luZScsIDAuMSwgaWR4ICogMC4wOSk7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheUxvY2tTbmFwKGluZGV4OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnVubG9jaygpO1xuICAgIGNvbnN0IGJhc2UgPSA0NDAgKiBNYXRoLnBvdygxLjA2LCBpbmRleCk7XG4gICAgdGhpcy50b25lKGJhc2UsIDAuMTIsICd0cmlhbmdsZScsIDAuMjIsIDApO1xuICAgIHRoaXMudG9uZShiYXNlICogMS41LCAwLjIsICdzaW5lJywgMC4yLCAwLjA1KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5TG9ja01pc21hdGNoKCk6IHZvaWQge1xuICAgIHRoaXMudW5sb2NrKCk7XG4gICAgdGhpcy50b25lKDI2MCwgMC4xNCwgJ3NpbmUnLCAwLjE2LCAwLCAxOTApO1xuICB9XG5cbiAgcHVibGljIHBsYXlHYXRlT3BlbkZhbmZhcmUoKTogdm9pZCB7XG4gICAgdGhpcy51bmxvY2soKTtcbiAgICBjb25zdCBmYW5mYXJlID0gW1xuICAgICAgWzUyMy4yNSwgMF0sXG4gICAgICBbNjU5LjI1LCAwLjExXSxcbiAgICAgIFs3ODMuOTksIDAuMjJdLFxuICAgICAgWzEwNDYuNSwgMC4zNF0sXG4gICAgICBbOTg3Ljc3LCAwLjQ4XSxcbiAgICAgIFsxMDQ2LjUsIDAuNjJdLFxuICAgICAgWzEzMTguNSwgMC43OF0sXG4gICAgXTtcbiAgICBmYW5mYXJlLmZvckVhY2goKFtmcmVxLCBkZWxheV0pID0+IHtcbiAgICAgIHRoaXMudG9uZShmcmVxLCAwLjQ1LCAndHJpYW5nbGUnLCAwLjIyLCBkZWxheSk7XG4gICAgICB0aGlzLnRvbmUoZnJlcSAqIDAuNSwgMC40NSwgJ3NpbmUnLCAwLjE0LCBkZWxheSk7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheVRvZ2dsZUd1YXJkaWFuKGFjdGl2ZTogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMudW5sb2NrKCk7XG4gICAgaWYgKGFjdGl2ZSkge1xuICAgICAgdGhpcy50b25lKDU4Ny4zMywgMC4xLCAnc2luZScsIDAuMTgsIDAsIDc4NCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudG9uZSg0NDAsIDAuMSwgJ3NpbmUnLCAwLjE0LCAwLCAzMTApO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5Q2FtZXJhU25hcCgpOiB2b2lkIHtcbiAgICB0aGlzLnVubG9jaygpO1xuICAgIHRoaXMudG9uZSg5MjAsIDAuMDQ1LCAndHJpYW5nbGUnLCAwLjE4LCAwLCA0MjApO1xuICAgIHRoaXMudG9uZSgxMTc0LjY2LCAwLjEyLCAnc2luZScsIDAuMTYsIDAuMDU1LCAxNTY3Ljk4KTtcbiAgfVxuXG4gIC8vIC0tLS0gSW50ZXJhY3RpdmUgMTAtR3VhcmRpYW4gSGFybW9ueSBDaG9pciBTZXF1ZW5jZXIgLS0tLVxuXG4gIHB1YmxpYyBzdGFydENob2lyKHNvbmdJZD86IHN0cmluZywgb25CZWF0PzogKHN0ZXA6IG51bWJlciwgYmVhdFB1bHNlOiBib29sZWFuKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgdGhpcy51bmxvY2soKTtcbiAgICB0aGlzLnBsYXlCZ20oJ25vbmUnKTtcbiAgICBpZiAoc29uZ0lkKSB7XG4gICAgICB0aGlzLmN1cnJlbnRTb25nSWQgPSBzb25nSWQ7XG4gICAgfVxuICAgIHRoaXMub25CZWF0Q2FsbGJhY2sgPSBvbkJlYXQgPz8gbnVsbDtcbiAgICBpZiAodGhpcy5jaG9pclBsYXlpbmcpIHJldHVybjtcbiAgICB0aGlzLmNob2lyUGxheWluZyA9IHRydWU7XG4gICAgdGhpcy5jdXJyZW50U3RlcCA9IDA7XG4gICAgdGhpcy5uZXh0U3RlcFRpbWUgPSB0aGlzLmN0eCA/IHRoaXMuY3R4LmN1cnJlbnRUaW1lICsgMC4wOCA6IDA7XG5cbiAgICBpZiAodGhpcy5zY2hlZHVsZXJUaW1lciAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFySW50ZXJ2YWwodGhpcy5zY2hlZHVsZXJUaW1lcik7XG4gICAgfVxuICAgIHRoaXMuc2NoZWR1bGVyVGltZXIgPSB3aW5kb3cuc2V0SW50ZXJ2YWwoKCkgPT4gdGhpcy5zY2hlZHVsZUNob2lyKCksIDI1KTtcbiAgfVxuXG4gIHB1YmxpYyBzdG9wQ2hvaXIoKTogdm9pZCB7XG4gICAgdGhpcy5jaG9pclBsYXlpbmcgPSBmYWxzZTtcbiAgICB0aGlzLm9uQmVhdENhbGxiYWNrID0gbnVsbDtcbiAgICBpZiAodGhpcy5zY2hlZHVsZXJUaW1lciAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFySW50ZXJ2YWwodGhpcy5zY2hlZHVsZXJUaW1lcik7XG4gICAgICB0aGlzLnNjaGVkdWxlclRpbWVyID0gbnVsbDtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2V0U29uZyhzb25nSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuY3VycmVudFNvbmdJZCA9IHNvbmdJZDtcbiAgICB0aGlzLmN1cnJlbnRTdGVwID0gMDtcbiAgICBpZiAodGhpcy5jdHgpIHtcbiAgICAgIHRoaXMubmV4dFN0ZXBUaW1lID0gdGhpcy5jdHguY3VycmVudFRpbWUgKyAwLjA1O1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBnZXRDdXJyZW50U29uZ0lkKCk6IHN0cmluZyB7XG4gICAgcmV0dXJuIHRoaXMuY3VycmVudFNvbmdJZDtcbiAgfVxuXG4gIHB1YmxpYyBzZXRHdWFyZGlhbkFjdGl2ZShpZDogQ2l0eUlkLCBhY3RpdmU6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBpZiAoYWN0aXZlKSB7XG4gICAgICB0aGlzLmFjdGl2ZUd1YXJkaWFucy5hZGQoaWQpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmFjdGl2ZUd1YXJkaWFucy5kZWxldGUoaWQpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBpc0d1YXJkaWFuQWN0aXZlKGlkOiBDaXR5SWQpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hY3RpdmVHdWFyZGlhbnMuaGFzKGlkKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRBY3RpdmVHdWFyZGlhbnMoKTogQ2l0eUlkW10ge1xuICAgIHJldHVybiBBcnJheS5mcm9tKHRoaXMuYWN0aXZlR3VhcmRpYW5zKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRBbGxHdWFyZGlhbnNBY3RpdmUoYWN0aXZlOiBib29sZWFuKTogdm9pZCB7XG4gICAgaWYgKGFjdGl2ZSkge1xuICAgICAgdGhpcy5hY3RpdmVHdWFyZGlhbnMgPSBuZXcgU2V0PENpdHlJZD4oW1xuICAgICAgICAnZ3JlZW5sYW5kJyxcbiAgICAgICAgJ2NhbmFkYScsXG4gICAgICAgICdzY290bGFuZCcsXG4gICAgICAgICdhdGxhbnRpcycsXG4gICAgICAgICdtYWNodXBpY2NodScsXG4gICAgICAgICd0dXJrZXknLFxuICAgICAgICAnbm9ydGhhbWVyaWNhJyxcbiAgICAgICAgJ2NoaW5hJyxcbiAgICAgICAgJ2FmcmljYScsXG4gICAgICAgICdhbWF6b24nLFxuICAgICAgXSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYWN0aXZlR3VhcmRpYW5zLmNsZWFyKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzY2hlZHVsZUNob2lyKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jaG9pclBsYXlpbmcgfHwgIXRoaXMuY3R4KSByZXR1cm47XG4gICAgY29uc3Qgc29uZyA9IGdldENob2lyU29uZyh0aGlzLmN1cnJlbnRTb25nSWQpO1xuICAgIGNvbnN0IHRvdGFsU3RlcHMgPSBzb25nLmJlYXRzUGVyQmFyICogNCAqIHNvbmcuYmFycztcbiAgICBjb25zdCBzdGVwRHVyYXRpb24gPSA2MCAvIHNvbmcuYnBtIC8gNDsgLy8gMTZ0aC1ub3RlIHN0ZXAgZHVyYXRpb25cblxuICAgIHdoaWxlICh0aGlzLm5leHRTdGVwVGltZSA8IHRoaXMuY3R4LmN1cnJlbnRUaW1lICsgMC4xMikge1xuICAgICAgY29uc3Qgc3RlcCA9IHRoaXMuY3VycmVudFN0ZXAgJSB0b3RhbFN0ZXBzO1xuICAgICAgdGhpcy50cmlnZ2VyU3RlcEV2ZW50cyhzb25nLmlkLCBzdGVwLCB0aGlzLm5leHRTdGVwVGltZSwgc3RlcER1cmF0aW9uKTtcbiAgICAgIGlmICh0aGlzLm9uQmVhdENhbGxiYWNrKSB7XG4gICAgICAgIGNvbnN0IGJlYXRQdWxzZSA9IHN0ZXAgJSA0ID09PSAwO1xuICAgICAgICB0aGlzLm9uQmVhdENhbGxiYWNrKHN0ZXAsIGJlYXRQdWxzZSk7XG4gICAgICB9XG4gICAgICB0aGlzLm5leHRTdGVwVGltZSArPSBzdGVwRHVyYXRpb247XG4gICAgICB0aGlzLmN1cnJlbnRTdGVwID0gKHRoaXMuY3VycmVudFN0ZXAgKyAxKSAlIHRvdGFsU3RlcHM7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyU3RlcEV2ZW50cyhzb25nSWQ6IHN0cmluZywgc3RlcDogbnVtYmVyLCB0aW1lOiBudW1iZXIsIHN0ZXBEdXI6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdHggfHwgIXRoaXMuY2hvaXJCdXMgfHwgdGhpcy5tdXRlZCkgcmV0dXJuO1xuICAgIGNvbnN0IHNvbmcgPSBnZXRDaG9pclNvbmcoc29uZ0lkKTtcblxuICAgIGZvciAoY29uc3QgaWQgb2YgdGhpcy5hY3RpdmVHdWFyZGlhbnMpIHtcbiAgICAgIGNvbnN0IGV2ZW50cyA9IHNvbmcucGFydHNbaWRdO1xuICAgICAgaWYgKCFldmVudHMpIGNvbnRpbnVlO1xuICAgICAgZm9yIChjb25zdCBbZXZTdGVwLCBtaWRpLCBkdXJTdGVwc10gb2YgZXZlbnRzKSB7XG4gICAgICAgIGlmIChldlN0ZXAgPT09IHN0ZXApIHtcbiAgICAgICAgICB0aGlzLnBsYXlHdWFyZGlhblZvaWNlKGlkLCBtaWRpVG9GcmVxKG1pZGkpLCB0aW1lLCBkdXJTdGVwcyAqIHN0ZXBEdXIpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBwbGF5R3VhcmRpYW5Wb2ljZShpZDogQ2l0eUlkLCBmcmVxOiBudW1iZXIsIHRpbWU6IG51bWJlciwgZHVyOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuY3R4IHx8ICF0aGlzLmNob2lyQnVzKSByZXR1cm47XG4gICAgY29uc3Qgb3NjID0gdGhpcy5jdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IGdhaW4gPSB0aGlzLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgY29uc3QgZmlsdGVyID0gdGhpcy5jdHguY3JlYXRlQmlxdWFkRmlsdGVyKCk7XG5cbiAgICBsZXQgYXR0YWNrID0gMC4wMjtcbiAgICBsZXQgcGVhayA9IDAuMDk7XG4gICAgbGV0IHJlbGVhc2UgPSBNYXRoLm1heCgwLjA2LCBkdXIpO1xuXG4gICAgc3dpdGNoIChpZCkge1xuICAgICAgY2FzZSAnZ3JlZW5sYW5kJzogLy8gU3BhcmtsaW5nIEljZSBCZWxsc1xuICAgICAgICBvc2MudHlwZSA9ICdzaW5lJztcbiAgICAgICAgZnJlcSAqPSAyO1xuICAgICAgICBhdHRhY2sgPSAwLjAwNTtcbiAgICAgICAgcGVhayA9IDAuMDY1O1xuICAgICAgICByZWxlYXNlID0gTWF0aC5taW4oMC40NSwgZHVyICogMS40KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdjYW5hZGEnOiAvLyBXYXJtIE1hcGxlIE1hcmltYmFcbiAgICAgICAgb3NjLnR5cGUgPSAndHJpYW5nbGUnO1xuICAgICAgICBhdHRhY2sgPSAwLjAwNjtcbiAgICAgICAgcGVhayA9IDAuMTE7XG4gICAgICAgIHJlbGVhc2UgPSBNYXRoLm1pbigwLjI4LCBkdXIgKiAxLjEpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ3Njb3RsYW5kJzogLy8gQnViYmx5IExvY2ggT2NhcmluYVxuICAgICAgICBvc2MudHlwZSA9ICdzaW5lJztcbiAgICAgICAgYXR0YWNrID0gMC4wMztcbiAgICAgICAgcGVhayA9IDAuMDk1O1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2F0bGFudGlzJzogLy8gU2hpbW1lcmluZyBQZWFybCBIYXJwXG4gICAgICAgIG9zYy50eXBlID0gJ3RyaWFuZ2xlJztcbiAgICAgICAgYXR0YWNrID0gMC4wMDg7XG4gICAgICAgIHBlYWsgPSAwLjA3NTtcbiAgICAgICAgcmVsZWFzZSA9IE1hdGgubWluKDAuNTUsIGR1ciAqIDEuNik7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnbWFjaHVwaWNjaHUnOiAvLyBTb2FyaW5nIFN1biBQYW5mbHV0ZSAoYnJpZ2h0IGxlYWQpXG4gICAgICAgIG9zYy50eXBlID0gJ3RyaWFuZ2xlJztcbiAgICAgICAgYXR0YWNrID0gMC4wMzU7XG4gICAgICAgIHBlYWsgPSAwLjExNTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICd0dXJrZXknOiAvLyBCb3VuY3kgQ3J5c3RhbCBQaXp6aWNhdG8gQmFzc1xuICAgICAgICBvc2MudHlwZSA9ICd0cmlhbmdsZSc7XG4gICAgICAgIGF0dGFjayA9IDAuMDA4O1xuICAgICAgICBwZWFrID0gMC4xNDtcbiAgICAgICAgcmVsZWFzZSA9IE1hdGgubWluKDAuMzIsIGR1cik7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnbm9ydGhhbWVyaWNhJzogLy8gV2FybSBXb29kbGFuZCBIb3JuXG4gICAgICAgIG9zYy50eXBlID0gJ3Nhd3Rvb3RoJztcbiAgICAgICAgZmlsdGVyLnR5cGUgPSAnbG93cGFzcyc7XG4gICAgICAgIGZpbHRlci5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoNTgwLCB0aW1lKTtcbiAgICAgICAgYXR0YWNrID0gMC4wNjtcbiAgICAgICAgcGVhayA9IDAuMDc1O1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2NoaW5hJzogLy8gUGx1Y2tlZCBKYWRlIEd1emhlbmdcbiAgICAgICAgb3NjLnR5cGUgPSAnc2F3dG9vdGgnO1xuICAgICAgICBmaWx0ZXIudHlwZSA9ICdsb3dwYXNzJztcbiAgICAgICAgZmlsdGVyLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgyNjAwLCB0aW1lKTtcbiAgICAgICAgZmlsdGVyLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDcwMCwgdGltZSArIE1hdGgubWluKDAuMzUsIGR1cikpO1xuICAgICAgICBhdHRhY2sgPSAwLjAwNTtcbiAgICAgICAgcGVhayA9IDAuMDc1O1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2FmcmljYSc6IC8vIFN3ZWV0IFNvcHJhbm8gUGV0YWwgUGFkXG4gICAgICAgIG9zYy50eXBlID0gJ3NpbmUnO1xuICAgICAgICBhdHRhY2sgPSAwLjA5O1xuICAgICAgICBwZWFrID0gMC4wNjtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdhbWF6b24nOiAvLyBDcnlzdGFsbGluZSBTdGFybGlnaHQgQ2VsZXN0YVxuICAgICAgICBvc2MudHlwZSA9ICdzaW5lJztcbiAgICAgICAgYXR0YWNrID0gMC4wMDY7XG4gICAgICAgIHBlYWsgPSAwLjA2NTtcbiAgICAgICAgYnJlYWs7XG4gICAgfVxuXG4gICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxLCB0aW1lKTtcbiAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDAxLCB0aW1lKTtcbiAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUocGVhaywgdGltZSArIGF0dGFjayk7XG4gICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDAxLCB0aW1lICsgcmVsZWFzZSArIDAuMDMpO1xuXG4gICAgaWYgKGlkID09PSAnbm9ydGhhbWVyaWNhJyB8fCBpZCA9PT0gJ2NoaW5hJykge1xuICAgICAgb3NjLmNvbm5lY3QoZmlsdGVyKTtcbiAgICAgIGZpbHRlci5jb25uZWN0KGdhaW4pO1xuICAgIH0gZWxzZSB7XG4gICAgICBvc2MuY29ubmVjdChnYWluKTtcbiAgICB9XG4gICAgZ2Fpbi5jb25uZWN0KHRoaXMuY2hvaXJCdXMpO1xuICAgIG9zYy5zdGFydCh0aW1lKTtcbiAgICBvc2Muc3RvcCh0aW1lICsgcmVsZWFzZSArIDAuMDUpO1xuICB9XG59XG5cbmV4cG9ydCBjb25zdCBzb3VuZCA9IG5ldyBTb3VuZEVuZ2luZSgpO1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IHNvdW5kIH0gZnJvbSAnLi4vYXVkaW8nO1xuaW1wb3J0IHsgZ2FtZVN0b3JlIH0gZnJvbSAnLi4vZ2FtZVN0YXRlJztcblxuZXhwb3J0IGludGVyZmFjZSBLYXdhaWlCdXR0b24ge1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIGJnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIGxhYmVsOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgc2V0TGFiZWw6ICh0ZXh0OiBzdHJpbmcpID0+IHZvaWQ7XG4gIHNldENvbG9yczogKGZpbGw6IG51bWJlciwgc3Ryb2tlOiBudW1iZXIsIHRleHRIZXg/OiBzdHJpbmcpID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBkcmF3Um91bmRlZEJveChcbiAgZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLFxuICB4OiBudW1iZXIsXG4gIHk6IG51bWJlcixcbiAgdzogbnVtYmVyLFxuICBoOiBudW1iZXIsXG4gIHJhZGl1czogbnVtYmVyLFxuICBmaWxsQ29sb3I6IG51bWJlcixcbiAgZmlsbEFscGhhID0gMSxcbiAgc3Ryb2tlQ29sb3I/OiBudW1iZXIsXG4gIHN0cm9rZVdpZHRoID0gMyxcbiAgc3Ryb2tlQWxwaGEgPSAxXG4pOiB2b2lkIHtcbiAgZy5maWxsU3R5bGUoZmlsbENvbG9yLCBmaWxsQWxwaGEpO1xuICBnLmZpbGxSb3VuZGVkUmVjdCh4LCB5LCB3LCBoLCByYWRpdXMpO1xuICBpZiAoc3Ryb2tlQ29sb3IgIT09IHVuZGVmaW5lZCAmJiBzdHJva2VXaWR0aCA+IDApIHtcbiAgICBnLmxpbmVTdHlsZShzdHJva2VXaWR0aCwgc3Ryb2tlQ29sb3IsIHN0cm9rZUFscGhhKTtcbiAgICBnLnN0cm9rZVJvdW5kZWRSZWN0KHgsIHksIHcsIGgsIHJhZGl1cyk7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUthd2FpaUJ1dHRvbihcbiAgc2NlbmU6IFBoYXNlci5TY2VuZSxcbiAgeDogbnVtYmVyLFxuICB5OiBudW1iZXIsXG4gIHc6IG51bWJlcixcbiAgaDogbnVtYmVyLFxuICB0ZXh0OiBzdHJpbmcsXG4gIGZpbGxDb2xvcjogbnVtYmVyLFxuICBzdHJva2VDb2xvcjogbnVtYmVyLFxuICB0ZXh0SGV4ID0gJyNmZmZmZmYnLFxuICBvbkNsaWNrOiAoKSA9PiB2b2lkLFxuICBmb250U2l6ZSA9IDIwLFxuICBmb250RmFtaWx5ID0gJ0xpbGl0YU9uZSwgVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnXG4pOiBLYXdhaWlCdXR0b24ge1xuICBjb25zdCBjb250YWluZXIgPSBzY2VuZS5hZGQuY29udGFpbmVyKHgsIHkpO1xuICBjb25zdCBzaGFkb3cgPSBzY2VuZS5hZGQuZ3JhcGhpY3MoKTtcbiAgZHJhd1JvdW5kZWRCb3goc2hhZG93LCAtdyAvIDIsIC1oIC8gMiArIDQsIHcsIGgsIE1hdGgubWluKDIwLCBoIC8gMiksIDB4MmIxODQwLCAwLjI4KTtcblxuICBsZXQgY3VyRmlsbCA9IGZpbGxDb2xvcjtcbiAgbGV0IGN1clN0cm9rZSA9IHN0cm9rZUNvbG9yO1xuXG4gIGNvbnN0IGJnID0gc2NlbmUuYWRkLmdyYXBoaWNzKCk7XG4gIGNvbnN0IHJlZHJhdyA9IChob3ZlcjogYm9vbGVhbikgPT4ge1xuICAgIGJnLmNsZWFyKCk7XG4gICAgZHJhd1JvdW5kZWRCb3goXG4gICAgICBiZyxcbiAgICAgIC13IC8gMixcbiAgICAgIC1oIC8gMixcbiAgICAgIHcsXG4gICAgICBoLFxuICAgICAgTWF0aC5taW4oMjAsIGggLyAyKSxcbiAgICAgIGN1ckZpbGwsXG4gICAgICAxLFxuICAgICAgY3VyU3Ryb2tlLFxuICAgICAgaG92ZXIgPyA0IDogM1xuICAgICk7XG4gICAgLy8gQ3V0ZSB0b3AgaGlnaGxpZ2h0IHNoZWVuXG4gICAgYmcuZmlsbFN0eWxlKDB4ZmZmZmZmLCBob3ZlciA/IDAuMjggOiAwLjE4KTtcbiAgICBiZy5maWxsUm91bmRlZFJlY3QoLXcgLyAyICsgNiwgLWggLyAyICsgNCwgdyAtIDEyLCBNYXRoLm1heCg2LCBoICogMC4yOCksIE1hdGgubWluKDEyLCBoIC8gNCkpO1xuICB9O1xuICByZWRyYXcoZmFsc2UpO1xuXG4gIGNvbnN0IGxhYmVsID0gc2NlbmUuYWRkXG4gICAgLnRleHQoMCwgMCwgdGV4dCwge1xuICAgICAgZm9udEZhbWlseSxcbiAgICAgIGZvbnRTaXplOiBgJHtmb250U2l6ZX1weGAsXG4gICAgICBjb2xvcjogdGV4dEhleCxcbiAgICAgIHN0cm9rZTogJyMzYjFjNGEnLFxuICAgICAgc3Ryb2tlVGhpY2tuZXNzOiBmb250RmFtaWx5LmluY2x1ZGVzKCdMaWxpdGFPbmUnKSA/IDQgOiAyLFxuICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgIH0pXG4gICAgLnNldE9yaWdpbigwLjUpO1xuXG4gIGNvbnRhaW5lci5hZGQoW3NoYWRvdywgYmcsIGxhYmVsXSk7XG4gIGNvbnRhaW5lci5zZXRTaXplKHcsIGgpO1xuICBjb250YWluZXIuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gIGNvbnRhaW5lci5vbigncG9pbnRlcm92ZXInLCAoKSA9PiB7XG4gICAgcmVkcmF3KHRydWUpO1xuICAgIHNjZW5lLnR3ZWVucy5hZGQoeyB0YXJnZXRzOiBjb250YWluZXIsIHNjYWxlOiAxLjA1LCBkdXJhdGlvbjogOTAsIGVhc2U6ICdRdWFkLmVhc2VPdXQnIH0pO1xuICB9KTtcbiAgY29udGFpbmVyLm9uKCdwb2ludGVyb3V0JywgKCkgPT4ge1xuICAgIHJlZHJhdyhmYWxzZSk7XG4gICAgc2NlbmUudHdlZW5zLmFkZCh7IHRhcmdldHM6IGNvbnRhaW5lciwgc2NhbGU6IDEuMCwgZHVyYXRpb246IDkwLCBlYXNlOiAnUXVhZC5lYXNlT3V0JyB9KTtcbiAgfSk7XG4gIGNvbnRhaW5lci5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgc291bmQudW5sb2NrKCk7XG4gICAgc291bmQucGxheUNsaWNrKCk7XG4gICAgc2NlbmUudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBjb250YWluZXIsXG4gICAgICBzY2FsZTogMC45NCxcbiAgICAgIGR1cmF0aW9uOiA1NSxcbiAgICAgIHlveW86IHRydWUsXG4gICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICB9KTtcbiAgICBvbkNsaWNrKCk7XG4gIH0pO1xuXG4gIHJldHVybiB7XG4gICAgY29udGFpbmVyLFxuICAgIGJnLFxuICAgIGxhYmVsLFxuICAgIHNldExhYmVsOiAodDogc3RyaW5nKSA9PiBsYWJlbC5zZXRUZXh0KHQpLFxuICAgIHNldENvbG9yczogKGY6IG51bWJlciwgczogbnVtYmVyLCB0SGV4Pzogc3RyaW5nKSA9PiB7XG4gICAgICBjdXJGaWxsID0gZjtcbiAgICAgIGN1clN0cm9rZSA9IHM7XG4gICAgICBpZiAodEhleCkgbGFiZWwuc2V0Q29sb3IodEhleCk7XG4gICAgICByZWRyYXcoZmFsc2UpO1xuICAgIH0sXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVNdXRlQnV0dG9uKFxuICBzY2VuZTogUGhhc2VyLlNjZW5lLFxuICB4OiBudW1iZXIsXG4gIHk6IG51bWJlclxuKTogS2F3YWlpQnV0dG9uIHtcbiAgY29uc3QgZ2V0TGFiZWwgPSAoKSA9PiAoc291bmQuaXNNdXRlZCgpID8gJ1NvdW5kOiBPRkYnIDogJ1NvdW5kOiBPTicpO1xuICBjb25zdCBidG4gPSBjcmVhdGVLYXdhaWlCdXR0b24oXG4gICAgc2NlbmUsXG4gICAgeCxcbiAgICB5LFxuICAgIDExOCxcbiAgICAzOCxcbiAgICBnZXRMYWJlbCgpLFxuICAgIHNvdW5kLmlzTXV0ZWQoKSA/IDB4NjQ3NDhiIDogMHgwZWE1ZTksXG4gICAgMHhmZmZmZmYsXG4gICAgJyNmZmZmZmYnLFxuICAgICgpID0+IHtcbiAgICAgIGNvbnN0IG5leHQgPSAhc291bmQuaXNNdXRlZCgpO1xuICAgICAgc291bmQuc2V0TXV0ZWQobmV4dCk7XG4gICAgICBnYW1lU3RvcmUuc2V0TXV0ZWQobmV4dCk7XG4gICAgICBidG4uc2V0TGFiZWwoZ2V0TGFiZWwoKSk7XG4gICAgICBidG4uc2V0Q29sb3JzKG5leHQgPyAweDY0NzQ4YiA6IDB4MGVhNWU5LCAweGZmZmZmZik7XG4gICAgfSxcbiAgICAxNSxcbiAgICAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnXG4gICk7XG4gIHJldHVybiBidG47XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBmaXRDb250YWluKFxuICBzcmNXOiBudW1iZXIsXG4gIHNyY0g6IG51bWJlcixcbiAgYm94WDogbnVtYmVyLFxuICBib3hZOiBudW1iZXIsXG4gIGJveFc6IG51bWJlcixcbiAgYm94SDogbnVtYmVyXG4pOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB3OiBudW1iZXI7IGg6IG51bWJlcjsgc2NhbGU6IG51bWJlciB9IHtcbiAgY29uc3Qgc2NhbGUgPSBNYXRoLm1pbihib3hXIC8gc3JjVywgYm94SCAvIHNyY0gpO1xuICBjb25zdCB3ID0gc3JjVyAqIHNjYWxlO1xuICBjb25zdCBoID0gc3JjSCAqIHNjYWxlO1xuICBjb25zdCB4ID0gYm94WCArIChib3hXIC0gdykgLyAyO1xuICBjb25zdCB5ID0gYm94WSArIChib3hIIC0gaCkgLyAyO1xuICByZXR1cm4geyB4LCB5LCB3LCBoLCBzY2FsZSB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZml0Q292ZXIoXG4gIHNyY1c6IG51bWJlcixcbiAgc3JjSDogbnVtYmVyLFxuICBib3hXOiBudW1iZXIsXG4gIGJveEg6IG51bWJlclxuKTogeyBzY2FsZTogbnVtYmVyOyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgY29uc3Qgc2NhbGUgPSBNYXRoLm1heChib3hXIC8gc3JjVywgYm94SCAvIHNyY0gpO1xuICByZXR1cm4geyBzY2FsZSwgeDogYm94VyAvIDIsIHk6IGJveEggLyAyIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzcGF3bkNvbmZldHRpQnVyc3QoXG4gIHNjZW5lOiBQaGFzZXIuU2NlbmUsXG4gIG9yaWdpblg6IG51bWJlcixcbiAgb3JpZ2luWTogbnVtYmVyLFxuICBjb3VudCA9IDQ4LFxuICBkZXB0aCA9IDUwMFxuKTogdm9pZCB7XG4gIGNvbnN0IGNvbG9ycyA9IFsweGZmNWNhOCwgMHhmYmJmMjQsIDB4MzhiZGY4LCAweDRhZGU4MCwgMHhjMDg0ZmMsIDB4ZmI3MTg1LCAweGZmZmZmZl07XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgIGNvbnN0IGFuZ2xlID0gUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAsIE1hdGguUEkgKiAyKTtcbiAgICBjb25zdCBzcGVlZCA9IFBoYXNlci5NYXRoLkZsb2F0QmV0d2Vlbig5MCwgMzQwKTtcbiAgICBjb25zdCBzaXplID0gUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDYsIDEzKTtcbiAgICBjb25zdCBjb2xvciA9IGNvbG9yc1tpICUgY29sb3JzLmxlbmd0aF07XG4gICAgY29uc3QgcCA9IHNjZW5lLmFkZC5yZWN0YW5nbGUob3JpZ2luWCwgb3JpZ2luWSwgc2l6ZSwgc2l6ZSAqIDAuNjUsIGNvbG9yKS5zZXREZXB0aChkZXB0aCk7XG4gICAgcC5zZXRSb3RhdGlvbihQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMCwgTWF0aC5QSSkpO1xuICAgIGNvbnN0IGR4ID0gTWF0aC5jb3MoYW5nbGUpICogc3BlZWQ7XG4gICAgY29uc3QgZHkgPSBNYXRoLnNpbihhbmdsZSkgKiBzcGVlZCAtIDEyMDtcbiAgICBzY2VuZS50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHAsXG4gICAgICB4OiBvcmlnaW5YICsgZHgsXG4gICAgICB5OiBvcmlnaW5ZICsgZHkgKyAyNDAsXG4gICAgICBhbmdsZTogUGhhc2VyLk1hdGguQmV0d2VlbigtMzYwLCAzNjApLFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogUGhhc2VyLk1hdGguQmV0d2Vlbig5MDAsIDE2MDApLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gcC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBzb3VuZCB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB7IENIT0lSX1NPTkdTLCBHVUFSRElBTl9PUkRFUiwgZ2V0Q2hvaXJTb25nIH0gZnJvbSAnLi4vZGF0YS9jaG9pclNvbmdzJztcbmltcG9ydCB7IGdldENpdHlCeUlkIH0gZnJvbSAnLi4vZGF0YS9jaXRpZXMnO1xuaW1wb3J0IHsgZ2FtZVN0b3JlIH0gZnJvbSAnLi4vZ2FtZVN0YXRlJztcbmltcG9ydCB7IGhpZGVUb3VjaEdhbWVwYWQgfSBmcm9tICcuLi9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBDaXR5RGVmIH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHtcbiAgS2F3YWlpQnV0dG9uLFxuICBjcmVhdGVLYXdhaWlCdXR0b24sXG4gIGNyZWF0ZU11dGVCdXR0b24sXG4gIGRyYXdSb3VuZGVkQm94LFxuICBmaXRDb3ZlcixcbiAgc3Bhd25Db25mZXR0aUJ1cnN0LFxufSBmcm9tICcuLi91aS9rYXdhaWlVaSc7XG5cbmludGVyZmFjZSBHdWFyZGlhblN0YWdlTm9kZSB7XG4gIGNpdHk6IENpdHlEZWY7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGhhbG86IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGJhZGdlQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgc3RhdHVzVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIGJhc2VZOiBudW1iZXI7XG4gIGFjdGl2ZTogYm9vbGVhbjtcbn1cblxuaW50ZXJmYWNlIFNvbmdCdXR0b25Ob2RlIHtcbiAgc29uZ0lkOiBzdHJpbmc7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgYmc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgdGl0bGVUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgc3ViVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG59XG5cbmV4cG9ydCBjbGFzcyBDaG9pclNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBiZ0ltZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBlbGxpZUhlcm8hOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgaHVkQmFyQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgc2lkZWJhckJnITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuXG4gIHByaXZhdGUgdGl0bGVUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgYWN0aXZlQ291bnRUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgc2lkZWJhclRpdGxlITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgYmFja0J0biE6IEthd2FpaUJ1dHRvbjtcbiAgcHJpdmF0ZSBhbGxPbkJ0biE6IEthd2FpaUJ1dHRvbjtcbiAgcHJpdmF0ZSBtdXRlQnRuITogS2F3YWlpQnV0dG9uO1xuXG4gIHByaXZhdGUgZ3VhcmRpYW5Ob2RlczogR3VhcmRpYW5TdGFnZU5vZGVbXSA9IFtdO1xuICBwcml2YXRlIGNlbGVicmF0aW5nQ2l0aXplbnM6IEFycmF5PHsgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7IGJhc2VZOiBudW1iZXI7IHBoYXNlOiBudW1iZXIgfT4gPSBbXTtcbiAgcHJpdmF0ZSBzb25nQnV0dG9uczogU29uZ0J1dHRvbk5vZGVbXSA9IFtdO1xuICBwcml2YXRlIHN0YWdlUmVjdCA9IHsgeDogMCwgeTogNzAsIHc6IDk2MCwgaDogNjMwIH07XG4gIHByaXZhdGUgc2lkZWJhclJlY3QgPSB7IHg6IDk3MCwgeTogNzAsIHc6IDI5MCwgaDogNjMwIH07XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdDaG9pclNjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ2NpdHlfb2ZfbGVnZW5kc19oYWxsJykpIHtcbiAgICAgIHRoaXMubG9hZC5pbWFnZSgnY2l0eV9vZl9sZWdlbmRzX2hhbGwnLCAnYXNzZXRzL2JhY2tncm91bmRzL2NpdHlfb2ZfbGVnZW5kc19oYWxsLnBuZycpO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGlkIG9mIEdVQVJESUFOX09SREVSKSB7XG4gICAgICBjb25zdCBjaXR5ID0gZ2V0Q2l0eUJ5SWQoaWQpITtcbiAgICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoY2l0eS5ndWFyZGlhbktleSkpIHtcbiAgICAgICAgdGhpcy5sb2FkLmltYWdlKGNpdHkuZ3VhcmRpYW5LZXksIGNpdHkuZ3VhcmRpYW5QYXRoKTtcbiAgICAgIH1cbiAgICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoY2l0eS50b3duU2hlZXRLZXkpKSB7XG4gICAgICAgIHRoaXMubG9hZC5zcHJpdGVzaGVldChjaXR5LnRvd25TaGVldEtleSwgY2l0eS50b3duU2hlZXRQYXRoLCB7XG4gICAgICAgICAgZnJhbWVXaWR0aDogY2l0eS50b3duU2hlZXRGcmFtZVNpemUsXG4gICAgICAgICAgZnJhbWVIZWlnaHQ6IGNpdHkudG93blNoZWV0RnJhbWVTaXplLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIGhpZGVUb3VjaEdhbWVwYWQoKTtcbiAgICB0aGlzLmd1YXJkaWFuTm9kZXMgPSBbXTtcbiAgICB0aGlzLmNlbGVicmF0aW5nQ2l0aXplbnMgPSBbXTtcbiAgICB0aGlzLnNvbmdCdXR0b25zID0gW107XG5cbiAgICBzb3VuZC5zZXRBbGxHdWFyZGlhbnNBY3RpdmUodHJ1ZSk7XG4gICAgY29uc3Qgc3RhcnRTb25nSWQgPSBDSE9JUl9TT05HU1swXS5pZDtcblxuICAgIGdhbWVTdG9yZS5zY2VuZU5hbWUgPSAnQ2hvaXJTY2VuZSc7XG4gICAgZ2FtZVN0b3JlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICBnYW1lU3RvcmUuYWN0aXZlU29uZ0lkID0gc3RhcnRTb25nSWQ7XG4gICAgZ2FtZVN0b3JlLmFjdGl2ZUd1YXJkaWFucyA9IHNvdW5kLmdldEFjdGl2ZUd1YXJkaWFucygpO1xuICAgIGdhbWVTdG9yZS5zeW5jV2luZG93R2FtZSgpO1xuXG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0QmFja2dyb3VuZENvbG9yKCcjZmNlN2YzJyk7XG4gICAgdGhpcy5iZ0ltZyA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdjaXR5X29mX2xlZ2VuZHNfaGFsbCcpLnNldERlcHRoKDEpO1xuICAgIHRoaXMuZWxsaWVIZXJvID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2VsbGllJykuc2V0RGVwdGgoMjgpO1xuXG4gICAgdGhpcy5jcmVhdGVIdWRBbmRTaWRlYmFyKCk7XG4gICAgdGhpcy5jcmVhdGVHdWFyZGlhbnMoKTtcbiAgICB0aGlzLmNyZWF0ZUNlbGVicmF0aW5nQ2l0aXplbnMoKTtcbiAgICB0aGlzLmxheW91dEFsbCgpO1xuICAgIHRoaXMucmVmcmVzaFNvbmdCdXR0b25zKCk7XG5cbiAgICBzb3VuZC5zdGFydENob2lyKHN0YXJ0U29uZ0lkLCAoX3N0ZXAsIGJlYXRQdWxzZSkgPT4ge1xuICAgICAgaWYgKGJlYXRQdWxzZSAmJiB0aGlzLnNjZW5lLmlzQWN0aXZlKCdDaG9pclNjZW5lJykpIHtcbiAgICAgICAgdGhpcy5wdWxzZUFjdGl2ZUd1YXJkaWFucygpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgc3Bhd25Db25mZXR0aUJ1cnN0KHRoaXMsIHRoaXMuc2NhbGUud2lkdGggKiAwLjQsIHRoaXMuc2NhbGUuaGVpZ2h0ICogMC40LCA0OCwgNzApO1xuXG4gICAgY29uc3Qgb25SZXNpemUgPSAoKSA9PiB0aGlzLmxheW91dEFsbCgpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIG9uUmVzaXplKTtcbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCBvblJlc2l6ZSk7XG4gICAgICBzb3VuZC5zdG9wQ2hvaXIoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlSHVkQW5kU2lkZWJhcigpOiB2b2lkIHtcbiAgICB0aGlzLmh1ZEJhckJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgzNSk7XG4gICAgdGhpcy5iYWNrQnRuID0gY3JlYXRlS2F3YWlpQnV0dG9uKFxuICAgICAgdGhpcyxcbiAgICAgIDY4LFxuICAgICAgMzQsXG4gICAgICAxMDQsXG4gICAgICAzOCxcbiAgICAgICdcdTIxOTAgTWFwJyxcbiAgICAgIDB4OGI1Y2Y2LFxuICAgICAgMHhmZmZmZmYsXG4gICAgICAnI2ZmZmZmZicsXG4gICAgICAoKSA9PiB7XG4gICAgICAgIHNvdW5kLnN0b3BDaG9pcigpO1xuICAgICAgICB0aGlzLnNjZW5lLnN0YXJ0KCdXb3JsZE1hcFNjZW5lJyk7XG4gICAgICB9LFxuICAgICAgMTZcbiAgICApO1xuICAgIHRoaXMuYmFja0J0bi5jb250YWluZXIuc2V0RGVwdGgoNDApO1xuXG4gICAgdGhpcy50aXRsZVRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMzQsICdDaXR5IG9mIExlZ2VuZHMgXHUyMDIyIEd1YXJkaWFuIENob2lyJywge1xuICAgICAgICBmb250RmFtaWx5OiAnTGlsaXRhT25lLCBWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMjBweCcsXG4gICAgICAgIGNvbG9yOiAnIzlkMTc0ZCcsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoNDApO1xuXG4gICAgdGhpcy5hY3RpdmVDb3VudFRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMzQsICdTaW5naW5nOiAxMCAvIDEwJywge1xuICAgICAgICBmb250RmFtaWx5OiAnTGlsaXRhT25lLCBWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTdweCcsXG4gICAgICAgIGNvbG9yOiAnIzBmNzY2ZScsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoNDApO1xuXG4gICAgdGhpcy5hbGxPbkJ0biA9IGNyZWF0ZUthd2FpaUJ1dHRvbihcbiAgICAgIHRoaXMsXG4gICAgICAwLFxuICAgICAgMzQsXG4gICAgICAxMDQsXG4gICAgICAzOCxcbiAgICAgICdBbGwgT24nLFxuICAgICAgMHgxNGI4YTYsXG4gICAgICAweGZmZmZmZixcbiAgICAgICcjZmZmZmZmJyxcbiAgICAgICgpID0+IHtcbiAgICAgICAgc291bmQuc2V0QWxsR3VhcmRpYW5zQWN0aXZlKHRydWUpO1xuICAgICAgICBmb3IgKGNvbnN0IG4gb2YgdGhpcy5ndWFyZGlhbk5vZGVzKSB7XG4gICAgICAgICAgbi5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgIHRoaXMucmVmcmVzaEd1YXJkaWFuVmlzdWFsKG4pO1xuICAgICAgICB9XG4gICAgICAgIGdhbWVTdG9yZS5hY3RpdmVHdWFyZGlhbnMgPSBzb3VuZC5nZXRBY3RpdmVHdWFyZGlhbnMoKTtcbiAgICAgICAgZ2FtZVN0b3JlLnN5bmNXaW5kb3dHYW1lKCk7XG4gICAgICAgIHRoaXMuYWN0aXZlQ291bnRUZXh0LnNldFRleHQoYFNpbmdpbmc6ICR7dGhpcy5ndWFyZGlhbk5vZGVzLmxlbmd0aH0gLyAxMGApO1xuICAgICAgfSxcbiAgICAgIDE1XG4gICAgKTtcbiAgICB0aGlzLmFsbE9uQnRuLmNvbnRhaW5lci5zZXREZXB0aCg0MCk7XG5cbiAgICB0aGlzLm11dGVCdG4gPSBjcmVhdGVNdXRlQnV0dG9uKHRoaXMsIDAsIDM0KTtcbiAgICB0aGlzLm11dGVCdG4uY29udGFpbmVyLnNldERlcHRoKDQwKTtcblxuICAgIC8vIFNvbmcgU2VsZWN0b3IgU2lkZWJhciAoNSBTb25ncylcbiAgICB0aGlzLnNpZGViYXJCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMzIpO1xuICAgIHRoaXMuc2lkZWJhclRpdGxlID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdTZWxlY3QgYSBTb25nICg1KScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE4cHgnLFxuICAgICAgICBjb2xvcjogJyM5ZDE3NGQnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDM1KTtcblxuICAgIGZvciAoY29uc3Qgc29uZyBvZiBDSE9JUl9TT05HUykge1xuICAgICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDM2KTtcbiAgICAgIGNvbnN0IGJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGNvbnN0IHRpdGxlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIC0xMCwgc29uZy50aXRsZSwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIFZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE0cHgnLFxuICAgICAgICAgIGNvbG9yOiAnIzNiMWM0YScsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICAgIGNvbnN0IHN1YlRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAxMCwgc29uZy5zdWJ0aXRsZSwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgICBjb2xvcjogJyM2NDc0OGInLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAgIGNvbnRhaW5lci5hZGQoW2JnLCB0aXRsZVRleHQsIHN1YlRleHRdKTtcbiAgICAgIGNvbnRhaW5lci5zZXRTaXplKDIyMCwgNTYpO1xuICAgICAgY29udGFpbmVyLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgICAgY29udGFpbmVyLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgc291bmQudW5sb2NrKCk7XG4gICAgICAgIHNvdW5kLnBsYXlDbGljaygpO1xuICAgICAgICBzb3VuZC5zZXRTb25nKHNvbmcuaWQpO1xuICAgICAgICBnYW1lU3RvcmUuYWN0aXZlU29uZ0lkID0gc29uZy5pZDtcbiAgICAgICAgZ2FtZVN0b3JlLnN5bmNXaW5kb3dHYW1lKCk7XG4gICAgICAgIHRoaXMucmVmcmVzaFNvbmdCdXR0b25zKCk7XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5zb25nQnV0dG9ucy5wdXNoKHsgc29uZ0lkOiBzb25nLmlkLCBjb250YWluZXIsIGJnLCB0aXRsZVRleHQsIHN1YlRleHQgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVHdWFyZGlhbnMoKTogdm9pZCB7XG4gICAgR1VBUkRJQU5fT1JERVIuZm9yRWFjaCgoY2l0eUlkLCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IGNpdHkgPSBnZXRDaXR5QnlJZChjaXR5SWQpITtcbiAgICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aChpZHggPCA1ID8gMTggOiAyMik7XG5cbiAgICAgIGNvbnN0IGhhbG8gPSB0aGlzLmFkZC5jaXJjbGUoMCwgLTE4LCA1MCwgY2l0eS50aGVtZUNvbG9yLCAwLjI4KTtcbiAgICAgIGNvbnN0IGdCb29zdCA9IGNpdHkuZ3VhcmRpYW5TY2FsZUJvb3N0ID8/IDE7XG4gICAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAtMjQsIGNpdHkuZ3VhcmRpYW5LZXkpLnNldFNjYWxlKDAuMjMgKiBnQm9vc3QpO1xuXG4gICAgICBjb25zdCBiYWRnZUJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGNvbnN0IG5hbWVUeHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCA0OCwgY2l0eS5ndWFyZGlhbk5hbWUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnTGlsaXRhT25lLCBWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgICBjb2xvcjogJyMzYjFjNGEnLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAgIGNvbnN0IHN0YXR1c1RleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCA2NCwgYCR7Y2l0eS5pbnN0cnVtZW50TGFiZWx9YCwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgICBjb2xvcjogJyMwZjc2NmUnLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAgIGNvbnRhaW5lci5hZGQoW2hhbG8sIHNwcml0ZSwgYmFkZ2VCZywgbmFtZVR4dCwgc3RhdHVzVGV4dF0pO1xuICAgICAgY29udGFpbmVyLnNldFNpemUoMTEyLCAxMzgpO1xuICAgICAgY29udGFpbmVyLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgICAgY29uc3Qgbm9kZTogR3VhcmRpYW5TdGFnZU5vZGUgPSB7XG4gICAgICAgIGNpdHksXG4gICAgICAgIGNvbnRhaW5lcixcbiAgICAgICAgc3ByaXRlLFxuICAgICAgICBoYWxvLFxuICAgICAgICBiYWRnZUJnLFxuICAgICAgICBzdGF0dXNUZXh0LFxuICAgICAgICBiYXNlWTogMCxcbiAgICAgICAgYWN0aXZlOiB0cnVlLFxuICAgICAgfTtcbiAgICAgIHRoaXMucmVmcmVzaEd1YXJkaWFuVmlzdWFsKG5vZGUpO1xuXG4gICAgICBjb250YWluZXIub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICBzb3VuZC51bmxvY2soKTtcbiAgICAgICAgbm9kZS5hY3RpdmUgPSAhbm9kZS5hY3RpdmU7XG4gICAgICAgIHNvdW5kLnNldEd1YXJkaWFuQWN0aXZlKGNpdHkuaWQsIG5vZGUuYWN0aXZlKTtcbiAgICAgICAgc291bmQucGxheVRvZ2dsZUd1YXJkaWFuKG5vZGUuYWN0aXZlKTtcbiAgICAgICAgdGhpcy5yZWZyZXNoR3VhcmRpYW5WaXN1YWwobm9kZSk7XG4gICAgICAgIGdhbWVTdG9yZS5hY3RpdmVHdWFyZGlhbnMgPSBzb3VuZC5nZXRBY3RpdmVHdWFyZGlhbnMoKTtcbiAgICAgICAgZ2FtZVN0b3JlLnN5bmNXaW5kb3dHYW1lKCk7XG4gICAgICAgIHRoaXMuYWN0aXZlQ291bnRUZXh0LnNldFRleHQoYFNpbmdpbmc6ICR7Z2FtZVN0b3JlLmFjdGl2ZUd1YXJkaWFucy5sZW5ndGh9IC8gMTBgKTtcbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLmd1YXJkaWFuTm9kZXMucHVzaChub2RlKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlQ2VsZWJyYXRpbmdDaXRpemVucygpOiB2b2lkIHtcbiAgICBHVUFSRElBTl9PUkRFUi5mb3JFYWNoKChjaXR5SWQsIGlkeCkgPT4ge1xuICAgICAgY29uc3QgY2l0eSA9IGdldENpdHlCeUlkKGNpdHlJZCkhO1xuICAgICAgY29uc3Qgc3AgPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2UoMCwgMCwgY2l0eS50b3duU2hlZXRLZXksIGlkeCAlIDQpXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjk2KVxuICAgICAgICAuc2V0RGVwdGgoMjYpXG4gICAgICAgIC5zZXRGbGlwWChpZHggPj0gNSk7XG4gICAgICB0aGlzLmNlbGVicmF0aW5nQ2l0aXplbnMucHVzaCh7IHNwcml0ZTogc3AsIGJhc2VZOiAwLCBwaGFzZTogaWR4ICogMC42NSB9KTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVmcmVzaEd1YXJkaWFuVmlzdWFsKG5vZGU6IEd1YXJkaWFuU3RhZ2VOb2RlKTogdm9pZCB7XG4gICAgbm9kZS5iYWRnZUJnLmNsZWFyKCk7XG4gICAgZHJhd1JvdW5kZWRCb3goXG4gICAgICBub2RlLmJhZGdlQmcsXG4gICAgICAtNTgsXG4gICAgICAzNixcbiAgICAgIDExNixcbiAgICAgIDQwLFxuICAgICAgMTMsXG4gICAgICBub2RlLmFjdGl2ZSA/IDB4ZmZmOGZjIDogMHhlMmU4ZjAsXG4gICAgICAwLjk2LFxuICAgICAgbm9kZS5hY3RpdmUgPyBub2RlLmNpdHkudGhlbWVDb2xvciA6IDB4OTRhM2I4LFxuICAgICAgMi41XG4gICAgKTtcbiAgICBub2RlLnNwcml0ZS5zZXRBbHBoYShub2RlLmFjdGl2ZSA/IDEgOiAwLjQpO1xuICAgIG5vZGUuaGFsby5zZXRWaXNpYmxlKG5vZGUuYWN0aXZlKTtcbiAgICBub2RlLnN0YXR1c1RleHQuc2V0VGV4dChub2RlLmFjdGl2ZSA/IGAke25vZGUuY2l0eS5pbnN0cnVtZW50TGFiZWx9IChPTilgIDogJ011dGVkIChUYXApJyk7XG4gICAgbm9kZS5zdGF0dXNUZXh0LnNldENvbG9yKG5vZGUuYWN0aXZlID8gJyMwZjc2NmUnIDogJyM2NDc0OGInKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVmcmVzaFNvbmdCdXR0b25zKCk6IHZvaWQge1xuICAgIGNvbnN0IGFjdGl2ZUlkID0gc291bmQuZ2V0Q3VycmVudFNvbmdJZCgpO1xuICAgIGNvbnN0IHBvcnRyYWl0ID0gdGhpcy5zY2FsZS53aWR0aCA8IDc0MDtcbiAgICBjb25zdCBidG5XID0gcG9ydHJhaXRcbiAgICAgID8gTWF0aC5tYXgoMTE1LCBNYXRoLmZsb29yKCh0aGlzLnNpZGViYXJSZWN0LncgLSAzNikgLyA1KSlcbiAgICAgIDogdGhpcy5zaWRlYmFyUmVjdC53IC0gMjQ7XG4gICAgY29uc3QgYnRuSCA9IHBvcnRyYWl0ID8gTWF0aC5tYXgoNTQsIHRoaXMuc2lkZWJhclJlY3QuaCAtIDQ2KSA6IDU2O1xuXG4gICAgZm9yIChjb25zdCBidG4gb2YgdGhpcy5zb25nQnV0dG9ucykge1xuICAgICAgY29uc3Qgc29uZyA9IGdldENob2lyU29uZyhidG4uc29uZ0lkKTtcbiAgICAgIGNvbnN0IGlzU2VsZWN0ZWQgPSBidG4uc29uZ0lkID09PSBhY3RpdmVJZDtcbiAgICAgIGJ0bi5iZy5jbGVhcigpO1xuICAgICAgZHJhd1JvdW5kZWRCb3goXG4gICAgICAgIGJ0bi5iZyxcbiAgICAgICAgLWJ0blcgLyAyLFxuICAgICAgICAtYnRuSCAvIDIsXG4gICAgICAgIGJ0blcsXG4gICAgICAgIGJ0bkgsXG4gICAgICAgIDE0LFxuICAgICAgICBpc1NlbGVjdGVkID8gMHhmZGYyZjggOiAweGZmZmZmZixcbiAgICAgICAgMSxcbiAgICAgICAgaXNTZWxlY3RlZCA/IDB4ZWM0ODk5IDogMHhjYmQ1ZTEsXG4gICAgICAgIGlzU2VsZWN0ZWQgPyAzLjUgOiAyXG4gICAgICApO1xuICAgICAgYnRuLnRpdGxlVGV4dC5zZXRDb2xvcihpc1NlbGVjdGVkID8gJyNiZTE4NWQnIDogJyMzMzQxNTUnKTtcbiAgICAgIGJ0bi5zdWJUZXh0LnNldFRleHQoaXNTZWxlY3RlZCA/ICcqIE5PVyBQTEFZSU5HIConIDogc29uZy5zdWJ0aXRsZSk7XG4gICAgICBidG4uc3ViVGV4dC5zZXRDb2xvcihpc1NlbGVjdGVkID8gJyNkYjI3NzcnIDogJyM2NDc0OGInKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHB1bHNlQWN0aXZlR3VhcmRpYW5zKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLmNlbGVicmF0aW5nQ2l0aXplbnMpIHtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IGMuc3ByaXRlLFxuICAgICAgICB5OiBjLmJhc2VZIC0gNyxcbiAgICAgICAgZHVyYXRpb246IDEzMCxcbiAgICAgICAgeW95bzogdHJ1ZSxcbiAgICAgICAgZWFzZTogJ1F1YWQuZWFzZU91dCcsXG4gICAgICB9KTtcbiAgICB9XG4gICAgZm9yIChjb25zdCBub2RlIG9mIHRoaXMuZ3VhcmRpYW5Ob2Rlcykge1xuICAgICAgaWYgKCFub2RlLmFjdGl2ZSkgY29udGludWU7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBub2RlLnNwcml0ZSxcbiAgICAgICAgeTogLTMyLFxuICAgICAgICBkdXJhdGlvbjogMTIwLFxuICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgIH0pO1xuICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjMyKSB7XG4gICAgICAgIGNvbnN0IG5vdGUgPSB0aGlzLmFkZFxuICAgICAgICAgIC5jaXJjbGUoXG4gICAgICAgICAgICBub2RlLmNvbnRhaW5lci54ICsgUGhhc2VyLk1hdGguQmV0d2VlbigtMjQsIDI0KSxcbiAgICAgICAgICAgIG5vZGUuY29udGFpbmVyLnkgLSA0OCxcbiAgICAgICAgICAgIDUsXG4gICAgICAgICAgICBub2RlLmNpdHkudGhlbWVDb2xvcixcbiAgICAgICAgICAgIDAuOVxuICAgICAgICAgIClcbiAgICAgICAgICAuc2V0RGVwdGgoMzApO1xuICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgIHRhcmdldHM6IG5vdGUsXG4gICAgICAgICAgeTogbm90ZS55IC0gMzgsXG4gICAgICAgICAgYWxwaGE6IDAsXG4gICAgICAgICAgc2NhbGU6IDEuNSxcbiAgICAgICAgICBkdXJhdGlvbjogNzUwLFxuICAgICAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgICAgIG9uQ29tcGxldGU6ICgpID0+IG5vdGUuZGVzdHJveSgpLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGxheW91dEFsbCgpOiB2b2lkIHtcbiAgICBjb25zdCB7IHdpZHRoLCBoZWlnaHQgfSA9IHRoaXMuc2NhbGU7XG4gICAgY29uc3QgcG9ydHJhaXQgPSB3aWR0aCA8IDc0MDtcbiAgICBjb25zdCB0b3BIID0gNjY7XG5cbiAgICBjb25zdCBiZ0ZpdCA9IGZpdENvdmVyKDIwNDgsIDEwMjQsIHdpZHRoLCBoZWlnaHQpO1xuICAgIHRoaXMuYmdJbWcuc2V0UG9zaXRpb24oYmdGaXQueCwgYmdGaXQueSkuc2V0U2NhbGUoYmdGaXQuc2NhbGUpO1xuXG4gICAgLy8gSFVEXG4gICAgdGhpcy5odWRCYXJCZy5jbGVhcigpO1xuICAgIGRyYXdSb3VuZGVkQm94KHRoaXMuaHVkQmFyQmcsIDEwLCA4LCB3aWR0aCAtIDIwLCA1MiwgMjIsIDB4ZmZmOGZjLCAwLjk0LCAweGVjNDg5OSwgMyk7XG4gICAgdGhpcy5iYWNrQnRuLmNvbnRhaW5lci5zZXRQb3NpdGlvbig2OCwgMzQpO1xuICAgIHRoaXMubXV0ZUJ0bi5jb250YWluZXIuc2V0UG9zaXRpb24od2lkdGggLSA3NiwgMzQpO1xuICAgIHRoaXMuYWxsT25CdG4uY29udGFpbmVyLnNldFBvc2l0aW9uKHdpZHRoIC0gMTk2LCAzNCk7XG5cbiAgICBpZiAocG9ydHJhaXQpIHtcbiAgICAgIHRoaXMudGl0bGVUZXh0LnNldFBvc2l0aW9uKHdpZHRoICogMC40MiwgMjQpLnNldEZvbnRTaXplKCcxNHB4Jyk7XG4gICAgICB0aGlzLmFjdGl2ZUNvdW50VGV4dC5zZXRQb3NpdGlvbih3aWR0aCAqIDAuNDIsIDQ0KS5zZXRGb250U2l6ZSgnMTNweCcpO1xuICAgICAgdGhpcy5hbGxPbkJ0bi5jb250YWluZXIuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYWxsT25CdG4uY29udGFpbmVyLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICB0aGlzLnRpdGxlVGV4dC5zZXRQb3NpdGlvbih3aWR0aCAqIDAuMzcsIDM0KS5zZXRGb250U2l6ZSgnMTlweCcpO1xuICAgICAgdGhpcy5hY3RpdmVDb3VudFRleHQuc2V0UG9zaXRpb24od2lkdGggLSAzMzIsIDM0KS5zZXRGb250U2l6ZSgnMTZweCcpO1xuICAgIH1cblxuICAgIC8vIFN0YWdlIHZzIFNvbmcgU2lkZWJhclxuICAgIGlmIChwb3J0cmFpdCkge1xuICAgICAgY29uc3Qgc2lkZUggPSBNYXRoLm1pbigxMzgsIE1hdGgucm91bmQoaGVpZ2h0ICogMC4yNCkpO1xuICAgICAgdGhpcy5zdGFnZVJlY3QgPSB7IHg6IDgsIHk6IHRvcEggKyA2LCB3OiB3aWR0aCAtIDE2LCBoOiBoZWlnaHQgLSB0b3BIIC0gc2lkZUggLSAxOCB9O1xuICAgICAgdGhpcy5zaWRlYmFyUmVjdCA9IHsgeDogOCwgeTogaGVpZ2h0IC0gc2lkZUggLSA4LCB3OiB3aWR0aCAtIDE2LCBoOiBzaWRlSCB9O1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBzaWRlVyA9IE1hdGgubWluKDI4MCwgTWF0aC5tYXgoMjIwLCBNYXRoLnJvdW5kKHdpZHRoICogMC4yMykpKTtcbiAgICAgIHRoaXMuc3RhZ2VSZWN0ID0geyB4OiAxMCwgeTogdG9wSCArIDYsIHc6IHdpZHRoIC0gc2lkZVcgLSAyNCwgaDogaGVpZ2h0IC0gdG9wSCAtIDE2IH07XG4gICAgICB0aGlzLnNpZGViYXJSZWN0ID0geyB4OiB3aWR0aCAtIHNpZGVXIC0gMTAsIHk6IHRvcEggKyA2LCB3OiBzaWRlVywgaDogaGVpZ2h0IC0gdG9wSCAtIDE2IH07XG4gICAgfVxuXG4gICAgLy8gUG9zaXRpb24gdGhlIDEwIEd1YXJkaWFucyBpbiBhIDItcm93IGNob2lyIHNlbWljaXJjbGUgb24gdGhlIHN0YWdlXG4gICAgY29uc3QgZ1NjYWxlID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5zdGFnZVJlY3QudyAvIDEwMjAsIDAuNTYsIDEuMCk7XG4gICAgY29uc3QgYmFja1Jvd1kgPSB0aGlzLnN0YWdlUmVjdC55ICsgdGhpcy5zdGFnZVJlY3QuaCAqIDAuMzY7XG4gICAgY29uc3QgZnJvbnRSb3dZID0gdGhpcy5zdGFnZVJlY3QueSArIHRoaXMuc3RhZ2VSZWN0LmggKiAwLjYyO1xuXG4gICAgdGhpcy5ndWFyZGlhbk5vZGVzLmZvckVhY2goKG5vZGUsIGlkeCkgPT4ge1xuICAgICAgY29uc3Qgcm93ID0gaWR4IDwgNSA/IDAgOiAxO1xuICAgICAgY29uc3QgY29sID0gaWR4ICUgNTtcbiAgICAgIGNvbnN0IHNwYW5XID0gdGhpcy5zdGFnZVJlY3QudyAqIChyb3cgPT09IDAgPyAwLjggOiAwLjg2KTtcbiAgICAgIGNvbnN0IHN0YXJ0WCA9IHRoaXMuc3RhZ2VSZWN0LnggKyAodGhpcy5zdGFnZVJlY3QudyAtIHNwYW5XKSAvIDI7XG4gICAgICBjb25zdCBneCA9IHN0YXJ0WCArICgoY29sICsgMC41KSAvIDUpICogc3Bhblc7XG4gICAgICBjb25zdCBneSA9IHJvdyA9PT0gMCA/IGJhY2tSb3dZIDogZnJvbnRSb3dZO1xuICAgICAgbm9kZS5iYXNlWSA9IGd5O1xuICAgICAgbm9kZS5jb250YWluZXIuc2V0UG9zaXRpb24oZ3gsIGd5KS5zZXRTY2FsZShnU2NhbGUpO1xuICAgIH0pO1xuXG4gICAgLy8gMTAgQ2VsZWJyYXRpbmcgQ2l0aXplbnMgZnJvbSBhbGwgMTAgbGVnZW5kYXJ5IGNpdGllcyBmbGFua2luZyBFbGxpZSBhbG9uZyB0aGUgc3RhZ2UgZm9yZWdyb3VuZFxuICAgIGNvbnN0IGNpdFNjYWxlID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5zdGFnZVJlY3QuaCAqIDAuMDk1LCAzNiwgNTYpIC8gMjUyO1xuICAgIGNvbnN0IGNpdFkgPSB0aGlzLnN0YWdlUmVjdC55ICsgdGhpcy5zdGFnZVJlY3QuaCAqIDAuOTY7XG4gICAgdGhpcy5jZWxlYnJhdGluZ0NpdGl6ZW5zLmZvckVhY2goKGMsIGlkeCkgPT4ge1xuICAgICAgY29uc3QgbGVmdFNpZGUgPSBpZHggPCA1O1xuICAgICAgY29uc3Qgc2xvdCA9IGlkeCAlIDU7XG4gICAgICBjb25zdCBjeCA9IGxlZnRTaWRlXG4gICAgICAgID8gdGhpcy5zdGFnZVJlY3QueCArIHRoaXMuc3RhZ2VSZWN0LncgKiAoMC4wNyArIHNsb3QgKiAwLjA4MilcbiAgICAgICAgOiB0aGlzLnN0YWdlUmVjdC54ICsgdGhpcy5zdGFnZVJlY3QudyAqICgwLjYxICsgc2xvdCAqIDAuMDgyKTtcbiAgICAgIGMuYmFzZVkgPSBjaXRZO1xuICAgICAgYy5zcHJpdGUuc2V0UG9zaXRpb24oY3gsIGNpdFkpLnNldFNjYWxlKGNpdFNjYWxlKTtcbiAgICB9KTtcblxuICAgIC8vIEVsbGllIGNoZWVyaW5nIGluIGZvcmVncm91bmQgYm90dG9tLWNlbnRlclxuICAgIHRoaXMuZWxsaWVIZXJvXG4gICAgICAuc2V0UG9zaXRpb24odGhpcy5zdGFnZVJlY3QueCArIHRoaXMuc3RhZ2VSZWN0LncgLyAyLCB0aGlzLnN0YWdlUmVjdC55ICsgdGhpcy5zdGFnZVJlY3QuaCAqIDAuODgpXG4gICAgICAuc2V0U2NhbGUoUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5zdGFnZVJlY3QuaCAvIDE3MDAsIDAuMiwgMC4zMikpO1xuXG4gICAgLy8gU2lkZWJhciBTb25nc1xuICAgIHRoaXMuc2lkZWJhckJnLmNsZWFyKCk7XG4gICAgZHJhd1JvdW5kZWRCb3goXG4gICAgICB0aGlzLnNpZGViYXJCZyxcbiAgICAgIHRoaXMuc2lkZWJhclJlY3QueCxcbiAgICAgIHRoaXMuc2lkZWJhclJlY3QueSxcbiAgICAgIHRoaXMuc2lkZWJhclJlY3QudyxcbiAgICAgIHRoaXMuc2lkZWJhclJlY3QuaCxcbiAgICAgIDIyLFxuICAgICAgMHhmZmY4ZmMsXG4gICAgICAwLjk1LFxuICAgICAgMHhlYzQ4OTksXG4gICAgICAzXG4gICAgKTtcblxuICAgIGlmIChwb3J0cmFpdCkge1xuICAgICAgdGhpcy5zaWRlYmFyVGl0bGVcbiAgICAgICAgLnNldFBvc2l0aW9uKHRoaXMuc2lkZWJhclJlY3QueCArIHRoaXMuc2lkZWJhclJlY3QudyAvIDIsIHRoaXMuc2lkZWJhclJlY3QueSArIDE4KVxuICAgICAgICAuc2V0Rm9udFNpemUoJzE0cHgnKTtcbiAgICAgIGNvbnN0IGJ0blcgPSBNYXRoLm1heCgxMTUsIE1hdGguZmxvb3IoKHRoaXMuc2lkZWJhclJlY3QudyAtIDM2KSAvIDUpKTtcbiAgICAgIGNvbnN0IGJ0bkggPSBNYXRoLm1heCg1NCwgdGhpcy5zaWRlYmFyUmVjdC5oIC0gNDYpO1xuICAgICAgY29uc3Qgc3RhcnRYID0gdGhpcy5zaWRlYmFyUmVjdC54ICsgMTAgKyBidG5XIC8gMjtcbiAgICAgIGNvbnN0IGN5ID0gdGhpcy5zaWRlYmFyUmVjdC55ICsgMzggKyBidG5IIC8gMjtcbiAgICAgIHRoaXMuc29uZ0J1dHRvbnMuZm9yRWFjaCgoYnRuLCBpZHgpID0+IHtcbiAgICAgICAgYnRuLmNvbnRhaW5lci5zZXRQb3NpdGlvbihzdGFydFggKyBpZHggKiAoYnRuVyArIDQpLCBjeSkuc2V0U2l6ZShidG5XLCBidG5IKTtcbiAgICAgICAgYnRuLnRpdGxlVGV4dC5zZXRGb250U2l6ZSgnMTFweCcpLnNldFdvcmRXcmFwV2lkdGgoYnRuVyAtIDEwKTtcbiAgICAgICAgYnRuLnN1YlRleHQuc2V0Rm9udFNpemUoJzlweCcpO1xuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IGN4ID0gdGhpcy5zaWRlYmFyUmVjdC54ICsgdGhpcy5zaWRlYmFyUmVjdC53IC8gMjtcbiAgICAgIHRoaXMuc2lkZWJhclRpdGxlLnNldFBvc2l0aW9uKGN4LCB0aGlzLnNpZGViYXJSZWN0LnkgKyAyOCkuc2V0Rm9udFNpemUoJzE4cHgnKTtcbiAgICAgIGNvbnN0IGJ0blcgPSB0aGlzLnNpZGViYXJSZWN0LncgLSAyNDtcbiAgICAgIGNvbnN0IGF2YWlsSCA9IE1hdGgubWF4KDI2MCwgdGhpcy5zaWRlYmFyUmVjdC5oIC0gNjgpO1xuICAgICAgY29uc3Qgc3RlcFkgPSBNYXRoLm1pbig3MiwgYXZhaWxIIC8gNSk7XG4gICAgICBjb25zdCBmaXJzdFkgPSB0aGlzLnNpZGViYXJSZWN0LnkgKyA1NiArIHN0ZXBZIC8gMjtcbiAgICAgIHRoaXMuc29uZ0J1dHRvbnMuZm9yRWFjaCgoYnRuLCBpZHgpID0+IHtcbiAgICAgICAgYnRuLmNvbnRhaW5lci5zZXRQb3NpdGlvbihjeCwgZmlyc3RZICsgaWR4ICogc3RlcFkpLnNldFNpemUoYnRuVywgNTYpO1xuICAgICAgICBidG4udGl0bGVUZXh0LnNldEZvbnRTaXplKCcxNHB4Jykuc2V0V29yZFdyYXBXaWR0aChidG5XIC0gMTYpO1xuICAgICAgICBidG4uc3ViVGV4dC5zZXRGb250U2l6ZSgnMTFweCcpO1xuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5yZWZyZXNoU29uZ0J1dHRvbnMoKTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IHNvdW5kIH0gZnJvbSAnLi4vYXVkaW8nO1xuaW1wb3J0IHsgQ0lUSUVTIH0gZnJvbSAnLi4vZGF0YS9jaXRpZXMnO1xuaW1wb3J0IHsgZ2FtZVN0b3JlIH0gZnJvbSAnLi4vZ2FtZVN0YXRlJztcbmltcG9ydCB7IGhpZGVUb3VjaEdhbWVwYWQgfSBmcm9tICcuLi9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBDaXR5RGVmLCBDaXR5SWQgfSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQge1xuICBLYXdhaWlCdXR0b24sXG4gIGNyZWF0ZUthd2FpaUJ1dHRvbixcbiAgY3JlYXRlTXV0ZUJ1dHRvbixcbiAgZHJhd1JvdW5kZWRCb3gsXG4gIGZpdENvdmVyLFxuICBzcGF3bkNvbmZldHRpQnVyc3QsXG59IGZyb20gJy4uL3VpL2thd2FpaVVpJztcblxuaW50ZXJmYWNlIEtleWhvbGVOb2RlIHtcbiAgY2l0eTogQ2l0eURlZjtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICByaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIGZpbGxlZEtleTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBmaWxsZWQ6IGJvb2xlYW47XG59XG5cbmludGVyZmFjZSBEcmFnZ2FibGVLZXkge1xuICBjaXR5OiBDaXR5RGVmO1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBob21lWDogbnVtYmVyO1xuICBob21lWTogbnVtYmVyO1xuICBpbnNlcnRlZDogYm9vbGVhbjtcbn1cblxuZXhwb3J0IGNsYXNzIEdhdGVzU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIGJnSW1nITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGVsbGllSGVybyE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBodWRCYXJCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB0cmF5QmchOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgdGl0bGVUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgcHJvZ3Jlc3NUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgaGludFRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBiYWNrQnRuITogS2F3YWlpQnV0dG9uO1xuICBwcml2YXRlIG11dGVCdG4hOiBLYXdhaWlCdXR0b247XG5cbiAgcHJpdmF0ZSBrZXlob2xlczogS2V5aG9sZU5vZGVbXSA9IFtdO1xuICBwcml2YXRlIGtleXM6IERyYWdnYWJsZUtleVtdID0gW107XG4gIHByaXZhdGUgc2VsZWN0ZWRLZXlJZDogQ2l0eUlkIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgaW5zZXJ0ZWRDb3VudCA9IDA7XG4gIHByaXZhdGUgZ2F0ZUZpbmlzaGVkID0gZmFsc2U7XG4gIHByaXZhdGUgdG9hc3RDb250YWluZXI/OiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIHZpY3RvcnlNb2RhbD86IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdHYXRlc1NjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ2NpdHlfb2ZfbGVnZW5kc19nYXRlcycpKSB7XG4gICAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NpdHlfb2ZfbGVnZW5kc19nYXRlcycsICdhc3NldHMvYmFja2dyb3VuZHMvY2l0eV9vZl9sZWdlbmRzX2dhdGVzLnBuZycpO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGNpdHkgb2YgQ0lUSUVTKSB7XG4gICAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKGNpdHkua2V5U3ByaXRlS2V5KSkge1xuICAgICAgICB0aGlzLmxvYWQuaW1hZ2UoY2l0eS5rZXlTcHJpdGVLZXksIGNpdHkua2V5UGF0aCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICBoaWRlVG91Y2hHYW1lcGFkKCk7XG4gICAgdGhpcy5rZXlob2xlcyA9IFtdO1xuICAgIHRoaXMua2V5cyA9IFtdO1xuICAgIHRoaXMuc2VsZWN0ZWRLZXlJZCA9IG51bGw7XG4gICAgdGhpcy5pbnNlcnRlZENvdW50ID0gMDtcbiAgICB0aGlzLmdhdGVGaW5pc2hlZCA9IGZhbHNlO1xuICAgIHRoaXMudG9hc3RDb250YWluZXIgPSB1bmRlZmluZWQ7XG4gICAgdGhpcy52aWN0b3J5TW9kYWwgPSB1bmRlZmluZWQ7XG5cbiAgICBnYW1lU3RvcmUuc2NlbmVOYW1lID0gJ0dhdGVzU2NlbmUnO1xuICAgIGdhbWVTdG9yZS5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgZ2FtZVN0b3JlLmluc2VydGVkTG9ja3MgPSBbXTtcbiAgICBnYW1lU3RvcmUuc3luY1dpbmRvd0dhbWUoKTtcblxuICAgIHNvdW5kLnBsYXlCZ20oJ21hcCcpO1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldEJhY2tncm91bmRDb2xvcignI2RiZWFmZScpO1xuXG4gICAgdGhpcy5iZ0ltZyA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdjaXR5X29mX2xlZ2VuZHNfZ2F0ZXMnKS5zZXREZXB0aCgxKTtcbiAgICB0aGlzLmVsbGllSGVybyA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdlbGxpZScpLnNldERlcHRoKDEyKTtcblxuICAgIHRoaXMuY3JlYXRlSHVkKCk7XG4gICAgdGhpcy5jcmVhdGVLZXlob2xlcygpO1xuICAgIHRoaXMuY3JlYXRlS2V5VHJheSgpO1xuICAgIHRoaXMubGF5b3V0QWxsKCk7XG5cbiAgICBjb25zdCBvblJlc2l6ZSA9ICgpID0+IHRoaXMubGF5b3V0QWxsKCk7XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgb25SZXNpemUpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIG9uUmVzaXplKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlSHVkKCk6IHZvaWQge1xuICAgIHRoaXMuaHVkQmFyQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDMwKTtcbiAgICB0aGlzLmJhY2tCdG4gPSBjcmVhdGVLYXdhaWlCdXR0b24oXG4gICAgICB0aGlzLFxuICAgICAgNjgsXG4gICAgICAzNCxcbiAgICAgIDEwNCxcbiAgICAgIDM4LFxuICAgICAgJ1x1MjE5MCBNYXAnLFxuICAgICAgMHg4YjVjZjYsXG4gICAgICAweGZmZmZmZixcbiAgICAgICcjZmZmZmZmJyxcbiAgICAgICgpID0+IHRoaXMuc2NlbmUuc3RhcnQoJ1dvcmxkTWFwU2NlbmUnKSxcbiAgICAgIDE2XG4gICAgKTtcbiAgICB0aGlzLmJhY2tCdG4uY29udGFpbmVyLnNldERlcHRoKDM1KTtcblxuICAgIHRoaXMudGl0bGVUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDM0LCAnVGhlIENpdHkgb2YgTGVnZW5kcyBcdTIwMjIgR3JhbmQgR2F0ZXMnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIFZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcyMXB4JyxcbiAgICAgICAgY29sb3I6ICcjOWQxNzRkJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCgzNSk7XG5cbiAgICB0aGlzLnByb2dyZXNzVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAzNCwgJ0xvY2tzOiAwIC8gMTAnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIFZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxOHB4JyxcbiAgICAgICAgY29sb3I6ICcjYjQ1MzA5JyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCgzNSk7XG5cbiAgICB0aGlzLm11dGVCdG4gPSBjcmVhdGVNdXRlQnV0dG9uKHRoaXMsIDAsIDM0KTtcbiAgICB0aGlzLm11dGVCdG4uY29udGFpbmVyLnNldERlcHRoKDM1KTtcblxuICAgIHRoaXMudHJheUJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyMik7XG4gICAgdGhpcy5oaW50VGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnRHJhZyBlYWNoIGNpdHkga2V5IGludG8gaXRzIG1hdGNoaW5nIHRoZW1lZCBrZXlob2xlIG9uIHRoZSBnYXRlIScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgY29sb3I6ICcjM2IxYzRhJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCgyNik7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUtleWhvbGVzKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgY2l0eSBvZiBDSVRJRVMpIHtcbiAgICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCgxNik7XG4gICAgICBjb25zdCByaW5nID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIHRoaXMuZHJhd0tleWhvbGVSaW5nKHJpbmcsIGNpdHkudGhlbWVDb2xvciwgZmFsc2UsIGZhbHNlKTtcblxuICAgICAgLy8gU21hbGwga2V5aG9sZSBzbG90IHNoYXBlXG4gICAgICBjb25zdCBzbG90ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIHNsb3QuZmlsbFN0eWxlKDB4MWUxYjRiLCAwLjkpO1xuICAgICAgc2xvdC5maWxsQ2lyY2xlKDAsIC00LCA2KTtcbiAgICAgIHNsb3QuZmlsbFRyaWFuZ2xlKDAsIC00LCAtNSwgMTEsIDUsIDExKTtcblxuICAgICAgLy8gU3VidGxlIHRoZW1lZCBsYWJlbCBiYWRnZVxuICAgICAgY29uc3QgdGFnVyA9IDg2O1xuICAgICAgY29uc3QgdGFnQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgZHJhd1JvdW5kZWRCb3godGFnQmcsIC10YWdXIC8gMiwgMjMsIHRhZ1csIDE4LCA5LCAweGZmZjhmYywgMC45MiwgY2l0eS50aGVtZUNvbG9yLCAyKTtcbiAgICAgIGNvbnN0IHRhZ1R4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KFxuICAgICAgICAgIDAsXG4gICAgICAgICAgMzIsXG4gICAgICAgICAgY2l0eS5yZWdpb25OYW1lID09PSAnU3ViLVNhaGFyYW4gQWZyaWNhJ1xuICAgICAgICAgICAgPyAnQWZyaWNhJ1xuICAgICAgICAgICAgOiBjaXR5LnJlZ2lvbk5hbWUgPT09ICdOb3J0aCBBbWVyaWNhJ1xuICAgICAgICAgICAgICA/ICdSZWR3b29kcydcbiAgICAgICAgICAgICAgOiBjaXR5LnJlZ2lvbk5hbWUgPT09ICdBbWF6b24gUmFpbmZvcmVzdCdcbiAgICAgICAgICAgICAgICA/ICdBbWF6b24nXG4gICAgICAgICAgICAgICAgOiBjaXR5LnJlZ2lvbk5hbWUsXG4gICAgICAgICAge1xuICAgICAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICAgIGZvbnRTaXplOiAnMTBweCcsXG4gICAgICAgICAgICBjb2xvcjogJyMzYjFjNGEnLFxuICAgICAgICAgIH1cbiAgICAgICAgKVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAgIGNvbnN0IGZpbGxlZEtleSA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSgwLCAwLCBjaXR5LmtleVNwcml0ZUtleSlcbiAgICAgICAgLnNldFNjYWxlKDAuMilcbiAgICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgICBjb250YWluZXIuYWRkKFtyaW5nLCBzbG90LCBmaWxsZWRLZXksIHRhZ0JnLCB0YWdUeHRdKTtcbiAgICAgIGNvbnRhaW5lci5zZXRTaXplKDUyLCA1Mik7XG4gICAgICBjb250YWluZXIuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgICBjb25zdCBub2RlOiBLZXlob2xlTm9kZSA9IHsgY2l0eSwgY29udGFpbmVyLCByaW5nLCBmaWxsZWRLZXksIGZpbGxlZDogZmFsc2UgfTtcblxuICAgICAgLy8gVGFwIGZhbGxiYWNrIGlmIHVzZXIgdGFwcyBhIGtleSB0aGVuIHRhcHMgYSBrZXlob2xlXG4gICAgICBjb250YWluZXIub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5nYXRlRmluaXNoZWQgfHwgbm9kZS5maWxsZWQgfHwgIXRoaXMuc2VsZWN0ZWRLZXlJZCkgcmV0dXJuO1xuICAgICAgICBjb25zdCBjaG9zZW4gPSB0aGlzLmtleXMuZmluZCgoaykgPT4gay5jaXR5LmlkID09PSB0aGlzLnNlbGVjdGVkS2V5SWQgJiYgIWsuaW5zZXJ0ZWQpO1xuICAgICAgICBpZiAoY2hvc2VuKSB7XG4gICAgICAgICAgdGhpcy50cnlJbnNlcnRLZXkoY2hvc2VuLCBub2RlKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG5cbiAgICAgIHRoaXMua2V5aG9sZXMucHVzaChub2RlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdLZXlob2xlUmluZyhcbiAgICBnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3MsXG4gICAgY29sb3I6IG51bWJlcixcbiAgICBoaWdobGlnaHQ6IGJvb2xlYW4sXG4gICAgZmlsbGVkOiBib29sZWFuXG4gICk6IHZvaWQge1xuICAgIGcuY2xlYXIoKTtcbiAgICBnLmZpbGxTdHlsZShmaWxsZWQgPyAweGZlZjNjNyA6IGNvbG9yLCBmaWxsZWQgPyAxIDogMC44OCk7XG4gICAgZy5maWxsQ2lyY2xlKDAsIDAsIGhpZ2hsaWdodCA/IDI1IDogMjIpO1xuICAgIGcubGluZVN0eWxlKGhpZ2hsaWdodCA/IDQgOiAzLCBmaWxsZWQgPyAweGY1OWUwYiA6IDB4ZmZmZmZmLCAxKTtcbiAgICBnLnN0cm9rZUNpcmNsZSgwLCAwLCBoaWdobGlnaHQgPyAyNSA6IDIyKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlS2V5VHJheSgpOiB2b2lkIHtcbiAgICAvLyBTaHVmZmxlIHRyYXkgb3JkZXIgZ2VudGx5IHNvIG1hdGNoaW5nIGlzIGZ1biFcbiAgICBjb25zdCB0cmF5T3JkZXIgPSBbLi4uQ0lUSUVTXS5zb3J0KChhLCBiKSA9PiBhLmNpdHlOYW1lLmxvY2FsZUNvbXBhcmUoYi5jaXR5TmFtZSkpO1xuICAgIGZvciAoY29uc3QgY2l0eSBvZiB0cmF5T3JkZXIpIHtcbiAgICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCgzOCk7XG4gICAgICBjb25zdCBiZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgICBkcmF3Um91bmRlZEJveChiZywgLTI4LCAtMzgsIDU2LCA3NiwgMTQsIDB4ZmZmZmZmLCAwLjk0LCBjaXR5LnRoZW1lQ29sb3IsIDIuNSk7XG4gICAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAtNiwgY2l0eS5rZXlTcHJpdGVLZXkpLnNldFNjYWxlKDAuMjEpO1xuICAgICAgY29uc3Qgc2hvcnRSZWdpb24gPVxuICAgICAgICBjaXR5LnJlZ2lvbk5hbWUgPT09ICdTdWItU2FoYXJhbiBBZnJpY2EnXG4gICAgICAgICAgPyAnQWZyaWNhJ1xuICAgICAgICAgIDogY2l0eS5yZWdpb25OYW1lID09PSAnTm9ydGggQW1lcmljYSdcbiAgICAgICAgICAgID8gJ1JlZHdvb2RzJ1xuICAgICAgICAgICAgOiBjaXR5LnJlZ2lvbk5hbWUgPT09ICdBbWF6b24gUmFpbmZvcmVzdCdcbiAgICAgICAgICAgICAgPyAnQW1hem9uJ1xuICAgICAgICAgICAgICA6IGNpdHkucmVnaW9uTmFtZTtcbiAgICAgIGNvbnN0IGxhYmVsID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMjYsIHNob3J0UmVnaW9uLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEwcHgnLFxuICAgICAgICAgIGNvbG9yOiAnIzNiMWM0YScsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgICAgY29udGFpbmVyLmFkZChbYmcsIHNwcml0ZSwgbGFiZWxdKTtcbiAgICAgIGNvbnRhaW5lci5zZXRTaXplKDYwLCA3OCk7XG4gICAgICBjb250YWluZXIuc2V0SW50ZXJhY3RpdmUoeyBkcmFnZ2FibGU6IHRydWUsIHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgICB0aGlzLmlucHV0LnNldERyYWdnYWJsZShjb250YWluZXIpO1xuXG4gICAgICBjb25zdCBrZXlPYmo6IERyYWdnYWJsZUtleSA9IHtcbiAgICAgICAgY2l0eSxcbiAgICAgICAgY29udGFpbmVyLFxuICAgICAgICBzcHJpdGUsXG4gICAgICAgIGhvbWVYOiAwLFxuICAgICAgICBob21lWTogMCxcbiAgICAgICAgaW5zZXJ0ZWQ6IGZhbHNlLFxuICAgICAgfTtcblxuICAgICAgbGV0IGRyYWdTdGFydFggPSAwO1xuICAgICAgbGV0IGRyYWdTdGFydFkgPSAwO1xuXG4gICAgICBjb250YWluZXIub24oJ2RyYWdzdGFydCcsICgpID0+IHtcbiAgICAgICAgaWYgKGtleU9iai5pbnNlcnRlZCB8fCB0aGlzLmdhdGVGaW5pc2hlZCkgcmV0dXJuO1xuICAgICAgICBzb3VuZC51bmxvY2soKTtcbiAgICAgICAgc291bmQucGxheUNsaWNrKCk7XG4gICAgICAgIGRyYWdTdGFydFggPSBjb250YWluZXIueDtcbiAgICAgICAgZHJhZ1N0YXJ0WSA9IGNvbnRhaW5lci55O1xuICAgICAgICBjb250YWluZXIuc2V0RGVwdGgoNjUpO1xuICAgICAgICB0aGlzLnR3ZWVucy5hZGQoeyB0YXJnZXRzOiBjb250YWluZXIsIHNjYWxlOiAxLjE4LCBkdXJhdGlvbjogOTAgfSk7XG4gICAgICB9KTtcblxuICAgICAgY29udGFpbmVyLm9uKCdkcmFnJywgKF9wdHI6IFBoYXNlci5JbnB1dC5Qb2ludGVyLCBkcmFnWDogbnVtYmVyLCBkcmFnWTogbnVtYmVyKSA9PiB7XG4gICAgICAgIGlmIChrZXlPYmouaW5zZXJ0ZWQgfHwgdGhpcy5nYXRlRmluaXNoZWQpIHJldHVybjtcbiAgICAgICAgY29udGFpbmVyLnNldFBvc2l0aW9uKGRyYWdYLCBkcmFnWSk7XG4gICAgICAgIHRoaXMuaGlnaGxpZ2h0TmVhcmVzdEtleWhvbGUoZHJhZ1gsIGRyYWdZKTtcbiAgICAgIH0pO1xuXG4gICAgICBjb250YWluZXIub24oJ2RyYWdlbmQnLCAoKSA9PiB7XG4gICAgICAgIGlmIChrZXlPYmouaW5zZXJ0ZWQgfHwgdGhpcy5nYXRlRmluaXNoZWQpIHJldHVybjtcbiAgICAgICAgdGhpcy5jbGVhcktleWhvbGVIaWdobGlnaHRzKCk7XG4gICAgICAgIGNvbnRhaW5lci5zZXREZXB0aCgzOCk7XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7IHRhcmdldHM6IGNvbnRhaW5lciwgc2NhbGU6IDEuMCwgZHVyYXRpb246IDkwIH0pO1xuXG4gICAgICAgIGNvbnN0IG1vdmVkRGlzdCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4oZHJhZ1N0YXJ0WCwgZHJhZ1N0YXJ0WSwgY29udGFpbmVyLngsIGNvbnRhaW5lci55KTtcbiAgICAgICAgY29uc3QgbmVhcmVzdCA9IHRoaXMuZmluZE5lYXJlc3RLZXlob2xlKGNvbnRhaW5lci54LCBjb250YWluZXIueSwgNTYpO1xuICAgICAgICBpZiAobmVhcmVzdCkge1xuICAgICAgICAgIHRoaXMudHJ5SW5zZXJ0S2V5KGtleU9iaiwgbmVhcmVzdCk7XG4gICAgICAgIH0gZWxzZSBpZiAobW92ZWREaXN0IDwgMTApIHtcbiAgICAgICAgICAvLyBUYXAtdG8tc2VsZWN0IGFjY2Vzc2liaWxpdHlcbiAgICAgICAgICB0aGlzLnNlbGVjdGVkS2V5SWQgPSBrZXlPYmouY2l0eS5pZDtcbiAgICAgICAgICB0aGlzLnNob3dUb2FzdChgU2VsZWN0ZWQgJHtrZXlPYmouY2l0eS5jaXR5TmFtZX0ga2V5ISBOb3cgdGFwIGl0cyBsb2NrIG9uIHRoZSBnYXRlLmApO1xuICAgICAgICAgIHRoaXMudHdlZW5zLmFkZCh7IHRhcmdldHM6IGNvbnRhaW5lciwgeDoga2V5T2JqLmhvbWVYLCB5OiBrZXlPYmouaG9tZVksIGR1cmF0aW9uOiAxNTAgfSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICAgIHRhcmdldHM6IGNvbnRhaW5lcixcbiAgICAgICAgICAgIHg6IGtleU9iai5ob21lWCxcbiAgICAgICAgICAgIHk6IGtleU9iai5ob21lWSxcbiAgICAgICAgICAgIGR1cmF0aW9uOiAyNDAsXG4gICAgICAgICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgfSk7XG5cbiAgICAgIHRoaXMua2V5cy5wdXNoKGtleU9iaik7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBmaW5kTmVhcmVzdEtleWhvbGUoeDogbnVtYmVyLCB5OiBudW1iZXIsIG1heERpc3Q6IG51bWJlcik6IEtleWhvbGVOb2RlIHwgbnVsbCB7XG4gICAgbGV0IGJlc3Q6IEtleWhvbGVOb2RlIHwgbnVsbCA9IG51bGw7XG4gICAgbGV0IGJlc3REID0gbWF4RGlzdDtcbiAgICBmb3IgKGNvbnN0IG5vZGUgb2YgdGhpcy5rZXlob2xlcykge1xuICAgICAgaWYgKG5vZGUuZmlsbGVkKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGQgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHgsIHksIG5vZGUuY29udGFpbmVyLngsIG5vZGUuY29udGFpbmVyLnkpO1xuICAgICAgaWYgKGQgPCBiZXN0RCkge1xuICAgICAgICBiZXN0RCA9IGQ7XG4gICAgICAgIGJlc3QgPSBub2RlO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gYmVzdDtcbiAgfVxuXG4gIHByaXZhdGUgaGlnaGxpZ2h0TmVhcmVzdEtleWhvbGUoeDogbnVtYmVyLCB5OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBuZWFyZXN0ID0gdGhpcy5maW5kTmVhcmVzdEtleWhvbGUoeCwgeSwgNTYpO1xuICAgIGZvciAoY29uc3Qgbm9kZSBvZiB0aGlzLmtleWhvbGVzKSB7XG4gICAgICBpZiAobm9kZS5maWxsZWQpIGNvbnRpbnVlO1xuICAgICAgdGhpcy5kcmF3S2V5aG9sZVJpbmcobm9kZS5yaW5nLCBub2RlLmNpdHkudGhlbWVDb2xvciwgbmVhcmVzdCA9PT0gbm9kZSwgZmFsc2UpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY2xlYXJLZXlob2xlSGlnaGxpZ2h0cygpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IG5vZGUgb2YgdGhpcy5rZXlob2xlcykge1xuICAgICAgaWYgKCFub2RlLmZpbGxlZCkge1xuICAgICAgICB0aGlzLmRyYXdLZXlob2xlUmluZyhub2RlLnJpbmcsIG5vZGUuY2l0eS50aGVtZUNvbG9yLCBmYWxzZSwgZmFsc2UpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdHJ5SW5zZXJ0S2V5KGtleU9iajogRHJhZ2dhYmxlS2V5LCBub2RlOiBLZXlob2xlTm9kZSk6IHZvaWQge1xuICAgIGlmIChrZXlPYmouY2l0eS5pZCA9PT0gbm9kZS5jaXR5LmlkKSB7XG4gICAgICBrZXlPYmouaW5zZXJ0ZWQgPSB0cnVlO1xuICAgICAgbm9kZS5maWxsZWQgPSB0cnVlO1xuICAgICAgdGhpcy5zZWxlY3RlZEtleUlkID0gbnVsbDtcbiAgICAgIHRoaXMuaW5zZXJ0ZWRDb3VudCsrO1xuXG4gICAgICBnYW1lU3RvcmUuaW5zZXJ0ZWRMb2NrcyA9IFsuLi5nYW1lU3RvcmUuaW5zZXJ0ZWRMb2Nrcywgbm9kZS5jaXR5LmlkXTtcbiAgICAgIGdhbWVTdG9yZS5zeW5jV2luZG93R2FtZSgpO1xuXG4gICAgICBzb3VuZC5wbGF5TG9ja1NuYXAodGhpcy5pbnNlcnRlZENvdW50IC0gMSk7XG4gICAgICB0aGlzLmRyYXdLZXlob2xlUmluZyhub2RlLnJpbmcsIG5vZGUuY2l0eS50aGVtZUNvbG9yLCBmYWxzZSwgdHJ1ZSk7XG4gICAgICBub2RlLmZpbGxlZEtleS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgc3Bhd25Db25mZXR0aUJ1cnN0KHRoaXMsIG5vZGUuY29udGFpbmVyLngsIG5vZGUuY29udGFpbmVyLnksIDE2LCA2MCk7XG5cbiAgICAgIGtleU9iai5jb250YWluZXIuZGlzYWJsZUludGVyYWN0aXZlKCk7XG4gICAgICBrZXlPYmouY29udGFpbmVyLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgICB0aGlzLnByb2dyZXNzVGV4dC5zZXRUZXh0KGBMb2NrczogJHt0aGlzLmluc2VydGVkQ291bnR9IC8gMTBgKTtcblxuICAgICAgaWYgKHRoaXMuaW5zZXJ0ZWRDb3VudCA+PSAxMCkge1xuICAgICAgICB0aGlzLm9wZW5HcmFuZEdhdGVzKCk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHNvdW5kLnBsYXlMb2NrTWlzbWF0Y2goKTtcbiAgICAgIHRoaXMuc2hvd1RvYXN0KGBUaGF0IGtleSBiZWxvbmdzIHRvICR7a2V5T2JqLmNpdHkucmVnaW9uTmFtZX0hIE1hdGNoIHRoZSBjcmVzdCBvbiB0aGUgZ2F0ZS5gKTtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IGtleU9iai5jb250YWluZXIsXG4gICAgICAgIHg6IGtleU9iai5ob21lWCxcbiAgICAgICAgeToga2V5T2JqLmhvbWVZLFxuICAgICAgICBkdXJhdGlvbjogMjYwLFxuICAgICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgb3BlbkdyYW5kR2F0ZXMoKTogdm9pZCB7XG4gICAgdGhpcy5nYXRlRmluaXNoZWQgPSB0cnVlO1xuICAgIGdhbWVTdG9yZS5tYXJrR2F0ZXNPcGVuZWQoKTtcbiAgICBzb3VuZC5wbGF5R2F0ZU9wZW5GYW5mYXJlKCk7XG5cbiAgICBjb25zdCB7IHdpZHRoLCBoZWlnaHQgfSA9IHRoaXMuc2NhbGU7XG4gICAgc3Bhd25Db25mZXR0aUJ1cnN0KHRoaXMsIHdpZHRoICogMC41LCBoZWlnaHQgKiAwLjQyLCA4NSwgOTApO1xuICAgIHRoaXMudGltZS5kZWxheWVkQ2FsbCgzNTAsICgpID0+IHNwYXduQ29uZmV0dGlCdXJzdCh0aGlzLCB3aWR0aCAqIDAuMzUsIGhlaWdodCAqIDAuMzUsIDQ1LCA5MCkpO1xuICAgIHRoaXMudGltZS5kZWxheWVkQ2FsbCg1NTAsICgpID0+IHNwYXduQ29uZmV0dGlCdXJzdCh0aGlzLCB3aWR0aCAqIDAuNjUsIGhlaWdodCAqIDAuMzUsIDQ1LCA5MCkpO1xuXG4gICAgLy8gR2xvd2luZyBnb2xkZW4gbGlnaHQgcG9ydGFsIGVmZmVjdCBpbiBjZW50ZXIgb2YgdGhlIGRvb3JzXG4gICAgY29uc3QgZ2xvdyA9IHRoaXMuYWRkLmVsbGlwc2Uod2lkdGggKiAwLjUsIGhlaWdodCAqIDAuNDUsIDQwLCAyNjAsIDB4ZmVmOWMzLCAwLjkpLnNldERlcHRoKDIwKTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogZ2xvdyxcbiAgICAgIHNjYWxlWDogNyxcbiAgICAgIHNjYWxlWTogMS41LFxuICAgICAgYWxwaGE6IDAuOTYsXG4gICAgICBkdXJhdGlvbjogOTAwLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgIH0pO1xuXG4gICAgdGhpcy50aW1lLmRlbGF5ZWRDYWxsKDk1MCwgKCkgPT4ge1xuICAgICAgY29uc3QgbW9kYWwgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoOTUpO1xuICAgICAgdGhpcy52aWN0b3J5TW9kYWwgPSBtb2RhbDtcbiAgICAgIGNvbnN0IHNjcmltID0gdGhpcy5hZGQucmVjdGFuZ2xlKHdpZHRoIC8gMiwgaGVpZ2h0IC8gMiwgd2lkdGgsIGhlaWdodCwgMHgxZTEwMzgsIDAuNDgpO1xuICAgICAgc2NyaW0uc2V0SW50ZXJhY3RpdmUoKTtcblxuICAgICAgY29uc3QgY2FyZFcgPSBNYXRoLm1pbig1NDAsIHdpZHRoIC0gMzYpO1xuICAgICAgY29uc3QgY2FyZEggPSBNYXRoLm1pbigyODAsIGhlaWdodCAtIDQ4KTtcbiAgICAgIGNvbnN0IGN4ID0gd2lkdGggLyAyO1xuICAgICAgY29uc3QgY3kgPSBoZWlnaHQgLyAyO1xuXG4gICAgICBjb25zdCBjYXJkID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGRyYXdSb3VuZGVkQm94KGNhcmQsIGN4IC0gY2FyZFcgLyAyLCBjeSAtIGNhcmRIIC8gMiwgY2FyZFcsIGNhcmRILCAzMCwgMHhmZmZiZWIsIDAuOTgsIDB4ZmJiZjI0LCA1KTtcblxuICAgICAgY29uc3QgaDEgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dChjeCwgY3kgLSA2NiwgJ1RoZSBHYXRlcyBBcmUgT3BlbiEnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMzJweCcsXG4gICAgICAgICAgY29sb3I6ICcjYmUxODVkJyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgICBjb25zdCBib2R5ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoXG4gICAgICAgICAgY3gsXG4gICAgICAgICAgY3kgLSAxMCxcbiAgICAgICAgICAnQWxsIDEwIGtleXMgdW5sb2NrZWQgVGhlIENpdHkgb2YgTGVnZW5kcyFcXG5IZWFyIGFsbCB0ZW4gbGVnZW5kYXJ5IGd1YXJkaWFucyBzaW5nIHRvZ2V0aGVyIGluIGhhcm1vbnkhJyxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgICAgZm9udFNpemU6ICcxNnB4JyxcbiAgICAgICAgICAgIGNvbG9yOiAnIzQ3NTU2OScsXG4gICAgICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgICAgICB3b3JkV3JhcDogeyB3aWR0aDogY2FyZFcgLSA0OCB9LFxuICAgICAgICAgIH1cbiAgICAgICAgKVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAgIGNvbnN0IGVudGVyQnRuID0gY3JlYXRlS2F3YWlpQnV0dG9uKFxuICAgICAgICB0aGlzLFxuICAgICAgICBjeCxcbiAgICAgICAgY3kgKyA3NCxcbiAgICAgICAgMjUwLFxuICAgICAgICA1MixcbiAgICAgICAgJ0VudGVyIENpdHkgb2YgTGVnZW5kcyEnLFxuICAgICAgICAweDE0YjhhNixcbiAgICAgICAgMHhmZmZmZmYsXG4gICAgICAgICcjZmZmZmZmJyxcbiAgICAgICAgKCkgPT4ge1xuICAgICAgICAgIHRoaXMuc2NlbmUuc3RhcnQoJ0Nob2lyU2NlbmUnKTtcbiAgICAgICAgfSxcbiAgICAgICAgMjBcbiAgICAgICk7XG5cbiAgICAgIG1vZGFsLmFkZChbc2NyaW0sIGNhcmQsIGgxLCBib2R5LCBlbnRlckJ0bi5jb250YWluZXJdKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd1RvYXN0KG1lc3NhZ2U6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICh0aGlzLnRvYXN0Q29udGFpbmVyKSB7XG4gICAgICB0aGlzLnRvYXN0Q29udGFpbmVyLmRlc3Ryb3koKTtcbiAgICB9XG4gICAgY29uc3QgeyB3aWR0aCB9ID0gdGhpcy5zY2FsZTtcbiAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIod2lkdGggLyAyLCA4NCkuc2V0RGVwdGgoNzUpO1xuICAgIHRoaXMudG9hc3RDb250YWluZXIgPSBjb250YWluZXI7XG5cbiAgICBjb25zdCB3ID0gTWF0aC5taW4od2lkdGggLSAzNiwgTWF0aC5tYXgoMjYwLCBtZXNzYWdlLmxlbmd0aCAqIDcuOCArIDM4KSk7XG4gICAgY29uc3QgYmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIGRyYXdSb3VuZGVkQm94KGJnLCAtdyAvIDIsIC0xNywgdywgMzQsIDE3LCAweDNiMWM0YSwgMC45MiwgMHhmZWYwOGEsIDIpO1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCBtZXNzYWdlLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZmZmZicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIGNvbnRhaW5lci5hZGQoW2JnLCB0eHRdKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBjb250YWluZXIsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGRlbGF5OiAyMDAwLFxuICAgICAgZHVyYXRpb246IDM1MCxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMudG9hc3RDb250YWluZXIgPT09IGNvbnRhaW5lcikgdGhpcy50b2FzdENvbnRhaW5lciA9IHVuZGVmaW5lZDtcbiAgICAgICAgY29udGFpbmVyLmRlc3Ryb3koKTtcbiAgICAgIH0sXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGxheW91dEFsbCgpOiB2b2lkIHtcbiAgICBjb25zdCB7IHdpZHRoLCBoZWlnaHQgfSA9IHRoaXMuc2NhbGU7XG4gICAgY29uc3QgY29tcGFjdCA9IHdpZHRoIDwgNzIwO1xuXG4gICAgLy8gQ292ZXIgYmFja2dyb3VuZFxuICAgIGNvbnN0IGJnRml0ID0gZml0Q292ZXIoMjA0OCwgMTAyNCwgd2lkdGgsIGhlaWdodCk7XG4gICAgdGhpcy5iZ0ltZy5zZXRQb3NpdGlvbihiZ0ZpdC54LCBiZ0ZpdC55KS5zZXRTY2FsZShiZ0ZpdC5zY2FsZSk7XG5cbiAgICAvLyBFbGxpZSBzdGFuZGluZyBleGNpdGVkbHkgYnkgdGhlIGxlZnQgc25vd2RyaWZ0XG4gICAgdGhpcy5lbGxpZUhlcm9cbiAgICAgIC5zZXRQb3NpdGlvbihNYXRoLm1heCg3Niwgd2lkdGggKiAwLjE0KSwgaGVpZ2h0ICogMC42NSlcbiAgICAgIC5zZXRTY2FsZShQaGFzZXIuTWF0aC5DbGFtcChoZWlnaHQgLyAxNDUwLCAwLjMsIDAuNDgpKTtcblxuICAgIC8vIFRvcCBIVURcbiAgICB0aGlzLmh1ZEJhckJnLmNsZWFyKCk7XG4gICAgZHJhd1JvdW5kZWRCb3godGhpcy5odWRCYXJCZywgMTAsIDgsIHdpZHRoIC0gMjAsIDUyLCAyMiwgMHhmZmY4ZmMsIDAuOTQsIDB4ZmJiZjI0LCAzKTtcbiAgICB0aGlzLmJhY2tCdG4uY29udGFpbmVyLnNldFBvc2l0aW9uKDY4LCAzNCk7XG4gICAgdGhpcy5tdXRlQnRuLmNvbnRhaW5lci5zZXRQb3NpdGlvbih3aWR0aCAtIDc2LCAzNCk7XG5cbiAgICBpZiAoY29tcGFjdCkge1xuICAgICAgdGhpcy50aXRsZVRleHQuc2V0UG9zaXRpb24od2lkdGggKiAwLjQ1LCAyNCkuc2V0Rm9udFNpemUoJzE1cHgnKTtcbiAgICAgIHRoaXMucHJvZ3Jlc3NUZXh0LnNldFBvc2l0aW9uKHdpZHRoICogMC40NSwgNDQpLnNldEZvbnRTaXplKCcxNHB4Jyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudGl0bGVUZXh0LnNldFBvc2l0aW9uKHdpZHRoICogMC40MywgMzQpLnNldEZvbnRTaXplKCcyMHB4Jyk7XG4gICAgICB0aGlzLnByb2dyZXNzVGV4dC5zZXRQb3NpdGlvbih3aWR0aCAtIDIxMCwgMzQpLnNldEZvbnRTaXplKCcxOHB4Jyk7XG4gICAgfVxuXG4gICAgLy8gUG9zaXRpb24gMTAga2V5aG9sZXMgb24gdGhlIGdyYW5kIGRvb3JzIHJlbGF0aXZlIHRvIHRoZSBjb3Zlci1zY2FsZWQgYmFja2dyb3VuZFxuICAgIGNvbnN0IGltZ1cgPSAyMDQ4ICogYmdGaXQuc2NhbGU7XG4gICAgY29uc3QgaW1nSCA9IDEwMjQgKiBiZ0ZpdC5zY2FsZTtcbiAgICBjb25zdCBpbWdMZWZ0ID0gYmdGaXQueCAtIGltZ1cgLyAyO1xuICAgIGNvbnN0IGltZ1RvcCA9IGJnRml0LnkgLSBpbWdIIC8gMjtcblxuICAgIGNvbnN0IGxvY2tTY2FsZSA9IFBoYXNlci5NYXRoLkNsYW1wKGhlaWdodCAvIDg1MCwgMC43MiwgMS4wNSk7XG4gICAgZm9yIChjb25zdCBub2RlIG9mIHRoaXMua2V5aG9sZXMpIHtcbiAgICAgIGNvbnN0IGx4ID0gaW1nTGVmdCArIG5vZGUuY2l0eS5sb2NrTnggKiBpbWdXO1xuICAgICAgY29uc3QgbHkgPSBpbWdUb3AgKyBub2RlLmNpdHkubG9ja055ICogaW1nSDtcbiAgICAgIG5vZGUuY29udGFpbmVyLnNldFBvc2l0aW9uKGx4LCBseSkuc2V0U2NhbGUobG9ja1NjYWxlKTtcbiAgICB9XG5cbiAgICAvLyBCb3R0b20gS2V5IFRyYXkgKDIgcm93cyBvbiBjb21wYWN0LCAxIHJvdyBvbiB3aWRlKVxuICAgIGNvbnN0IHR3b1Jvd3MgPSB3aWR0aCA8IDc2MDtcbiAgICBjb25zdCB0cmF5SCA9IHR3b1Jvd3MgPyAxNzQgOiAxMTI7XG4gICAgY29uc3QgdHJheVcgPSBNYXRoLm1pbih3aWR0aCAtIDI0LCB0d29Sb3dzID8gd2lkdGggLSAyMCA6IDg4MCk7XG4gICAgY29uc3QgdHJheVggPSB3aWR0aCAvIDIgLSB0cmF5VyAvIDI7XG4gICAgY29uc3QgdHJheVkgPSBoZWlnaHQgLSB0cmF5SCAtIDEwO1xuXG4gICAgdGhpcy50cmF5QmcuY2xlYXIoKTtcbiAgICBkcmF3Um91bmRlZEJveCh0aGlzLnRyYXlCZywgdHJheVgsIHRyYXlZLCB0cmF5VywgdHJheUgsIDIyLCAweGZmZjhmYywgMC45NCwgMHhmZjdlYjYsIDMpO1xuICAgIHRoaXMuaGludFRleHQuc2V0UG9zaXRpb24od2lkdGggLyAyLCB0cmF5WSArIDE2KS5zZXRGb250U2l6ZShjb21wYWN0ID8gJzExcHgnIDogJzE0cHgnKTtcblxuICAgIGNvbnN0IGNvbHMgPSB0d29Sb3dzID8gNSA6IDEwO1xuICAgIGNvbnN0IGNvbFNwYWNpbmcgPSAodHJheVcgLSAyNCkgLyBjb2xzO1xuICAgIGNvbnN0IGtleVNjYWxlID0gdHdvUm93cyA/IDAuNzggOiBNYXRoLm1pbigxLjAsIGNvbFNwYWNpbmcgLyA3Mik7XG5cbiAgICB0aGlzLmtleXMuZm9yRWFjaCgoaywgaWR4KSA9PiB7XG4gICAgICBjb25zdCByb3cgPSB0d29Sb3dzID8gTWF0aC5mbG9vcihpZHggLyA1KSA6IDA7XG4gICAgICBjb25zdCBjb2wgPSB0d29Sb3dzID8gaWR4ICUgNSA6IGlkeDtcbiAgICAgIGNvbnN0IGh4ID0gdHJheVggKyAxMiArIGNvbFNwYWNpbmcgKiAoY29sICsgMC41KTtcbiAgICAgIGNvbnN0IGh5ID0gdHJheVkgKyAodHdvUm93cyA/IDU2ICsgcm93ICogNzQgOiA2Nik7XG4gICAgICBrLmhvbWVYID0gaHg7XG4gICAgICBrLmhvbWVZID0gaHk7XG4gICAgICBpZiAoIWsuaW5zZXJ0ZWQpIHtcbiAgICAgICAgay5jb250YWluZXIuc2V0UG9zaXRpb24oaHgsIGh5KS5zZXRTY2FsZShrZXlTY2FsZSk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBzb3VuZCB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB7IGdldENpdHlCeUlkIH0gZnJvbSAnLi4vZGF0YS9jaXRpZXMnO1xuaW1wb3J0IHsgZ2FtZVN0b3JlIH0gZnJvbSAnLi4vZ2FtZVN0YXRlJztcbmltcG9ydCB7IGhpZGVUb3VjaEdhbWVwYWQgfSBmcm9tICcuLi9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBDaXRpemVuQWN0b3JEZWYsIENpdHlEZWYsIENpdHlJZCwgSGlkZGVuSXRlbURlZiwgVG93blByb3BEZWYgfSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQge1xuICBLYXdhaWlCdXR0b24sXG4gIGNyZWF0ZUthd2FpaUJ1dHRvbixcbiAgY3JlYXRlTXV0ZUJ1dHRvbixcbiAgZHJhd1JvdW5kZWRCb3gsXG4gIGZpdENvbnRhaW4sXG4gIHNwYXduQ29uZmV0dGlCdXJzdCxcbn0gZnJvbSAnLi4vdWkva2F3YWlpVWknO1xuXG5pbnRlcmZhY2UgU2NlbmVJdGVtRW50cnkge1xuICBkZWY6IEhpZGRlbkl0ZW1EZWY7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBzaGFkb3c6IFBoYXNlci5HYW1lT2JqZWN0cy5FbGxpcHNlO1xuICBmb3VuZDogYm9vbGVhbjtcbn1cblxuaW50ZXJmYWNlIFRvd25Qcm9wRW50cnkge1xuICBkZWY6IFRvd25Qcm9wRGVmO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbn1cblxuaW50ZXJmYWNlIENpdGl6ZW5BY3RvciB7XG4gIGRlZjogQ2l0aXplbkFjdG9yRGVmO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgc2hhZG93OiBQaGFzZXIuR2FtZU9iamVjdHMuRWxsaXBzZTtcbiAgY3VyTng6IG51bWJlcjtcbiAgY3VyTnk6IG51bWJlcjtcbiAgd3BJbmRleDogbnVtYmVyO1xuICBkaXI6IDEgfCAtMTtcbiAgcGF1c2VUaW1lcjogbnVtYmVyO1xuICB3YWxrUGhhc2U6IG51bWJlcjtcbiAgZW1vdGVDb29sZG93bjogbnVtYmVyO1xuICBob3BUaW1lcjogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgU2lkZWJhckNhcmRFbnRyeSB7XG4gIGRlZjogSGlkZGVuSXRlbURlZjtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBiZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBpY29uOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIG5hbWVUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgc3RhdHVzVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG59XG5cbmV4cG9ydCBjbGFzcyBTZWFyY2hTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgY2l0eSE6IENpdHlEZWY7XG4gIHByaXZhdGUgcGxheVJlY3QgPSB7IHg6IDAsIHk6IDAsIHc6IDkwMCwgaDogNjAwIH07XG4gIHByaXZhdGUgaW1nQm91bmRzID0geyB4OiAwLCB5OiAwLCB3OiA5MDAsIGg6IDQ1MCwgc2NhbGU6IDEgfTtcbiAgcHJpdmF0ZSBzaWRlYmFyUmVjdCA9IHsgeDogOTIwLCB5OiA3MCwgdzogMzQwLCBoOiA2MzAgfTtcblxuICBwcml2YXRlIGJnSW1hZ2UhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgZnJhbWVHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBodWRCYXJCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBzaWRlYmFyQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG5cbiAgcHJpdmF0ZSB0aXRsZVRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBmb3VuZENvdW50ZXJUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgc2lkZWJhclByb21wdFRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBiYWNrQnRuITogS2F3YWlpQnV0dG9uO1xuICBwcml2YXRlIG11dGVCdG4hOiBLYXdhaWlCdXR0b247XG4gIHByaXZhdGUgZ3VhcmRpYW5NaW5pITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuXG4gIHByaXZhdGUgc2NlbmVJdGVtczogU2NlbmVJdGVtRW50cnlbXSA9IFtdO1xuICBwcml2YXRlIHRvd25Qcm9wczogVG93blByb3BFbnRyeVtdID0gW107XG4gIHByaXZhdGUgY2l0aXplbnM6IENpdGl6ZW5BY3RvcltdID0gW107XG4gIHByaXZhdGUgc2lkZWJhckNhcmRzOiBTaWRlYmFyQ2FyZEVudHJ5W10gPSBbXTtcblxuICBwcml2YXRlIGFjdGl2ZUl0ZW1OYW1lOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBmb3VuZFNldCA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBwcml2YXRlIHBlbmFsdHlBY3RpdmUgPSBmYWxzZTtcbiAgcHJpdmF0ZSBwZW5hbHR5QmFubmVyPzogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSB0b2FzdENvbnRhaW5lcj86IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgbW9kYWxPdmVybGF5PzogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBpbnRyb09wZW4gPSB0cnVlO1xuICBwcml2YXRlIHZpY3RvcnlPcGVuID0gZmFsc2U7XG4gIHByaXZhdGUgcGVuZGluZ0NpdHlJZDogQ2l0eUlkID0gJ2dyZWVubGFuZCc7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdTZWFyY2hTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgaW5pdChkYXRhPzogeyBjaXR5SWQ/OiBDaXR5SWQgfSk6IHZvaWQge1xuICAgIHRoaXMucGVuZGluZ0NpdHlJZCA9IGRhdGE/LmNpdHlJZCA/PyBnYW1lU3RvcmUuY3VycmVudENpdHlJZCA/PyAnZ3JlZW5sYW5kJztcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIGNvbnN0IGNpdHkgPSBnZXRDaXR5QnlJZCh0aGlzLnBlbmRpbmdDaXR5SWQpID8/IGdldENpdHlCeUlkKCdncmVlbmxhbmQnKSE7XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cyhjaXR5LmJnS2V5KSkge1xuICAgICAgdGhpcy5sb2FkLmltYWdlKGNpdHkuYmdLZXksIGNpdHkuYmdQYXRoKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cyhjaXR5Lmd1YXJkaWFuS2V5KSkge1xuICAgICAgdGhpcy5sb2FkLmltYWdlKGNpdHkuZ3VhcmRpYW5LZXksIGNpdHkuZ3VhcmRpYW5QYXRoKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cyhjaXR5LmtleVNwcml0ZUtleSkpIHtcbiAgICAgIHRoaXMubG9hZC5pbWFnZShjaXR5LmtleVNwcml0ZUtleSwgY2l0eS5rZXlQYXRoKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cyhjaXR5Lml0ZW1zU2hlZXRLZXkpKSB7XG4gICAgICB0aGlzLmxvYWQuc3ByaXRlc2hlZXQoY2l0eS5pdGVtc1NoZWV0S2V5LCBjaXR5Lml0ZW1zU2hlZXRQYXRoLCB7XG4gICAgICAgIGZyYW1lV2lkdGg6IDUxMixcbiAgICAgICAgZnJhbWVIZWlnaHQ6IDUxMixcbiAgICAgIH0pO1xuICAgIH1cbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKGNpdHkudG93blNoZWV0S2V5KSkge1xuICAgICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KGNpdHkudG93blNoZWV0S2V5LCBjaXR5LnRvd25TaGVldFBhdGgsIHtcbiAgICAgICAgZnJhbWVXaWR0aDogY2l0eS50b3duU2hlZXRGcmFtZVNpemUsXG4gICAgICAgIGZyYW1lSGVpZ2h0OiBjaXR5LnRvd25TaGVldEZyYW1lU2l6ZSxcbiAgICAgIH0pO1xuICAgIH1cbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKGNpdHkucGhvdG9LZXkpKSB7XG4gICAgICB0aGlzLmxvYWQuaW1hZ2UoY2l0eS5waG90b0tleSwgY2l0eS5waG90b1BhdGgpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoZGF0YT86IHsgY2l0eUlkPzogQ2l0eUlkIH0pOiB2b2lkIHtcbiAgICBoaWRlVG91Y2hHYW1lcGFkKCk7XG4gICAgY29uc3QgY2hvc2VuSWQgPSBkYXRhPy5jaXR5SWQgPz8gdGhpcy5wZW5kaW5nQ2l0eUlkID8/IGdhbWVTdG9yZS5jdXJyZW50Q2l0eUlkID8/ICdncmVlbmxhbmQnO1xuICAgIHRoaXMuY2l0eSA9IGdldENpdHlCeUlkKGNob3NlbklkKSA/PyBnZXRDaXR5QnlJZCgnZ3JlZW5sYW5kJykhO1xuXG4gICAgdGhpcy5zY2VuZUl0ZW1zID0gW107XG4gICAgdGhpcy50b3duUHJvcHMgPSBbXTtcbiAgICB0aGlzLmNpdGl6ZW5zID0gW107XG4gICAgdGhpcy5zaWRlYmFyQ2FyZHMgPSBbXTtcbiAgICB0aGlzLmFjdGl2ZUl0ZW1OYW1lID0gbnVsbDtcbiAgICB0aGlzLmZvdW5kU2V0LmNsZWFyKCk7XG4gICAgdGhpcy5wZW5hbHR5QWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy5pbnRyb09wZW4gPSB0cnVlO1xuICAgIHRoaXMudmljdG9yeU9wZW4gPSBmYWxzZTtcbiAgICB0aGlzLnBlbmFsdHlCYW5uZXIgPSB1bmRlZmluZWQ7XG4gICAgdGhpcy50b2FzdENvbnRhaW5lciA9IHVuZGVmaW5lZDtcbiAgICB0aGlzLm1vZGFsT3ZlcmxheSA9IHVuZGVmaW5lZDtcblxuICAgIGdhbWVTdG9yZS5zY2VuZU5hbWUgPSAnU2VhcmNoU2NlbmUnO1xuICAgIGdhbWVTdG9yZS5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgZ2FtZVN0b3JlLmN1cnJlbnRDaXR5SWQgPSB0aGlzLmNpdHkuaWQ7XG4gICAgZ2FtZVN0b3JlLmFjdGl2ZVNlYXJjaEl0ZW0gPSBudWxsO1xuICAgIGdhbWVTdG9yZS5mb3VuZEl0ZW1zID0gW107XG4gICAgZ2FtZVN0b3JlLnBlbmFsdHlBY3RpdmUgPSBmYWxzZTtcbiAgICBnYW1lU3RvcmUuc3luY1dpbmRvd0dhbWUoKTtcblxuICAgIHNvdW5kLnBsYXlCZ20oJ3NlYXJjaCcpO1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldEJhY2tncm91bmRDb2xvcignI2ZkZWJmNCcpO1xuXG4gICAgLy8gQnVzdGxpbmcga2F3YWlpIGNpdHkgYmFja2Ryb3AgKyBpbnRlcmFjdGl2ZSBjbGljayBzdXJmYWNlXG4gICAgdGhpcy5mcmFtZUdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcbiAgICB0aGlzLmJnSW1hZ2UgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCB0aGlzLmNpdHkuYmdLZXkpLnNldE9yaWdpbigwLCAwKS5zZXREZXB0aCg1KTtcbiAgICB0aGlzLmJnSW1hZ2Uuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIHRoaXMuYmdJbWFnZS5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIHRoaXMuaGFuZGxlQ2l0eVNjZW5lQ2xpY2socG9pbnRlci54LCBwb2ludGVyLnkpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zcGF3blRvd25Qcm9wcygpO1xuICAgIHRoaXMuc3Bhd25IaWRkZW5JdGVtcygpO1xuICAgIHRoaXMuc3Bhd25CdXN5Q3Jvd2QoKTtcbiAgICB0aGlzLmNyZWF0ZUh1ZEFuZFNpZGViYXIoKTtcbiAgICB0aGlzLmxheW91dEFsbCgpO1xuICAgIHRoaXMucmVmcmVzaFNpZGViYXJTdHlsZXMoKTtcbiAgICB0aGlzLnNob3dJbnRyb01vZGFsKCk7XG5cbiAgICBjb25zdCBvblJlc2l6ZSA9ICgpID0+IHRoaXMubGF5b3V0QWxsKCk7XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgb25SZXNpemUpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIG9uUmVzaXplKTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUodGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbigwLjA1LCBkZWx0YSAvIDEwMDApO1xuICAgIGNvbnN0IHQgPSB0aW1lICogMC4wMDI4O1xuICAgIGNvbnN0IGJhc2VUb3duU2NhbGUgPSB0aGlzLmdldEJhc2VUb3duU3ByaXRlU2NhbGUoKTtcblxuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLmNpdGl6ZW5zKSB7XG4gICAgICBsZXQgYm9iWSA9IDA7XG4gICAgICBsZXQgdGlsdEFuZ2xlID0gMDtcblxuICAgICAgaWYgKGMuaG9wVGltZXIgPiAwKSB7XG4gICAgICAgIGMuaG9wVGltZXIgPSBNYXRoLm1heCgwLCBjLmhvcFRpbWVyIC0gZHQpO1xuICAgICAgICBib2JZIC09IE1hdGguc2luKChjLmhvcFRpbWVyIC8gMC40NSkgKiBNYXRoLlBJKSAqIDE0O1xuICAgICAgfVxuXG4gICAgICBpZiAoYy5kZWYuYmVoYXZpb3IgPT09ICdzdHJvbGwnICYmIGMuZGVmLnBhdGgubGVuZ3RoID4gMSkge1xuICAgICAgICBpZiAoYy5wYXVzZVRpbWVyID4gMCkge1xuICAgICAgICAgIGMucGF1c2VUaW1lciAtPSBkdDtcbiAgICAgICAgICBib2JZICs9IE1hdGguc2luKHQgKiAxLjQgKyBjLndhbGtQaGFzZSkgKiAxLjU7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgY29uc3QgbmV4dElkeCA9IGMud3BJbmRleCArIGMuZGlyO1xuICAgICAgICAgIGNvbnN0IHRhcmdldCA9IGMuZGVmLnBhdGhbbmV4dElkeF07XG4gICAgICAgICAgaWYgKHRhcmdldCkge1xuICAgICAgICAgICAgY29uc3QgZHggPSB0YXJnZXQubnggLSBjLmN1ck54O1xuICAgICAgICAgICAgY29uc3QgZHkgPSB0YXJnZXQubnkgLSBjLmN1ck55O1xuICAgICAgICAgICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QoZHgsIGR5KTtcbiAgICAgICAgICAgIGNvbnN0IHN0ZXAgPSAoYy5kZWYuc3BlZWQgPz8gMC4wMzIpICogZHQ7XG5cbiAgICAgICAgICAgIGlmIChNYXRoLmFicyhkeCkgPiAwLjAwMDUpIHtcbiAgICAgICAgICAgICAgYy5zcHJpdGUuc2V0RmxpcFgoZHggPCAwKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKGRpc3QgPD0gc3RlcCkge1xuICAgICAgICAgICAgICBjLmN1ck54ID0gdGFyZ2V0Lm54O1xuICAgICAgICAgICAgICBjLmN1ck55ID0gdGFyZ2V0Lm55O1xuICAgICAgICAgICAgICBjLndwSW5kZXggPSBuZXh0SWR4O1xuICAgICAgICAgICAgICBjLnBhdXNlVGltZXIgPSBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMC41NSwgMS4zNSk7XG4gICAgICAgICAgICAgIGlmIChjLndwSW5kZXggPT09IGMuZGVmLnBhdGgubGVuZ3RoIC0gMSkge1xuICAgICAgICAgICAgICAgIGMuZGlyID0gLTE7XG4gICAgICAgICAgICAgIH0gZWxzZSBpZiAoYy53cEluZGV4ID09PSAwKSB7XG4gICAgICAgICAgICAgICAgYy5kaXIgPSAxO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICBjLmN1ck54ICs9IChkeCAvIGRpc3QpICogc3RlcDtcbiAgICAgICAgICAgICAgYy5jdXJOeSArPSAoZHkgLyBkaXN0KSAqIHN0ZXA7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGMud2Fsa1BoYXNlICs9IGR0ICogMTAuNTtcbiAgICAgICAgICAgIGJvYlkgLT0gTWF0aC5hYnMoTWF0aC5zaW4oYy53YWxrUGhhc2UpKSAqIDQuMjtcbiAgICAgICAgICAgIHRpbHRBbmdsZSA9IE1hdGguc2luKGMud2Fsa1BoYXNlKSAqIDMuODtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoYy5kZWYuYmVoYXZpb3IgPT09ICdjaGF0Jykge1xuICAgICAgICBjLndhbGtQaGFzZSArPSBkdCAqIDMuNTtcbiAgICAgICAgYm9iWSArPSBNYXRoLnNpbihjLndhbGtQaGFzZSkgKiAyLjI7XG4gICAgICAgIHRpbHRBbmdsZSA9IE1hdGguc2luKGMud2Fsa1BoYXNlICogMC43KSAqIDIuNTtcbiAgICAgICAgYy5lbW90ZUNvb2xkb3duIC09IGR0O1xuICAgICAgICBpZiAoYy5lbW90ZUNvb2xkb3duIDw9IDAgJiYgIXRoaXMuaW50cm9PcGVuICYmICF0aGlzLnZpY3RvcnlPcGVuKSB7XG4gICAgICAgICAgYy5lbW90ZUNvb2xkb3duID0gUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDMuNCwgNi4yKTtcbiAgICAgICAgICB0aGlzLnNwYXduQ2l0aXplbkVtb3RlKGMuc3ByaXRlLngsIGMuc3ByaXRlLnkgLSBjLnNwcml0ZS5kaXNwbGF5SGVpZ2h0ICogMC41Nik7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIFZlbmRvciAvIGxpdmVseSBzdGFsbCBrZWVwZXJcbiAgICAgICAgYy53YWxrUGhhc2UgKz0gZHQgKiA0LjI7XG4gICAgICAgIGJvYlkgKz0gTWF0aC5hYnMoTWF0aC5zaW4oYy53YWxrUGhhc2UpKSAqIC0yLjY7XG4gICAgICAgIHRpbHRBbmdsZSA9IE1hdGguc2luKGMud2Fsa1BoYXNlICogMC44KSAqIDIuODtcbiAgICAgICAgYy5lbW90ZUNvb2xkb3duIC09IGR0O1xuICAgICAgICBpZiAoYy5lbW90ZUNvb2xkb3duIDw9IDAgJiYgIXRoaXMuaW50cm9PcGVuICYmICF0aGlzLnZpY3RvcnlPcGVuKSB7XG4gICAgICAgICAgYy5lbW90ZUNvb2xkb3duID0gUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDQuMiwgNy41KTtcbiAgICAgICAgICB0aGlzLnNwYXduQ2l0aXplbkVtb3RlKGMuc3ByaXRlLngsIGMuc3ByaXRlLnkgLSBjLnNwcml0ZS5kaXNwbGF5SGVpZ2h0ICogMC41OCwgdHJ1ZSk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgY29uc3QgcHggPSB0aGlzLmltZ0JvdW5kcy54ICsgYy5jdXJOeCAqIHRoaXMuaW1nQm91bmRzLnc7XG4gICAgICBjb25zdCBweSA9IHRoaXMuaW1nQm91bmRzLnkgKyBjLmN1ck55ICogdGhpcy5pbWdCb3VuZHMuaDtcbiAgICAgIGNvbnN0IGRlcHRoU2NhbGUgPSAoYy5kZWYuc2NhbGUgPz8gMC45KSAqICgwLjg2ICsgYy5jdXJOeSAqIDAuMjQpO1xuICAgICAgY29uc3Qgc2MgPSBiYXNlVG93blNjYWxlICogZGVwdGhTY2FsZTtcblxuICAgICAgYy5zcHJpdGUuc2V0UG9zaXRpb24ocHgsIHB5ICsgYm9iWSkuc2V0U2NhbGUoc2MpLnNldEFuZ2xlKHRpbHRBbmdsZSk7XG4gICAgICBjLnNwcml0ZS5zZXREZXB0aCgxMyArIE1hdGgucm91bmQoYy5jdXJOeSAqIDgpKTtcbiAgICAgIGMuc2hhZG93LnNldFBvc2l0aW9uKHB4LCBweSAtIDIpLnNldERpc3BsYXlTaXplKE1hdGgubWF4KDE4LCAzNCAqIGRlcHRoU2NhbGUpLCA4KTtcbiAgICAgIGMuc2hhZG93LnNldERlcHRoKDEyICsgTWF0aC5yb3VuZChjLmN1ck55ICogOCkpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZ2V0QmFzZVRvd25TcHJpdGVTY2FsZSgpOiBudW1iZXIge1xuICAgIC8vIEJvdGggMjU2eDI1NiBhbmQgUE9ULXBhZGRlZCA1MTJ4NTEyIGNlbGxzIHJlbmRlciB+MjUycHggdGFsbCBkcmF3biBjaGFyYWN0ZXJzLlxuICAgIC8vIFRhcmdldCB+NS44JSBvZiBpbWdCb3VuZHMgd2lkdGggKGFyb3VuZCA1NnB4IG9uIGEgOTYwcHggc2NlbmUpLlxuICAgIGNvbnN0IHRhcmdldFB4ID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5pbWdCb3VuZHMudyAqIDAuMDU2LCAzMCwgNjIpO1xuICAgIHJldHVybiB0YXJnZXRQeCAvIDI1MjtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25DaXRpemVuRW1vdGUoeDogbnVtYmVyLCB5OiBudW1iZXIsIGlzU3BhcmtsZSA9IGZhbHNlKTogdm9pZCB7XG4gICAgY29uc3QgZ2x5cGhzID0gaXNTcGFya2xlID8gWydcdTI3MjYnLCAnXHUyNjA1JywgJ1x1MjY2QSddIDogWydcdTI2NjUnLCAnXHUyNjZBJywgJ1x1MjcyNicsICchJ107XG4gICAgY29uc3QgY29sb3JzID0gWycjZWM0ODk5JywgJyNmNTllMGInLCAnIzA2YjZkNCcsICcjOGI1Y2Y2J107XG4gICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHgsIHksIGdseXBoc1tQaGFzZXIuTWF0aC5CZXR3ZWVuKDAsIGdseXBocy5sZW5ndGggLSAxKV0sIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGNvbG9yOiBjb2xvcnNbUGhhc2VyLk1hdGguQmV0d2VlbigwLCBjb2xvcnMubGVuZ3RoIC0gMSldLFxuICAgICAgICBzdHJva2U6ICcjZmZmZmZmJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiAzLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDI0KTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0eHQsXG4gICAgICB5OiB5IC0gMjIsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiA5NTAsXG4gICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHR4dC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduVG93blByb3BzKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgcHJvcCBvZiB0aGlzLmNpdHkucHJvcHMpIHtcbiAgICAgIGNvbnN0IHNwID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKDAsIDAsIHRoaXMuY2l0eS50b3duU2hlZXRLZXksIHByb3AuZnJhbWUpXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjk0KVxuICAgICAgICAuc2V0RmxpcFgoQm9vbGVhbihwcm9wLmZsaXBYKSlcbiAgICAgICAgLnNldERlcHRoKDEwICsgTWF0aC5yb3VuZChwcm9wLm55ICogNCkpO1xuICAgICAgdGhpcy50b3duUHJvcHMucHVzaCh7IGRlZjogcHJvcCwgc3ByaXRlOiBzcCB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduQnVzeUNyb3dkKCk6IHZvaWQge1xuICAgIHRoaXMuY2l0eS5jaXRpemVucy5mb3JFYWNoKChkZWYsIGlkeCkgPT4ge1xuICAgICAgY29uc3Qgc3RhcnQgPSBkZWYucGF0aFswXSA/PyB7IG54OiAwLjUsIG55OiAwLjY1IH07XG4gICAgICBjb25zdCBzaGFkb3cgPSB0aGlzLmFkZC5lbGxpcHNlKDAsIDAsIDI4LCA4LCAweDFlMWI0YiwgMC4yKS5zZXREZXB0aCgxMik7XG4gICAgICBjb25zdCBzcCA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSgwLCAwLCB0aGlzLmNpdHkudG93blNoZWV0S2V5LCBkZWYuZnJhbWUpXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjk1KVxuICAgICAgICAuc2V0RmxpcFgoQm9vbGVhbihkZWYuZmxpcFgpKVxuICAgICAgICAuc2V0RGVwdGgoMTUpO1xuXG4gICAgICB0aGlzLmNpdGl6ZW5zLnB1c2goe1xuICAgICAgICBkZWYsXG4gICAgICAgIHNwcml0ZTogc3AsXG4gICAgICAgIHNoYWRvdyxcbiAgICAgICAgY3VyTng6IHN0YXJ0Lm54LFxuICAgICAgICBjdXJOeTogc3RhcnQubnksXG4gICAgICAgIHdwSW5kZXg6IDAsXG4gICAgICAgIGRpcjogMSxcbiAgICAgICAgcGF1c2VUaW1lcjogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAsIDAuOSksXG4gICAgICAgIHdhbGtQaGFzZTogaWR4ICogMS40LFxuICAgICAgICBlbW90ZUNvb2xkb3duOiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMS44LCA1LjIpLFxuICAgICAgICBob3BUaW1lcjogMCxcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkhpZGRlbkl0ZW1zKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgZGVmIG9mIHRoaXMuY2l0eS5pdGVtcykge1xuICAgICAgY29uc3Qgc2hhZG93ID0gdGhpcy5hZGRcbiAgICAgICAgLmVsbGlwc2UoMCwgMCwgMjIsIDgsIDB4MWUxYjRiLCAwLjE0KVxuICAgICAgICAuc2V0RGVwdGgoZGVmLmJlaGluZFByb3AgPyA4IDogMTApO1xuICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKDAsIDAsIHRoaXMuY2l0eS5pdGVtc1NoZWV0S2V5LCBkZWYuZnJhbWUpXG4gICAgICAgIC5zZXREZXB0aChkZWYuYmVoaW5kUHJvcCA/IDkgOiAxMSlcbiAgICAgICAgLnNldEFuZ2xlKGRlZi5hbmdsZSA/PyAwKVxuICAgICAgICAuc2V0RmxpcFgoQm9vbGVhbihkZWYuZmxpcFgpKVxuICAgICAgICAuc2V0QWxwaGEoZGVmLmFscGhhID8/IDAuOSk7XG5cbiAgICAgIGlmIChkZWYudGludCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgIHNwcml0ZS5zZXRUaW50KGRlZi50aW50KTtcbiAgICAgIH1cblxuICAgICAgc3ByaXRlLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICAgIHNwcml0ZS5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgICAgdGhpcy5oYW5kbGVDaXR5U2NlbmVDbGljayhwb2ludGVyLngsIHBvaW50ZXIueSwgZGVmLm5hbWUpO1xuICAgICAgfSk7XG5cbiAgICAgIHRoaXMuc2NlbmVJdGVtcy5wdXNoKHsgZGVmLCBzcHJpdGUsIHNoYWRvdywgZm91bmQ6IGZhbHNlIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlSHVkQW5kU2lkZWJhcigpOiB2b2lkIHtcbiAgICAvLyBUb3AgSFVEXG4gICAgdGhpcy5odWRCYXJCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMzApO1xuICAgIHRoaXMuYmFja0J0biA9IGNyZWF0ZUthd2FpaUJ1dHRvbihcbiAgICAgIHRoaXMsXG4gICAgICA2OCxcbiAgICAgIDM0LFxuICAgICAgMTA0LFxuICAgICAgMzgsXG4gICAgICAnXHUyMTkwIE1hcCcsXG4gICAgICAweDhiNWNmNixcbiAgICAgIDB4ZmZmZmZmLFxuICAgICAgJyNmZmZmZmYnLFxuICAgICAgKCkgPT4gdGhpcy5zY2VuZS5zdGFydCgnV29ybGRNYXBTY2VuZScpLFxuICAgICAgMTZcbiAgICApO1xuICAgIHRoaXMuYmFja0J0bi5jb250YWluZXIuc2V0RGVwdGgoMzUpO1xuXG4gICAgdGhpcy50aXRsZVRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMzQsIGAke3RoaXMuY2l0eS5jaXR5TmFtZX0gXHUyMDIyICR7dGhpcy5jaXR5LnJlZ2lvbk5hbWV9YCwge1xuICAgICAgICBmb250RmFtaWx5OiAnTGlsaXRhT25lLCBWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMjFweCcsXG4gICAgICAgIGNvbG9yOiAnIzgzMTg0MycsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMzUpO1xuXG4gICAgdGhpcy5mb3VuZENvdW50ZXJUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDM0LCAnRm91bmQ6IDAgLyA1Jywge1xuICAgICAgICBmb250RmFtaWx5OiAnTGlsaXRhT25lLCBWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMThweCcsXG4gICAgICAgIGNvbG9yOiAnIzBmNzY2ZScsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMzUpO1xuXG4gICAgdGhpcy5tdXRlQnRuID0gY3JlYXRlTXV0ZUJ1dHRvbih0aGlzLCAwLCAzNCk7XG4gICAgdGhpcy5tdXRlQnRuLmNvbnRhaW5lci5zZXREZXB0aCgzNSk7XG5cbiAgICAvLyBTaWRlYmFyXG4gICAgdGhpcy5zaWRlYmFyQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDI4KTtcbiAgICB0aGlzLmd1YXJkaWFuTWluaSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsIHRoaXMuY2l0eS5ndWFyZGlhbktleSkuc2V0RGVwdGgoMzIpO1xuXG4gICAgdGhpcy5zaWRlYmFyUHJvbXB0VGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnUGljayBhbiBpdGVtIGJlbG93IScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE2cHgnLFxuICAgICAgICBjb2xvcjogJyM5ZDE3NGQnLFxuICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgIHdvcmRXcmFwOiB7IHdpZHRoOiAyMjAgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCgzMik7XG5cbiAgICBmb3IgKGNvbnN0IGRlZiBvZiB0aGlzLmNpdHkuaXRlbXMpIHtcbiAgICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCgzNCk7XG4gICAgICBjb25zdCBiZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgICBjb25zdCBpY29uID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgdGhpcy5jaXR5Lml0ZW1zU2hlZXRLZXksIGRlZi5mcmFtZSk7XG4gICAgICBjb25zdCBuYW1lVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDAsIGRlZi5uYW1lLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTZweCcsXG4gICAgICAgICAgY29sb3I6ICcjM2IxYzRhJyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLCAwLjUpO1xuICAgICAgY29uc3Qgc3RhdHVzVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDAsICdUYXAgdG8gc2VhcmNoJywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgICBjb2xvcjogJyM2NDc0OGInLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAsIDAuNSk7XG5cbiAgICAgIGNvbnRhaW5lci5hZGQoW2JnLCBpY29uLCBuYW1lVGV4dCwgc3RhdHVzVGV4dF0pO1xuICAgICAgY29udGFpbmVyLnNldFNpemUoMjQwLCA2NCk7XG4gICAgICBjb250YWluZXIuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgICBjb250YWluZXIub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5pbnRyb09wZW4gfHwgdGhpcy52aWN0b3J5T3BlbiB8fCB0aGlzLmZvdW5kU2V0LmhhcyhkZWYubmFtZSkpIHJldHVybjtcbiAgICAgICAgc291bmQudW5sb2NrKCk7XG4gICAgICAgIHNvdW5kLnBsYXlTZWxlY3RJdGVtKCk7XG4gICAgICAgIHRoaXMuYWN0aXZlSXRlbU5hbWUgPSBkZWYubmFtZTtcbiAgICAgICAgZ2FtZVN0b3JlLmFjdGl2ZVNlYXJjaEl0ZW0gPSBkZWYubmFtZTtcbiAgICAgICAgZ2FtZVN0b3JlLnN5bmNXaW5kb3dHYW1lKCk7XG4gICAgICAgIHRoaXMucmVmcmVzaFNpZGViYXJTdHlsZXMoKTtcbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLnNpZGViYXJDYXJkcy5wdXNoKHsgZGVmLCBjb250YWluZXIsIGJnLCBpY29uLCBuYW1lVGV4dCwgc3RhdHVzVGV4dCB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZUNpdHlTY2VuZUNsaWNrKHg6IG51bWJlciwgeTogbnVtYmVyLCBjbGlja2VkSXRlbU5hbWU/OiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5pbnRyb09wZW4gfHwgdGhpcy52aWN0b3J5T3BlbikgcmV0dXJuO1xuICAgIHNvdW5kLnVubG9jaygpO1xuXG4gICAgaWYgKHRoaXMucGVuYWx0eUFjdGl2ZSkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICghdGhpcy5hY3RpdmVJdGVtTmFtZSkge1xuICAgICAgc291bmQucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLnNob3dUb2FzdCgnUGljayBhbiBpdGVtIGZyb20gdGhlIHNpZGViYXIgZmlyc3QhJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgYWNjdXJhdGUgaGl0Ym94IGFyb3VuZCB0aGUgYWN0aXZlIGhpZGRlbiBpdGVtXG4gICAgY29uc3QgYWN0aXZlRW50cnkgPSB0aGlzLnNjZW5lSXRlbXMuZmluZCgoZSkgPT4gZS5kZWYubmFtZSA9PT0gdGhpcy5hY3RpdmVJdGVtTmFtZSAmJiAhZS5mb3VuZCk7XG4gICAgaWYgKGFjdGl2ZUVudHJ5KSB7XG4gICAgICBjb25zdCBkaXN0ID0gUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2Vlbih4LCB5LCBhY3RpdmVFbnRyeS5zcHJpdGUueCwgYWN0aXZlRW50cnkuc3ByaXRlLnkpO1xuICAgICAgY29uc3QgaGl0UmFkaXVzID0gTWF0aC5tYXgoMjQsIGFjdGl2ZUVudHJ5LnNwcml0ZS5kaXNwbGF5V2lkdGggKiAwLjY0KTtcbiAgICAgIGlmIChjbGlja2VkSXRlbU5hbWUgPT09IHRoaXMuYWN0aXZlSXRlbU5hbWUgfHwgZGlzdCA8PSBoaXRSYWRpdXMpIHtcbiAgICAgICAgdGhpcy5jb2xsZWN0SXRlbShhY3RpdmVFbnRyeSk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBXcm9uZyBjbGljayBvciB3cm9uZyBpdGVtIGNsaWNrZWQgLT4gYnJpZWYgdGltZSBwZW5hbHR5IVxuICAgIHRoaXMudHJpZ2dlclBlbmFsdHkoeCwgeSk7XG4gIH1cblxuICBwcml2YXRlIGNvbGxlY3RJdGVtKGVudHJ5OiBTY2VuZUl0ZW1FbnRyeSk6IHZvaWQge1xuICAgIGVudHJ5LmZvdW5kID0gdHJ1ZTtcbiAgICB0aGlzLmZvdW5kU2V0LmFkZChlbnRyeS5kZWYubmFtZSk7XG4gICAgdGhpcy5hY3RpdmVJdGVtTmFtZSA9IG51bGw7XG4gICAgZ2FtZVN0b3JlLmFjdGl2ZVNlYXJjaEl0ZW0gPSBudWxsO1xuICAgIGdhbWVTdG9yZS5mb3VuZEl0ZW1zID0gQXJyYXkuZnJvbSh0aGlzLmZvdW5kU2V0KTtcbiAgICBnYW1lU3RvcmUuc3luY1dpbmRvd0dhbWUoKTtcblxuICAgIHNvdW5kLnBsYXlGaW5kU3VjY2VzcygpO1xuICAgIHNwYXduQ29uZmV0dGlCdXJzdCh0aGlzLCBlbnRyeS5zcHJpdGUueCwgZW50cnkuc3ByaXRlLnksIDI2LCA1MCk7XG5cbiAgICAvLyBOZWFyYnkgY2l0aXplbnMgY2hlZXIgaGFwcGlseSFcbiAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy5jaXRpemVucykge1xuICAgICAgY29uc3QgZCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4oYy5zcHJpdGUueCwgYy5zcHJpdGUueSwgZW50cnkuc3ByaXRlLngsIGVudHJ5LnNwcml0ZS55KTtcbiAgICAgIGlmIChkIDwgMTgwKSB7XG4gICAgICAgIGMuaG9wVGltZXIgPSAwLjQ1O1xuICAgICAgfVxuICAgIH1cblxuICAgIGVudHJ5LnNoYWRvdy5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICBlbnRyeS5zcHJpdGUuZGlzYWJsZUludGVyYWN0aXZlKCk7XG4gICAgZW50cnkuc3ByaXRlLmNsZWFyVGludCgpO1xuICAgIGVudHJ5LnNwcml0ZS5zZXRBbHBoYSgxKS5zZXREZXB0aCg2NSk7XG5cbiAgICBjb25zdCB0YXJnZXRDYXJkID0gdGhpcy5zaWRlYmFyQ2FyZHMuZmluZCgoYykgPT4gYy5kZWYubmFtZSA9PT0gZW50cnkuZGVmLm5hbWUpO1xuICAgIGNvbnN0IGRlc3RYID0gdGFyZ2V0Q2FyZCA/IHRhcmdldENhcmQuY29udGFpbmVyLnggOiB0aGlzLnNpZGViYXJSZWN0LnggKyA4MDtcbiAgICBjb25zdCBkZXN0WSA9IHRhcmdldENhcmQgPyB0YXJnZXRDYXJkLmNvbnRhaW5lci55IDogdGhpcy5zaWRlYmFyUmVjdC55ICsgODA7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogZW50cnkuc3ByaXRlLFxuICAgICAgeDogZGVzdFgsXG4gICAgICB5OiBkZXN0WSxcbiAgICAgIHNjYWxlOiBlbnRyeS5zcHJpdGUuc2NhbGUgKiAwLjc1LFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogNDIwLFxuICAgICAgZWFzZTogJ0JhY2suZWFzZUluJyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IGVudHJ5LnNwcml0ZS5zZXRWaXNpYmxlKGZhbHNlKSxcbiAgICB9KTtcblxuICAgIHRoaXMuZm91bmRDb3VudGVyVGV4dC5zZXRUZXh0KGBGb3VuZDogJHt0aGlzLmZvdW5kU2V0LnNpemV9IC8gNWApO1xuICAgIHRoaXMucmVmcmVzaFNpZGViYXJTdHlsZXMoKTtcblxuICAgIGlmICh0aGlzLmZvdW5kU2V0LnNpemUgPj0gNSkge1xuICAgICAgdGhpcy50aW1lLmRlbGF5ZWRDYWxsKDUyMCwgKCkgPT4gdGhpcy5zaG93VmljdG9yeU1vZGFsKCkpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnNob3dUb2FzdChgRm91bmQgJHtlbnRyeS5kZWYubmFtZX0hIFBpY2sgdGhlIG5leHQgaXRlbSFgKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJQZW5hbHR5KHg6IG51bWJlciwgeTogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucGVuYWx0eUFjdGl2ZSkgcmV0dXJuO1xuICAgIHRoaXMucGVuYWx0eUFjdGl2ZSA9IHRydWU7XG4gICAgZ2FtZVN0b3JlLnBlbmFsdHlBY3RpdmUgPSB0cnVlO1xuICAgIGdhbWVTdG9yZS5zeW5jV2luZG93R2FtZSgpO1xuXG4gICAgc291bmQucGxheVBlbmFsdHlCdXp6KCk7XG5cbiAgICBpZiAodGhpcy5wZW5hbHR5QmFubmVyKSB7XG4gICAgICB0aGlzLnBlbmFsdHlCYW5uZXIuZGVzdHJveSgpO1xuICAgIH1cblxuICAgIGNvbnN0IGNsYW1wZWRYID0gUGhhc2VyLk1hdGguQ2xhbXAoeCwgdGhpcy5pbWdCb3VuZHMueCArIDExMCwgdGhpcy5pbWdCb3VuZHMueCArIHRoaXMuaW1nQm91bmRzLncgLSAxMTApO1xuICAgIGNvbnN0IGNsYW1wZWRZID0gUGhhc2VyLk1hdGguQ2xhbXAoeSAtIDI2LCB0aGlzLmltZ0JvdW5kcy55ICsgNDAsIHRoaXMuaW1nQm91bmRzLnkgKyB0aGlzLmltZ0JvdW5kcy5oIC0gNDApO1xuXG4gICAgY29uc3QgYmFubmVyID0gdGhpcy5hZGQuY29udGFpbmVyKGNsYW1wZWRYLCBjbGFtcGVkWSkuc2V0RGVwdGgoNjApO1xuICAgIHRoaXMucGVuYWx0eUJhbm5lciA9IGJhbm5lcjtcblxuICAgIGNvbnN0IGJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBkcmF3Um91bmRlZEJveChiZywgLTEwNCwgLTI2LCAyMDgsIDUyLCAxNiwgMHg5OTFiMWIsIDAuOTQsIDB4ZmVmMDhhLCAzKTtcbiAgICBjb25zdCBsYmwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgLTcsICdPb3BzISBXcm9uZyBzcG90IScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICBjb2xvcjogJyNmZmZmZmYnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICBjb25zdCBiYXJGaWxsID0gdGhpcy5hZGQucmVjdGFuZ2xlKC04MCwgMTQsIDE2MCwgOCwgMHhmZWYwOGEpLnNldE9yaWdpbigwLCAwLjUpO1xuICAgIGJhbm5lci5hZGQoW2JnLCBsYmwsIGJhckZpbGxdKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBiYXJGaWxsLFxuICAgICAgd2lkdGg6IDAsXG4gICAgICBkdXJhdGlvbjogMTY1MCxcbiAgICAgIGVhc2U6ICdMaW5lYXInLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnBlbmFsdHlBY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgZ2FtZVN0b3JlLnBlbmFsdHlBY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgZ2FtZVN0b3JlLnN5bmNXaW5kb3dHYW1lKCk7XG4gICAgICAgIGlmICh0aGlzLnBlbmFsdHlCYW5uZXIgPT09IGJhbm5lcikge1xuICAgICAgICAgIHRoaXMucGVuYWx0eUJhbm5lciA9IHVuZGVmaW5lZDtcbiAgICAgICAgfVxuICAgICAgICBiYW5uZXIuZGVzdHJveSgpO1xuICAgICAgfSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVmcmVzaFNpZGViYXJTdHlsZXMoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuYWN0aXZlSXRlbU5hbWUpIHtcbiAgICAgIHRoaXMuc2lkZWJhclByb21wdFRleHQuc2V0VGV4dChgRmluZDogJHt0aGlzLmFjdGl2ZUl0ZW1OYW1lfSFgKTtcbiAgICAgIHRoaXMuc2lkZWJhclByb21wdFRleHQuc2V0Q29sb3IoJyMwZjc2NmUnKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuZm91bmRTZXQuc2l6ZSA8IDUpIHtcbiAgICAgIHRoaXMuc2lkZWJhclByb21wdFRleHQuc2V0VGV4dCgnVGFwIGFuIGl0ZW0gdG8gc2VhcmNoOicpO1xuICAgICAgdGhpcy5zaWRlYmFyUHJvbXB0VGV4dC5zZXRDb2xvcignIzlkMTc0ZCcpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnNpZGViYXJQcm9tcHRUZXh0LnNldFRleHQoJ0FsbCA1IGl0ZW1zIGZvdW5kIScpO1xuICAgICAgdGhpcy5zaWRlYmFyUHJvbXB0VGV4dC5zZXRDb2xvcignIzE1ODAzZCcpO1xuICAgIH1cblxuICAgIGNvbnN0IHBvcnRyYWl0ID0gdGhpcy5zY2FsZS53aWR0aCA8IDcyMDtcbiAgICBjb25zdCBjYXJkVyA9IHBvcnRyYWl0XG4gICAgICA/IE1hdGgubWF4KDEwNiwgTWF0aC5mbG9vcigodGhpcy5zaWRlYmFyUmVjdC53IC0gNDApIC8gNSkpXG4gICAgICA6IHRoaXMuc2lkZWJhclJlY3QudyAtIDI0O1xuICAgIGNvbnN0IGNhcmRIID0gcG9ydHJhaXQgPyBNYXRoLm1heCg2NiwgdGhpcy5zaWRlYmFyUmVjdC5oIC0gNDYpIDogNjQ7XG5cbiAgICBmb3IgKGNvbnN0IGNhcmQgb2YgdGhpcy5zaWRlYmFyQ2FyZHMpIHtcbiAgICAgIGNvbnN0IGlzRm91bmQgPSB0aGlzLmZvdW5kU2V0LmhhcyhjYXJkLmRlZi5uYW1lKTtcbiAgICAgIGNvbnN0IGlzQWN0aXZlID0gdGhpcy5hY3RpdmVJdGVtTmFtZSA9PT0gY2FyZC5kZWYubmFtZTtcblxuICAgICAgY2FyZC5iZy5jbGVhcigpO1xuICAgICAgY29uc3QgZmlsbCA9IGlzRm91bmQgPyAweGRjZmNlNyA6IGlzQWN0aXZlID8gMHhmZWYzYzcgOiAweGZmZmZmZjtcbiAgICAgIGNvbnN0IHN0cm9rZSA9IGlzRm91bmQgPyAweDIyYzU1ZSA6IGlzQWN0aXZlID8gMHhmNTllMGIgOiAweGY5YThkNDtcbiAgICAgIGRyYXdSb3VuZGVkQm94KGNhcmQuYmcsIC1jYXJkVyAvIDIsIC1jYXJkSCAvIDIsIGNhcmRXLCBjYXJkSCwgMTYsIGZpbGwsIDEsIHN0cm9rZSwgaXNBY3RpdmUgPyA0IDogMik7XG5cbiAgICAgIGlmIChpc0ZvdW5kKSB7XG4gICAgICAgIGNhcmQuaWNvbi5zZXRBbHBoYSgwLjU1KTtcbiAgICAgICAgY2FyZC5zdGF0dXNUZXh0LnNldFRleHQoJ1x1MjcxMyBGb3VuZCEnKTtcbiAgICAgICAgY2FyZC5zdGF0dXNUZXh0LnNldENvbG9yKCcjMTU4MDNkJyk7XG4gICAgICB9IGVsc2UgaWYgKGlzQWN0aXZlKSB7XG4gICAgICAgIGNhcmQuaWNvbi5zZXRBbHBoYSgxKTtcbiAgICAgICAgY2FyZC5zdGF0dXNUZXh0LnNldFRleHQoJ1NFQVJDSElORy4uLicpO1xuICAgICAgICBjYXJkLnN0YXR1c1RleHQuc2V0Q29sb3IoJyNiNDUzMDknKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNhcmQuaWNvbi5zZXRBbHBoYSgxKTtcbiAgICAgICAgY2FyZC5zdGF0dXNUZXh0LnNldFRleHQocG9ydHJhaXQgPyAnVGFwJyA6ICdUYXAgdG8gc2VhcmNoJyk7XG4gICAgICAgIGNhcmQuc3RhdHVzVGV4dC5zZXRDb2xvcignIzY0NzQ4YicpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc2hvd0ludHJvTW9kYWwoKTogdm9pZCB7XG4gICAgY29uc3QgeyB3aWR0aCwgaGVpZ2h0IH0gPSB0aGlzLnNjYWxlO1xuICAgIGNvbnN0IG92ZXJsYXkgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoOTApO1xuICAgIHRoaXMubW9kYWxPdmVybGF5ID0gb3ZlcmxheTtcblxuICAgIGNvbnN0IHNjcmltID0gdGhpcy5hZGQucmVjdGFuZ2xlKHdpZHRoIC8gMiwgaGVpZ2h0IC8gMiwgd2lkdGgsIGhlaWdodCwgMHgxZTEwMzgsIDAuNTUpO1xuICAgIHNjcmltLnNldEludGVyYWN0aXZlKCk7XG5cbiAgICBjb25zdCBjYXJkVyA9IE1hdGgubWluKDU5MCwgd2lkdGggLSAzMik7XG4gICAgY29uc3QgY2FyZEggPSBNYXRoLm1pbigzNTAsIGhlaWdodCAtIDQwKTtcbiAgICBjb25zdCBjeCA9IHdpZHRoIC8gMjtcbiAgICBjb25zdCBjeSA9IGhlaWdodCAvIDI7XG5cbiAgICBjb25zdCBjYXJkID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBkcmF3Um91bmRlZEJveChjYXJkLCBjeCAtIGNhcmRXIC8gMiwgY3kgLSBjYXJkSCAvIDIsIGNhcmRXLCBjYXJkSCwgMjgsIDB4ZmZmOGZjLCAwLjk4LCB0aGlzLmNpdHkudGhlbWVDb2xvciwgNSk7XG5cbiAgICBjb25zdCBnQm9vc3QgPSB0aGlzLmNpdHkuZ3VhcmRpYW5TY2FsZUJvb3N0ID8/IDE7XG4gICAgY29uc3QgZ1NjYWxlID0gTWF0aC5taW4oMC40MiwgKGNhcmRIIC0gNzYpIC8gNTEyKSAqIGdCb29zdDtcbiAgICBjb25zdCBndWFyZGlhbkltZyA9IHRoaXMuYWRkLmltYWdlKGN4IC0gY2FyZFcgKiAwLjMsIGN5LCB0aGlzLmNpdHkuZ3VhcmRpYW5LZXkpLnNldFNjYWxlKGdTY2FsZSk7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IGd1YXJkaWFuSW1nLFxuICAgICAgeTogY3kgLSA4LFxuICAgICAgZHVyYXRpb246IDEyMDAsXG4gICAgICB5b3lvOiB0cnVlLFxuICAgICAgcmVwZWF0OiAtMSxcbiAgICAgIGVhc2U6ICdTaW5lLmVhc2VJbk91dCcsXG4gICAgfSk7XG5cbiAgICBjb25zdCB0ZXh0WCA9IGN4ICsgY2FyZFcgKiAwLjEzO1xuICAgIGNvbnN0IGhlYWRpbmcgPSB0aGlzLmFkZFxuICAgICAgLnRleHQodGV4dFgsIGN5IC0gY2FyZEggKiAwLjMsIGAke3RoaXMuY2l0eS5ndWFyZGlhbk5hbWV9XFxuJHt0aGlzLmNpdHkuZ3VhcmRpYW5UaXRsZX1gLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIFZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6IGAke01hdGgubWluKDIxLCBNYXRoLnJvdW5kKGNhcmRXICogMC4wMzgpKX1weGAsXG4gICAgICAgIGNvbG9yOiAnIzlkMTc0ZCcsXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICBjb25zdCBtc2cgPSB0aGlzLmFkZFxuICAgICAgLnRleHQodGV4dFgsIGN5ICsgNCwgdGhpcy5jaXR5LmdyZWV0aW5nLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiBgJHtNYXRoLm1pbigxNSwgTWF0aC5yb3VuZChjYXJkVyAqIDAuMDI1KSl9cHhgLFxuICAgICAgICBjb2xvcjogJyMzMzQxNTUnLFxuICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgIHdvcmRXcmFwOiB7IHdpZHRoOiBjYXJkVyAqIDAuNTQgfSxcbiAgICAgICAgbGluZVNwYWNpbmc6IDQsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgY29uc3Qgc3RhcnRCdG4gPSBjcmVhdGVLYXdhaWlCdXR0b24oXG4gICAgICB0aGlzLFxuICAgICAgdGV4dFgsXG4gICAgICBjeSArIGNhcmRIICogMC4zNCxcbiAgICAgIDE5MCxcbiAgICAgIDQ2LFxuICAgICAgXCJMZXQncyBTZWFyY2ghXCIsXG4gICAgICAweDE0YjhhNixcbiAgICAgIDB4ZmZmZmZmLFxuICAgICAgJyNmZmZmZmYnLFxuICAgICAgKCkgPT4ge1xuICAgICAgICB0aGlzLmludHJvT3BlbiA9IGZhbHNlO1xuICAgICAgICBvdmVybGF5LmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5tb2RhbE92ZXJsYXkgPSB1bmRlZmluZWQ7XG4gICAgICB9LFxuICAgICAgMjBcbiAgICApO1xuXG4gICAgb3ZlcmxheS5hZGQoW3NjcmltLCBjYXJkLCBndWFyZGlhbkltZywgaGVhZGluZywgbXNnLCBzdGFydEJ0bi5jb250YWluZXJdKTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd1ZpY3RvcnlNb2RhbCgpOiB2b2lkIHtcbiAgICB0aGlzLnZpY3RvcnlPcGVuID0gdHJ1ZTtcbiAgICBjb25zdCBpc05ld1Bob3RvID0gZ2FtZVN0b3JlLmFkZEtleSh0aGlzLmNpdHkuaWQpO1xuICAgIHNvdW5kLnBsYXlLZXlGYW5mYXJlKCk7XG5cbiAgICBjb25zdCB7IHdpZHRoLCBoZWlnaHQgfSA9IHRoaXMuc2NhbGU7XG4gICAgc3Bhd25Db25mZXR0aUJ1cnN0KHRoaXMsIHdpZHRoIC8gMiwgaGVpZ2h0IC8gMiwgNTYsIDk1KTtcblxuICAgIGNvbnN0IG92ZXJsYXkgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoOTApO1xuICAgIHRoaXMubW9kYWxPdmVybGF5ID0gb3ZlcmxheTtcblxuICAgIGNvbnN0IHNjcmltID0gdGhpcy5hZGQucmVjdGFuZ2xlKHdpZHRoIC8gMiwgaGVpZ2h0IC8gMiwgd2lkdGgsIGhlaWdodCwgMHgxZTEwMzgsIDAuNjIpO1xuICAgIHNjcmltLnNldEludGVyYWN0aXZlKCk7XG5cbiAgICBjb25zdCBjb21wYWN0ID0gd2lkdGggPCA1NjA7XG4gICAgY29uc3QgY2FyZFcgPSBNYXRoLm1pbig2ODAsIHdpZHRoIC0gMjgpO1xuICAgIGNvbnN0IGNhcmRIID0gTWF0aC5taW4oY29tcGFjdCA/IDQ3MCA6IDQyMCwgaGVpZ2h0IC0gMjgpO1xuICAgIGNvbnN0IGN4ID0gd2lkdGggLyAyO1xuICAgIGNvbnN0IGN5ID0gaGVpZ2h0IC8gMjtcblxuICAgIGNvbnN0IGNhcmQgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIGRyYXdSb3VuZGVkQm94KGNhcmQsIGN4IC0gY2FyZFcgLyAyLCBjeSAtIGNhcmRIIC8gMiArIDYsIGNhcmRXLCBjYXJkSCwgMzAsIDB4MmIxMjQ1LCAwLjM2KTtcbiAgICBkcmF3Um91bmRlZEJveChjYXJkLCBjeCAtIGNhcmRXIC8gMiwgY3kgLSBjYXJkSCAvIDIsIGNhcmRXLCBjYXJkSCwgMzAsIDB4ZmZmYmViLCAwLjk4LCAweGZiYmYyNCwgNSk7XG5cbiAgICBjb25zdCB0aXRsZSA9IHRoaXMuYWRkXG4gICAgICAudGV4dChjeCwgY3kgLSBjYXJkSCAqIDAuMzgsIGAke3RoaXMuY2l0eS5jaXR5TmFtZX0gQ2xlYXJlZCFgLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIFZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6IGAke2NvbXBhY3QgPyAyMiA6IDI3fXB4YCxcbiAgICAgICAgY29sb3I6ICcjYjQ1MzA5JyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAvLyBDaGVlcmZ1bCBTY3JhcGJvb2sgUGhvdG8gVW5sb2NrZWQgYmFubmVyIHBpbGxcbiAgICBjb25zdCBwaWxsVyA9IE1hdGgubWluKGNhcmRXIC0gNDQsIGNvbXBhY3QgPyAyOTAgOiAzNTApO1xuICAgIGNvbnN0IHBpbGxZID0gY3kgLSBjYXJkSCAqIDAuMjU7XG4gICAgY29uc3Qgbm90aWZQaWxsID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBkcmF3Um91bmRlZEJveChcbiAgICAgIG5vdGlmUGlsbCxcbiAgICAgIGN4IC0gcGlsbFcgLyAyLFxuICAgICAgcGlsbFkgLSAxNSxcbiAgICAgIHBpbGxXLFxuICAgICAgMzAsXG4gICAgICAxNSxcbiAgICAgIDB4ZmRmMmY4LFxuICAgICAgMSxcbiAgICAgIDB4ZWM0ODk5LFxuICAgICAgMi41XG4gICAgKTtcbiAgICBjb25zdCBub3RpZlRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoXG4gICAgICAgIGN4LFxuICAgICAgICBwaWxsWSxcbiAgICAgICAgaXNOZXdQaG90byA/ICdcdTI2MDUgTmV3IFNjcmFwYm9vayBQaG90byBVbmxvY2tlZCEgXHUyNjA1JyA6ICdcdTI2MDUgU2NyYXBib29rIE1lbW9yeSBTYXZlZCEgXHUyNjA1JyxcbiAgICAgICAge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIFZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogYCR7Y29tcGFjdCA/IDEzIDogMTV9cHhgLFxuICAgICAgICAgIGNvbG9yOiAnI2JlMTg1ZCcsXG4gICAgICAgIH1cbiAgICAgIClcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIC8vIFBvbGFyb2lkIFByZXZpZXcgQ2FyZFxuICAgIGNvbnN0IHBvbFcgPSBjb21wYWN0ID8gMTMyIDogMTY4O1xuICAgIGNvbnN0IHBvbEggPSBjb21wYWN0ID8gMTUyIDogMTkwO1xuICAgIGNvbnN0IHBvbFggPSBjb21wYWN0ID8gY3ggKyBjYXJkVyAqIDAuMjIgOiBjeCArIGNhcmRXICogMC4zMTtcbiAgICBjb25zdCBwb2xZID0gY29tcGFjdCA/IGN5IC0gY2FyZEggKiAwLjAxIDogY3kgKyA0O1xuXG4gICAgY29uc3QgcG9sYXJvaWQgPSB0aGlzLmFkZC5jb250YWluZXIocG9sWCwgcG9sWSk7XG4gICAgcG9sYXJvaWQuc2V0QW5nbGUoNC41KTtcblxuICAgIGNvbnN0IHBvbFNoYWRvdyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgZHJhd1JvdW5kZWRCb3gocG9sU2hhZG93LCAtcG9sVyAvIDIgKyAyLCAtcG9sSCAvIDIgKyA1LCBwb2xXLCBwb2xILCAxMiwgMHgyYjEyNDUsIDAuMik7XG4gICAgY29uc3QgcG9sUGFwZXIgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIGRyYXdSb3VuZGVkQm94KHBvbFBhcGVyLCAtcG9sVyAvIDIsIC1wb2xIIC8gMiwgcG9sVywgcG9sSCwgMTIsIDB4ZmZmZmZmLCAxLCB0aGlzLmNpdHkudGhlbWVDb2xvciwgMyk7XG4gICAgY29uc3QgcG9sVGFwZSA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgZHJhd1JvdW5kZWRCb3gocG9sVGFwZSwgLTI0LCAtcG9sSCAvIDIgLSA1LCA0OCwgMTEsIDQsIDB4ZmY3ZWI2LCAwLjgyLCAweGZmZmZmZiwgMS41KTtcblxuICAgIGNvbnN0IHBQaG90b1cgPSBwb2xXIC0gMTg7XG4gICAgY29uc3QgcFBob3RvSCA9IE1hdGgucm91bmQocFBob3RvVyAqICg0NDggLyA1OTIpKTtcbiAgICBjb25zdCBwUGhvdG9ZID0gLXBvbEggLyAyICsgMTEgKyBwUGhvdG9IIC8gMjtcbiAgICBjb25zdCBwb2xJbWcgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKDAsIHBQaG90b1ksIHRoaXMuY2l0eS5waG90b0tleSlcbiAgICAgIC5zZXREaXNwbGF5U2l6ZShwUGhvdG9XLCBwUGhvdG9IKTtcblxuICAgIGNvbnN0IHBvbENhcHRpb24gPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgcFBob3RvWSArIHBQaG90b0ggLyAyICsgKGNvbXBhY3QgPyAxNCA6IDE4KSwgdGhpcy5jaXR5LmNpdHlOYW1lLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIFZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6IGAke2NvbXBhY3QgPyAxMSA6IDEzfXB4YCxcbiAgICAgICAgY29sb3I6ICcjODMxODQzJyxcbiAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIGNvbnN0IHBvbFN1YiA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCBwUGhvdG9ZICsgcFBob3RvSCAvIDIgKyAoY29tcGFjdCA/IDI5IDogMzYpLCAnQWRkZWQgdG8gU2NyYXBib29rIScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6IGAke2NvbXBhY3QgPyA5IDogMTF9cHhgLFxuICAgICAgICBjb2xvcjogJyMwZjc2NmUnLFxuICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgcG9sYXJvaWQuYWRkKFtwb2xTaGFkb3csIHBvbFBhcGVyLCBwb2xUYXBlLCBwb2xJbWcsIHBvbENhcHRpb24sIHBvbFN1Yl0pO1xuICAgIHBvbGFyb2lkLnNldFNjYWxlKDAuMzUpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBwb2xhcm9pZCxcbiAgICAgIHNjYWxlOiAxLFxuICAgICAgZHVyYXRpb246IDM2MCxcbiAgICAgIGRlbGF5OiAxNjAsXG4gICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICB9KTtcblxuICAgIGNvbnN0IGdCb29zdCA9IHRoaXMuY2l0eS5ndWFyZGlhblNjYWxlQm9vc3QgPz8gMTtcbiAgICBjb25zdCBndWFyZGlhbkltZyA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoXG4gICAgICAgIGNvbXBhY3QgPyBjeCAtIGNhcmRXICogMC4yNSA6IGN4IC0gY2FyZFcgKiAwLjMyLFxuICAgICAgICBjb21wYWN0ID8gY3kgLSBjYXJkSCAqIDAuMDQgOiBjeSArIDEyLFxuICAgICAgICB0aGlzLmNpdHkuZ3VhcmRpYW5LZXlcbiAgICAgIClcbiAgICAgIC5zZXRTY2FsZShNYXRoLm1pbihjb21wYWN0ID8gMC4yNCA6IDAuMzQsIChjYXJkSCAtIDEzMCkgLyA1MTIpICogZ0Jvb3N0KTtcblxuICAgIGNvbnN0IGtleUltZyA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoXG4gICAgICAgIGNvbXBhY3QgPyBjeCAtIGNhcmRXICogMC4xIDogY3ggLSBjYXJkVyAqIDAuMDIsXG4gICAgICAgIGNvbXBhY3QgPyBjeSArIGNhcmRIICogMC4wNCA6IGN5ICsgY2FyZEggKiAwLjExLFxuICAgICAgICB0aGlzLmNpdHkua2V5U3ByaXRlS2V5XG4gICAgICApXG4gICAgICAuc2V0U2NhbGUoTWF0aC5taW4oY29tcGFjdCA/IDAuMzQgOiAwLjQ0LCAoY2FyZEggLSAxMjApIC8gMjU2KSk7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czoga2V5SW1nLFxuICAgICAgYW5nbGU6IHsgZnJvbTogLTYsIHRvOiA2IH0sXG4gICAgICBkdXJhdGlvbjogOTAwLFxuICAgICAgeW95bzogdHJ1ZSxcbiAgICAgIHJlcGVhdDogLTEsXG4gICAgICBlYXNlOiAnU2luZS5lYXNlSW5PdXQnLFxuICAgIH0pO1xuXG4gICAgY29uc3QgcXVvdGUgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoXG4gICAgICAgIGNvbXBhY3QgPyBjeCA6IGN4IC0gY2FyZFcgKiAwLjAyLFxuICAgICAgICBjb21wYWN0ID8gY3kgKyBjYXJkSCAqIDAuMjEgOiBjeSAtIGNhcmRIICogMC4wNixcbiAgICAgICAgJ1wiQ29uZ3JhdHVsYXRpb25zIEVsbGllLFxcbllvdSBoYXZlIHdvbiB0aGUga2V5IHRvIHRoZSBDaXR5IVwiJyxcbiAgICAgICAge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIFZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogYCR7Y29tcGFjdCA/IDE1IDogMTd9cHhgLFxuICAgICAgICAgIGNvbG9yOiAnIzlkMTc0ZCcsXG4gICAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgICAgIHdvcmRXcmFwOiB7IHdpZHRoOiBjb21wYWN0ID8gY2FyZFcgLSA0OCA6IGNhcmRXICogMC4zNCB9LFxuICAgICAgICB9XG4gICAgICApXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICBjb25zdCBjb2xsZWN0QnRuID0gY3JlYXRlS2F3YWlpQnV0dG9uKFxuICAgICAgdGhpcyxcbiAgICAgIGN4LFxuICAgICAgY3kgKyBjYXJkSCAqIDAuMzcsXG4gICAgICAyNTAsXG4gICAgICA0NixcbiAgICAgICdDb2xsZWN0IEtleSAmIFJldHVybicsXG4gICAgICAweGVjNDg5OSxcbiAgICAgIDB4ZmZmZmZmLFxuICAgICAgJyNmZmZmZmYnLFxuICAgICAgKCkgPT4ge1xuICAgICAgICBnYW1lU3RvcmUuYWRkS2V5KHRoaXMuY2l0eS5pZCk7XG4gICAgICAgIHRoaXMuc2NlbmUuc3RhcnQoJ1dvcmxkTWFwU2NlbmUnKTtcbiAgICAgIH0sXG4gICAgICAxOFxuICAgICk7XG5cbiAgICBvdmVybGF5LmFkZChbXG4gICAgICBzY3JpbSxcbiAgICAgIGNhcmQsXG4gICAgICB0aXRsZSxcbiAgICAgIG5vdGlmUGlsbCxcbiAgICAgIG5vdGlmVGV4dCxcbiAgICAgIGd1YXJkaWFuSW1nLFxuICAgICAga2V5SW1nLFxuICAgICAgcXVvdGUsXG4gICAgICBwb2xhcm9pZCxcbiAgICAgIGNvbGxlY3RCdG4uY29udGFpbmVyLFxuICAgIF0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93VG9hc3QobWVzc2FnZTogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKHRoaXMudG9hc3RDb250YWluZXIpIHtcbiAgICAgIHRoaXMudG9hc3RDb250YWluZXIuZGVzdHJveSgpO1xuICAgIH1cbiAgICBjb25zdCBjeCA9IHRoaXMucGxheVJlY3QueCArIHRoaXMucGxheVJlY3QudyAvIDI7XG4gICAgY29uc3QgY3kgPSB0aGlzLnBsYXlSZWN0LnkgKyAzNDtcbiAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoY3gsIGN5KS5zZXREZXB0aCg1NSk7XG4gICAgdGhpcy50b2FzdENvbnRhaW5lciA9IGNvbnRhaW5lcjtcblxuICAgIGNvbnN0IHcgPSBNYXRoLm1pbih0aGlzLnBsYXlSZWN0LncgLSAyNCwgTWF0aC5tYXgoMjQwLCBtZXNzYWdlLmxlbmd0aCAqIDggKyA0MCkpO1xuICAgIGNvbnN0IGJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBkcmF3Um91bmRlZEJveChiZywgLXcgLyAyLCAtMTgsIHcsIDM2LCAxOCwgMHgzYjFjNGEsIDAuOSwgMHhmZWYwOGEsIDIpO1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCBtZXNzYWdlLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZmZmZicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIGNvbnRhaW5lci5hZGQoW2JnLCB0eHRdKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBjb250YWluZXIsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGRlbGF5OiAxOTAwLFxuICAgICAgZHVyYXRpb246IDM1MCxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMudG9hc3RDb250YWluZXIgPT09IGNvbnRhaW5lcikgdGhpcy50b2FzdENvbnRhaW5lciA9IHVuZGVmaW5lZDtcbiAgICAgICAgY29udGFpbmVyLmRlc3Ryb3koKTtcbiAgICAgIH0sXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGxheW91dEFsbCgpOiB2b2lkIHtcbiAgICBjb25zdCB7IHdpZHRoLCBoZWlnaHQgfSA9IHRoaXMuc2NhbGU7XG4gICAgY29uc3QgdG9wSCA9IDY2O1xuICAgIGNvbnN0IHBvcnRyYWl0ID0gd2lkdGggPCA3MjA7XG5cbiAgICAvLyBUb3AgSFVEXG4gICAgdGhpcy5odWRCYXJCZy5jbGVhcigpO1xuICAgIGRyYXdSb3VuZGVkQm94KHRoaXMuaHVkQmFyQmcsIDEwLCA4LCB3aWR0aCAtIDIwLCA1MiwgMjIsIDB4ZmZmOGZjLCAwLjk2LCB0aGlzLmNpdHkudGhlbWVDb2xvciwgMyk7XG4gICAgdGhpcy5iYWNrQnRuLmNvbnRhaW5lci5zZXRQb3NpdGlvbig2OCwgMzQpO1xuICAgIHRoaXMubXV0ZUJ0bi5jb250YWluZXIuc2V0UG9zaXRpb24od2lkdGggLSA3NiwgMzQpO1xuXG4gICAgaWYgKHBvcnRyYWl0KSB7XG4gICAgICB0aGlzLnRpdGxlVGV4dC5zZXRQb3NpdGlvbih3aWR0aCAqIDAuNDQsIDI0KS5zZXRGb250U2l6ZSgnMTVweCcpO1xuICAgICAgdGhpcy5mb3VuZENvdW50ZXJUZXh0LnNldFBvc2l0aW9uKHdpZHRoICogMC40NCwgNDQpLnNldEZvbnRTaXplKCcxNHB4Jyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudGl0bGVUZXh0LnNldFBvc2l0aW9uKHdpZHRoICogMC40MywgMzQpLnNldEZvbnRTaXplKCcyMHB4Jyk7XG4gICAgICB0aGlzLmZvdW5kQ291bnRlclRleHQuc2V0UG9zaXRpb24od2lkdGggLSAyMTAsIDM0KS5zZXRGb250U2l6ZSgnMThweCcpO1xuICAgIH1cblxuICAgIC8vIFNwbGl0IHBsYXlmaWVsZCBhbmQgc2lkZWJhciBjbGVhbmx5XG4gICAgaWYgKHBvcnRyYWl0KSB7XG4gICAgICBjb25zdCBzaWRlSCA9IE1hdGgubWluKDE4MCwgTWF0aC5yb3VuZChoZWlnaHQgKiAwLjI3KSk7XG4gICAgICB0aGlzLnBsYXlSZWN0ID0geyB4OiAxMCwgeTogdG9wSCArIDQsIHc6IHdpZHRoIC0gMjAsIGg6IGhlaWdodCAtIHRvcEggLSBzaWRlSCAtIDE2IH07XG4gICAgICB0aGlzLnNpZGViYXJSZWN0ID0geyB4OiAxMCwgeTogaGVpZ2h0IC0gc2lkZUggLSA4LCB3OiB3aWR0aCAtIDIwLCBoOiBzaWRlSCB9O1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBzaWRlVyA9IE1hdGgubWluKDI5MCwgTWF0aC5tYXgoMjMwLCBNYXRoLnJvdW5kKHdpZHRoICogMC4yNCkpKTtcbiAgICAgIHRoaXMucGxheVJlY3QgPSB7IHg6IDEyLCB5OiB0b3BIICsgNiwgdzogd2lkdGggLSBzaWRlVyAtIDMwLCBoOiBoZWlnaHQgLSB0b3BIIC0gMTggfTtcbiAgICAgIHRoaXMuc2lkZWJhclJlY3QgPSB7IHg6IHdpZHRoIC0gc2lkZVcgLSAxMCwgeTogdG9wSCArIDYsIHc6IHNpZGVXLCBoOiBoZWlnaHQgLSB0b3BIIC0gMTggfTtcbiAgICB9XG5cbiAgICAvLyBGaXQgMjA0OHgxMDI0IGNpdHkgaW1hZ2UgaW5zaWRlIHBsYXlSZWN0XG4gICAgdGhpcy5pbWdCb3VuZHMgPSBmaXRDb250YWluKFxuICAgICAgMjA0OCxcbiAgICAgIDEwMjQsXG4gICAgICB0aGlzLnBsYXlSZWN0LnggKyA2LFxuICAgICAgdGhpcy5wbGF5UmVjdC55ICsgNixcbiAgICAgIHRoaXMucGxheVJlY3QudyAtIDEyLFxuICAgICAgdGhpcy5wbGF5UmVjdC5oIC0gMTJcbiAgICApO1xuICAgIHRoaXMuYmdJbWFnZS5zZXRQb3NpdGlvbih0aGlzLmltZ0JvdW5kcy54LCB0aGlzLmltZ0JvdW5kcy55KTtcbiAgICB0aGlzLmJnSW1hZ2Uuc2V0RGlzcGxheVNpemUodGhpcy5pbWdCb3VuZHMudywgdGhpcy5pbWdCb3VuZHMuaCk7XG5cbiAgICB0aGlzLmZyYW1lR3JhcGhpY3MuY2xlYXIoKTtcbiAgICBkcmF3Um91bmRlZEJveChcbiAgICAgIHRoaXMuZnJhbWVHcmFwaGljcyxcbiAgICAgIHRoaXMuaW1nQm91bmRzLnggLSA0LFxuICAgICAgdGhpcy5pbWdCb3VuZHMueSAtIDQsXG4gICAgICB0aGlzLmltZ0JvdW5kcy53ICsgOCxcbiAgICAgIHRoaXMuaW1nQm91bmRzLmggKyA4LFxuICAgICAgMTYsXG4gICAgICAweGZmZmZmZixcbiAgICAgIDEsXG4gICAgICB0aGlzLmNpdHkudGhlbWVDb2xvcixcbiAgICAgIDRcbiAgICApO1xuXG4gICAgLy8gUG9zaXRpb24gZGVuc2UgbG9jYWwgc2NlbmVyeSBwcm9wc1xuICAgIGNvbnN0IGJhc2VUb3duU2NhbGUgPSB0aGlzLmdldEJhc2VUb3duU3ByaXRlU2NhbGUoKTtcbiAgICBmb3IgKGNvbnN0IHByb3Agb2YgdGhpcy50b3duUHJvcHMpIHtcbiAgICAgIGNvbnN0IHB4ID0gdGhpcy5pbWdCb3VuZHMueCArIHByb3AuZGVmLm54ICogdGhpcy5pbWdCb3VuZHMudztcbiAgICAgIGNvbnN0IHB5ID0gdGhpcy5pbWdCb3VuZHMueSArIHByb3AuZGVmLm55ICogdGhpcy5pbWdCb3VuZHMuaDtcbiAgICAgIGNvbnN0IGRlcHRoU2NhbGUgPSAocHJvcC5kZWYuc2NhbGUgPz8gMC45MikgKiAoMC44NiArIHByb3AuZGVmLm55ICogMC4yNCk7XG4gICAgICBwcm9wLnNwcml0ZS5zZXRQb3NpdGlvbihweCwgcHkpLnNldFNjYWxlKGJhc2VUb3duU2NhbGUgKiBkZXB0aFNjYWxlKTtcbiAgICB9XG5cbiAgICAvLyBQb3NpdGlvbiBkeW5hbWljIGNpdGl6ZW5zIGNsZWFubHkgb24gcmVzaXplXG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuY2l0aXplbnMpIHtcbiAgICAgIGNvbnN0IHB4ID0gdGhpcy5pbWdCb3VuZHMueCArIGMuY3VyTnggKiB0aGlzLmltZ0JvdW5kcy53O1xuICAgICAgY29uc3QgcHkgPSB0aGlzLmltZ0JvdW5kcy55ICsgYy5jdXJOeSAqIHRoaXMuaW1nQm91bmRzLmg7XG4gICAgICBjb25zdCBkZXB0aFNjYWxlID0gKGMuZGVmLnNjYWxlID8/IDAuOSkgKiAoMC44NiArIGMuY3VyTnkgKiAwLjI0KTtcbiAgICAgIGMuc3ByaXRlLnNldFBvc2l0aW9uKHB4LCBweSkuc2V0U2NhbGUoYmFzZVRvd25TY2FsZSAqIGRlcHRoU2NhbGUpO1xuICAgICAgYy5zaGFkb3cuc2V0UG9zaXRpb24ocHgsIHB5IC0gMik7XG4gICAgfVxuXG4gICAgLy8gUG9zaXRpb24gdGhlIDUgY2Ftb3VmbGFnZWQgaGlkZGVuIGl0ZW1zIGluc2lkZSB0aGUgYnVzeSBjaXR5IHNjZW5lXG4gICAgY29uc3QgYmFzZUl0ZW1TY2FsZSA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMuaW1nQm91bmRzLncgLyA5NTAsIDAuNDgsIDEuMDUpO1xuICAgIGZvciAoY29uc3QgZW50cnkgb2YgdGhpcy5zY2VuZUl0ZW1zKSB7XG4gICAgICBpZiAoZW50cnkuZm91bmQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgcHggPSB0aGlzLmltZ0JvdW5kcy54ICsgZW50cnkuZGVmLm54ICogdGhpcy5pbWdCb3VuZHMudztcbiAgICAgIGNvbnN0IHB5ID0gdGhpcy5pbWdCb3VuZHMueSArIGVudHJ5LmRlZi5ueSAqIHRoaXMuaW1nQm91bmRzLmg7XG4gICAgICBjb25zdCBzYyA9IChlbnRyeS5kZWYuc2NhbGUgPz8gMC4wNTQpICogYmFzZUl0ZW1TY2FsZTtcbiAgICAgIGVudHJ5LnNwcml0ZS5zZXRQb3NpdGlvbihweCwgcHkpLnNldFNjYWxlKHNjKTtcbiAgICAgIGVudHJ5LnNoYWRvdy5zZXRQb3NpdGlvbihweCwgcHkgKyBlbnRyeS5zcHJpdGUuZGlzcGxheUhlaWdodCAqIDAuMzQpO1xuICAgICAgZW50cnkuc2hhZG93LnNldERpc3BsYXlTaXplKE1hdGgubWF4KDE0LCBlbnRyeS5zcHJpdGUuZGlzcGxheVdpZHRoICogMC42OCksIDcpO1xuICAgIH1cblxuICAgIC8vIExheW91dCBzaWRlYmFyIGJhY2tncm91bmQgJiA1IGl0ZW0gY2FyZHNcbiAgICB0aGlzLnNpZGViYXJCZy5jbGVhcigpO1xuICAgIGRyYXdSb3VuZGVkQm94KFxuICAgICAgdGhpcy5zaWRlYmFyQmcsXG4gICAgICB0aGlzLnNpZGViYXJSZWN0LngsXG4gICAgICB0aGlzLnNpZGViYXJSZWN0LnksXG4gICAgICB0aGlzLnNpZGViYXJSZWN0LncsXG4gICAgICB0aGlzLnNpZGViYXJSZWN0LmgsXG4gICAgICAyMixcbiAgICAgIDB4ZmZmOGZjLFxuICAgICAgMC45NixcbiAgICAgIHRoaXMuY2l0eS50aGVtZUNvbG9yLFxuICAgICAgM1xuICAgICk7XG5cbiAgICBjb25zdCBnQm9vc3QgPSB0aGlzLmNpdHkuZ3VhcmRpYW5TY2FsZUJvb3N0ID8/IDE7XG4gICAgaWYgKHBvcnRyYWl0KSB7XG4gICAgICB0aGlzLmd1YXJkaWFuTWluaVxuICAgICAgICAuc2V0UG9zaXRpb24odGhpcy5zaWRlYmFyUmVjdC54ICsgMzYsIHRoaXMuc2lkZWJhclJlY3QueSArIDI0KVxuICAgICAgICAuc2V0U2NhbGUoMC4wOTUgKiBnQm9vc3QpO1xuICAgICAgdGhpcy5zaWRlYmFyUHJvbXB0VGV4dFxuICAgICAgICAuc2V0UG9zaXRpb24odGhpcy5zaWRlYmFyUmVjdC54ICsgdGhpcy5zaWRlYmFyUmVjdC53IC8gMiArIDE2LCB0aGlzLnNpZGViYXJSZWN0LnkgKyAyMilcbiAgICAgICAgLnNldEZvbnRTaXplKCcxNHB4Jyk7XG5cbiAgICAgIGNvbnN0IGNhcmRXID0gTWF0aC5tYXgoMTA2LCBNYXRoLmZsb29yKCh0aGlzLnNpZGViYXJSZWN0LncgLSA0MCkgLyA1KSk7XG4gICAgICBjb25zdCBjYXJkSCA9IE1hdGgubWF4KDY2LCB0aGlzLnNpZGViYXJSZWN0LmggLSA1Mik7XG4gICAgICBjb25zdCBzdGFydFggPSB0aGlzLnNpZGViYXJSZWN0LnggKyAxMiArIGNhcmRXIC8gMjtcbiAgICAgIGNvbnN0IGNhcmRZID0gdGhpcy5zaWRlYmFyUmVjdC55ICsgNDQgKyBjYXJkSCAvIDI7XG4gICAgICB0aGlzLnNpZGViYXJDYXJkcy5mb3JFYWNoKChjYXJkLCBpZHgpID0+IHtcbiAgICAgICAgY2FyZC5jb250YWluZXIuc2V0UG9zaXRpb24oc3RhcnRYICsgaWR4ICogKGNhcmRXICsgNCksIGNhcmRZKTtcbiAgICAgICAgY2FyZC5jb250YWluZXIuc2V0U2l6ZShjYXJkVywgY2FyZEgpO1xuICAgICAgICBjYXJkLmljb24uc2V0UG9zaXRpb24oMCwgLTEwKS5zZXRTY2FsZShNYXRoLm1pbigwLjExNSwgKGNhcmRIIC0gMjIpIC8gNTEyKSk7XG4gICAgICAgIGNhcmQubmFtZVRleHQuc2V0UG9zaXRpb24oMCwgY2FyZEggKiAwLjI1KS5zZXRPcmlnaW4oMC41KS5zZXRGb250U2l6ZSgnMTFweCcpO1xuICAgICAgICBjYXJkLnN0YXR1c1RleHQuc2V0UG9zaXRpb24oMCwgY2FyZEggKiAwLjQpLnNldE9yaWdpbigwLjUpLnNldEZvbnRTaXplKCcxMHB4Jyk7XG4gICAgICB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgY3ggPSB0aGlzLnNpZGViYXJSZWN0LnggKyB0aGlzLnNpZGViYXJSZWN0LncgLyAyO1xuICAgICAgdGhpcy5ndWFyZGlhbk1pbmkuc2V0UG9zaXRpb24oY3gsIHRoaXMuc2lkZWJhclJlY3QueSArIDUyKS5zZXRTY2FsZSgwLjE3NSAqIGdCb29zdCk7XG4gICAgICB0aGlzLnNpZGViYXJQcm9tcHRUZXh0LnNldFBvc2l0aW9uKGN4LCB0aGlzLnNpZGViYXJSZWN0LnkgKyAxMTQpLnNldEZvbnRTaXplKCcxNnB4Jyk7XG5cbiAgICAgIGNvbnN0IGNhcmRXID0gdGhpcy5zaWRlYmFyUmVjdC53IC0gMjQ7XG4gICAgICBjb25zdCBhdmFpbEggPSBNYXRoLm1heCgyNDAsIHRoaXMuc2lkZWJhclJlY3QuaCAtIDE0Mik7XG4gICAgICBjb25zdCBzdGVwWSA9IE1hdGgubWluKDc2LCBhdmFpbEggLyA1KTtcbiAgICAgIGNvbnN0IGZpcnN0WSA9IHRoaXMuc2lkZWJhclJlY3QueSArIDE0MiArIHN0ZXBZIC8gMjtcbiAgICAgIHRoaXMuc2lkZWJhckNhcmRzLmZvckVhY2goKGNhcmQsIGlkeCkgPT4ge1xuICAgICAgICBjYXJkLmNvbnRhaW5lci5zZXRQb3NpdGlvbihjeCwgZmlyc3RZICsgaWR4ICogc3RlcFkpO1xuICAgICAgICBjYXJkLmNvbnRhaW5lci5zZXRTaXplKGNhcmRXLCA2NCk7XG4gICAgICAgIGNhcmQuaWNvbi5zZXRQb3NpdGlvbigtY2FyZFcgLyAyICsgMzQsIC00KS5zZXRTY2FsZSgwLjE0NSk7XG4gICAgICAgIGNhcmQubmFtZVRleHQuc2V0UG9zaXRpb24oLWNhcmRXIC8gMiArIDcyLCAtMTApLnNldE9yaWdpbigwLCAwLjUpLnNldEZvbnRTaXplKCcxNXB4Jyk7XG4gICAgICAgIGNhcmQuc3RhdHVzVGV4dC5zZXRQb3NpdGlvbigtY2FyZFcgLyAyICsgNzIsIDEyKS5zZXRPcmlnaW4oMCwgMC41KS5zZXRGb250U2l6ZSgnMTJweCcpO1xuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5yZWZyZXNoU2lkZWJhclN0eWxlcygpO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgc291bmQgfSBmcm9tICcuLi9hdWRpbyc7XG5pbXBvcnQgeyBDSVRJRVMsIENJVFlfT0ZfTEVHRU5EUywgU1RBUlRfTE9DQVRJT04sIGdldENpdHlCeUlkIH0gZnJvbSAnLi4vZGF0YS9jaXRpZXMnO1xuaW1wb3J0IHsgZ2FtZVN0b3JlIH0gZnJvbSAnLi4vZ2FtZVN0YXRlJztcbmltcG9ydCB7IGhpZGVUb3VjaEdhbWVwYWQgfSBmcm9tICcuLi9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBDaXR5RGVmIH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHtcbiAgS2F3YWlpQnV0dG9uLFxuICBjcmVhdGVLYXdhaWlCdXR0b24sXG4gIGNyZWF0ZU11dGVCdXR0b24sXG4gIGRyYXdSb3VuZGVkQm94LFxuICBmaXRDb250YWluLFxuICBzcGF3bkNvbmZldHRpQnVyc3QsXG59IGZyb20gJy4uL3VpL2thd2FpaVVpJztcbmltcG9ydCB7IFNjcmFwYm9va01vZGFsIH0gZnJvbSAnLi4vdWkvU2NyYXBib29rTW9kYWwnO1xuXG5pbnRlcmZhY2UgUGluVmlzdWFsIHtcbiAgY2l0eTogQ2l0eURlZjtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBiYWRnZTogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBjaGVja1RleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xufVxuXG5leHBvcnQgY2xhc3MgV29ybGRNYXBTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgbWFwSW1nITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIG1hcEJvdW5kcyA9IHsgeDogMCwgeTogMCwgdzogMTI4MCwgaDogNjQwLCBzY2FsZTogMSB9O1xuICBwcml2YXRlIHBpblZpc3VhbHM6IFBpblZpc3VhbFtdID0gW107XG4gIHByaXZhdGUgbGVnZW5kc0NvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgbGVnZW5kc0JhZGdlITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGxlZ2VuZHNMYWJlbCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHN0YXJ0UGluITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBlbGxpZU1hcmtlciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgZmxpZ2h0R3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgdGl0bGVPdmVybGF5PzogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSB0b2FzdENvbnRhaW5lcj86IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUga2V5Q291bnRlclRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBsb2NhdGlvblRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBtdXRlQnRuITogS2F3YWlpQnV0dG9uO1xuICBwcml2YXRlIHNjcmFwYm9va0J0biE6IEthd2FpaUJ1dHRvbjtcbiAgcHJpdmF0ZSBjaG9pclNob3J0Y3V0QnRuPzogS2F3YWlpQnV0dG9uO1xuICBwcml2YXRlIHNjcmFwYm9va01vZGFsPzogU2NyYXBib29rTW9kYWw7XG4gIHByaXZhdGUgaXNUcmF2ZWxpbmcgPSBmYWxzZTtcbiAgcHJpdmF0ZSBhbWJpZW50Q2xvdWRzOiBBcnJheTx7IHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlOyBzcGVlZDogbnVtYmVyIH0+ID0gW107XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdXb3JsZE1hcFNjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgY2l0eSBvZiBDSVRJRVMpIHtcbiAgICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoY2l0eS5waG90b0tleSkpIHtcbiAgICAgICAgdGhpcy5sb2FkLmltYWdlKGNpdHkucGhvdG9LZXksIGNpdHkucGhvdG9QYXRoKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIGhpZGVUb3VjaEdhbWVwYWQoKTtcbiAgICB0aGlzLmlzVHJhdmVsaW5nID0gZmFsc2U7XG4gICAgdGhpcy5waW5WaXN1YWxzID0gW107XG4gICAgdGhpcy5hbWJpZW50Q2xvdWRzID0gW107XG4gICAgdGhpcy50aXRsZU92ZXJsYXkgPSB1bmRlZmluZWQ7XG4gICAgdGhpcy50b2FzdENvbnRhaW5lciA9IHVuZGVmaW5lZDtcbiAgICB0aGlzLmNob2lyU2hvcnRjdXRCdG4gPSB1bmRlZmluZWQ7XG4gICAgdGhpcy5zY3JhcGJvb2tNb2RhbCA9IHVuZGVmaW5lZDtcblxuICAgIGdhbWVTdG9yZS5zY2VuZU5hbWUgPSAnV29ybGRNYXBTY2VuZSc7XG4gICAgZ2FtZVN0b3JlLmN1cnJlbnRDaXR5SWQgPSBudWxsO1xuICAgIGdhbWVTdG9yZS5hY3RpdmVTZWFyY2hJdGVtID0gbnVsbDtcbiAgICBnYW1lU3RvcmUuZm91bmRJdGVtcyA9IFtdO1xuICAgIGdhbWVTdG9yZS5wZW5hbHR5QWN0aXZlID0gZmFsc2U7XG4gICAgZ2FtZVN0b3JlLnNldFNjcmFwYm9va09wZW4oZmFsc2UpO1xuICAgIGdhbWVTdG9yZS5zY3JlZW4gPSBnYW1lU3RvcmUudGl0bGVEaXNtaXNzZWQgPyAncGxheWluZycgOiAndGl0bGUnO1xuICAgIGdhbWVTdG9yZS5zeW5jV2luZG93R2FtZSgpO1xuXG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0QmFja2dyb3VuZENvbG9yKCcjODllNmViJyk7XG5cbiAgICB0aGlzLm1hcEltZyA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICd3b3JsZF9tYXAnKS5zZXRPcmlnaW4oMCwgMCk7XG4gICAgdGhpcy5mbGlnaHRHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMjUpO1xuXG4gICAgdGhpcy5jcmVhdGVBbWJpZW50Q2xvdWRzKCk7XG4gICAgdGhpcy5jcmVhdGVNYXJrZXJzKCk7XG4gICAgdGhpcy5jcmVhdGVUb3BIdWQoKTtcblxuICAgIGlmICghZ2FtZVN0b3JlLnRpdGxlRGlzbWlzc2VkKSB7XG4gICAgICB0aGlzLmNyZWF0ZVRpdGxlT3ZlcmxheSgpO1xuICAgIH0gZWxzZSB7XG4gICAgICBzb3VuZC5wbGF5QmdtKCdtYXAnKTtcbiAgICB9XG5cbiAgICB0aGlzLmxheW91dEFsbCgpO1xuICAgIGNvbnN0IG9uUmVzaXplID0gKCkgPT4gdGhpcy5sYXlvdXRBbGwoKTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCBvblJlc2l6ZSk7XG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgb25SZXNpemUpO1xuICAgICAgaWYgKHRoaXMuc2NyYXBib29rTW9kYWwgJiYgIXRoaXMuc2NyYXBib29rTW9kYWwuaXNDbG9zZWQoKSkge1xuICAgICAgICB0aGlzLnNjcmFwYm9va01vZGFsLmNsb3NlKHRydWUpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBkZWx0YSAvIDEwMDA7XG4gICAgY29uc3QgeyB3aWR0aCB9ID0gdGhpcy5zY2FsZTtcbiAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy5hbWJpZW50Q2xvdWRzKSB7XG4gICAgICBjLnNwcml0ZS54ICs9IGMuc3BlZWQgKiBkdDtcbiAgICAgIGlmIChjLnNwcml0ZS54ID4gd2lkdGggKyAxMTApIHtcbiAgICAgICAgYy5zcHJpdGUueCA9IC0xMTA7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVBbWJpZW50Q2xvdWRzKCk6IHZvaWQge1xuICAgIGNvbnN0IHsgd2lkdGgsIGhlaWdodCB9ID0gdGhpcy5zY2FsZTtcbiAgICBjb25zdCBjb3VudCA9IDU7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSsrKSB7XG4gICAgICBjb25zdCBzcCA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShcbiAgICAgICAgICBQaGFzZXIuTWF0aC5CZXR3ZWVuKDAsIHdpZHRoKSxcbiAgICAgICAgICBQaGFzZXIuTWF0aC5CZXR3ZWVuKDc2LCBNYXRoLm1heCgxNjAsIGhlaWdodCAtIDYwKSksXG4gICAgICAgICAgJ2Nsb3VkJ1xuICAgICAgICApXG4gICAgICAgIC5zZXRBbHBoYSgwLjMyKVxuICAgICAgICAuc2V0U2NhbGUoUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAuMjIsIDAuMzQpKVxuICAgICAgICAuc2V0RGVwdGgoNSk7XG4gICAgICB0aGlzLmFtYmllbnRDbG91ZHMucHVzaCh7XG4gICAgICAgIHNwcml0ZTogc3AsXG4gICAgICAgIHNwZWVkOiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMTAsIDIyKSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgbWFwTm9ybVRvU2NyZWVuKG54OiBudW1iZXIsIG55OiBudW1iZXIpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIHJldHVybiB7XG4gICAgICB4OiB0aGlzLm1hcEJvdW5kcy54ICsgbnggKiB0aGlzLm1hcEJvdW5kcy53LFxuICAgICAgeTogdGhpcy5tYXBCb3VuZHMueSArIG55ICogdGhpcy5tYXBCb3VuZHMuaCxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRDdXJyZW50TG9jYXRpb25Ob3JtKCk6IHsgbng6IG51bWJlcjsgbnk6IG51bWJlcjsgbmFtZTogc3RyaW5nIH0ge1xuICAgIGNvbnN0IGxvYyA9IGdhbWVTdG9yZS5zYXZlLmN1cnJlbnRMb2NhdGlvbklkO1xuICAgIGlmIChsb2MgPT09IENJVFlfT0ZfTEVHRU5EUy5pZCkge1xuICAgICAgcmV0dXJuIHsgbng6IENJVFlfT0ZfTEVHRU5EUy5ueCwgbnk6IENJVFlfT0ZfTEVHRU5EUy5ueSwgbmFtZTogQ0lUWV9PRl9MRUdFTkRTLm5hbWUgfTtcbiAgICB9XG4gICAgY29uc3QgY2l0eSA9IGdldENpdHlCeUlkKGxvYyk7XG4gICAgaWYgKGNpdHkpIHtcbiAgICAgIHJldHVybiB7IG54OiBjaXR5Lm1hcE54LCBueTogY2l0eS5tYXBOeSwgbmFtZTogY2l0eS5jaXR5TmFtZSB9O1xuICAgIH1cbiAgICByZXR1cm4geyBueDogU1RBUlRfTE9DQVRJT04ubngsIG55OiBTVEFSVF9MT0NBVElPTi5ueSwgbmFtZTogU1RBUlRfTE9DQVRJT04ubmFtZSB9O1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVNYXJrZXJzKCk6IHZvaWQge1xuICAgIC8vIExvbmcgSXNsYW5kLCBOWSBzdGFydGluZyBkb3RcbiAgICB0aGlzLnN0YXJ0UGluID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDE4KTtcbiAgICBjb25zdCBzdGFydERvdCA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgc3RhcnREb3QuZmlsbFN0eWxlKDB4ZmZmZmZmLCAxKTtcbiAgICBzdGFydERvdC5maWxsQ2lyY2xlKDAsIDAsIDEwKTtcbiAgICBzdGFydERvdC5maWxsU3R5bGUoMHgwZWE1ZTksIDEpO1xuICAgIHN0YXJ0RG90LmZpbGxDaXJjbGUoMCwgMCwgNyk7XG4gICAgY29uc3Qgc3RhcnRUYWdCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgZHJhd1JvdW5kZWRCb3goc3RhcnRUYWdCZywgLTU2LCAxMywgMTEyLCAyMiwgMTEsIDB4MGYxNzJhLCAwLjc4LCAweDM4YmRmOCwgMik7XG4gICAgY29uc3Qgc3RhcnRMYmwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMjQsICdMb25nIElzbGFuZCwgTlknLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTFweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZmZmZicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIHRoaXMuc3RhcnRQaW4uYWRkKFtzdGFydERvdCwgc3RhcnRUYWdCZywgc3RhcnRMYmxdKTtcblxuICAgIC8vIDEwIExlZ2VuZGFyeSBDaXR5IE1hcmtlcnNcbiAgICBmb3IgKGNvbnN0IGNpdHkgb2YgQ0lUSUVTKSB7XG4gICAgICBjb25zdCBoYXNLZXkgPSBnYW1lU3RvcmUuc2F2ZS5jb2xsZWN0ZWRLZXlzLmluY2x1ZGVzKGNpdHkuaWQpO1xuICAgICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDIwKTtcblxuICAgICAgY29uc3QgcHVsc2UgPSB0aGlzLmFkZC5jaXJjbGUoMCwgMCwgMjAsIGNpdHkudGhlbWVDb2xvciwgMC4yOCk7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBwdWxzZSxcbiAgICAgICAgc2NhbGU6IHsgZnJvbTogMC45LCB0bzogMS40NSB9LFxuICAgICAgICBhbHBoYTogeyBmcm9tOiAwLjQyLCB0bzogMC4wNSB9LFxuICAgICAgICBkdXJhdGlvbjogMTQwMCxcbiAgICAgICAgcmVwZWF0OiAtMSxcbiAgICAgICAgZGVsYXk6IFBoYXNlci5NYXRoLkJldHdlZW4oMCwgODAwKSxcbiAgICAgIH0pO1xuXG4gICAgICBjb25zdCBiYWRnZSA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgICBiYWRnZS5maWxsU3R5bGUoaGFzS2V5ID8gMHhmYmJmMjQgOiBjaXR5LnRoZW1lQ29sb3IsIDEpO1xuICAgICAgYmFkZ2UuZmlsbENpcmNsZSgwLCAwLCAxNSk7XG4gICAgICBiYWRnZS5saW5lU3R5bGUoMywgMHhmZmZmZmYsIDEpO1xuICAgICAgYmFkZ2Uuc3Ryb2tlQ2lyY2xlKDAsIDAsIDE1KTtcblxuICAgICAgY29uc3QgY2hlY2tUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMCwgaGFzS2V5ID8gJ1x1MjYwNScgOiAnXHUyMDIyJywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiBoYXNLZXkgPyAnMTZweCcgOiAnMjJweCcsXG4gICAgICAgICAgY29sb3I6ICcjZmZmZmZmJyxcbiAgICAgICAgICBzdHJva2U6ICcjM2IxYzRhJyxcbiAgICAgICAgICBzdHJva2VUaGlja25lc3M6IDIsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgICAgY29uc3QgbGFiZWxZID0gY2l0eS5pZCA9PT0gJ21hY2h1cGljY2h1JyA/IDI1IDogY2l0eS5pZCA9PT0gJ2dyZWVubGFuZCcgPyAyNCA6IDI0O1xuICAgICAgY29uc3QgbGJsVyA9IE1hdGgubWF4KDkyLCBjaXR5LmNpdHlOYW1lLmxlbmd0aCAqIDcuMiArIDE2KTtcbiAgICAgIGNvbnN0IGxibEJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGRyYXdSb3VuZGVkQm94KFxuICAgICAgICBsYmxCZyxcbiAgICAgICAgLWxibFcgLyAyLFxuICAgICAgICBsYWJlbFkgLSAxMCxcbiAgICAgICAgbGJsVyxcbiAgICAgICAgMjAsXG4gICAgICAgIDEwLFxuICAgICAgICBoYXNLZXkgPyAweDFlMWI0YiA6IDB4ZmZmOGZiLFxuICAgICAgICAwLjkyLFxuICAgICAgICBoYXNLZXkgPyAweGZiYmYyNCA6IGNpdHkudGhlbWVDb2xvcixcbiAgICAgICAgMlxuICAgICAgKTtcblxuICAgICAgY29uc3QgbGJsID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgbGFiZWxZLCBoYXNLZXkgPyBgXHUyNzEzICR7Y2l0eS5jaXR5TmFtZX1gIDogY2l0eS5jaXR5TmFtZSwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgICBjb2xvcjogaGFzS2V5ID8gJyNmZGU2OGEnIDogJyMzYjFjNGEnLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAgIGNvbnRhaW5lci5hZGQoW3B1bHNlLCBiYWRnZSwgY2hlY2tUZXh0LCBsYmxCZywgbGJsXSk7XG4gICAgICBjb250YWluZXIuc2V0U2l6ZSg0OCwgNDgpO1xuICAgICAgY29udGFpbmVyLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgICAgY29udGFpbmVyLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuaXNUcmF2ZWxpbmcgfHwgIWdhbWVTdG9yZS50aXRsZURpc21pc3NlZCB8fCB0aGlzLnNjcmFwYm9va01vZGFsKSByZXR1cm47XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7IHRhcmdldHM6IGNvbnRhaW5lciwgc2NhbGU6IDEuMTUsIGR1cmF0aW9uOiAxMDAgfSk7XG4gICAgICB9KTtcbiAgICAgIGNvbnRhaW5lci5vbigncG9pbnRlcm91dCcsICgpID0+IHtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHsgdGFyZ2V0czogY29udGFpbmVyLCBzY2FsZTogMS4wLCBkdXJhdGlvbjogMTAwIH0pO1xuICAgICAgfSk7XG4gICAgICBjb250YWluZXIub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5pc1RyYXZlbGluZyB8fCAhZ2FtZVN0b3JlLnRpdGxlRGlzbWlzc2VkIHx8IHRoaXMuc2NyYXBib29rTW9kYWwpIHJldHVybjtcbiAgICAgICAgc291bmQudW5sb2NrKCk7XG4gICAgICAgIHNvdW5kLnBsYXlDbGljaygpO1xuICAgICAgICB0aGlzLnRyYXZlbFRvRGVzdGluYXRpb24oY2l0eS5tYXBOeCwgY2l0eS5tYXBOeSwgY2l0eS5pZCwgKCkgPT4ge1xuICAgICAgICAgIHRoaXMuc2NlbmUuc3RhcnQoJ1NlYXJjaFNjZW5lJywgeyBjaXR5SWQ6IGNpdHkuaWQgfSk7XG4gICAgICAgIH0pO1xuICAgICAgfSk7XG5cbiAgICAgIHRoaXMucGluVmlzdWFscy5wdXNoKHsgY2l0eSwgY29udGFpbmVyLCBiYWRnZSwgY2hlY2tUZXh0IH0pO1xuICAgIH1cblxuICAgIC8vIDExdGggRmluYWwgRGVzdGluYXRpb246IFRoZSBDaXR5IG9mIExlZ2VuZHMgKEhpbWFsYXlhcylcbiAgICBjb25zdCB1bmxvY2tlZCA9IGdhbWVTdG9yZS5zYXZlLmNvbGxlY3RlZEtleXMubGVuZ3RoID49IDEwO1xuICAgIHRoaXMubGVnZW5kc0NvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCgyMik7XG5cbiAgICBjb25zdCBsZWdlbmRQdWxzZSA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAyNiwgdW5sb2NrZWQgPyAweGZiYmYyNCA6IDB4OTRhM2I4LCAwLjMyKTtcbiAgICBpZiAodW5sb2NrZWQpIHtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IGxlZ2VuZFB1bHNlLFxuICAgICAgICBzY2FsZTogeyBmcm9tOiAwLjksIHRvOiAxLjY1IH0sXG4gICAgICAgIGFscGhhOiB7IGZyb206IDAuNTUsIHRvOiAwLjA1IH0sXG4gICAgICAgIGR1cmF0aW9uOiAxMTAwLFxuICAgICAgICByZXBlYXQ6IC0xLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5sZWdlbmRzQmFkZ2UgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMubGVnZW5kc0JhZGdlLmZpbGxTdHlsZSh1bmxvY2tlZCA/IDB4ZmY1Y2E4IDogMHg2NDc0OGIsIDEpO1xuICAgIHRoaXMubGVnZW5kc0JhZGdlLmZpbGxDaXJjbGUoMCwgMCwgMTkpO1xuICAgIHRoaXMubGVnZW5kc0JhZGdlLmxpbmVTdHlsZSgzLCB1bmxvY2tlZCA/IDB4ZmVmMDhhIDogMHhlMmU4ZjAsIDEpO1xuICAgIHRoaXMubGVnZW5kc0JhZGdlLnN0cm9rZUNpcmNsZSgwLCAwLCAxOSk7XG5cbiAgICBjb25zdCBpY29uVHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsIHVubG9ja2VkID8gJ1x1RDgzRFx1REM1MScgOiAnXHVEODNEXHVERDEyJywge1xuICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE3cHgnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIGNvbnN0IHBpbGxXID0gMTQ4O1xuICAgIGNvbnN0IHBpbGxCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgZHJhd1JvdW5kZWRCb3goXG4gICAgICBwaWxsQmcsXG4gICAgICAtcGlsbFcgLyAyLFxuICAgICAgMjAsXG4gICAgICBwaWxsVyxcbiAgICAgIDI0LFxuICAgICAgMTIsXG4gICAgICB1bmxvY2tlZCA/IDB4OWQxNzRkIDogMHgzMzQxNTUsXG4gICAgICAwLjk0LFxuICAgICAgdW5sb2NrZWQgPyAweGZlZjA4YSA6IDB4Y2JkNWUxLFxuICAgICAgMlxuICAgICk7XG5cbiAgICB0aGlzLmxlZ2VuZHNMYWJlbCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChcbiAgICAgICAgMCxcbiAgICAgICAgMzIsXG4gICAgICAgIHVubG9ja2VkID8gJ1x1MjYwNSBDaXR5IG9mIExlZ2VuZHMgXHUyNjA1JyA6IGBDaXR5IG9mIExlZ2VuZHMgKCR7Z2FtZVN0b3JlLnNhdmUuY29sbGVjdGVkS2V5cy5sZW5ndGh9LzEwKWAsXG4gICAgICAgIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTFweCcsXG4gICAgICAgICAgY29sb3I6ICcjZmZmZmZmJyxcbiAgICAgICAgfVxuICAgICAgKVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgdGhpcy5sZWdlbmRzQ29udGFpbmVyLmFkZChbbGVnZW5kUHVsc2UsIHRoaXMubGVnZW5kc0JhZGdlLCBpY29uVHh0LCBwaWxsQmcsIHRoaXMubGVnZW5kc0xhYmVsXSk7XG4gICAgdGhpcy5sZWdlbmRzQ29udGFpbmVyLnNldFNpemUoNjAsIDYwKTtcbiAgICB0aGlzLmxlZ2VuZHNDb250YWluZXIuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgdGhpcy5sZWdlbmRzQ29udGFpbmVyLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLmlzVHJhdmVsaW5nIHx8ICFnYW1lU3RvcmUudGl0bGVEaXNtaXNzZWQgfHwgdGhpcy5zY3JhcGJvb2tNb2RhbCkgcmV0dXJuO1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHsgdGFyZ2V0czogdGhpcy5sZWdlbmRzQ29udGFpbmVyLCBzY2FsZTogMS4xNCwgZHVyYXRpb246IDEwMCB9KTtcbiAgICB9KTtcbiAgICB0aGlzLmxlZ2VuZHNDb250YWluZXIub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoeyB0YXJnZXRzOiB0aGlzLmxlZ2VuZHNDb250YWluZXIsIHNjYWxlOiAxLjAsIGR1cmF0aW9uOiAxMDAgfSk7XG4gICAgfSk7XG4gICAgdGhpcy5sZWdlbmRzQ29udGFpbmVyLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLmlzVHJhdmVsaW5nIHx8ICFnYW1lU3RvcmUudGl0bGVEaXNtaXNzZWQgfHwgdGhpcy5zY3JhcGJvb2tNb2RhbCkgcmV0dXJuO1xuICAgICAgc291bmQudW5sb2NrKCk7XG4gICAgICBpZiAoZ2FtZVN0b3JlLnNhdmUuY29sbGVjdGVkS2V5cy5sZW5ndGggPCAxMCkge1xuICAgICAgICBzb3VuZC5wbGF5UGVuYWx0eUJ1enooKTtcbiAgICAgICAgY29uc3QgcmVtYWluaW5nID0gMTAgLSBnYW1lU3RvcmUuc2F2ZS5jb2xsZWN0ZWRLZXlzLmxlbmd0aDtcbiAgICAgICAgdGhpcy5zaG93VG9hc3QoYENvbGxlY3QgJHtyZW1haW5pbmd9IG1vcmUgY2l0eSAke3JlbWFpbmluZyA9PT0gMSA/ICdrZXknIDogJ2tleXMnfSB0byB1bmxvY2sgVGhlIENpdHkgb2YgTGVnZW5kcyFgKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgc291bmQucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLnRyYXZlbFRvRGVzdGluYXRpb24oQ0lUWV9PRl9MRUdFTkRTLm54LCBDSVRZX09GX0xFR0VORFMubnksIENJVFlfT0ZfTEVHRU5EUy5pZCwgKCkgPT4ge1xuICAgICAgICBpZiAoZ2FtZVN0b3JlLnNhdmUuZ2F0ZXNPcGVuZWQpIHtcbiAgICAgICAgICB0aGlzLnNjZW5lLnN0YXJ0KCdDaG9pclNjZW5lJyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5zY2VuZS5zdGFydCgnR2F0ZXNTY2VuZScpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIC8vIEVsbGllJ3MgRXhwbG9yZXIgTWFya2VyIERvdFxuICAgIHRoaXMuZWxsaWVNYXJrZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMzApO1xuICAgIGNvbnN0IGVsbGllUmluZyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAyMiwgMHgxNGI4YTYsIDAuMzUpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBlbGxpZVJpbmcsXG4gICAgICBzY2FsZTogeyBmcm9tOiAwLjksIHRvOiAxLjM1IH0sXG4gICAgICBhbHBoYTogeyBmcm9tOiAwLjQ1LCB0bzogMC4xIH0sXG4gICAgICBkdXJhdGlvbjogMTAwMCxcbiAgICAgIHJlcGVhdDogLTEsXG4gICAgfSk7XG4gICAgY29uc3QgZWxsaWVCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgZWxsaWVCZy5maWxsU3R5bGUoMHgwZDk0ODgsIDEpO1xuICAgIGVsbGllQmcuZmlsbENpcmNsZSgwLCAwLCAxNyk7XG4gICAgZWxsaWVCZy5saW5lU3R5bGUoMywgMHhmZmZmZmYsIDEpO1xuICAgIGVsbGllQmcuc3Ryb2tlQ2lyY2xlKDAsIDAsIDE3KTtcbiAgICBjb25zdCBlbGxpZVNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIC0xLCAnZWxsaWUnKS5zZXRTY2FsZSgwLjA2OCk7XG4gICAgY29uc3QgZWxsaWVUYWdCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgZHJhd1JvdW5kZWRCb3goZWxsaWVUYWdCZywgLTI2LCAtMzQsIDUyLCAxNiwgOCwgMHhmZjVjYTgsIDEsIDB4ZmZmZmZmLCAyKTtcbiAgICBjb25zdCBlbGxpZVRhZyA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAtMjYsICdFTExJRScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTBweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZmZmZicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgdGhpcy5lbGxpZU1hcmtlci5hZGQoW2VsbGllUmluZywgZWxsaWVCZywgZWxsaWVTcHJpdGUsIGVsbGllVGFnQmcsIGVsbGllVGFnXSk7XG4gIH1cblxuICBwcml2YXRlIGh1ZENvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgaHVkQmFyQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgdGl0bGVCYWRnZVRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcblxuICBwcml2YXRlIGNyZWF0ZVRvcEh1ZCgpOiB2b2lkIHtcbiAgICB0aGlzLmh1ZENvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCg0MCk7XG4gICAgdGhpcy5odWRCYXJCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG5cbiAgICB0aGlzLnRpdGxlQmFkZ2VUZXh0ID0gdGhpcy5hZGQudGV4dCgyNCwgMTYsIFwiRWxsaWUncyBBZHZlbnR1cmVcIiwge1xuICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgZm9udFNpemU6ICcyNHB4JyxcbiAgICAgIGNvbG9yOiAnIzlkMTc0ZCcsXG4gICAgfSk7XG5cbiAgICBjb25zdCBjdXJMb2MgPSB0aGlzLmdldEN1cnJlbnRMb2NhdGlvbk5vcm0oKTtcbiAgICB0aGlzLmxvY2F0aW9uVGV4dCA9IHRoaXMuYWRkLnRleHQoMjQsIDQyLCBgTG9jYXRpb246ICR7Y3VyTG9jLm5hbWV9YCwge1xuICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICBjb2xvcjogJyM0NzU1NjknLFxuICAgIH0pO1xuXG4gICAgdGhpcy5rZXlDb3VudGVyVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAyOCwgYENpdHkgS2V5czogJHtnYW1lU3RvcmUuc2F2ZS5jb2xsZWN0ZWRLZXlzLmxlbmd0aH0gLyAxMGAsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE5cHgnLFxuICAgICAgICBjb2xvcjogJyNiNDUzMDknLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIGNvbnN0IHBob3RvQ291bnQgPSBnYW1lU3RvcmUuc2F2ZS51bmxvY2tlZFBob3Rvcy5sZW5ndGg7XG4gICAgdGhpcy5zY3JhcGJvb2tCdG4gPSBjcmVhdGVLYXdhaWlCdXR0b24oXG4gICAgICB0aGlzLFxuICAgICAgMCxcbiAgICAgIDI4LFxuICAgICAgMTc2LFxuICAgICAgMzgsXG4gICAgICBgICAgIFNjcmFwYm9vayAke3Bob3RvQ291bnR9LzEwYCxcbiAgICAgIDB4OGI1Y2Y2LFxuICAgICAgMHhmZmZmZmYsXG4gICAgICAnI2ZmZmZmZicsXG4gICAgICAoKSA9PiB0aGlzLm9wZW5TY3JhcGJvb2soKSxcbiAgICAgIDE1LFxuICAgICAgJ0xpbGl0YU9uZSwgVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnXG4gICAgKTtcbiAgICAvLyBDdXRlIG1pbmkgUG9sYXJvaWQgY2FtZXJhIGljb24gaW5zaWRlIGxlZnQgc2lkZSBvZiBTY3JhcGJvb2sgYnV0dG9uXG4gICAgY29uc3QgY2FtSWNvbiA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgY2FtSWNvbi5maWxsU3R5bGUoMHhmZmZmZmYsIDEpO1xuICAgIGNhbUljb24uZmlsbFJvdW5kZWRSZWN0KC03NiwgLTgsIDE4LCAxNSwgNCk7XG4gICAgY2FtSWNvbi5maWxsU3R5bGUoMHhlYzQ4OTksIDEpO1xuICAgIGNhbUljb24uZmlsbENpcmNsZSgtNjcsIC0wLjUsIDQuNSk7XG4gICAgY2FtSWNvbi5maWxsU3R5bGUoMHhmZWYwOGEsIDEpO1xuICAgIGNhbUljb24uZmlsbENpcmNsZSgtNjEsIC01LCAxLjgpO1xuICAgIHRoaXMuc2NyYXBib29rQnRuLmNvbnRhaW5lci5hZGQoY2FtSWNvbik7XG5cbiAgICB0aGlzLm11dGVCdG4gPSBjcmVhdGVNdXRlQnV0dG9uKHRoaXMsIDAsIDI4KTtcblxuICAgIHRoaXMuaHVkQ29udGFpbmVyLmFkZChbXG4gICAgICB0aGlzLmh1ZEJhckJnLFxuICAgICAgdGhpcy50aXRsZUJhZGdlVGV4dCxcbiAgICAgIHRoaXMubG9jYXRpb25UZXh0LFxuICAgICAgdGhpcy5rZXlDb3VudGVyVGV4dCxcbiAgICAgIHRoaXMuc2NyYXBib29rQnRuLmNvbnRhaW5lcixcbiAgICAgIHRoaXMubXV0ZUJ0bi5jb250YWluZXIsXG4gICAgXSk7XG5cbiAgICBpZiAoZ2FtZVN0b3JlLnNhdmUuZ2F0ZXNPcGVuZWQpIHtcbiAgICAgIHRoaXMuY2hvaXJTaG9ydGN1dEJ0biA9IGNyZWF0ZUthd2FpaUJ1dHRvbihcbiAgICAgICAgdGhpcyxcbiAgICAgICAgMCxcbiAgICAgICAgMjgsXG4gICAgICAgIDEzMixcbiAgICAgICAgMzgsXG4gICAgICAgICdHdWFyZGlhbiBDaG9pcicsXG4gICAgICAgIDB4ZWM0ODk5LFxuICAgICAgICAweGZmZmZmZixcbiAgICAgICAgJyNmZmZmZmYnLFxuICAgICAgICAoKSA9PiB7XG4gICAgICAgICAgaWYgKHRoaXMuc2NyYXBib29rTW9kYWwpIHJldHVybjtcbiAgICAgICAgICB0aGlzLnNjZW5lLnN0YXJ0KCdDaG9pclNjZW5lJyk7XG4gICAgICAgIH0sXG4gICAgICAgIDE0LFxuICAgICAgICAnTGlsaXRhT25lLCBWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZidcbiAgICAgICk7XG4gICAgICB0aGlzLmh1ZENvbnRhaW5lci5hZGQodGhpcy5jaG9pclNob3J0Y3V0QnRuLmNvbnRhaW5lcik7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBvcGVuU2NyYXBib29rKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmlzVHJhdmVsaW5nIHx8ICFnYW1lU3RvcmUudGl0bGVEaXNtaXNzZWQgfHwgdGhpcy5zY3JhcGJvb2tNb2RhbCkgcmV0dXJuO1xuICAgIHNvdW5kLnVubG9jaygpO1xuICAgIHNvdW5kLnBsYXlDYW1lcmFTbmFwKCk7XG4gICAgaWYgKHRoaXMudG9hc3RDb250YWluZXIpIHtcbiAgICAgIHRoaXMudG9hc3RDb250YWluZXIuZGVzdHJveSgpO1xuICAgICAgdGhpcy50b2FzdENvbnRhaW5lciA9IHVuZGVmaW5lZDtcbiAgICB9XG4gICAgdGhpcy5zY3JhcGJvb2tNb2RhbCA9IG5ldyBTY3JhcGJvb2tNb2RhbCh0aGlzLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjcmFwYm9va01vZGFsID0gdW5kZWZpbmVkO1xuICAgICAgdGhpcy5zY3JhcGJvb2tCdG4uc2V0TGFiZWwoYCAgICBTY3JhcGJvb2sgJHtnYW1lU3RvcmUuc2F2ZS51bmxvY2tlZFBob3Rvcy5sZW5ndGh9LzEwYCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVRpdGxlT3ZlcmxheSgpOiB2b2lkIHtcbiAgICBjb25zdCB7IHdpZHRoLCBoZWlnaHQgfSA9IHRoaXMuc2NhbGU7XG4gICAgY29uc3Qgb3ZlcmxheSA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCg4MCk7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkgPSBvdmVybGF5O1xuXG4gICAgY29uc3Qgc2NyaW0gPSB0aGlzLmFkZC5yZWN0YW5nbGUod2lkdGggLyAyLCBoZWlnaHQgLyAyLCB3aWR0aCwgaGVpZ2h0LCAweDFlMTAzOCwgMC40Nik7XG4gICAgc2NyaW0uc2V0SW50ZXJhY3RpdmUoKTsgLy8gQmxvY2sgY2xpY2tzIGJlaGluZCB0aXRsZVxuXG4gICAgY29uc3QgY2FyZFcgPSBNYXRoLm1pbig2MjAsIHdpZHRoIC0gMzIpO1xuICAgIGNvbnN0IGNhcmRIID0gTWF0aC5taW4oMzkwLCBoZWlnaHQgLSAzNik7XG4gICAgY29uc3QgY3ggPSB3aWR0aCAvIDI7XG4gICAgY29uc3QgY3kgPSBoZWlnaHQgLyAyO1xuXG4gICAgY29uc3QgY2FyZCA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgZHJhd1JvdW5kZWRCb3goY2FyZCwgY3ggLSBjYXJkVyAvIDIsIGN5IC0gY2FyZEggLyAyICsgNiwgY2FyZFcsIGNhcmRILCAzMiwgMHgyYjEyNDUsIDAuMzgpO1xuICAgIGRyYXdSb3VuZGVkQm94KGNhcmQsIGN4IC0gY2FyZFcgLyAyLCBjeSAtIGNhcmRIIC8gMiwgY2FyZFcsIGNhcmRILCAzMiwgMHhmZmY4ZmMsIDAuOTgsIDB4ZmY3ZWI2LCA1KTtcblxuICAgIC8vIEVsbGllIGlsbHVzdHJhdGlvbiBpbnNpZGUgbGVmdCBzaWRlIG9mIHRpdGxlIGNhcmRcbiAgICBjb25zdCBlbGxpZVNjYWxlID0gTWF0aC5taW4oMC40NiwgKGNhcmRIIC0gNTApIC8gNTEyKTtcbiAgICBjb25zdCBlbGxpZUhlcm8gPSB0aGlzLmFkZC5pbWFnZShjeCAtIGNhcmRXICogMC4yOCwgY3kgKyA4LCAnZWxsaWUnKS5zZXRTY2FsZShlbGxpZVNjYWxlKTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogZWxsaWVIZXJvLFxuICAgICAgeTogY3kgLSAyLFxuICAgICAgZHVyYXRpb246IDE0MDAsXG4gICAgICB5b3lvOiB0cnVlLFxuICAgICAgcmVwZWF0OiAtMSxcbiAgICAgIGVhc2U6ICdTaW5lLmVhc2VJbk91dCcsXG4gICAgfSk7XG5cbiAgICBjb25zdCB0ZXh0Q2VudGVyWCA9IGN4ICsgY2FyZFcgKiAwLjE0O1xuICAgIGNvbnN0IHRpdGxlVHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHRleHRDZW50ZXJYLCBjeSAtIGNhcmRIICogMC4yNSwgXCJFbGxpZSdzXFxuQWR2ZW50dXJlXCIsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogYCR7TWF0aC5taW4oNDQsIE1hdGgubWF4KDI4LCBNYXRoLnJvdW5kKGNhcmRXICogMC4wNzIpKSl9cHhgLFxuICAgICAgICBjb2xvcjogJyNiZTE4NWQnLFxuICAgICAgICBzdHJva2U6ICcjZmRlNjhhJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA2LFxuICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgY29uc3Qgc3ViVHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KFxuICAgICAgICB0ZXh0Q2VudGVyWCxcbiAgICAgICAgY3kgLSBjYXJkSCAqIDAuMDEsXG4gICAgICAgICdGbHkgZnJvbSBMb25nIElzbGFuZCwgTlkgYWNyb3NzXFxuMTAgTGVnZW5kYXJ5IENpdGllcyB0byB1bmxvY2tcXG5UaGUgQ2l0eSBvZiBMZWdlbmRzIScsXG4gICAgICAgIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiBgJHtNYXRoLm1pbigxNiwgTWF0aC5tYXgoMTMsIE1hdGgucm91bmQoY2FyZFcgKiAwLjAyNikpKX1weGAsXG4gICAgICAgICAgY29sb3I6ICcjNDc1NTY5JyxcbiAgICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgICAgbGluZVNwYWNpbmc6IDUsXG4gICAgICAgIH1cbiAgICAgIClcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIGNvbnN0IGhhc1Byb2dyZXNzID0gZ2FtZVN0b3JlLnNhdmUuY29sbGVjdGVkS2V5cy5sZW5ndGggPiAwO1xuICAgIGNvbnN0IHBsYXlCdG4gPSBjcmVhdGVLYXdhaWlCdXR0b24oXG4gICAgICB0aGlzLFxuICAgICAgdGV4dENlbnRlclgsXG4gICAgICBjeSArIGNhcmRIICogMC4yNCxcbiAgICAgIE1hdGgubWluKDIzMCwgY2FyZFcgKiAwLjQ0KSxcbiAgICAgIDUyLFxuICAgICAgaGFzUHJvZ3Jlc3MgPyAnQ29udGludWUgUXVlc3QhJyA6ICdQbGF5IEFkdmVudHVyZSEnLFxuICAgICAgMHgxNGI4YTYsXG4gICAgICAweGZmZmZmZixcbiAgICAgICcjZmZmZmZmJyxcbiAgICAgICgpID0+IHRoaXMuZGlzbWlzc1RpdGxlKCksXG4gICAgICAyMlxuICAgICk7XG5cbiAgICBvdmVybGF5LmFkZChbc2NyaW0sIGNhcmQsIGVsbGllSGVybywgdGl0bGVUeHQsIHN1YlR4dCwgcGxheUJ0bi5jb250YWluZXJdKTtcblxuICAgIGlmIChoYXNQcm9ncmVzcykge1xuICAgICAgY29uc3QgcmVzZXRCdG4gPSBjcmVhdGVLYXdhaWlCdXR0b24oXG4gICAgICAgIHRoaXMsXG4gICAgICAgIHRleHRDZW50ZXJYLFxuICAgICAgICBjeSArIGNhcmRIICogMC40LFxuICAgICAgICAxNTAsXG4gICAgICAgIDM0LFxuICAgICAgICAnU3RhcnQgTmV3IEdhbWUnLFxuICAgICAgICAweGY0M2Y1ZSxcbiAgICAgICAgMHhmZmZmZmYsXG4gICAgICAgICcjZmZmZmZmJyxcbiAgICAgICAgKCkgPT4ge1xuICAgICAgICAgIGdhbWVTdG9yZS5yZXNldFByb2dyZXNzKCk7XG4gICAgICAgICAgdGhpcy5kaXNtaXNzVGl0bGUoKTtcbiAgICAgICAgICB0aGlzLnNjZW5lLnJlc3RhcnQoKTtcbiAgICAgICAgfSxcbiAgICAgICAgMTQsXG4gICAgICAgICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZidcbiAgICAgICk7XG4gICAgICBvdmVybGF5LmFkZChyZXNldEJ0bi5jb250YWluZXIpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZGlzbWlzc1RpdGxlKCk6IHZvaWQge1xuICAgIGdhbWVTdG9yZS50aXRsZURpc21pc3NlZCA9IHRydWU7XG4gICAgZ2FtZVN0b3JlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICBnYW1lU3RvcmUuc3luY1dpbmRvd0dhbWUoKTtcbiAgICBzb3VuZC51bmxvY2soKTtcbiAgICBzb3VuZC5wbGF5QmdtKCdtYXAnKTtcbiAgICBpZiAodGhpcy50aXRsZU92ZXJsYXkpIHtcbiAgICAgIHRoaXMudGl0bGVPdmVybGF5LmRlc3Ryb3koKTtcbiAgICAgIHRoaXMudGl0bGVPdmVybGF5ID0gdW5kZWZpbmVkO1xuICAgIH1cbiAgICB0aGlzLnNob3dUb2FzdCgnVGFwIGFueSBnbG93aW5nIGNpdHkgb24gdGhlIG1hcCB0byBmbHkgdGhlcmUhJyk7XG4gIH1cblxuICBwcml2YXRlIHRyYXZlbFRvRGVzdGluYXRpb24oXG4gICAgZGVzdE54OiBudW1iZXIsXG4gICAgZGVzdE55OiBudW1iZXIsXG4gICAgZGVzdElkOiBzdHJpbmcsXG4gICAgb25BcnJpdmU6ICgpID0+IHZvaWRcbiAgKTogdm9pZCB7XG4gICAgdGhpcy5pc1RyYXZlbGluZyA9IHRydWU7XG4gICAgc291bmQucGxheUZseVdob29zaCgpO1xuXG4gICAgY29uc3Qgc3RhcnROb3JtID0gdGhpcy5nZXRDdXJyZW50TG9jYXRpb25Ob3JtKCk7XG4gICAgY29uc3QgcDAgPSB0aGlzLm1hcE5vcm1Ub1NjcmVlbihzdGFydE5vcm0ubngsIHN0YXJ0Tm9ybS5ueSk7XG4gICAgY29uc3QgcDIgPSB0aGlzLm1hcE5vcm1Ub1NjcmVlbihkZXN0TngsIGRlc3ROeSk7XG4gICAgY29uc3QgZGlzdCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4ocDAueCwgcDAueSwgcDIueCwgcDIueSk7XG4gICAgY29uc3QgYXJjTGlmdCA9IE1hdGgubWluKDEzMCwgTWF0aC5tYXgoNDAsIGRpc3QgKiAwLjI2KSk7XG4gICAgY29uc3QgcDEgPSB7XG4gICAgICB4OiAocDAueCArIHAyLngpIC8gMixcbiAgICAgIHk6IE1hdGgubWluKHAwLnksIHAyLnkpIC0gYXJjTGlmdCxcbiAgICB9O1xuXG4gICAgY29uc3QgY3VydmUgPSBuZXcgUGhhc2VyLkN1cnZlcy5RdWFkcmF0aWNCZXppZXIoXG4gICAgICBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMihwMC54LCBwMC55KSxcbiAgICAgIG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKHAxLngsIHAxLnkpLFxuICAgICAgbmV3IFBoYXNlci5NYXRoLlZlY3RvcjIocDIueCwgcDIueSlcbiAgICApO1xuXG4gICAgY29uc3QgcGxhbmUgPSB0aGlzLmFkZC5pbWFnZShwMC54LCBwMC55LCAnYWlycGxhbmUnKS5zZXRTY2FsZSgwLjIyKS5zZXREZXB0aCgzNSk7XG4gICAgY29uc3QgZmxpZ2h0Q2xvdWRzOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2VbXSA9IFtdO1xuICAgIGxldCBsYXN0Q2xvdWRUID0gLTAuMTU7XG5cbiAgICBjb25zdCBwcm9ncmVzc09iaiA9IHsgdDogMCB9O1xuICAgIGNvbnN0IHRvdGFsRG90cyA9IDI4O1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHByb2dyZXNzT2JqLFxuICAgICAgdDogMSxcbiAgICAgIGR1cmF0aW9uOiBNYXRoLm1heCg5NTAsIE1hdGgubWluKDE2NTAsIGRpc3QgKiAyLjEgKyA3MDApKSxcbiAgICAgIGVhc2U6ICdTaW5lLmVhc2VJbk91dCcsXG4gICAgICBvblVwZGF0ZTogKCkgPT4ge1xuICAgICAgICBjb25zdCB0ID0gcHJvZ3Jlc3NPYmoudDtcbiAgICAgICAgY29uc3QgcG9zID0gY3VydmUuZ2V0UG9pbnQodCk7XG4gICAgICAgIGNvbnN0IHRhbmdlbnQgPSBjdXJ2ZS5nZXRUYW5nZW50KHQpO1xuICAgICAgICBwbGFuZS5zZXRQb3NpdGlvbihwb3MueCwgcG9zLnkpO1xuICAgICAgICBwbGFuZS5zZXRSb3RhdGlvbihNYXRoLmF0YW4yKHRhbmdlbnQueSwgdGFuZ2VudC54KSArIE1hdGguUEkgLyAyKTtcblxuICAgICAgICAvLyBDbGFzc2ljIGRvdHRlZCB0cmFpbCBiZWhpbmQgYWlycGxhbmVcbiAgICAgICAgdGhpcy5mbGlnaHRHcmFwaGljcy5jbGVhcigpO1xuICAgICAgICB0aGlzLmZsaWdodEdyYXBoaWNzLmZpbGxTdHlsZSgweGZmZmZmZiwgMC45NSk7XG4gICAgICAgIHRoaXMuZmxpZ2h0R3JhcGhpY3MubGluZVN0eWxlKDIsIDB4YmUxODVkLCAwLjY1KTtcbiAgICAgICAgY29uc3QgbWF4RG90ID0gTWF0aC5mbG9vcih0ICogdG90YWxEb3RzKTtcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPD0gbWF4RG90OyBpKyspIHtcbiAgICAgICAgICBjb25zdCBkdCA9IGkgLyB0b3RhbERvdHM7XG4gICAgICAgICAgY29uc3QgcHQgPSBjdXJ2ZS5nZXRQb2ludChkdCk7XG4gICAgICAgICAgdGhpcy5mbGlnaHRHcmFwaGljcy5maWxsQ2lyY2xlKHB0LngsIHB0LnksIDQpO1xuICAgICAgICAgIHRoaXMuZmxpZ2h0R3JhcGhpY3Muc3Ryb2tlQ2lyY2xlKHB0LngsIHB0LnksIDQpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gVGlueSBjYXJ0b29uIGNsb3VkcyBwb3BwaW5nIGFsb25nIHRoZSBmbGlnaHQgcGF0aFxuICAgICAgICBpZiAodCAtIGxhc3RDbG91ZFQgPj0gMC4xNiAmJiB0IDwgMC45Mikge1xuICAgICAgICAgIGxhc3RDbG91ZFQgPSB0O1xuICAgICAgICAgIGNvbnN0IGMgPSB0aGlzLmFkZFxuICAgICAgICAgICAgLmltYWdlKHBvcy54ICsgUGhhc2VyLk1hdGguQmV0d2VlbigtMTQsIDE0KSwgcG9zLnkgKyBQaGFzZXIuTWF0aC5CZXR3ZWVuKC0xMiwgMTIpLCAnY2xvdWQnKVxuICAgICAgICAgICAgLnNldFNjYWxlKDAuMDUpXG4gICAgICAgICAgICAuc2V0QWxwaGEoMC45MilcbiAgICAgICAgICAgIC5zZXREZXB0aCgyOCk7XG4gICAgICAgICAgZmxpZ2h0Q2xvdWRzLnB1c2goYyk7XG4gICAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICAgIHRhcmdldHM6IGMsXG4gICAgICAgICAgICBzY2FsZTogMC4xNCxcbiAgICAgICAgICAgIGFscGhhOiAwLFxuICAgICAgICAgICAgeTogYy55IC0gMTYsXG4gICAgICAgICAgICBkdXJhdGlvbjogOTUwLFxuICAgICAgICAgICAgZWFzZTogJ1F1YWQuZWFzZU91dCcsXG4gICAgICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiBjLmRlc3Ryb3koKSxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgdGhpcy5lbGxpZU1hcmtlci5zZXRQb3NpdGlvbihwMi54LCBwMi55KTtcbiAgICAgICAgZ2FtZVN0b3JlLnNldExvY2F0aW9uKGRlc3RJZCk7XG4gICAgICAgIHNwYXduQ29uZmV0dGlCdXJzdCh0aGlzLCBwMi54LCBwMi55LCAxOCwgMzYpO1xuICAgICAgICB0aGlzLnRpbWUuZGVsYXllZENhbGwoMjYwLCAoKSA9PiB7XG4gICAgICAgICAgcGxhbmUuZGVzdHJveSgpO1xuICAgICAgICAgIHRoaXMuZmxpZ2h0R3JhcGhpY3MuY2xlYXIoKTtcbiAgICAgICAgICBvbkFycml2ZSgpO1xuICAgICAgICB9KTtcbiAgICAgIH0sXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNob3dUb2FzdChtZXNzYWdlOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAodGhpcy50b2FzdENvbnRhaW5lcikge1xuICAgICAgdGhpcy50b2FzdENvbnRhaW5lci5kZXN0cm95KCk7XG4gICAgfVxuICAgIGNvbnN0IHsgd2lkdGgsIGhlaWdodCB9ID0gdGhpcy5zY2FsZTtcbiAgICBjb25zdCB0b2FzdFkgPSB3aWR0aCA8IDc2MCA/IGhlaWdodCAtIDc4IDogaGVpZ2h0IC0gNDI7XG4gICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKHdpZHRoIC8gMiwgdG9hc3RZKS5zZXREZXB0aCg3MCk7XG4gICAgdGhpcy50b2FzdENvbnRhaW5lciA9IGNvbnRhaW5lcjtcblxuICAgIGNvbnN0IHcgPSBNYXRoLm1pbih3aWR0aCAtIDM2LCBNYXRoLm1heCgyODAsIG1lc3NhZ2UubGVuZ3RoICogOC4yICsgNDQpKTtcbiAgICBjb25zdCBiZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgZHJhd1JvdW5kZWRCb3goYmcsIC13IC8gMiwgLTIwLCB3LCA0MCwgMjAsIDB4M2IxYzRhLCAwLjkyLCAweGZlZjA4YSwgMyk7XG4gICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsIG1lc3NhZ2UsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgY29sb3I6ICcjZmZmZmZmJyxcbiAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIGNvbnRhaW5lci5hZGQoW2JnLCB0eHRdKTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogY29udGFpbmVyLFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkZWxheTogMjUwMCxcbiAgICAgIGR1cmF0aW9uOiA0NTAsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnRvYXN0Q29udGFpbmVyID09PSBjb250YWluZXIpIHtcbiAgICAgICAgICB0aGlzLnRvYXN0Q29udGFpbmVyID0gdW5kZWZpbmVkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnRhaW5lci5kZXN0cm95KCk7XG4gICAgICB9LFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRBbGwoKTogdm9pZCB7XG4gICAgY29uc3QgeyB3aWR0aCwgaGVpZ2h0IH0gPSB0aGlzLnNjYWxlO1xuICAgIGNvbnN0IHRvcEJhckggPSA2NjtcbiAgICBjb25zdCBjb21wYWN0ID0gd2lkdGggPCA3NjA7XG5cbiAgICAvLyBGaXQgMjA0OHgxMDI0IG1hcCBzYWZlbHkgYmVsb3cgdG9wIGJhciAoYW5kIGFib3ZlIGJvdHRvbSBhY3Rpb24gYmFyIG9uIG5hcnJvdyB2aWV3cG9ydHMpXG4gICAgY29uc3QgcGFkWCA9IDg7XG4gICAgY29uc3QgcGFkQm90dG9tID0gY29tcGFjdCA/IDU4IDogMTA7XG4gICAgdGhpcy5tYXBCb3VuZHMgPSBmaXRDb250YWluKDIwNDgsIDEwMjQsIHBhZFgsIHRvcEJhckgsIHdpZHRoIC0gcGFkWCAqIDIsIGhlaWdodCAtIHRvcEJhckggLSBwYWRCb3R0b20pO1xuICAgIHRoaXMubWFwSW1nLnNldFBvc2l0aW9uKHRoaXMubWFwQm91bmRzLngsIHRoaXMubWFwQm91bmRzLnkpO1xuICAgIHRoaXMubWFwSW1nLnNldERpc3BsYXlTaXplKHRoaXMubWFwQm91bmRzLncsIHRoaXMubWFwQm91bmRzLmgpO1xuXG4gICAgLy8gVG9wIEhVRCBCYXJcbiAgICB0aGlzLmh1ZEJhckJnLmNsZWFyKCk7XG4gICAgZHJhd1JvdW5kZWRCb3godGhpcy5odWRCYXJCZywgMTAsIDgsIHdpZHRoIC0gMjAsIDUyLCAyMiwgMHhmZmY4ZmMsIDAuOTQsIDB4ZmY3ZWI2LCAzKTtcblxuICAgIHRoaXMudGl0bGVCYWRnZVRleHQuc2V0Rm9udFNpemUoY29tcGFjdCA/ICcxN3B4JyA6IHdpZHRoIDwgOTYwID8gJzIwcHgnIDogJzI0cHgnKTtcbiAgICB0aGlzLnRpdGxlQmFkZ2VUZXh0LnNldFBvc2l0aW9uKDI0LCBjb21wYWN0ID8gMTUgOiAxMyk7XG4gICAgdGhpcy5sb2NhdGlvblRleHQuc2V0UG9zaXRpb24oMjQsIGNvbXBhY3QgPyAzNyA6IDQwKTtcblxuICAgIGNvbnN0IHJpZ2h0RWRnZSA9IHdpZHRoIC0gODA7XG4gICAgdGhpcy5tdXRlQnRuLmNvbnRhaW5lci5zZXRQb3NpdGlvbihyaWdodEVkZ2UsIDM0KTtcblxuICAgIGlmIChjb21wYWN0KSB7XG4gICAgICAvLyBOYXJyb3cgLyBwb3J0cmFpdCBtb2JpbGU6IEtleXMgaW4gdG9wIGJhciwgU2NyYXBib29rICgrIENob2lyKSBpbiBib3R0b20gYmFyXG4gICAgICB0aGlzLmtleUNvdW50ZXJUZXh0LnNldFRleHQoYEtleXM6ICR7Z2FtZVN0b3JlLnNhdmUuY29sbGVjdGVkS2V5cy5sZW5ndGh9LzEwYCk7XG4gICAgICB0aGlzLmtleUNvdW50ZXJUZXh0LnNldFBvc2l0aW9uKE1hdGgubWluKHdpZHRoIC0gMTc4LCBNYXRoLm1heCgyMTUsIHdpZHRoICogMC41NCkpLCAzNCk7XG4gICAgICB0aGlzLmtleUNvdW50ZXJUZXh0LnNldEZvbnRTaXplKCcxNHB4Jyk7XG5cbiAgICAgIGNvbnN0IGJvdHRvbVkgPSBoZWlnaHQgLSAzMDtcbiAgICAgIGlmICh0aGlzLmNob2lyU2hvcnRjdXRCdG4pIHtcbiAgICAgICAgdGhpcy5zY3JhcGJvb2tCdG4uY29udGFpbmVyLnNldFBvc2l0aW9uKHdpZHRoIC8gMiAtIDg0LCBib3R0b21ZKTtcbiAgICAgICAgdGhpcy5jaG9pclNob3J0Y3V0QnRuLmNvbnRhaW5lci5zZXRQb3NpdGlvbih3aWR0aCAvIDIgKyA4NCwgYm90dG9tWSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnNjcmFwYm9va0J0bi5jb250YWluZXIuc2V0UG9zaXRpb24od2lkdGggLyAyLCBib3R0b21ZKTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgLy8gRGVza3RvcCAvIHdpZGUgdGFibGV0IC8gZWRpdG9yIHBhbmU6IGFsbCBidXR0b25zIGNsZWFubHkgc3BhY2VkIGluIHRvcCBiYXJcbiAgICAgIGNvbnN0IHNjcmFwYm9va0NlbnRlclggPSByaWdodEVkZ2UgLSAxNTQ7XG4gICAgICB0aGlzLnNjcmFwYm9va0J0bi5jb250YWluZXIuc2V0UG9zaXRpb24oc2NyYXBib29rQ2VudGVyWCwgMzQpO1xuXG4gICAgICBpZiAodGhpcy5jaG9pclNob3J0Y3V0QnRuKSB7XG4gICAgICAgIGNvbnN0IGNob2lyQ2VudGVyWCA9IHNjcmFwYm9va0NlbnRlclggLSAxNjA7XG4gICAgICAgIHRoaXMuY2hvaXJTaG9ydGN1dEJ0bi5jb250YWluZXIuc2V0UG9zaXRpb24oY2hvaXJDZW50ZXJYLCAzNCk7XG4gICAgICAgIGNvbnN0IHRpdGxlRW5kID0gd2lkdGggPCA5NjAgPyAyMDAgOiAyMzA7XG4gICAgICAgIGNvbnN0IGNob2lyTGVmdCA9IGNob2lyQ2VudGVyWCAtIDY2O1xuICAgICAgICBjb25zdCBrZXlzWCA9ICh0aXRsZUVuZCArIGNob2lyTGVmdCkgLyAyO1xuICAgICAgICB0aGlzLmtleUNvdW50ZXJUZXh0LnNldFRleHQoXG4gICAgICAgICAgd2lkdGggPCA5NjBcbiAgICAgICAgICAgID8gYEtleXM6ICR7Z2FtZVN0b3JlLnNhdmUuY29sbGVjdGVkS2V5cy5sZW5ndGh9LzEwYFxuICAgICAgICAgICAgOiBgQ2l0eSBLZXlzOiAke2dhbWVTdG9yZS5zYXZlLmNvbGxlY3RlZEtleXMubGVuZ3RofSAvIDEwYFxuICAgICAgICApO1xuICAgICAgICB0aGlzLmtleUNvdW50ZXJUZXh0LnNldFBvc2l0aW9uKGtleXNYLCAzNCk7XG4gICAgICAgIHRoaXMua2V5Q291bnRlclRleHQuc2V0Rm9udFNpemUod2lkdGggPCA5NjAgPyAnMTVweCcgOiAnMThweCcpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgdGl0bGVFbmQgPSB3aWR0aCA8IDk2MCA/IDIwMCA6IDIzMDtcbiAgICAgICAgY29uc3Qgc2NyYXBib29rTGVmdCA9IHNjcmFwYm9va0NlbnRlclggLSA4NDtcbiAgICAgICAgY29uc3Qga2V5c1ggPSAodGl0bGVFbmQgKyBzY3JhcGJvb2tMZWZ0KSAvIDI7XG4gICAgICAgIHRoaXMua2V5Q291bnRlclRleHQuc2V0VGV4dChgQ2l0eSBLZXlzOiAke2dhbWVTdG9yZS5zYXZlLmNvbGxlY3RlZEtleXMubGVuZ3RofSAvIDEwYCk7XG4gICAgICAgIHRoaXMua2V5Q291bnRlclRleHQuc2V0UG9zaXRpb24oa2V5c1gsIDM0KTtcbiAgICAgICAgdGhpcy5rZXlDb3VudGVyVGV4dC5zZXRGb250U2l6ZSh3aWR0aCA8IDk2MCA/ICcxNnB4JyA6ICcxOXB4Jyk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gUmVwb3NpdGlvbiBMb25nIElzbGFuZCBOWSwgMTAgY2l0aWVzLCBDaXR5IG9mIExlZ2VuZHMsIGFuZCBFbGxpZVxuICAgIGNvbnN0IHN0YXJ0UG9zID0gdGhpcy5tYXBOb3JtVG9TY3JlZW4oU1RBUlRfTE9DQVRJT04ubngsIFNUQVJUX0xPQ0FUSU9OLm55KTtcbiAgICB0aGlzLnN0YXJ0UGluLnNldFBvc2l0aW9uKHN0YXJ0UG9zLngsIHN0YXJ0UG9zLnkpO1xuXG4gICAgY29uc3QgbWFya2VyU2NhbGUgPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLm1hcEJvdW5kcy53IC8gMTE1MCwgMC42OCwgMS4wNSk7XG4gICAgdGhpcy5zdGFydFBpbi5zZXRTY2FsZShtYXJrZXJTY2FsZSk7XG5cbiAgICBmb3IgKGNvbnN0IHB2IG9mIHRoaXMucGluVmlzdWFscykge1xuICAgICAgY29uc3QgcHQgPSB0aGlzLm1hcE5vcm1Ub1NjcmVlbihwdi5jaXR5Lm1hcE54LCBwdi5jaXR5Lm1hcE55KTtcbiAgICAgIHB2LmNvbnRhaW5lci5zZXRQb3NpdGlvbihwdC54LCBwdC55KTtcbiAgICAgIHB2LmNvbnRhaW5lci5zZXRTY2FsZShtYXJrZXJTY2FsZSk7XG4gICAgfVxuXG4gICAgY29uc3QgbGVnUHQgPSB0aGlzLm1hcE5vcm1Ub1NjcmVlbihDSVRZX09GX0xFR0VORFMubngsIENJVFlfT0ZfTEVHRU5EUy5ueSk7XG4gICAgdGhpcy5sZWdlbmRzQ29udGFpbmVyLnNldFBvc2l0aW9uKGxlZ1B0LngsIGxlZ1B0LnkpO1xuICAgIHRoaXMubGVnZW5kc0NvbnRhaW5lci5zZXRTY2FsZShtYXJrZXJTY2FsZSk7XG5cbiAgICBpZiAoIXRoaXMuaXNUcmF2ZWxpbmcpIHtcbiAgICAgIGNvbnN0IGN1ciA9IHRoaXMuZ2V0Q3VycmVudExvY2F0aW9uTm9ybSgpO1xuICAgICAgY29uc3QgZWxsaWVQdCA9IHRoaXMubWFwTm9ybVRvU2NyZWVuKGN1ci5ueCwgY3VyLm55KTtcbiAgICAgIHRoaXMuZWxsaWVNYXJrZXIuc2V0UG9zaXRpb24oZWxsaWVQdC54LCBlbGxpZVB0LnkpO1xuICAgICAgdGhpcy5lbGxpZU1hcmtlci5zZXRTY2FsZShtYXJrZXJTY2FsZSk7XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgc291bmQgfSBmcm9tICcuLi9hdWRpbyc7XG5pbXBvcnQgeyBDSVRJRVMsIGdldENpdHlCeUlkIH0gZnJvbSAnLi4vZGF0YS9jaXRpZXMnO1xuaW1wb3J0IHsgZ2FtZVN0b3JlIH0gZnJvbSAnLi4vZ2FtZVN0YXRlJztcbmltcG9ydCB7IENpdHlEZWYsIENpdHlJZCB9IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7IEthd2FpaUJ1dHRvbiwgY3JlYXRlS2F3YWlpQnV0dG9uLCBkcmF3Um91bmRlZEJveCB9IGZyb20gJy4va2F3YWlpVWknO1xuXG5leHBvcnQgY2xhc3MgU2NyYXBib29rTW9kYWwge1xuICBwcml2YXRlIHNjZW5lOiBQaGFzZXIuU2NlbmU7XG4gIHByaXZhdGUgcm9vdDogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBzY3JpbTogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSBib29rU2hhZG93OiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgYm9va0JnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgaGVhZGVyUmliYm9uOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgdGl0bGVUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBzdWJ0aXRsZVRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIGNvdW50UGlsbEJnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgY291bnRUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBjbG9zZUJ0bjogS2F3YWlpQnV0dG9uO1xuXG4gIHByaXZhdGUgZ3JpZENvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBtYXNrR3JhcGhpY3M6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBncmlkTWFzazogUGhhc2VyLkRpc3BsYXkuTWFza3MuR2VvbWV0cnlNYXNrO1xuICBwcml2YXRlIHNjcm9sbFRyYWNrQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBzY3JvbGxUaHVtYjogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuXG4gIHByaXZhdGUgem9vbU92ZXJsYXk/OiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIHpvb21lZENpdHlJZDogQ2l0eUlkIHwgbnVsbCA9IG51bGw7XG5cbiAgcHJpdmF0ZSB2aWV3cG9ydFJlY3QgPSB7IHg6IDAsIHk6IDAsIHc6IDEwMDAsIGg6IDUwMCB9O1xuICBwcml2YXRlIGNvbnRlbnRIZWlnaHQgPSA1MDA7XG4gIHByaXZhdGUgc2Nyb2xsWSA9IDA7XG4gIHByaXZhdGUgbWF4U2Nyb2xsWSA9IDA7XG4gIHByaXZhdGUgZHJhZ1Njcm9sbGluZyA9IGZhbHNlO1xuICBwcml2YXRlIGRyYWdTdGFydFkgPSAwO1xuICBwcml2YXRlIGRyYWdTdGFydFNjcm9sbFkgPSAwO1xuICBwcml2YXRlIGRyYWdNb3ZlZCA9IGZhbHNlO1xuXG4gIHByaXZhdGUgb25DbG9zZUNhbGxiYWNrPzogKCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBjbG9zZWQgPSBmYWxzZTtcblxuICBwcml2YXRlIG9uUmVzaXplSGFuZGxlcjogKCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvbldoZWVsSGFuZGxlcjogKFxuICAgIHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyLFxuICAgIGN1cnJlbnRseU92ZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5HYW1lT2JqZWN0W10sXG4gICAgZHg6IG51bWJlcixcbiAgICBkeTogbnVtYmVyXG4gICkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblBvaW50ZXJNb3ZlSGFuZGxlcjogKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB2b2lkO1xuICBwcml2YXRlIG9uUG9pbnRlclVwSGFuZGxlcjogKCkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcihzY2VuZTogUGhhc2VyLlNjZW5lLCBvbkNsb3NlPzogKCkgPT4gdm9pZCkge1xuICAgIHRoaXMuc2NlbmUgPSBzY2VuZTtcbiAgICB0aGlzLm9uQ2xvc2VDYWxsYmFjayA9IG9uQ2xvc2U7XG5cbiAgICBnYW1lU3RvcmUuc2V0U2NyYXBib29rT3Blbih0cnVlKTtcblxuICAgIHRoaXMucm9vdCA9IHNjZW5lLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoODUpO1xuICAgIHRoaXMuc2NyaW0gPSBzY2VuZS5hZGQucmVjdGFuZ2xlKDAsIDAsIDEwMCwgMTAwLCAweDFlMTAzOCwgMC43Nikuc2V0T3JpZ2luKDAuNSk7XG4gICAgdGhpcy5zY3JpbS5zZXRJbnRlcmFjdGl2ZSgpO1xuICAgIHRoaXMuc2NyaW0ub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuem9vbU92ZXJsYXkpIHJldHVybjtcbiAgICAgIHNvdW5kLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5jbG9zZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5ib29rU2hhZG93ID0gc2NlbmUuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy5ib29rQmcgPSBzY2VuZS5hZGQuZ3JhcGhpY3MoKTtcbiAgICAvLyBJbnRlcmFjdGl2ZSBib29rIHN1cmZhY2UgYmxvY2tzIHNjcmltIGNsaWNrLXRocm91Z2ggYW5kIGVuYWJsZXMgdG91Y2ggZHJhZyBzY3JvbGxpbmdcbiAgICB0aGlzLmhlYWRlclJpYmJvbiA9IHNjZW5lLmFkZC5ncmFwaGljcygpO1xuXG4gICAgdGhpcy50aXRsZVRleHQgPSBzY2VuZS5hZGRcbiAgICAgIC50ZXh0KDAsIDAsIFwiRWxsaWUncyBQaG90byBTY3JhcGJvb2tcIiwge1xuICAgICAgICBmb250RmFtaWx5OiAnTGlsaXRhT25lLCBWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMjhweCcsXG4gICAgICAgIGNvbG9yOiAnIzlkMTc0ZCcsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLCAwLjUpO1xuXG4gICAgdGhpcy5zdWJ0aXRsZVRleHQgPSBzY2VuZS5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdUYXAgYW55IHVubG9ja2VkIFBvbGFyb2lkIGZvciBhIGNsb3NlciBsb29rIScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgY29sb3I6ICcjNjQ3NDhiJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAsIDAuNSk7XG5cbiAgICB0aGlzLmNvdW50UGlsbEJnID0gc2NlbmUuYWRkLmdyYXBoaWNzKCk7XG4gICAgY29uc3QgdW5sb2NrZWRDb3VudCA9IGdhbWVTdG9yZS5zYXZlLnVubG9ja2VkUGhvdG9zLmxlbmd0aDtcbiAgICB0aGlzLmNvdW50VGV4dCA9IHNjZW5lLmFkZFxuICAgICAgLnRleHQoMCwgMCwgYFNuYXBzaG90czogJHt1bmxvY2tlZENvdW50fSAvICR7Q0lUSUVTLmxlbmd0aH1gLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIFZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNnB4JyxcbiAgICAgICAgY29sb3I6ICcjYjQ1MzA5JyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICB0aGlzLmNsb3NlQnRuID0gY3JlYXRlS2F3YWlpQnV0dG9uKFxuICAgICAgc2NlbmUsXG4gICAgICAwLFxuICAgICAgMCxcbiAgICAgIDEwNixcbiAgICAgIDM4LFxuICAgICAgJ0Nsb3NlJyxcbiAgICAgIDB4ZjQzZjVlLFxuICAgICAgMHhmZmZmZmYsXG4gICAgICAnI2ZmZmZmZicsXG4gICAgICAoKSA9PiB0aGlzLmNsb3NlKCksXG4gICAgICAxNlxuICAgICk7XG5cbiAgICB0aGlzLmdyaWRDb250YWluZXIgPSBzY2VuZS5hZGQuY29udGFpbmVyKDAsIDApO1xuICAgIHRoaXMubWFza0dyYXBoaWNzID0gc2NlbmUubWFrZS5ncmFwaGljcyh7IHg6IDAsIHk6IDAgfSwgZmFsc2UpO1xuICAgIHRoaXMuZ3JpZE1hc2sgPSB0aGlzLm1hc2tHcmFwaGljcy5jcmVhdGVHZW9tZXRyeU1hc2soKTtcbiAgICB0aGlzLmdyaWRDb250YWluZXIuc2V0TWFzayh0aGlzLmdyaWRNYXNrKTtcblxuICAgIHRoaXMuc2Nyb2xsVHJhY2tCZyA9IHNjZW5lLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMuc2Nyb2xsVGh1bWIgPSBzY2VuZS5hZGQuZ3JhcGhpY3MoKTtcblxuICAgIHRoaXMucm9vdC5hZGQoW1xuICAgICAgdGhpcy5zY3JpbSxcbiAgICAgIHRoaXMuYm9va1NoYWRvdyxcbiAgICAgIHRoaXMuYm9va0JnLFxuICAgICAgdGhpcy5oZWFkZXJSaWJib24sXG4gICAgICB0aGlzLnRpdGxlVGV4dCxcbiAgICAgIHRoaXMuc3VidGl0bGVUZXh0LFxuICAgICAgdGhpcy5jb3VudFBpbGxCZyxcbiAgICAgIHRoaXMuY291bnRUZXh0LFxuICAgICAgdGhpcy5ncmlkQ29udGFpbmVyLFxuICAgICAgdGhpcy5zY3JvbGxUcmFja0JnLFxuICAgICAgdGhpcy5zY3JvbGxUaHVtYixcbiAgICAgIHRoaXMuY2xvc2VCdG4uY29udGFpbmVyLFxuICAgIF0pO1xuXG4gICAgdGhpcy5idWlsZEFuZExheW91dCgpO1xuXG4gICAgdGhpcy5vblJlc2l6ZUhhbmRsZXIgPSAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5jbG9zZWQpIHJldHVybjtcbiAgICAgIHRoaXMuYnVpbGRBbmRMYXlvdXQoKTtcbiAgICAgIGlmICh0aGlzLnpvb21lZENpdHlJZCkge1xuICAgICAgICB0aGlzLm9wZW5ab29tTW9kYWwodGhpcy56b29tZWRDaXR5SWQsIHRydWUpO1xuICAgICAgfVxuICAgIH07XG5cbiAgICB0aGlzLm9uV2hlZWxIYW5kbGVyID0gKF9wb2ludGVyLCBfb3ZlciwgX2R4LCBkeSkgPT4ge1xuICAgICAgaWYgKHRoaXMuY2xvc2VkIHx8IHRoaXMuem9vbU92ZXJsYXkgfHwgdGhpcy5tYXhTY3JvbGxZIDw9IDApIHJldHVybjtcbiAgICAgIHRoaXMuc2V0U2Nyb2xsKHRoaXMuc2Nyb2xsWSArIGR5ICogMC41NSk7XG4gICAgfTtcblxuICAgIHRoaXMub25Qb2ludGVyTW92ZUhhbmRsZXIgPSAocG9pbnRlcikgPT4ge1xuICAgICAgaWYgKHRoaXMuY2xvc2VkIHx8ICF0aGlzLmRyYWdTY3JvbGxpbmcgfHwgdGhpcy5tYXhTY3JvbGxZIDw9IDApIHJldHVybjtcbiAgICAgIGNvbnN0IGR5ID0gcG9pbnRlci55IC0gdGhpcy5kcmFnU3RhcnRZO1xuICAgICAgaWYgKE1hdGguYWJzKGR5KSA+IDYpIHtcbiAgICAgICAgdGhpcy5kcmFnTW92ZWQgPSB0cnVlO1xuICAgICAgfVxuICAgICAgdGhpcy5zZXRTY3JvbGwodGhpcy5kcmFnU3RhcnRTY3JvbGxZIC0gZHkpO1xuICAgIH07XG5cbiAgICB0aGlzLm9uUG9pbnRlclVwSGFuZGxlciA9ICgpID0+IHtcbiAgICAgIHRoaXMuZHJhZ1Njcm9sbGluZyA9IGZhbHNlO1xuICAgIH07XG5cbiAgICBzY2VuZS5zY2FsZS5vbigncmVzaXplJywgdGhpcy5vblJlc2l6ZUhhbmRsZXIpO1xuICAgIHNjZW5lLmlucHV0Lm9uKCd3aGVlbCcsIHRoaXMub25XaGVlbEhhbmRsZXIpO1xuICAgIHNjZW5lLmlucHV0Lm9uKCdwb2ludGVybW92ZScsIHRoaXMub25Qb2ludGVyTW92ZUhhbmRsZXIpO1xuICAgIHNjZW5lLmlucHV0Lm9uKCdwb2ludGVydXAnLCB0aGlzLm9uUG9pbnRlclVwSGFuZGxlcik7XG4gICAgc2NlbmUuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4gdGhpcy5kZXN0cm95TGlzdGVuZXJzKCkpO1xuXG4gICAgLy8gR2VudGxlIHBvcC1pbiBhbmltYXRpb25cbiAgICB0aGlzLnJvb3Quc2V0QWxwaGEoMCk7XG4gICAgc2NlbmUudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0aGlzLnJvb3QsXG4gICAgICBhbHBoYTogMSxcbiAgICAgIGR1cmF0aW9uOiAxODAsXG4gICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBpc0Nsb3NlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5jbG9zZWQ7XG4gIH1cblxuICBwdWJsaWMgY2xvc2Uoc2lsZW50ID0gZmFsc2UpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5jbG9zZWQpIHJldHVybjtcbiAgICB0aGlzLmNsb3NlZCA9IHRydWU7XG4gICAgZ2FtZVN0b3JlLnNldFNjcmFwYm9va09wZW4oZmFsc2UpO1xuICAgIHRoaXMuZGVzdHJveUxpc3RlbmVycygpO1xuICAgIGlmICh0aGlzLnpvb21PdmVybGF5KSB7XG4gICAgICB0aGlzLnpvb21PdmVybGF5LmRlc3Ryb3koKTtcbiAgICAgIHRoaXMuem9vbU92ZXJsYXkgPSB1bmRlZmluZWQ7XG4gICAgfVxuICAgIHRoaXMuZ3JpZENvbnRhaW5lci5jbGVhck1hc2sodHJ1ZSk7XG4gICAgdGhpcy5tYXNrR3JhcGhpY3MuZGVzdHJveSgpO1xuICAgIHRoaXMucm9vdC5kZXN0cm95KCk7XG4gICAgaWYgKCFzaWxlbnQpIHtcbiAgICAgIHRoaXMub25DbG9zZUNhbGxiYWNrPy4oKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRlc3Ryb3lMaXN0ZW5lcnMoKTogdm9pZCB7XG4gICAgdGhpcy5zY2VuZS5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMub25SZXNpemVIYW5kbGVyKTtcbiAgICB0aGlzLnNjZW5lLmlucHV0Lm9mZignd2hlZWwnLCB0aGlzLm9uV2hlZWxIYW5kbGVyKTtcbiAgICB0aGlzLnNjZW5lLmlucHV0Lm9mZigncG9pbnRlcm1vdmUnLCB0aGlzLm9uUG9pbnRlck1vdmVIYW5kbGVyKTtcbiAgICB0aGlzLnNjZW5lLmlucHV0Lm9mZigncG9pbnRlcnVwJywgdGhpcy5vblBvaW50ZXJVcEhhbmRsZXIpO1xuICB9XG5cbiAgcHJpdmF0ZSBzZXRTY3JvbGwobmV4dFk6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuc2Nyb2xsWSA9IFBoYXNlci5NYXRoLkNsYW1wKG5leHRZLCAwLCB0aGlzLm1heFNjcm9sbFkpO1xuICAgIHRoaXMuZ3JpZENvbnRhaW5lci55ID0gdGhpcy52aWV3cG9ydFJlY3QueSAtIHRoaXMuc2Nyb2xsWTtcbiAgICB0aGlzLmRyYXdTY3JvbGxiYXIoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1Njcm9sbGJhcigpOiB2b2lkIHtcbiAgICB0aGlzLnNjcm9sbFRyYWNrQmcuY2xlYXIoKTtcbiAgICB0aGlzLnNjcm9sbFRodW1iLmNsZWFyKCk7XG4gICAgaWYgKHRoaXMubWF4U2Nyb2xsWSA8PSAwKSByZXR1cm47XG5cbiAgICBjb25zdCB0cmFja1ggPSB0aGlzLnZpZXdwb3J0UmVjdC54ICsgdGhpcy52aWV3cG9ydFJlY3QudyAtIDg7XG4gICAgY29uc3QgdHJhY2tZID0gdGhpcy52aWV3cG9ydFJlY3QueSArIDQ7XG4gICAgY29uc3QgdHJhY2tIID0gdGhpcy52aWV3cG9ydFJlY3QuaCAtIDg7XG4gICAgZHJhd1JvdW5kZWRCb3godGhpcy5zY3JvbGxUcmFja0JnLCB0cmFja1gsIHRyYWNrWSwgNiwgdHJhY2tILCAzLCAweGZiY2ZlOCwgMC41NSk7XG5cbiAgICBjb25zdCByYXRpbyA9IHRoaXMudmlld3BvcnRSZWN0LmggLyB0aGlzLmNvbnRlbnRIZWlnaHQ7XG4gICAgY29uc3QgdGh1bWJIID0gTWF0aC5tYXgoMzYsIHRyYWNrSCAqIHJhdGlvKTtcbiAgICBjb25zdCB0aHVtYlkgPSB0cmFja1kgKyAodGhpcy5zY3JvbGxZIC8gdGhpcy5tYXhTY3JvbGxZKSAqICh0cmFja0ggLSB0aHVtYkgpO1xuICAgIGRyYXdSb3VuZGVkQm94KHRoaXMuc2Nyb2xsVGh1bWIsIHRyYWNrWCwgdGh1bWJZLCA2LCB0aHVtYkgsIDMsIDB4ZWM0ODk5LCAwLjkpO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZEFuZExheW91dCgpOiB2b2lkIHtcbiAgICBjb25zdCB7IHdpZHRoLCBoZWlnaHQgfSA9IHRoaXMuc2NlbmUuc2NhbGU7XG4gICAgY29uc3QgcG9ydHJhaXQgPSB3aWR0aCA8IDc2MDtcbiAgICBjb25zdCBjb21wYWN0ID0gd2lkdGggPCA5NjA7XG5cbiAgICB0aGlzLnNjcmltLnNldFBvc2l0aW9uKHdpZHRoIC8gMiwgaGVpZ2h0IC8gMikuc2V0U2l6ZSh3aWR0aCwgaGVpZ2h0KTtcblxuICAgIGNvbnN0IHRvcFNhZmUgPSBwb3J0cmFpdCA/IDE2IDogNjg7XG4gICAgY29uc3QgYm9va1cgPSBNYXRoLm1pbigxMTIwLCB3aWR0aCAtIChwb3J0cmFpdCA/IDE4IDogMzIpKTtcbiAgICBjb25zdCBib29rSCA9IE1hdGgubWluKDYzNCwgaGVpZ2h0IC0gdG9wU2FmZSAtIDE2KTtcbiAgICBjb25zdCBib29rWCA9IHdpZHRoIC8gMiAtIGJvb2tXIC8gMjtcbiAgICBjb25zdCBib29rWSA9IHRvcFNhZmUgKyBNYXRoLm1heCgwLCAoaGVpZ2h0IC0gdG9wU2FmZSAtIDE2IC0gYm9va0gpIC8gMik7XG5cbiAgICB0aGlzLmJvb2tTaGFkb3cuY2xlYXIoKTtcbiAgICBkcmF3Um91bmRlZEJveCh0aGlzLmJvb2tTaGFkb3csIGJvb2tYLCBib29rWSArIDcsIGJvb2tXLCBib29rSCwgMzAsIDB4MmIxMjQ1LCAwLjM2KTtcblxuICAgIHRoaXMuYm9va0JnLmNsZWFyKCk7XG4gICAgZHJhd1JvdW5kZWRCb3godGhpcy5ib29rQmcsIGJvb2tYLCBib29rWSwgYm9va1csIGJvb2tILCAzMCwgMHhmZmY4ZmMsIDAuOTgsIDB4ZmY3ZWI2LCA1KTtcblxuICAgIC8vIFN1YnRsZSBkZWNvcmF0aXZlIHNjcmFwYm9vayBzdGl0Y2hpbmcgYm9yZGVyIGluc2lkZSBwYWdlXG4gICAgdGhpcy5ib29rQmcubGluZVN0eWxlKDIsIDB4ZjlhOGQ0LCAwLjQ1KTtcbiAgICB0aGlzLmJvb2tCZy5zdHJva2VSb3VuZGVkUmVjdChib29rWCArIDEwLCBib29rWSArIDEwLCBib29rVyAtIDIwLCBib29rSCAtIDIwLCAyMik7XG5cbiAgICAvLyBIZWFkZXIgYmFyIGluc2lkZSBib29rXG4gICAgY29uc3QgaGVhZGVySCA9IHBvcnRyYWl0ID8gODQgOiA2ODtcbiAgICB0aGlzLmhlYWRlclJpYmJvbi5jbGVhcigpO1xuICAgIGRyYXdSb3VuZGVkQm94KFxuICAgICAgdGhpcy5oZWFkZXJSaWJib24sXG4gICAgICBib29rWCArIDE2LFxuICAgICAgYm9va1kgKyAxNCxcbiAgICAgIGJvb2tXIC0gMzIsXG4gICAgICBoZWFkZXJIIC0gOCxcbiAgICAgIDIwLFxuICAgICAgMHhmZGYyZjgsXG4gICAgICAxLFxuICAgICAgMHhmYmNmZTgsXG4gICAgICAyXG4gICAgKTtcblxuICAgIC8vIE1ha2UgYm9vayBiYWNrZ3JvdW5kIGludGVyYWN0aXZlIGZvciBkcmFnIHNjcm9sbGluZyAmIGJsb2NraW5nIHNjcmltIGNsaWNrXG4gICAgdGhpcy5ib29rQmcucmVtb3ZlSW50ZXJhY3RpdmUoKTtcbiAgICB0aGlzLmJvb2tCZy5zZXRJbnRlcmFjdGl2ZShcbiAgICAgIG5ldyBQaGFzZXIuR2VvbS5SZWN0YW5nbGUoYm9va1gsIGJvb2tZLCBib29rVywgYm9va0gpLFxuICAgICAgUGhhc2VyLkdlb20uUmVjdGFuZ2xlLkNvbnRhaW5zXG4gICAgKTtcbiAgICB0aGlzLmJvb2tCZy5yZW1vdmVBbGxMaXN0ZW5lcnMoJ3BvaW50ZXJkb3duJyk7XG4gICAgdGhpcy5ib29rQmcub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBpZiAodGhpcy5tYXhTY3JvbGxZID4gMCAmJiBwb2ludGVyLnkgPj0gdGhpcy52aWV3cG9ydFJlY3QueSkge1xuICAgICAgICB0aGlzLmRyYWdTY3JvbGxpbmcgPSB0cnVlO1xuICAgICAgICB0aGlzLmRyYWdTdGFydFkgPSBwb2ludGVyLnk7XG4gICAgICAgIHRoaXMuZHJhZ1N0YXJ0U2Nyb2xsWSA9IHRoaXMuc2Nyb2xsWTtcbiAgICAgICAgdGhpcy5kcmFnTW92ZWQgPSBmYWxzZTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGNvbnN0IGNsb3NlVyA9IHBvcnRyYWl0ID8gODYgOiAxMDY7XG4gICAgdGhpcy5jbG9zZUJ0bi5jb250YWluZXIuc2V0UG9zaXRpb24oYm9va1ggKyBib29rVyAtIDI4IC0gY2xvc2VXIC8gMiwgYm9va1kgKyAxNCArIChoZWFkZXJIIC0gOCkgLyAyKTtcblxuICAgIGlmIChwb3J0cmFpdCkge1xuICAgICAgdGhpcy50aXRsZVRleHRcbiAgICAgICAgLnNldFBvc2l0aW9uKGJvb2tYICsgMjgsIGJvb2tZICsgMzQpXG4gICAgICAgIC5zZXRGb250U2l6ZSgnMjBweCcpO1xuICAgICAgdGhpcy5zdWJ0aXRsZVRleHRcbiAgICAgICAgLnNldFBvc2l0aW9uKGJvb2tYICsgMjgsIGJvb2tZICsgNTYpXG4gICAgICAgIC5zZXRGb250U2l6ZSgnMTFweCcpXG4gICAgICAgIC5zZXRUZXh0KCdUYXAgdW5sb2NrZWQgUG9sYXJvaWRzIHRvIHpvb20hJyk7XG5cbiAgICAgIGNvbnN0IHBpbGxXID0gTWF0aC5taW4oMTU2LCBib29rVyAtIDU2KTtcbiAgICAgIGNvbnN0IHBpbGxYID0gYm9va1ggKyAyODtcbiAgICAgIGNvbnN0IHBpbGxZID0gYm9va1kgKyA2NztcbiAgICAgIHRoaXMuY291bnRQaWxsQmcuY2xlYXIoKTtcbiAgICAgIGRyYXdSb3VuZGVkQm94KHRoaXMuY291bnRQaWxsQmcsIHBpbGxYLCBwaWxsWSwgcGlsbFcsIDIyLCAxMSwgMHhmZWYzYzcsIDEsIDB4ZmJiZjI0LCAyKTtcbiAgICAgIHRoaXMuY291bnRUZXh0XG4gICAgICAgIC5zZXRQb3NpdGlvbihwaWxsWCArIHBpbGxXIC8gMiwgcGlsbFkgKyAxMSlcbiAgICAgICAgLnNldEZvbnRTaXplKCcxMnB4Jyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudGl0bGVUZXh0XG4gICAgICAgIC5zZXRQb3NpdGlvbihib29rWCArIDMyLCBib29rWSArIDM2KVxuICAgICAgICAuc2V0Rm9udFNpemUoY29tcGFjdCA/ICcyMnB4JyA6ICcyN3B4Jyk7XG4gICAgICB0aGlzLnN1YnRpdGxlVGV4dFxuICAgICAgICAuc2V0UG9zaXRpb24oYm9va1ggKyAzMiwgYm9va1kgKyA1OClcbiAgICAgICAgLnNldEZvbnRTaXplKCcxM3B4JylcbiAgICAgICAgLnNldFRleHQoJ0NvbGxlY3QgYWxsIDEwIGd1YXJkaWFuIG1lbW9yaWVzIFx1MjAyMiBUYXAgYW55IHVubG9ja2VkIFBvbGFyb2lkIHRvIHpvb20hJyk7XG5cbiAgICAgIGNvbnN0IHBpbGxXID0gY29tcGFjdCA/IDE1NiA6IDE3ODtcbiAgICAgIGNvbnN0IHBpbGxDZW50ZXJYID0gYm9va1ggKyBib29rVyAtIDMyIC0gY2xvc2VXIC0gMTYgLSBwaWxsVyAvIDI7XG4gICAgICBjb25zdCBwaWxsQ2VudGVyWSA9IGJvb2tZICsgMTQgKyAoaGVhZGVySCAtIDgpIC8gMjtcbiAgICAgIHRoaXMuY291bnRQaWxsQmcuY2xlYXIoKTtcbiAgICAgIGRyYXdSb3VuZGVkQm94KFxuICAgICAgICB0aGlzLmNvdW50UGlsbEJnLFxuICAgICAgICBwaWxsQ2VudGVyWCAtIHBpbGxXIC8gMixcbiAgICAgICAgcGlsbENlbnRlclkgLSAxOCxcbiAgICAgICAgcGlsbFcsXG4gICAgICAgIDM2LFxuICAgICAgICAxOCxcbiAgICAgICAgMHhmZWYzYzcsXG4gICAgICAgIDEsXG4gICAgICAgIDB4ZmJiZjI0LFxuICAgICAgICAyLjVcbiAgICAgICk7XG4gICAgICB0aGlzLmNvdW50VGV4dFxuICAgICAgICAuc2V0UG9zaXRpb24ocGlsbENlbnRlclgsIHBpbGxDZW50ZXJZKVxuICAgICAgICAuc2V0Rm9udFNpemUoY29tcGFjdCA/ICcxNHB4JyA6ICcxNnB4Jyk7XG4gICAgfVxuXG4gICAgY29uc3QgcGFkWCA9IHBvcnRyYWl0ID8gMTggOiAyMjtcbiAgICBjb25zdCBncmlkVG9wID0gYm9va1kgKyBoZWFkZXJIICsgMTQ7XG4gICAgY29uc3QgZ3JpZFcgPSBib29rVyAtIHBhZFggKiAyO1xuICAgIGNvbnN0IGdyaWRIID0gYm9va0ggLSBoZWFkZXJIIC0gMzA7XG4gICAgdGhpcy52aWV3cG9ydFJlY3QgPSB7IHg6IGJvb2tYICsgcGFkWCwgeTogZ3JpZFRvcCwgdzogZ3JpZFcsIGg6IGdyaWRIIH07XG5cbiAgICB0aGlzLm1hc2tHcmFwaGljcy5jbGVhcigpO1xuICAgIHRoaXMubWFza0dyYXBoaWNzLmZpbGxTdHlsZSgweGZmZmZmZiwgMSk7XG4gICAgdGhpcy5tYXNrR3JhcGhpY3MuZmlsbFJlY3QoXG4gICAgICB0aGlzLnZpZXdwb3J0UmVjdC54LFxuICAgICAgdGhpcy52aWV3cG9ydFJlY3QueSxcbiAgICAgIHRoaXMudmlld3BvcnRSZWN0LncsXG4gICAgICB0aGlzLnZpZXdwb3J0UmVjdC5oXG4gICAgKTtcblxuICAgIC8vIFJlYnVpbGQgMTAgUG9sYXJvaWQgY2FyZHMgaW5zaWRlIGdyaWRDb250YWluZXJcbiAgICB0aGlzLmdyaWRDb250YWluZXIucmVtb3ZlQWxsKHRydWUpO1xuXG4gICAgY29uc3QgY29scyA9IHBvcnRyYWl0ID8gMiA6IDU7XG4gICAgY29uc3Qgcm93cyA9IE1hdGguY2VpbChDSVRJRVMubGVuZ3RoIC8gY29scyk7XG4gICAgY29uc3QgZ2FwWCA9IHBvcnRyYWl0ID8gMTIgOiBjb21wYWN0ID8gMTAgOiAxNDtcbiAgICBjb25zdCBnYXBZID0gcG9ydHJhaXQgPyAxNCA6IDE0O1xuICAgIGNvbnN0IHVzYWJsZVcgPSBwb3J0cmFpdCA/IGdyaWRXIC0gMTQgOiBncmlkVztcbiAgICBjb25zdCBjYXJkVyA9IE1hdGguZmxvb3IoKHVzYWJsZVcgLSBnYXBYICogKGNvbHMgLSAxKSkgLyBjb2xzKTtcbiAgICBjb25zdCBjYXJkSCA9IHBvcnRyYWl0XG4gICAgICA/IE1hdGgubWF4KDIxMCwgTWF0aC5yb3VuZChjYXJkVyAqIDEuMjQpKVxuICAgICAgOiBNYXRoLmZsb29yKChncmlkSCAtIGdhcFkgKiAocm93cyAtIDEpKSAvIHJvd3MpO1xuXG4gICAgdGhpcy5jb250ZW50SGVpZ2h0ID0gcm93cyAqIGNhcmRIICsgKHJvd3MgLSAxKSAqIGdhcFkgKyAocG9ydHJhaXQgPyAxMCA6IDApO1xuICAgIHRoaXMubWF4U2Nyb2xsWSA9IE1hdGgubWF4KDAsIHRoaXMuY29udGVudEhlaWdodCAtIHRoaXMudmlld3BvcnRSZWN0LmgpO1xuICAgIHRoaXMuc2Nyb2xsWSA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMuc2Nyb2xsWSwgMCwgdGhpcy5tYXhTY3JvbGxZKTtcbiAgICB0aGlzLmdyaWRDb250YWluZXIuc2V0UG9zaXRpb24odGhpcy52aWV3cG9ydFJlY3QueCwgdGhpcy52aWV3cG9ydFJlY3QueSAtIHRoaXMuc2Nyb2xsWSk7XG4gICAgdGhpcy5kcmF3U2Nyb2xsYmFyKCk7XG5cbiAgICBDSVRJRVMuZm9yRWFjaCgoY2l0eSwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBjb2wgPSBpZHggJSBjb2xzO1xuICAgICAgY29uc3Qgcm93ID0gTWF0aC5mbG9vcihpZHggLyBjb2xzKTtcbiAgICAgIGNvbnN0IGN4ID0gY29sICogKGNhcmRXICsgZ2FwWCkgKyBjYXJkVyAvIDI7XG4gICAgICBjb25zdCBjeSA9IHJvdyAqIChjYXJkSCArIGdhcFkpICsgY2FyZEggLyAyICsgKHBvcnRyYWl0ID8gNCA6IDApO1xuICAgICAgY29uc3QgaXNVbmxvY2tlZCA9IGdhbWVTdG9yZS5zYXZlLnVubG9ja2VkUGhvdG9zLmluY2x1ZGVzKGNpdHkuaWQpO1xuICAgICAgY29uc3QgdGlsdCA9IDA7XG5cbiAgICAgIGNvbnN0IGNhcmQgPSB0aGlzLmNyZWF0ZVBvbGFyb2lkQ2FyZChjaXR5LCBjYXJkVywgY2FyZEgsIGlzVW5sb2NrZWQsIHRpbHQpO1xuICAgICAgY2FyZC5zZXRQb3NpdGlvbihjeCwgY3kpO1xuICAgICAgdGhpcy5ncmlkQ29udGFpbmVyLmFkZChjYXJkKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlUG9sYXJvaWRDYXJkKFxuICAgIGNpdHk6IENpdHlEZWYsXG4gICAgY2FyZFc6IG51bWJlcixcbiAgICBjYXJkSDogbnVtYmVyLFxuICAgIHVubG9ja2VkOiBib29sZWFuLFxuICAgIHRpbHREZWc6IG51bWJlclxuICApOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyIHtcbiAgICBjb25zdCBjYXJkID0gdGhpcy5zY2VuZS5hZGQuY29udGFpbmVyKDAsIDApO1xuICAgIGNhcmQuc2V0QW5nbGUodGlsdERlZyk7XG5cbiAgICBjb25zdCBzaGFkb3cgPSB0aGlzLnNjZW5lLmFkZC5ncmFwaGljcygpO1xuICAgIGRyYXdSb3VuZGVkQm94KHNoYWRvdywgLWNhcmRXIC8gMiArIDIsIC1jYXJkSCAvIDIgKyA1LCBjYXJkVywgY2FyZEgsIDE0LCAweDJiMTI0NSwgMC4xNik7XG5cbiAgICBjb25zdCBwYXBlciA9IHRoaXMuc2NlbmUuYWRkLmdyYXBoaWNzKCk7XG4gICAgZHJhd1JvdW5kZWRCb3goXG4gICAgICBwYXBlcixcbiAgICAgIC1jYXJkVyAvIDIsXG4gICAgICAtY2FyZEggLyAyLFxuICAgICAgY2FyZFcsXG4gICAgICBjYXJkSCxcbiAgICAgIDE0LFxuICAgICAgdW5sb2NrZWQgPyAweGZmZmZmZiA6IDB4ZjhmYWZjLFxuICAgICAgMSxcbiAgICAgIHVubG9ja2VkID8gY2l0eS50aGVtZUNvbG9yIDogMHhjYmQ1ZTEsXG4gICAgICB1bmxvY2tlZCA/IDMgOiAyXG4gICAgKTtcblxuICAgIC8vIEN1dGUgcGFzdGVsIHdhc2hpIHRhcGUgc3RyaXAgb24gdG9wIGNlbnRlclxuICAgIGNvbnN0IHRhcGVXID0gTWF0aC5taW4oNTQsIGNhcmRXICogMC4zNCk7XG4gICAgY29uc3QgdGFwZSA9IHRoaXMuc2NlbmUuYWRkLmdyYXBoaWNzKCk7XG4gICAgZHJhd1JvdW5kZWRCb3goXG4gICAgICB0YXBlLFxuICAgICAgLXRhcGVXIC8gMixcbiAgICAgIC1jYXJkSCAvIDIgLSA1LFxuICAgICAgdGFwZVcsXG4gICAgICAxMixcbiAgICAgIDQsXG4gICAgICB1bmxvY2tlZCA/IGNpdHkudGhlbWVDb2xvciA6IDB4OTRhM2I4LFxuICAgICAgMC43MixcbiAgICAgIDB4ZmZmZmZmLFxuICAgICAgMS41XG4gICAgKTtcblxuICAgIGNvbnN0IGlubmVyUGFkID0gTWF0aC5tYXgoOCwgTWF0aC5yb3VuZChjYXJkVyAqIDAuMDY1KSk7XG4gICAgY29uc3QgcGhvdG9XID0gY2FyZFcgLSBpbm5lclBhZCAqIDI7XG4gICAgY29uc3QgbWF4UGhvdG9IID0gTWF0aC5yb3VuZChjYXJkSCAqIDAuNTQpO1xuICAgIGNvbnN0IHBob3RvSCA9IE1hdGgubWluKG1heFBob3RvSCwgTWF0aC5yb3VuZChwaG90b1cgKiAoNDQ4IC8gNTkyKSkpO1xuICAgIGNvbnN0IHBob3RvWSA9IC1jYXJkSCAvIDIgKyBpbm5lclBhZCArIDYgKyBwaG90b0ggLyAyO1xuXG4gICAgY2FyZC5hZGQoW3NoYWRvdywgcGFwZXIsIHRhcGVdKTtcblxuICAgIGlmICh1bmxvY2tlZCkge1xuICAgICAgY29uc3QgcGhvdG9GcmFtZUJnID0gdGhpcy5zY2VuZS5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGRyYXdSb3VuZGVkQm94KFxuICAgICAgICBwaG90b0ZyYW1lQmcsXG4gICAgICAgIC1waG90b1cgLyAyIC0gMSxcbiAgICAgICAgcGhvdG9ZIC0gcGhvdG9IIC8gMiAtIDEsXG4gICAgICAgIHBob3RvVyArIDIsXG4gICAgICAgIHBob3RvSCArIDIsXG4gICAgICAgIDYsXG4gICAgICAgIDB4ZmRlMmVmLFxuICAgICAgICAxXG4gICAgICApO1xuXG4gICAgICBjb25zdCBwaG90b0ltZyA9IHRoaXMuc2NlbmUuYWRkXG4gICAgICAgIC5pbWFnZSgwLCBwaG90b1ksIGNpdHkucGhvdG9LZXkpXG4gICAgICAgIC5zZXREaXNwbGF5U2l6ZShwaG90b1csIHBob3RvSCk7XG5cbiAgICAgIC8vIFRpbnkgY29ybmVyIHN0YXIgc3RpY2tlclxuICAgICAgY29uc3Qgc3RhckJhZGdlID0gdGhpcy5zY2VuZS5hZGRcbiAgICAgICAgLnRleHQocGhvdG9XIC8gMiAtIDgsIHBob3RvWSAtIHBob3RvSCAvIDIgKyA4LCAnXHUyNjA1Jywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgICAgY29sb3I6ICcjZmJiZjI0JyxcbiAgICAgICAgICBzdHJva2U6ICcjODMxODQzJyxcbiAgICAgICAgICBzdHJva2VUaGlja25lc3M6IDMsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgICAgY29uc3QgY2hpblRvcCA9IHBob3RvWSArIHBob3RvSCAvIDIgKyA2O1xuICAgICAgY29uc3QgY2hpbkJvdHRvbSA9IGNhcmRIIC8gMiAtIDg7XG4gICAgICBjb25zdCBjaGluSCA9IE1hdGgubWF4KDQwLCBjaGluQm90dG9tIC0gY2hpblRvcCk7XG5cbiAgICAgIGNvbnN0IGNpdHlUaXRsZVNpemUgPSBjYXJkVyA8IDE1NSA/IDEyIDogMTQ7XG4gICAgICBjb25zdCBjaXR5VGl0bGUgPSB0aGlzLnNjZW5lLmFkZFxuICAgICAgICAudGV4dCgwLCBjaGluVG9wICsgY2hpbkggKiAwLjIyLCBjaXR5LmNpdHlOYW1lLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiBgJHtjaXR5VGl0bGVTaXplfXB4YCxcbiAgICAgICAgICBjb2xvcjogJyM4MzE4NDMnLFxuICAgICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgICAgICB3b3JkV3JhcDogeyB3aWR0aDogcGhvdG9XIH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgICAgY29uc3QgY2FwdGlvblNpemUgPSBjYXJkVyA8IDE1NSA/IDEwIDogMTE7XG4gICAgICBjb25zdCBjYXB0aW9uID0gdGhpcy5zY2VuZS5hZGRcbiAgICAgICAgLnRleHQoMCwgY2hpblRvcCArIGNoaW5IICogMC42NiwgY2l0eS5zY3JhcGJvb2tDYXB0aW9uLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogYCR7Y2FwdGlvblNpemV9cHhgLFxuICAgICAgICAgIGNvbG9yOiAnIzQ3NTU2OScsXG4gICAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgICAgIHdvcmRXcmFwOiB7IHdpZHRoOiBwaG90b1cgfSxcbiAgICAgICAgICBsaW5lU3BhY2luZzogMixcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDQsIHk6IDQgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldFJlc29sdXRpb24oMilcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgICBjYXJkLmFkZChbcGhvdG9GcmFtZUJnLCBwaG90b0ltZywgc3RhckJhZGdlLCBjaXR5VGl0bGUsIGNhcHRpb25dKTtcbiAgICAgIGNhcmQuc2V0U2l6ZShjYXJkVywgY2FyZEgpO1xuICAgICAgY2FyZC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICAgIGNhcmQub24oJ3BvaW50ZXJvdmVyJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy56b29tT3ZlcmxheSkgcmV0dXJuO1xuICAgICAgICB0aGlzLnNjZW5lLnR3ZWVucy5hZGQoe1xuICAgICAgICAgIHRhcmdldHM6IGNhcmQsXG4gICAgICAgICAgc2NhbGU6IDEuMDUsXG4gICAgICAgICAgYW5nbGU6IDAsXG4gICAgICAgICAgZHVyYXRpb246IDExMCxcbiAgICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgICAgfSk7XG4gICAgICB9KTtcbiAgICAgIGNhcmQub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2NlbmUudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogY2FyZCxcbiAgICAgICAgICBzY2FsZTogMS4wLFxuICAgICAgICAgIGFuZ2xlOiB0aWx0RGVnLFxuICAgICAgICAgIGR1cmF0aW9uOiAxMTAsXG4gICAgICAgICAgZWFzZTogJ1F1YWQuZWFzZU91dCcsXG4gICAgICAgIH0pO1xuICAgICAgfSk7XG4gICAgICBjYXJkLm9uKCdwb2ludGVyZG93bicsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgICBpZiAodGhpcy56b29tT3ZlcmxheSkgcmV0dXJuO1xuICAgICAgICBpZiAodGhpcy5tYXhTY3JvbGxZID4gMCkge1xuICAgICAgICAgIHRoaXMuZHJhZ1Njcm9sbGluZyA9IHRydWU7XG4gICAgICAgICAgdGhpcy5kcmFnU3RhcnRZID0gcG9pbnRlci55O1xuICAgICAgICAgIHRoaXMuZHJhZ1N0YXJ0U2Nyb2xsWSA9IHRoaXMuc2Nyb2xsWTtcbiAgICAgICAgICB0aGlzLmRyYWdNb3ZlZCA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICAgIGNhcmQub24oJ3BvaW50ZXJ1cCcsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuem9vbU92ZXJsYXkgfHwgdGhpcy5kcmFnTW92ZWQpIHJldHVybjtcbiAgICAgICAgc291bmQudW5sb2NrKCk7XG4gICAgICAgIHNvdW5kLnBsYXlDYW1lcmFTbmFwKCk7XG4gICAgICAgIHRoaXMub3Blblpvb21Nb2RhbChjaXR5LmlkKTtcbiAgICAgIH0pO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBMb2NrZWQgUG9sYXJvaWQgc2xvdDogY3V0ZSBzaWxob3VldHRlIHBsYWNlaG9sZGVyICsgY2l0eSBuYW1lICsgdW5sb2NrIGhpbnRcbiAgICAgIGNvbnN0IHBob3RvQmcgPSB0aGlzLnNjZW5lLmFkZC5ncmFwaGljcygpO1xuICAgICAgZHJhd1JvdW5kZWRCb3goXG4gICAgICAgIHBob3RvQmcsXG4gICAgICAgIC1waG90b1cgLyAyLFxuICAgICAgICBwaG90b1kgLSBwaG90b0ggLyAyLFxuICAgICAgICBwaG90b1csXG4gICAgICAgIHBob3RvSCxcbiAgICAgICAgOCxcbiAgICAgICAgMHhlMmU4ZjAsXG4gICAgICAgIDEsXG4gICAgICAgIDB4Y2JkNWUxLFxuICAgICAgICAyXG4gICAgICApO1xuXG4gICAgICAvLyBDdXRlIHNpbGhvdWV0dGUgb2YgRWxsaWUgKyBteXN0ZXJ5IGZyaWVuZFxuICAgICAgY29uc3Qgc2lsU2NhbGUgPSBNYXRoLm1pbihwaG90b0ggLyA2MjAsIHBob3RvVyAvIDQ2MCkgKiAwLjYyO1xuICAgICAgY29uc3QgZWxsaWVTaWwgPSB0aGlzLnNjZW5lLmFkZFxuICAgICAgICAuaW1hZ2UoLXBob3RvVyAqIDAuMTcsIHBob3RvWSArIHBob3RvSCAqIDAuMDIsICdlbGxpZScpXG4gICAgICAgIC5zZXRTY2FsZShzaWxTY2FsZSlcbiAgICAgICAgLnNldFRpbnQoMHg5NGEzYjgpXG4gICAgICAgIC5zZXRUaW50TW9kZShQaGFzZXIuVGludE1vZGVzLkZJTEwpXG4gICAgICAgIC5zZXRBbHBoYSgwLjU1KTtcblxuICAgICAgY29uc3QgbXlzdGVyeUcgPSB0aGlzLnNjZW5lLmFkZC5ncmFwaGljcygpO1xuICAgICAgY29uc3QgbXggPSBwaG90b1cgKiAwLjE3O1xuICAgICAgY29uc3QgbXkgPSBwaG90b1kgKyBwaG90b0ggKiAwLjAyO1xuICAgICAgY29uc3QgbXIgPSBNYXRoLm1pbihwaG90b1csIHBob3RvSCkgKiAwLjE2O1xuICAgICAgbXlzdGVyeUcuZmlsbFN0eWxlKDB4OTRhM2I4LCAwLjU1KTtcbiAgICAgIG15c3RlcnlHLmZpbGxDaXJjbGUobXgsIG15IC0gbXIgKiAwLjM1LCBtciAqIDAuNzIpO1xuICAgICAgbXlzdGVyeUcuZmlsbFJvdW5kZWRSZWN0KG14IC0gbXIgKiAwLjg1LCBteSArIG1yICogMC4yLCBtciAqIDEuNywgbXIgKiAxLjE1LCBtciAqIDAuNTUpO1xuXG4gICAgICAvLyBDdXRlIHBhZGxvY2sgYmFkZ2UgaW4gY2VudGVyXG4gICAgICBjb25zdCBsb2NrQmFkZ2UgPSB0aGlzLnNjZW5lLmFkZC5ncmFwaGljcygpO1xuICAgICAgY29uc3QgbG9ja1IgPSBNYXRoLm1heCgxNCwgTWF0aC5taW4oMjAsIHBob3RvSCAqIDAuMTYpKTtcbiAgICAgIGxvY2tCYWRnZS5maWxsU3R5bGUoMHhmZmZmZmYsIDAuOTIpO1xuICAgICAgbG9ja0JhZGdlLmZpbGxDaXJjbGUoMCwgcGhvdG9ZLCBsb2NrUik7XG4gICAgICBsb2NrQmFkZ2UubGluZVN0eWxlKDIsIDB4OTRhM2I4LCAxKTtcbiAgICAgIGxvY2tCYWRnZS5zdHJva2VDaXJjbGUoMCwgcGhvdG9ZLCBsb2NrUik7XG4gICAgICAvLyBTaGFja2xlICsgbG9jayBib2R5XG4gICAgICBsb2NrQmFkZ2UubGluZVN0eWxlKDIuNSwgMHg2NDc0OGIsIDEpO1xuICAgICAgbG9ja0JhZGdlLnN0cm9rZUNpcmNsZSgwLCBwaG90b1kgLSBsb2NrUiAqIDAuMjUsIGxvY2tSICogMC4zMik7XG4gICAgICBsb2NrQmFkZ2UuZmlsbFN0eWxlKDB4NjQ3NDhiLCAxKTtcbiAgICAgIGxvY2tCYWRnZS5maWxsUm91bmRlZFJlY3QoLWxvY2tSICogMC40MiwgcGhvdG9ZIC0gbG9ja1IgKiAwLjEyLCBsb2NrUiAqIDAuODQsIGxvY2tSICogMC42OCwgMyk7XG5cbiAgICAgIGNvbnN0IGNoaW5Ub3AgPSBwaG90b1kgKyBwaG90b0ggLyAyICsgNjtcbiAgICAgIGNvbnN0IGNoaW5Cb3R0b20gPSBjYXJkSCAvIDIgLSA4O1xuICAgICAgY29uc3QgY2hpbkggPSBNYXRoLm1heCg0MCwgY2hpbkJvdHRvbSAtIGNoaW5Ub3ApO1xuXG4gICAgICBjb25zdCBjaXR5VGl0bGVTaXplID0gY2FyZFcgPCAxNTUgPyAxMiA6IDE0O1xuICAgICAgY29uc3QgY2l0eVRpdGxlID0gdGhpcy5zY2VuZS5hZGRcbiAgICAgICAgLnRleHQoMCwgY2hpblRvcCArIGNoaW5IICogMC4yMiwgY2l0eS5jaXR5TmFtZSwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIFZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogYCR7Y2l0eVRpdGxlU2l6ZX1weGAsXG4gICAgICAgICAgY29sb3I6ICcjNjQ3NDhiJyxcbiAgICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgICAgd29yZFdyYXA6IHsgd2lkdGg6IHBob3RvVyB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAgIGNvbnN0IGhpbnRTaXplID0gY2FyZFcgPCAxNTUgPyAxMCA6IDExO1xuICAgICAgY29uc3QgaGludFR4dCA9IHRoaXMuc2NlbmUuYWRkXG4gICAgICAgIC50ZXh0KDAsIGNoaW5Ub3AgKyBjaGluSCAqIDAuNjYsIGBDb21wbGV0ZSAke2NpdHkuY2l0eU5hbWV9IHRvIHVubG9jayFgLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogYCR7aGludFNpemV9cHhgLFxuICAgICAgICAgIGNvbG9yOiAnIzY0NzQ4YicsXG4gICAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgICAgIHdvcmRXcmFwOiB7IHdpZHRoOiBwaG90b1cgfSxcbiAgICAgICAgICBsaW5lU3BhY2luZzogMSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgICBjYXJkLmFkZChbcGhvdG9CZywgZWxsaWVTaWwsIG15c3RlcnlHLCBsb2NrQmFkZ2UsIGNpdHlUaXRsZSwgaGludFR4dF0pO1xuICAgIH1cblxuICAgIHJldHVybiBjYXJkO1xuICB9XG5cbiAgcHJpdmF0ZSBvcGVuWm9vbU1vZGFsKGNpdHlJZDogQ2l0eUlkLCBpbnN0YW50ID0gZmFsc2UpOiB2b2lkIHtcbiAgICBjb25zdCBjaXR5ID0gZ2V0Q2l0eUJ5SWQoY2l0eUlkKTtcbiAgICBpZiAoIWNpdHkpIHJldHVybjtcbiAgICB0aGlzLnpvb21lZENpdHlJZCA9IGNpdHlJZDtcblxuICAgIGlmICh0aGlzLnpvb21PdmVybGF5KSB7XG4gICAgICB0aGlzLnpvb21PdmVybGF5LmRlc3Ryb3koKTtcbiAgICB9XG5cbiAgICBjb25zdCB7IHdpZHRoLCBoZWlnaHQgfSA9IHRoaXMuc2NlbmUuc2NhbGU7XG4gICAgY29uc3Qgb3ZlcmxheSA9IHRoaXMuc2NlbmUuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCg5NSk7XG4gICAgdGhpcy56b29tT3ZlcmxheSA9IG92ZXJsYXk7XG5cbiAgICBjb25zdCBzY3JpbSA9IHRoaXMuc2NlbmUuYWRkLnJlY3RhbmdsZSh3aWR0aCAvIDIsIGhlaWdodCAvIDIsIHdpZHRoLCBoZWlnaHQsIDB4MWUxMDM4LCAwLjcyKTtcbiAgICBzY3JpbS5zZXRJbnRlcmFjdGl2ZSgpO1xuICAgIHNjcmltLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIHNvdW5kLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5jbG9zZVpvb21Nb2RhbCgpO1xuICAgIH0pO1xuXG4gICAgY29uc3QgY2FyZFcgPSBNYXRoLm1pbig0NjAsIHdpZHRoIC0gNTYpO1xuICAgIGNvbnN0IGNhcmRIID0gTWF0aC5taW4oNTQwLCBoZWlnaHQgLSA0MCk7XG4gICAgY29uc3QgY3ggPSB3aWR0aCAvIDI7XG4gICAgY29uc3QgY3kgPSBoZWlnaHQgLyAyO1xuXG4gICAgY29uc3QgcG9sYXJvaWQgPSB0aGlzLnNjZW5lLmFkZC5jb250YWluZXIoY3gsIGN5KTtcbiAgICBwb2xhcm9pZC5zZXRBbmdsZSgwKTtcblxuICAgIGNvbnN0IHNoYWRvdyA9IHRoaXMuc2NlbmUuYWRkLmdyYXBoaWNzKCk7XG4gICAgZHJhd1JvdW5kZWRCb3goc2hhZG93LCAtY2FyZFcgLyAyICsgNCwgLWNhcmRIIC8gMiArIDEwLCBjYXJkVywgY2FyZEgsIDIwLCAweDFlMTAzOCwgMC40Mik7XG5cbiAgICBjb25zdCBwYXBlciA9IHRoaXMuc2NlbmUuYWRkLmdyYXBoaWNzKCk7XG4gICAgZHJhd1JvdW5kZWRCb3gocGFwZXIsIC1jYXJkVyAvIDIsIC1jYXJkSCAvIDIsIGNhcmRXLCBjYXJkSCwgMjAsIDB4ZmZmZmZmLCAxLCBjaXR5LnRoZW1lQ29sb3IsIDQpO1xuXG4gICAgLy8gQmxvY2sgY2xpY2tzIHRocm91Z2ggUG9sYXJvaWQgY2FyZCBvbnRvIHNjcmltXG4gICAgcGFwZXIuc2V0SW50ZXJhY3RpdmUoXG4gICAgICBuZXcgUGhhc2VyLkdlb20uUmVjdGFuZ2xlKC1jYXJkVyAvIDIsIC1jYXJkSCAvIDIsIGNhcmRXLCBjYXJkSCksXG4gICAgICBQaGFzZXIuR2VvbS5SZWN0YW5nbGUuQ29udGFpbnNcbiAgICApO1xuXG4gICAgLy8gV2FzaGkgdGFwZSBvbiB0b3BcbiAgICBjb25zdCB0YXBlID0gdGhpcy5zY2VuZS5hZGQuZ3JhcGhpY3MoKTtcbiAgICBkcmF3Um91bmRlZEJveCh0YXBlLCAtNTYsIC1jYXJkSCAvIDIgLSA5LCAxMTIsIDIwLCA2LCBjaXR5LnRoZW1lQ29sb3IsIDAuOCwgMHhmZmZmZmYsIDIpO1xuXG4gICAgY29uc3QgcGFkID0gTWF0aC5tYXgoMTYsIE1hdGgucm91bmQoY2FyZFcgKiAwLjA1NSkpO1xuICAgIGNvbnN0IHBob3RvVyA9IGNhcmRXIC0gcGFkICogMjtcbiAgICBjb25zdCBwaG90b0ggPSBNYXRoLm1pbihNYXRoLnJvdW5kKGNhcmRIICogMC41NiksIE1hdGgucm91bmQocGhvdG9XICogKDQ0OCAvIDU5MikpKTtcbiAgICBjb25zdCBwaG90b1kgPSAtY2FyZEggLyAyICsgcGFkICsgMTAgKyBwaG90b0ggLyAyO1xuXG4gICAgY29uc3QgcGhvdG9CZyA9IHRoaXMuc2NlbmUuYWRkLmdyYXBoaWNzKCk7XG4gICAgZHJhd1JvdW5kZWRCb3gocGhvdG9CZywgLXBob3RvVyAvIDIgLSAyLCBwaG90b1kgLSBwaG90b0ggLyAyIC0gMiwgcGhvdG9XICsgNCwgcGhvdG9IICsgNCwgOCwgMHhmZGUyZWYsIDEpO1xuXG4gICAgY29uc3QgcGhvdG9JbWcgPSB0aGlzLnNjZW5lLmFkZFxuICAgICAgLmltYWdlKDAsIHBob3RvWSwgY2l0eS5waG90b0tleSlcbiAgICAgIC5zZXREaXNwbGF5U2l6ZShwaG90b1csIHBob3RvSCk7XG5cbiAgICBjb25zdCB0ZXh0VG9wID0gcGhvdG9ZICsgcGhvdG9IIC8gMiArIDE2O1xuXG4gICAgY29uc3QgaGVhZGluZyA9IHRoaXMuc2NlbmUuYWRkXG4gICAgICAudGV4dCgwLCB0ZXh0VG9wLCBgJHtjaXR5LmNpdHlOYW1lfSBcdTIwMjIgJHtjaXR5LnJlZ2lvbk5hbWV9YCwge1xuICAgICAgICBmb250RmFtaWx5OiAnTGlsaXRhT25lLCBWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiBgJHtNYXRoLm1pbigyMiwgTWF0aC5tYXgoMTcsIE1hdGgucm91bmQoY2FyZFcgKiAwLjA0OCkpKX1weGAsXG4gICAgICAgIGNvbG9yOiAnIzlkMTc0ZCcsXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgICAgd29yZFdyYXA6IHsgd2lkdGg6IHBob3RvVyB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwKTtcblxuICAgIGNvbnN0IGd1YXJkaWFuTGluZSA9IHRoaXMuc2NlbmUuYWRkXG4gICAgICAudGV4dCgwLCB0ZXh0VG9wICsgMjgsIGBXaXRoICR7Y2l0eS5ndWFyZGlhbk5hbWV9IFx1MjAxNCAke2NpdHkuZ3VhcmRpYW5UaXRsZX1gLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiBgJHtNYXRoLm1pbigxMywgTWF0aC5tYXgoMTEsIE1hdGgucm91bmQoY2FyZFcgKiAwLjAzKSkpfXB4YCxcbiAgICAgICAgY29sb3I6ICcjMGY3NjZlJyxcbiAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgICB3b3JkV3JhcDogeyB3aWR0aDogcGhvdG9XIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDApO1xuXG4gICAgY29uc3QgbWVtb3J5ID0gdGhpcy5zY2VuZS5hZGRcbiAgICAgIC50ZXh0KDAsIHRleHRUb3AgKyA1MiwgYFwiJHtjaXR5LnNjcmFwYm9va01lbW9yeX1cImAsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6IGAke01hdGgubWluKDE1LCBNYXRoLm1heCgxMiwgTWF0aC5yb3VuZChjYXJkVyAqIDAuMDMzKSkpfXB4YCxcbiAgICAgICAgY29sb3I6ICcjMzM0MTU1JyxcbiAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgICB3b3JkV3JhcDogeyB3aWR0aDogcGhvdG9XIC0gOCB9LFxuICAgICAgICBsaW5lU3BhY2luZzogNCxcbiAgICAgICAgcGFkZGluZzogeyB4OiA0LCB5OiA0IH0sXG4gICAgICB9KVxuICAgICAgLnNldFJlc29sdXRpb24oMilcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwKTtcblxuICAgIGNvbnN0IGJhY2tBbGJ1bUJ0biA9IGNyZWF0ZUthd2FpaUJ1dHRvbihcbiAgICAgIHRoaXMuc2NlbmUsXG4gICAgICAwLFxuICAgICAgY2FyZEggLyAyIC0gMzAsXG4gICAgICAxNzYsXG4gICAgICAzOCxcbiAgICAgICdCYWNrIHRvIEFsYnVtJyxcbiAgICAgIDB4ZWM0ODk5LFxuICAgICAgMHhmZmZmZmYsXG4gICAgICAnI2ZmZmZmZicsXG4gICAgICAoKSA9PiB0aGlzLmNsb3NlWm9vbU1vZGFsKCksXG4gICAgICAxNVxuICAgICk7XG5cbiAgICBwb2xhcm9pZC5hZGQoW1xuICAgICAgc2hhZG93LFxuICAgICAgcGFwZXIsXG4gICAgICB0YXBlLFxuICAgICAgcGhvdG9CZyxcbiAgICAgIHBob3RvSW1nLFxuICAgICAgaGVhZGluZyxcbiAgICAgIGd1YXJkaWFuTGluZSxcbiAgICAgIG1lbW9yeSxcbiAgICAgIGJhY2tBbGJ1bUJ0bi5jb250YWluZXIsXG4gICAgXSk7XG5cbiAgICBvdmVybGF5LmFkZChbc2NyaW0sIHBvbGFyb2lkXSk7XG5cbiAgICAvLyBQcmV2IC8gTmV4dCBhcnJvd3MgaWYgbW9yZSB0aGFuIDEgdW5sb2NrZWQgcGhvdG9cbiAgICBjb25zdCB1bmxvY2tlZExpc3QgPSBDSVRJRVMubWFwKChjKSA9PiBjLmlkKS5maWx0ZXIoKGlkKSA9PlxuICAgICAgZ2FtZVN0b3JlLnNhdmUudW5sb2NrZWRQaG90b3MuaW5jbHVkZXMoaWQpXG4gICAgKTtcbiAgICBpZiAodW5sb2NrZWRMaXN0Lmxlbmd0aCA+IDEgJiYgd2lkdGggPj0gNTQwKSB7XG4gICAgICBjb25zdCBpZHggPSB1bmxvY2tlZExpc3QuaW5kZXhPZihjaXR5SWQpO1xuICAgICAgY29uc3QgcHJldklkID0gdW5sb2NrZWRMaXN0WyhpZHggLSAxICsgdW5sb2NrZWRMaXN0Lmxlbmd0aCkgJSB1bmxvY2tlZExpc3QubGVuZ3RoXTtcbiAgICAgIGNvbnN0IG5leHRJZCA9IHVubG9ja2VkTGlzdFsoaWR4ICsgMSkgJSB1bmxvY2tlZExpc3QubGVuZ3RoXTtcblxuICAgICAgY29uc3QgcHJldkJ0biA9IGNyZWF0ZUthd2FpaUJ1dHRvbihcbiAgICAgICAgdGhpcy5zY2VuZSxcbiAgICAgICAgTWF0aC5tYXgoMjgsIGN4IC0gY2FyZFcgLyAyIC0gMzQpLFxuICAgICAgICBjeSxcbiAgICAgICAgNDQsXG4gICAgICAgIDQ0LFxuICAgICAgICAnXHUyMDM5JyxcbiAgICAgICAgMHgxNGI4YTYsXG4gICAgICAgIDB4ZmZmZmZmLFxuICAgICAgICAnI2ZmZmZmZicsXG4gICAgICAgICgpID0+IHtcbiAgICAgICAgICBzb3VuZC5wbGF5Q2FtZXJhU25hcCgpO1xuICAgICAgICAgIHRoaXMub3Blblpvb21Nb2RhbChwcmV2SWQpO1xuICAgICAgICB9LFxuICAgICAgICAyNFxuICAgICAgKTtcbiAgICAgIGNvbnN0IG5leHRCdG4gPSBjcmVhdGVLYXdhaWlCdXR0b24oXG4gICAgICAgIHRoaXMuc2NlbmUsXG4gICAgICAgIE1hdGgubWluKHdpZHRoIC0gMjgsIGN4ICsgY2FyZFcgLyAyICsgMzQpLFxuICAgICAgICBjeSxcbiAgICAgICAgNDQsXG4gICAgICAgIDQ0LFxuICAgICAgICAnXHUyMDNBJyxcbiAgICAgICAgMHgxNGI4YTYsXG4gICAgICAgIDB4ZmZmZmZmLFxuICAgICAgICAnI2ZmZmZmZicsXG4gICAgICAgICgpID0+IHtcbiAgICAgICAgICBzb3VuZC5wbGF5Q2FtZXJhU25hcCgpO1xuICAgICAgICAgIHRoaXMub3Blblpvb21Nb2RhbChuZXh0SWQpO1xuICAgICAgICB9LFxuICAgICAgICAyNFxuICAgICAgKTtcbiAgICAgIG92ZXJsYXkuYWRkKFtwcmV2QnRuLmNvbnRhaW5lciwgbmV4dEJ0bi5jb250YWluZXJdKTtcbiAgICB9XG5cbiAgICBpZiAoIWluc3RhbnQpIHtcbiAgICAgIHBvbGFyb2lkLnNldFNjYWxlKDAuNzUpO1xuICAgICAgdGhpcy5zY2VuZS50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogcG9sYXJvaWQsXG4gICAgICAgIHNjYWxlOiAxLFxuICAgICAgICBkdXJhdGlvbjogMjEwLFxuICAgICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY2xvc2Vab29tTW9kYWwoKTogdm9pZCB7XG4gICAgdGhpcy56b29tZWRDaXR5SWQgPSBudWxsO1xuICAgIGlmICh0aGlzLnpvb21PdmVybGF5KSB7XG4gICAgICB0aGlzLnpvb21PdmVybGF5LmRlc3Ryb3koKTtcbiAgICAgIHRoaXMuem9vbU92ZXJsYXkgPSB1bmRlZmluZWQ7XG4gICAgfVxuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QixNQUFBQSxpQkFBbUI7OztBQ0VaLE1BQU0saUJBQWlCO0FBQUEsSUFDNUIsSUFBSTtBQUFBLElBQ0osTUFBTTtBQUFBLElBQ04sSUFBSTtBQUFBLElBQ0osSUFBSTtBQUFBLEVBQ047QUFFTyxNQUFNLGtCQUFrQjtBQUFBLElBQzdCLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLFlBQVk7QUFBQSxJQUNaLElBQUk7QUFBQSxJQUNKLElBQUk7QUFBQSxFQUNOO0FBRU8sTUFBTSxTQUFvQjtBQUFBLElBQy9CO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixVQUFVO0FBQUEsTUFDVixZQUFZO0FBQUEsTUFDWixjQUFjO0FBQUEsTUFDZCxlQUFlO0FBQUEsTUFDZixvQkFBb0I7QUFBQSxNQUNwQixVQUNFO0FBQUEsTUFDRixZQUFZO0FBQUEsTUFDWixXQUFXO0FBQUEsTUFDWCxPQUFPO0FBQUEsTUFDUCxPQUFPO0FBQUEsTUFDUCxRQUFRO0FBQUEsTUFDUixRQUFRO0FBQUEsTUFDUixPQUFPO0FBQUEsTUFDUCxRQUFRO0FBQUEsTUFDUixhQUFhO0FBQUEsTUFDYixjQUFjO0FBQUEsTUFDZCxjQUFjO0FBQUEsTUFDZCxTQUFTO0FBQUEsTUFDVCxlQUFlO0FBQUEsTUFDZixnQkFBZ0I7QUFBQSxNQUNoQixjQUFjO0FBQUEsTUFDZCxlQUFlO0FBQUEsTUFDZixvQkFBb0I7QUFBQSxNQUNwQixVQUFVO0FBQUEsTUFDVixXQUFXO0FBQUEsTUFDWCxrQkFBa0I7QUFBQSxNQUNsQixpQkFBaUI7QUFBQSxNQUNqQixpQkFBaUI7QUFBQSxNQUNqQixPQUFPO0FBQUEsUUFDTCxFQUFFLE9BQU8sR0FBRyxNQUFNLGVBQWUsSUFBSSxPQUFPLElBQUksT0FBTyxPQUFPLE9BQU8sT0FBTyxLQUFLLE1BQU0sVUFBVSxPQUFPLEtBQUssWUFBWSxLQUFLO0FBQUEsUUFDOUgsRUFBRSxPQUFPLEdBQUcsTUFBTSxhQUFhLElBQUksT0FBTyxJQUFJLE9BQU8sT0FBTyxPQUFPLE9BQU8sR0FBRyxNQUFNLFVBQVUsT0FBTyxJQUFJO0FBQUEsUUFDeEcsRUFBRSxPQUFPLEdBQUcsTUFBTSxjQUFjLElBQUksT0FBTyxJQUFJLE9BQU8sT0FBTyxPQUFPLE9BQU8sS0FBSyxNQUFNLFVBQVUsT0FBTyxJQUFJO0FBQUEsUUFDM0csRUFBRSxPQUFPLEdBQUcsTUFBTSxhQUFhLElBQUksT0FBTyxJQUFJLE9BQU8sT0FBTyxPQUFPLE9BQU8sSUFBSSxNQUFNLFVBQVUsT0FBTyxLQUFLLFlBQVksS0FBSztBQUFBLFFBQzNILEVBQUUsT0FBTyxHQUFHLE1BQU0sZUFBZSxJQUFJLE9BQU8sSUFBSSxPQUFPLE9BQU8sT0FBTyxPQUFPLElBQUksTUFBTSxVQUFVLE9BQU8sS0FBSztBQUFBLE1BQzlHO0FBQUEsTUFDQSxPQUFPO0FBQUEsUUFDTCxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxLQUFNLElBQUksTUFBTSxPQUFPLEVBQUk7QUFBQSxRQUMzQyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sR0FBSyxPQUFPLEtBQUs7QUFBQSxRQUN4RCxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUN6RCxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sSUFBSTtBQUFBLFFBQzNDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsTUFDOUM7QUFBQSxNQUNBLFVBQVU7QUFBQSxRQUNSLEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLEtBQUs7QUFBQSxRQUM1RSxFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxLQUFNLElBQUksSUFBSyxDQUFDLEdBQUcsT0FBTyxPQUFPLE9BQU8sS0FBSztBQUFBLFFBQzFJLEVBQUUsT0FBTyxHQUFHLFVBQVUsUUFBUSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDdkYsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLElBQUssQ0FBQyxHQUFHLE9BQU8sT0FBTyxPQUFPLEtBQUs7QUFBQSxRQUMxSSxFQUFFLE9BQU8sR0FBRyxVQUFVLFFBQVEsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxLQUFLO0FBQUEsUUFDMUUsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sT0FBTyxPQUFPLEtBQUs7QUFBQSxRQUNsSCxFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQ2pILEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLEtBQUssT0FBTyxLQUFLO0FBQUEsUUFDeEYsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksS0FBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sT0FBTyxPQUFPLEtBQUs7QUFBQSxNQUNwSDtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixVQUFVO0FBQUEsTUFDVixZQUFZO0FBQUEsTUFDWixjQUFjO0FBQUEsTUFDZCxlQUFlO0FBQUEsTUFDZixvQkFBb0I7QUFBQSxNQUNwQixVQUNFO0FBQUEsTUFDRixZQUFZO0FBQUEsTUFDWixXQUFXO0FBQUEsTUFDWCxPQUFPO0FBQUEsTUFDUCxPQUFPO0FBQUEsTUFDUCxRQUFRO0FBQUEsTUFDUixRQUFRO0FBQUEsTUFDUixPQUFPO0FBQUEsTUFDUCxRQUFRO0FBQUEsTUFDUixhQUFhO0FBQUEsTUFDYixjQUFjO0FBQUEsTUFDZCxjQUFjO0FBQUEsTUFDZCxTQUFTO0FBQUEsTUFDVCxlQUFlO0FBQUEsTUFDZixnQkFBZ0I7QUFBQSxNQUNoQixjQUFjO0FBQUEsTUFDZCxlQUFlO0FBQUEsTUFDZixvQkFBb0I7QUFBQSxNQUNwQixVQUFVO0FBQUEsTUFDVixXQUFXO0FBQUEsTUFDWCxrQkFBa0I7QUFBQSxNQUNsQixpQkFBaUI7QUFBQSxNQUNqQixpQkFBaUI7QUFBQSxNQUNqQixPQUFPO0FBQUEsUUFDTCxFQUFFLE9BQU8sR0FBRyxNQUFNLGFBQWEsSUFBSSxPQUFPLElBQUksT0FBTyxPQUFPLE9BQU8sT0FBTyxLQUFLLE1BQU0sVUFBVSxPQUFPLEtBQUssWUFBWSxLQUFLO0FBQUEsUUFDNUgsRUFBRSxPQUFPLEdBQUcsTUFBTSxnQkFBZ0IsSUFBSSxPQUFPLElBQUksT0FBTyxPQUFPLE9BQU8sT0FBTyxJQUFJLE1BQU0sVUFBVSxPQUFPLEtBQUs7QUFBQSxRQUM3RyxFQUFFLE9BQU8sR0FBRyxNQUFNLGdCQUFnQixJQUFJLE9BQU8sSUFBSSxPQUFPLE9BQU8sT0FBTyxPQUFPLElBQUksTUFBTSxVQUFVLE9BQU8sSUFBSTtBQUFBLFFBQzVHLEVBQUUsT0FBTyxHQUFHLE1BQU0sWUFBWSxJQUFJLE9BQU8sSUFBSSxPQUFPLE9BQU8sT0FBTyxPQUFPLElBQUksTUFBTSxVQUFVLE9BQU8sSUFBSTtBQUFBLFFBQ3hHLEVBQUUsT0FBTyxHQUFHLE1BQU0sY0FBYyxJQUFJLE9BQU8sSUFBSSxPQUFPLE9BQU8sT0FBTyxPQUFPLElBQUksTUFBTSxVQUFVLE9BQU8sS0FBSyxZQUFZLEtBQUs7QUFBQSxNQUM5SDtBQUFBLE1BQ0EsT0FBTztBQUFBLFFBQ0wsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEVBQUk7QUFBQSxRQUMzQyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUN6RCxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksS0FBTSxJQUFJLE1BQU0sT0FBTyxJQUFJO0FBQUEsUUFDM0MsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDekQsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDekQsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxNQUM5QztBQUFBLE1BQ0EsVUFBVTtBQUFBLFFBQ1IsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sS0FBSztBQUFBLFFBQzVFLEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLEdBQUcsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLEdBQUcsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLE9BQU8sT0FBTyxLQUFLO0FBQUEsUUFDMUksRUFBRSxPQUFPLEdBQUcsVUFBVSxRQUFRLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sS0FBSztBQUFBLFFBQzFFLEVBQUUsT0FBTyxHQUFHLFVBQVUsUUFBUSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDdkYsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sT0FBTyxPQUFPLEtBQUs7QUFBQSxRQUNsSCxFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxPQUFPLE9BQU8sS0FBSztBQUFBLFFBQ2xILEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDekYsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLElBQUssQ0FBQyxHQUFHLE9BQU8sT0FBTyxPQUFPLEtBQUs7QUFBQSxRQUNsSCxFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxPQUFPLE9BQU8sS0FBSztBQUFBLE1BQ3BIO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLFVBQVU7QUFBQSxNQUNWLFlBQVk7QUFBQSxNQUNaLGNBQWM7QUFBQSxNQUNkLGVBQWU7QUFBQSxNQUNmLG9CQUFvQjtBQUFBLE1BQ3BCLFVBQ0U7QUFBQSxNQUNGLFlBQVk7QUFBQSxNQUNaLFdBQVc7QUFBQSxNQUNYLE9BQU87QUFBQSxNQUNQLE9BQU87QUFBQSxNQUNQLFFBQVE7QUFBQSxNQUNSLFFBQVE7QUFBQSxNQUNSLE9BQU87QUFBQSxNQUNQLFFBQVE7QUFBQSxNQUNSLGFBQWE7QUFBQSxNQUNiLGNBQWM7QUFBQSxNQUNkLGNBQWM7QUFBQSxNQUNkLFNBQVM7QUFBQSxNQUNULGVBQWU7QUFBQSxNQUNmLGdCQUFnQjtBQUFBLE1BQ2hCLGNBQWM7QUFBQSxNQUNkLGVBQWU7QUFBQSxNQUNmLG9CQUFvQjtBQUFBLE1BQ3BCLFVBQVU7QUFBQSxNQUNWLFdBQVc7QUFBQSxNQUNYLGtCQUFrQjtBQUFBLE1BQ2xCLGlCQUFpQjtBQUFBLE1BQ2pCLGlCQUFpQjtBQUFBLE1BQ2pCLE9BQU87QUFBQSxRQUNMLEVBQUUsT0FBTyxHQUFHLE1BQU0sWUFBWSxJQUFJLE9BQU8sSUFBSSxPQUFPLE9BQU8sT0FBTyxPQUFPLEtBQUssTUFBTSxVQUFVLE9BQU8sS0FBSyxZQUFZLEtBQUs7QUFBQSxRQUMzSCxFQUFFLE9BQU8sR0FBRyxNQUFNLG1CQUFtQixJQUFJLE9BQU8sSUFBSSxPQUFPLE9BQU8sT0FBTyxPQUFPLElBQUksTUFBTSxVQUFVLE9BQU8sSUFBSTtBQUFBLFFBQy9HLEVBQUUsT0FBTyxHQUFHLE1BQU0sa0JBQWtCLElBQUksT0FBTyxJQUFJLE9BQU8sT0FBTyxPQUFPLE9BQU8sS0FBSyxNQUFNLFVBQVUsT0FBTyxLQUFLLFlBQVksS0FBSztBQUFBLFFBQ2pJLEVBQUUsT0FBTyxHQUFHLE1BQU0sWUFBWSxJQUFJLE9BQU8sSUFBSSxPQUFPLE9BQU8sT0FBTyxPQUFPLElBQUksTUFBTSxVQUFVLE9BQU8sSUFBSTtBQUFBLFFBQ3hHLEVBQUUsT0FBTyxHQUFHLE1BQU0sZUFBZSxJQUFJLE9BQU8sSUFBSSxPQUFPLE9BQU8sT0FBTyxPQUFPLEtBQUssTUFBTSxVQUFVLE9BQU8sS0FBSztBQUFBLE1BQy9HO0FBQUEsTUFDQSxPQUFPO0FBQUEsUUFDTCxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQ3pELEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEVBQUk7QUFBQSxRQUMzQyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLE1BQU0sT0FBTyxLQUFLO0FBQUEsTUFDM0Q7QUFBQSxNQUNBLFVBQVU7QUFBQSxRQUNSLEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLEdBQUcsRUFBRSxJQUFJLE1BQU0sSUFBSSxJQUFLLEdBQUcsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLE9BQU8sT0FBTyxLQUFLO0FBQUEsUUFDMUksRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUN6SSxFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxLQUFLO0FBQUEsUUFDNUUsRUFBRSxPQUFPLEdBQUcsVUFBVSxRQUFRLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sS0FBSztBQUFBLFFBQzFFLEVBQUUsT0FBTyxHQUFHLFVBQVUsUUFBUSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDdkYsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUNqSCxFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxPQUFPLE9BQU8sS0FBSztBQUFBLFFBQ2xILEVBQUUsT0FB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QUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sSUFBSTtBQUFBLFFBQzNDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxNQUFNLE9BQU8sS0FBSztBQUFBLE1BQzNEO0FBQUEsTUFDQSxVQUFVO0FBQUEsUUFDUixFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxJQUFJO0FBQUEsUUFDM0UsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sT0FBTyxPQUFPLEtBQUs7QUFBQSxRQUMxSSxFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxPQUFPLE9BQU8sS0FBSztBQUFBLFFBQ2xILEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDekYsRUFBRSxPQUFPLEdBQUcsVUFBVSxRQUFRLE1BQU0sQ0FBQyxFQUFFLElBQUksS0FBTSxJQUFJLElBQUssQ0FBQyxHQUFHLE9BQU8sS0FBSztBQUFBLFFBQzFFLEVBQUUsT0FBTyxHQUFHLFVBQVUsUUFBUSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxJQUFLLENBQUMsR0FBRyxPQUFPLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDdkYsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1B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RSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUN6RCxFQUFFLE9BQU8sR0FBRyxJQUFJLEtBQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLE1BQzlDO0FBQUEsTUFDQSxVQUFVO0FBQUEsUUFDUixFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxLQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxLQUFLO0FBQUEsUUFDNUUsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sT0FBTyxPQUFPLEtBQUs7QUFBQSxRQUMxSSxFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxLQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxPQUFPLE9BQU8sS0FBSztBQUFBLFFBQ2xILEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLEtBQUssT0FBTyxLQUFLO0FBQUEsUUFDeEYsRUFBRSxPQUFPLEdBQUcsVUFBVSxRQUFRLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sS0FBSztBQUFBLFFBQzFFLEVBQUUsT0FBTyxHQUFHLFVBQVUsUUFBUSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDdkYsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFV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R0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxNQUM5QztBQUFBLE1BQ0EsVUFBVTtBQUFBLFFBQ1IsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sT0FBTyxPQUFPLEtBQUs7QUFBQSxRQUMxSSxFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxLQUFLO0FBQUEsUUFDNUUsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksS0FBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sT0FBTyxPQUFPLEtBQUs7QUFBQSxRQUNsSCxFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQ3pGLEVBQUUsT0FBTyxHQUFHLFVBQVUsUUFBUSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLEtBQUs7QUFBQSxRQUMxRSxFQUFFLE9BQU8sR0FBRyxVQUFVLFFBQVEsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQ3ZGLEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJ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RSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsTUFDOUM7QUFBQSxNQUNBLFVBQVU7QUFBQSxRQUNSLEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLEdBQUcsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLEdBQUcsRUFBRSxJQUFJLEtBQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLE9BQU8sT0FBTyxLQUFLO0FBQUEsUUFDMUksRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sT0FBTyxPQUFPLEtBQUs7QUFBQSxRQUMxSSxFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxLQUFLO0FBQUEsUUFDNUUsRUFBRSxPQUFPLEdBQUcsVUFBVSxRQUFRLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sS0FBSztBQUFBLFFBQzFFLEVBQUUsT0FBTyxHQUFHLFVBQVUsUUFBUSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDdkYsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksS0FBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8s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LElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxJQUFJO0FBQUEsUUFDM0MsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLE1BQU0sT0FBTyxLQUFLO0FBQUEsTUFDM0Q7QUFBQSxNQUNBLFVBQVU7QUFBQSxRQUNSLEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLEtBQUs7QUFBQSxRQUM1RSxFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxLQUFNLElBQUksSUFBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxHQUFHLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxPQUFPLE9BQU8sSUFBSTtBQUFBLFFBQ3pJLEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLEdBQUcsRUFBRSxJQUFJLEtBQU0sSUFBSSxLQUFLLEdBQUcsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLE9BQU8sT0FBTyxLQUFLO0FBQUEsUUFDMUksRUFBRSxPQUFPLEdBQUcsVUFBVSxRQUFRLE1BQU0sQ0FBQyxFQUFFLElBQUksS0FBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sS0FBSztBQUFBLFFBQzFFLEVBQUUsT0FBTyxHQUFHLFVBQVUsUUFBUSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDdkYsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUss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TyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDekQsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDekQsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxNQUM5QztBQUFBLE1BQ0EsVUFBVTtBQUFBLFFBQ1IsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssR0FBRyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sT0FBTyxPQUFPLEtBQUs7QUFBQSxRQUMxSSxFQUFFLE9BQU8sR0FBRyxVQUFVLFVBQVUsTUFBTSxDQUFDLEVBQUUsSUFBSSxNQUFNLElBQUksS0FBSyxDQUFDLEdBQUcsT0FBTyxLQUFLO0FBQUEsUUFDNUUsRUFBRSxPQUFPLEdBQUcsVUFBVSxRQUFRLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sS0FBSztBQUFBLFFBQzFFLEVBQUUsT0FBTyxHQUFHLFVBQVUsUUFBUSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDdkYsRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtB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SztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLLE9BQU8sS0FBSztBQUFBLFFBQ3hELEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDNUMsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLE1BQU0sT0FBTyxLQUFLO0FBQUEsUUFDekQsRUFBRSxPQUFPLEdBQUcsSUFBSSxNQUFNLElBQUksTUFBTSxPQUFPLEtBQUs7QUFBQSxRQUM1QyxFQUFFLE9BQU8sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLE9BQU8sS0FBSztBQUFBLFFBQzVDLEVBQUUsT0FBTyxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQUEsTUFDOUM7QUFBQSxNQUNBLFVBQVU7QUFBQSxRQUNSLEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLEdBQUcsRUFBRSxJQUFJLE1BQU0sSUFBSSxJQUFLLEdBQUcsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLE9BQU8sT0FBTyxLQUFLO0FBQUEsUUFDMUksRUFBRSxPQUFPLEdBQUcsVUFBVSxVQUFVLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssQ0FBQyxHQUFHLE9BQU8sS0FBSztBQUFBLFFBQzVFLEVBQUUsT0FBTyxHQUFHLFVBQVUsVUFBVSxNQUFNLENBQUMsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLEdBQUcsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxPQUFPLE9BQU8sT0FBTyxJQUFJO0FBQUEsUUFDakgsRUFBRSxPQUFPLEdBQUcsVUFBVSxRQUFRLE1BQU0sQ0FBQyxFQUFFLElBQUksTUFBTSxJQUFJLElBQUssQ0FBQyxHQUFHLE9BQU8sS0FBSztBQUFBLFFBQzFFLEVBQUUsT0FBTyxHQUFHLFVBQVUsUUFBUSxNQUFNLENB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Q0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFFBQ3RDO0FBQUEsUUFDQSxVQUFVO0FBQUE7QUFBQSxVQUNSLENBQUMsR0FBRyxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsR0FBRyxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUNsQyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFDcEMsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQ3BDLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxRQUN0QztBQUFBLFFBQ0EsV0FBVyxnQkFBZ0IsQ0FBQyxJQUFJLElBQUksSUFBSSxFQUFFLENBQUM7QUFBQSxRQUMzQyxRQUFRLFlBQVksQ0FBQyxDQUFDLElBQUksSUFBSSxFQUFFLEdBQUcsQ0FBQyxJQUFJLElBQUksRUFBRSxHQUFHLENBQUMsSUFBSSxJQUFJLEVBQUUsR0FBRyxDQUFDLElBQUksSUFBSSxFQUFFLENBQUMsQ0FBQztBQUFBLFFBQzVFLFVBQVUsUUFBUSxDQUFDLENBQUMsSUFBSSxJQUFJLElBQUksRUFBRSxHQUFHLENBQUMsSUFBSSxJQUFJLElBQUksRUFBRSxHQUFHLENBQUMsSUFBSSxJQUFJLElBQUksRUFBRSxHQUFHLENBQUMsSUFBSSxJQUFJLElBQUksRUFBRSxDQUFDLENBQUM7QUFBQSxRQUMxRixRQUFRLFNBQVMsQ0FBQyxJQUFJLElBQUksSUFBSSxFQUFFLENBQUM7QUFBQSxRQUNqQyxjQUFjO0FBQUE7QUFBQSxVQUNaLENBQUMsR0FBRyxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsR0FBRyxJQUFJLENBQUM7QUFBQSxVQUNyQixDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFDdkIsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQ3ZCLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxRQUN6QjtBQUFBLFFBQ0EsT0FBTztBQUFBO0FBQUEsVUFDTCxDQUFDLEdBQUcsSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLEdBQUcsSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLEdBQUcsSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFDM0QsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQzlELENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUM5RCxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsUUFDaEU7QUFBQSxRQUNBLFFBQVEsUUFBUSxDQUFDLENBQUMsSUFBSSxFQUFFLEdBQUcsQ0FBQyxJQUFJLEVBQUUsR0FBRyxDQUFDLElBQUksRUFBRSxHQUFHLENBQUMsSUFBSSxFQUFFLENBQUMsQ0FBQztBQUFBLFFBQ3hELFFBQVEsUUFBUSxDQUFDLENBQUMsSUFBSSxJQUFJLElBQUksRUFBRSxHQUFHLENBQUMsSUFBSSxJQUFJLElBQUksRUFBRSxHQUFHLENBQUMsSUFBSSxJQUFJLElBQUksRUFBRSxHQUFHLENBQUMsSUFBSSxJQUFJLElBQUksRUFBRSxDQUFDLENBQUM7QUFBQSxNQUMxRjtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixLQUFLO0FBQUEsTUFDTCxhQUFhO0FBQUEsTUFDYixNQUFNO0FBQUEsTUFDTixVQUFVO0FBQUE7QUFBQSxNQUVWLE9BQU87QUFBQSxRQUNMLGFBQWE7QUFBQSxVQUNYLENBQUMsR0FBRyxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsR0FBRyxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsR0FBRyxJQUFJLENBQUM7QUFBQSxVQUNqQyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFDcEMsQ0FBQyxJQUFJLEtBQUssQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQ3JDLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxRQUN0QztBQUFBLFFBQ0EsVUFBVTtBQUFBLFVBQ1IsQ0FBQyxHQUFHLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxHQUFHLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQ2xDLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUNwQyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksS0FBSyxDQUFDO0FBQUEsVUFDckMsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFFBQ3RDO0FBQUEsUUFDQSxXQUFXO0FBQUEsVUFDVCxDQUFDLEdBQUcsSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLEdBQUcsSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLEdBQUcsSUFBSSxDQUFDO0FBQUEsVUFDakMsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQ3BDLENBQUMsSUFBSSxLQUFLLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUNyQyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsUUFDdEM7QUFBQSxRQUNBLFFBQVEsWUFBWSxDQUFDLENBQUMsSUFBSSxJQUFJLEVBQUUsR0FBRyxDQUFDLElBQUksSUFBSSxFQUFFLEdBQUcsQ0FBQyxLQUFLLElBQUksRUFBRSxHQUFHLENBQUMsSUFBSSxJQUFJLEVBQUUsQ0FBQyxHQUFHLEVBQUU7QUFBQSxRQUNqRixVQUFVLFFBQVEsQ0FBQyxDQUFDLElBQUksSUFBSSxJQUFJLEVBQUUsR0FBRyxDQUFDLElBQUksSUFBSSxJQUFJLEVBQUUsR0FBRyxDQUFDLEtBQUssSUFBSSxJQUFJLEdBQUcsR0FBRyxDQUFDLElBQUksSUFBSSxJQUFJLEVBQUUsQ0FBQyxHQUFHLEVBQUU7QUFBQSxRQUNoRyxRQUFRO0FBQUEsVUFDTixDQUFDLEdBQUcsSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLEdBQUcsSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLEdBQUcsSUFBSSxDQUFDO0FBQUEsVUFDakMsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQ3BDLENBQUMsSUFBSSxLQUFLLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUNyQyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsUUFDdEM7QUFBQSxRQUNBLGNBQWM7QUFBQSxVQUNaLENBQUMsR0FBRyxJQUFJLEVBQUU7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLEVBQUU7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLEVBQUU7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLEVBQUU7QUFBQSxRQUN0RDtBQUFBLFFBQ0EsT0FBTztBQUFBLFVBQ0wsQ0FBQyxHQUFHLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxHQUFHLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxHQUFHLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxHQUFHLElBQUksQ0FBQztBQUFBLFVBQzdDLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUNqRCxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksS0FBSyxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFDbEQsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFFBQ25EO0FBQUEsUUFDQSxRQUFRLFFBQVEsQ0FBQyxDQUFDLElBQUksRUFBRSxHQUFHLENBQUMsSUFBSSxFQUFFLEdBQUcsQ0FBQyxJQUFJLEdBQUcsR0FBRyxDQUFDLElBQUksRUFBRSxDQUFDLEdBQUcsRUFBRTtBQUFBLFFBQzdELFFBQVEsUUFBUSxDQUFDLENBQUMsSUFBSSxJQUFJLEVBQUUsR0FBRyxDQUFDLElBQUksSUFBSSxFQUFFLEdBQUcsQ0FBQyxJQUFJLEtBQUssRUFBRSxHQUFHLENBQUMsSUFBSSxJQUFJLEVBQUUsQ0FBQyxHQUFHLEVBQUU7QUFBQSxNQUMvRTtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixLQUFLO0FBQUEsTUFDTCxhQUFhO0FBQUEsTUFDYixNQUFNO0FBQUEsTUFDTixVQUFVO0FBQUE7QUFBQSxNQUVWLE9BQU87QUFBQSxRQUNMLGFBQWE7QUFBQSxVQUNYLENBQUMsR0FBRyxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsR0FBRyxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsR0FBRyxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsR0FBRyxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUMxRCxDQUFDLElBQUksS0FBSyxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFDckMsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQzlELENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxRQUN0QztBQUFBLFFBQ0EsVUFBVTtBQUFBLFVBQ1IsQ0FBQyxHQUFHLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxHQUFHLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxHQUFHLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLEtBQUssQ0FBQztBQUFBLFVBQy9DLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxLQUFLLENBQUM7QUFBQSxVQUNyQyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFDakQsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFFBQ3RDO0FBQUEsUUFDQSxXQUFXLGdCQUFnQixDQUFDLElBQUksSUFBSSxJQUFJLEVBQUUsQ0FBQztBQUFBLFFBQzNDLFFBQVEsWUFBWSxDQUFDLENBQUMsSUFBSSxJQUFJLEVBQUUsR0FBRyxDQUFDLElBQUksS0FBSyxFQUFFLEdBQUcsQ0FBQyxJQUFJLElBQUksRUFBRSxHQUFHLENBQUMsSUFBSSxJQUFJLEVBQUUsQ0FBQyxDQUFDO0FBQUEsUUFDN0UsVUFBVSxRQUFRLENBQUMsQ0FBQyxJQUFJLElBQUksSUFBSSxFQUFFLEdBQUcsQ0FBQyxJQUFJLEtBQUssSUFBSSxFQUFFLEdBQUcsQ0FBQyxJQUFJLElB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QUFBQSxVQUMzRCxDQUFDLElBQUksS0FBSyxHQUFHLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUN4QyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksS0FBSyxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFDL0QsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFFBQ3RDO0FBQUEsUUFDQSxVQUFVO0FBQUEsVUFDUixDQUFDLEdBQUcsS0FBSyxDQUFDO0FBQUEsVUFBRyxDQUFDLEdBQUcsSUFBSSxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksS0FBSyxDQUFDO0FBQUEsVUFDcEMsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLEtBQUssR0FBRyxDQUFDO0FBQUEsVUFBRyxDQUFDLElBQUksSUFBSSxDQUFDO0FBQUEsVUFDeEMsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLEtBQUssQ0FBQztBQUFBLFVBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLFVBQ3JDLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxRQUN0QztBQUFBLFFBQ0EsV0FBVyxnQkFBZ0IsQ0FBQyxJQUFJLElBQUksSUFBSSxFQUFFLENBQUM7QUFBQSxRQUMzQyxRQUFRLFlBQVksQ0FBQyxDQUFDLElBQUksS0FBSyxFQUFFLEdBQUcsQ0FBQyxJQUFJLEtBQUssR0FBRyxFQUFFLEdBQUcsQ0FBQyxJQUFJLElBQUksR0FBRyxHQUFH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QSx3QkFBd0I7QUFDdEIsWUFBTSxTQUFTLFdBQVcsTUFBTSxVQUFVLElBQUk7QUFDOUMsWUFBTSxVQUFpRixDQUFDO0FBQ3hGLFVBQUksYUFBYTtBQUNqQixZQUFNLE9BQU8sQ0FBQyxNQUF1QyxhQUFxQjtBQUN4RSxtQkFBVyxPQUFPLE1BQU07QUFDdEIsY0FBSSxDQUFDLElBQUs7QUFDVixjQUFJLGVBQWUsZUFBQUEsUUFBTyxZQUFZLFNBQVMsZUFBZSxlQUFBQSxRQUFPLFlBQVksUUFBUTtBQUN2RjtBQUNBLGtCQUFNLFNBQVMsSUFBSSxTQUFTO0FBQzVCLGdCQUFJLENBQUMsVUFBVSxXQUFXLGVBQWUsV0FBVyxhQUFhO0FBQy9ELHNCQUFRLEtBQUssRUFBRSxVQUFVLFFBQVEsT0FBTyxJQUFJLE9BQU8sS0FBSyxDQUFDO0FBQUEsWUFDM0Q7QUFBQSxVQUNGO0FBQ0EsY0FBSSxlQUFlLGVBQUFBLFFBQU8sWUFBWSxhQUFhLE1BQU0sUUFBUSxJQUFJLElBQUksR0FBRztBQUMxRSxpQkFBSyxJQUFJLE1BQU0sUUFBUTtBQUFBLFVBQ3pCO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFDQSxpQkFBVyxLQUFLLFFBQVE7QUFDdEIsYUFBSyxFQUFFLFVBQVUsUUFBUSxDQUFDLEdBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxNQUMxQztBQUNBLGFBQU87QUFBQSxRQUNMLElBQUksUUFBUSxXQUFXO0FBQUEsUUFDdkIsY0FBYyxPQUFPLElBQUksQ0FBQyxNQUFNLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDM0M7QUFBQSxRQUNBO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsWUFBVSxlQUFlOyIsCiAgIm5hbWVzIjogWyJpbXBvcnRfcGhhc2VyIiwgImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIlBoYXNlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJpbXBvcnRfcGhhc2VyIiwgImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIlBoYXNlciIsICJQaGFzZXIiXQp9Cg==
