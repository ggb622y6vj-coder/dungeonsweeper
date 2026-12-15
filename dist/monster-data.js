// Generated from data/monsters.csv by scripts/compile-monsters.py.
const ENEMIES=[
  {
    "id": "slime",
    "name": "スライム",
    "unknown": "不定形",
    "floor": 1,
    "floors": [
      1
    ],
    "level": 1,
    "hp": [
      1,
      6,
      3
    ],
    "ac": 9,
    "hit": 1,
    "attack": [
      1,
      4,
      0
    ],
    "xp": 6.0,
    "groupSize": [
      2,
      3
    ],
    "gold": [
      1,
      4,
      0
    ],
    "race": "不定形",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "◉",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "ameba",
    "partnerRate": 0.4
  },
  {
    "id": "gas",
    "name": "魔物いきれ",
    "unknown": "意思を持つ煙",
    "floor": 2,
    "floors": [
      2,
      3
    ],
    "level": 4,
    "hp": [
      3,
      9,
      0
    ],
    "ac": 7,
    "hit": 3,
    "attack": [
      1,
      5,
      1
    ],
    "xp": 20.0,
    "groupSize": [
      2,
      4
    ],
    "gold": [
      2,
      4,
      0
    ],
    "race": "不定形",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "◉",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "skeleton",
    "name": "骸骨の衛兵",
    "unknown": "動く死体",
    "floor": 1,
    "floors": [
      1
    ],
    "level": 1,
    "hp": [
      2,
      6,
      4
    ],
    "ac": 7,
    "hit": 3,
    "attack": [
      1,
      6,
      1
    ],
    "xp": 12.0,
    "groupSize": [
      1,
      5
    ],
    "gold": [
      2,
      4,
      0
    ],
    "race": "不死",
    "mageResist": 0.0,
    "priestResist": 0.1,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "毒無効",
    "boss": false,
    "icon": "☠",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "goblin",
    "partnerRate": 0.5
  },
  {
    "id": "wolf",
    "name": "ハイウルフ",
    "unknown": "素早い牙",
    "floor": 1,
    "floors": [
      1
    ],
    "level": 2,
    "hp": [
      2,
      5,
      3
    ],
    "ac": 7,
    "hit": 3,
    "attack": [
      1,
      6,
      2
    ],
    "xp": 14.0,
    "groupSize": [
      2,
      3
    ],
    "gold": [
      2,
      4,
      0
    ],
    "race": "獣",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♞",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "spider",
    "partnerRate": 0.5
  },
  {
    "id": "goblin",
    "name": "ゴブリン",
    "unknown": "小鬼",
    "floor": 1,
    "floors": [
      1
    ],
    "level": 1,
    "hp": [
      2,
      6,
      5
    ],
    "ac": 5,
    "hit": 4,
    "attack": [
      1,
      8,
      0
    ],
    "xp": 17.0,
    "groupSize": [
      3,
      4
    ],
    "gold": [
      2,
      3,
      0
    ],
    "race": "人型",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0.4,
    "summon": 0.1,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "goblin",
    "partnerRate": 0.4
  },
  {
    "id": "bat",
    "name": "吸血コウモリ",
    "unknown": "羽ばたく影",
    "floor": 1,
    "floors": [
      1
    ],
    "level": 1,
    "hp": [
      1,
      6,
      2
    ],
    "ac": 8,
    "hit": 2,
    "attack": [
      1,
      4,
      0
    ],
    "xp": 13.0,
    "groupSize": [
      2,
      3
    ],
    "gold": [
      1,
      6,
      0
    ],
    "race": "獣",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♞",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "skeleton",
    "partnerRate": 0.4
  },
  {
    "id": "rat",
    "name": "ミソカネズミ",
    "unknown": "小さな獣",
    "floor": 1,
    "floors": [
      1
    ],
    "level": 1,
    "hp": [
      1,
      6,
      2
    ],
    "ac": 9,
    "hit": 3,
    "attack": [
      1,
      5,
      0
    ],
    "xp": 15.0,
    "groupSize": [
      2,
      4
    ],
    "gold": [
      1,
      6,
      0
    ],
    "race": "獣",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0.2,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♞",
    "summonCap": 5,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "wolf",
    "partnerRate": 0.4
  },
  {
    "id": "spider",
    "name": "髑髏グモ",
    "unknown": "うごめく虫",
    "floor": 1,
    "floors": [
      1,
      2
    ],
    "level": 2,
    "hp": [
      1,
      6,
      2
    ],
    "ac": 8,
    "hit": 2,
    "attack": [
      1,
      6,
      0
    ],
    "xp": 17.0,
    "groupSize": [
      2,
      3
    ],
    "gold": [
      1,
      6,
      0
    ],
    "race": "虫",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "✥",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "scout",
    "name": "盗賊の斥候",
    "unknown": "怪しい人影",
    "floor": 1,
    "floors": [
      1
    ],
    "level": 3,
    "hp": [
      1,
      6,
      2
    ],
    "ac": 8,
    "hit": 2,
    "attack": [
      1,
      6,
      0
    ],
    "xp": 19.0,
    "groupSize": [
      2,
      4
    ],
    "gold": [
      1,
      6,
      0
    ],
    "race": "人型",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0.4,
    "summon": 0,
    "steal": 0.1,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "apprentice",
    "partnerRate": 0.6
  },
  {
    "id": "apprentice",
    "name": "迷宮の詐欺師",
    "unknown": "杖を持つ人影",
    "floor": 1,
    "floors": [
      1
    ],
    "level": 1,
    "hp": [
      1,
      6,
      2
    ],
    "ac": 7,
    "hit": 3,
    "attack": [
      1,
      6,
      0
    ],
    "xp": 21.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      1,
      6,
      0
    ],
    "race": "人型",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "skeleton",
    "partnerRate": 0.4
  },
  {
    "id": "guardian",
    "name": "テアシナガ",
    "unknown": "異形の老人",
    "floor": 1,
    "floors": [
      1
    ],
    "level": 4,
    "hp": [
      4,
      8,
      14
    ],
    "ac": 3,
    "hit": 6,
    "attack": [
      2,
      6,
      2
    ],
    "xp": 100.0,
    "groupSize": [
      1,
      1
    ],
    "gold": [
      4,
      10,
      20
    ],
    "race": "人型",
    "mageResist": 0.3,
    "priestResist": 0.3,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": true,
    "icon": "♛",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "poisonslime",
    "name": "有毒スライム",
    "unknown": "不定形",
    "floor": 2,
    "floors": [
      2
    ],
    "level": 2,
    "hp": [
      2,
      9,
      0
    ],
    "ac": 9,
    "hit": 2,
    "attack": [
      1,
      8,
      0
    ],
    "xp": 15.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      2,
      6,
      0
    ],
    "race": "不定形",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "poison",
        "chance": 0.15
      }
    ],
    "resistance": "なし",
    "boss": false,
    "icon": "◉",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "ameba",
    "partnerRate": 0.6
  },
  {
    "id": "ghostknight",
    "name": "ゴーストナイト",
    "unknown": "動く死体",
    "floor": 2,
    "floors": [
      2
    ],
    "level": 4,
    "hp": [
      2,
      10,
      5
    ],
    "ac": 8,
    "hit": 2,
    "attack": [
      1,
      8,
      1
    ],
    "xp": 22.0,
    "groupSize": [
      3,
      5
    ],
    "gold": [
      2,
      6,
      0
    ],
    "race": "不死",
    "mageResist": 0.0,
    "priestResist": 0.1,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "毒無効",
    "boss": false,
    "icon": "☠",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "ghoul",
    "partnerRate": 1.0
  },
  {
    "id": "firefly",
    "name": "火トンボ",
    "unknown": "巨大な虫",
    "floor": 3,
    "floors": [
      3
    ],
    "level": 4,
    "hp": [
      2,
      6,
      10
    ],
    "ac": 8,
    "hit": 2,
    "attack": [
      1,
      8,
      0
    ],
    "xp": 24.0,
    "groupSize": [
      2,
      3
    ],
    "gold": [
      2,
      6,
      0
    ],
    "race": "虫",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "炎半減",
    "boss": false,
    "icon": "✥",
    "summonCap": 4,
    "breath": {
      "element": "炎",
      "dice": [
        2,
        6,
        0
      ],
      "chance": 0.6
    },
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "orc",
    "name": "オーク戦士",
    "unknown": "鬼",
    "floor": 2,
    "floors": [
      2
    ],
    "level": 3,
    "hp": [
      2,
      6,
      4
    ],
    "ac": 8,
    "hit": 2,
    "attack": [
      1,
      8,
      1
    ],
    "xp": 26.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      2,
      6,
      0
    ],
    "race": "人型",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0.2,
    "summon": 0.1,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "bigspider",
    "name": "武者グモ",
    "unknown": "巨大な虫",
    "floor": 2,
    "floors": [
      2
    ],
    "level": 2,
    "hp": [
      2,
      10,
      0
    ],
    "ac": 7,
    "hit": 3,
    "attack": [
      1,
      8,
      1
    ],
    "xp": 28.0,
    "groupSize": [
      1,
      4
    ],
    "gold": [
      2,
      6,
      0
    ],
    "race": "虫",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0.1,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "✥",
    "summonCap": 5,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "spider",
    "partnerRate": 0.8
  },
  {
    "id": "mage",
    "name": "洞窟の魔術師",
    "unknown": "杖を持つ人影",
    "floor": 2,
    "floors": [
      2
    ],
    "level": 2,
    "hp": [
      2,
      6,
      4
    ],
    "ac": 7,
    "hit": 3,
    "attack": [
      1,
      8,
      1
    ],
    "xp": 30.0,
    "groupSize": [
      2,
      4
    ],
    "gold": [
      2,
      6,
      0
    ],
    "race": "人型",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 1,
    "priestSpellLevel": 0,
    "spell": 0.5,
    "partnerId": "orc",
    "partnerRate": 0.55
  },
  {
    "id": "bandit",
    "name": "バンディット",
    "unknown": "怪しい人影",
    "floor": 2,
    "floors": [
      2
    ],
    "level": 2,
    "hp": [
      2,
      6,
      0
    ],
    "ac": 7,
    "hit": 3,
    "attack": [
      2,
      6,
      0
    ],
    "xp": 32.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      2,
      6,
      0
    ],
    "race": "人型",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0.1,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "poison",
        "chance": 0.15
      }
    ],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "bandit",
    "partnerRate": 0.5
  },
  {
    "id": "ghoul",
    "name": "コープスイーター",
    "unknown": "動く死体",
    "floor": 2,
    "floors": [
      2
    ],
    "level": 3,
    "hp": [
      2,
      6,
      4
    ],
    "ac": 7,
    "hit": 3,
    "attack": [
      2,
      6,
      0
    ],
    "xp": 34.0,
    "groupSize": [
      2,
      3
    ],
    "gold": [
      2,
      6,
      0
    ],
    "race": "不死",
    "mageResist": 0.0,
    "priestResist": 0.1,
    "swings": 1,
    "rear": false,
    "flee": 0.1,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "paralysis",
        "chance": 0.1
      }
    ],
    "resistance": "毒無効",
    "boss": false,
    "icon": "☠",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "ghoul",
    "partnerRate": 0.8
  },
  {
    "id": "stone",
    "name": "石の番人",
    "unknown": "震える石像",
    "floor": 2,
    "floors": [
      2
    ],
    "level": 2,
    "hp": [
      3,
      10,
      5
    ],
    "ac": 6,
    "hit": 4,
    "attack": [
      2,
      7,
      5
    ],
    "xp": 50.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      2,
      6,
      0
    ],
    "race": "構造体",
    "mageResist": 0.5,
    "priestResist": 0.0,
    "swings": 1,
    "rear": true,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "毒無効",
    "boss": false,
    "icon": "◆",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 1,
    "priestSpellLevel": 0,
    "spell": 0.5,
    "partnerId": "stone",
    "partnerRate": 0.8
  },
  {
    "id": "general",
    "name": "ゴヅメヅ",
    "unknown": "双頭の老人",
    "floor": 2,
    "floors": [
      2
    ],
    "level": 6,
    "hp": [
      4,
      14,
      30
    ],
    "ac": 6,
    "hit": 4,
    "attack": [
      3,
      7,
      0
    ],
    "xp": 150.0,
    "groupSize": [
      1,
      1
    ],
    "gold": [
      2,
      15,
      0
    ],
    "race": "悪魔",
    "mageResist": 0.5,
    "priestResist": 0.5,
    "swings": 2,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "paralysis",
        "chance": 0.1
      }
    ],
    "resistance": "なし",
    "boss": true,
    "icon": "♛",
    "summonCap": 4,
    "breath": {
      "element": "炎",
      "dice": [
        2,
        8,
        0
      ],
      "chance": 0.6
    },
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "acidslime",
    "name": "硫化スライム",
    "unknown": "不定形",
    "floor": 3,
    "floors": [
      3
    ],
    "level": 3,
    "hp": [
      3,
      6,
      10
    ],
    "ac": 8,
    "hit": 3,
    "attack": [
      2,
      6,
      2
    ],
    "xp": 30.0,
    "groupSize": [
      1,
      4
    ],
    "gold": [
      3,
      6,
      6
    ],
    "race": "不定形",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "poison",
        "chance": 0.15
      },
      {
        "type": "paralysis",
        "chance": 0.1
      }
    ],
    "resistance": "なし",
    "boss": false,
    "icon": "◉",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "iron",
    "partnerRate": 0.4
  },
  {
    "id": "archer",
    "name": "骸骨の射手",
    "unknown": "動く死体",
    "floor": 3,
    "floors": [
      3,
      4
    ],
    "level": 6,
    "hp": [
      3,
      6,
      6
    ],
    "ac": 7,
    "hit": 3,
    "attack": [
      2,
      6,
      2
    ],
    "xp": 47.0,
    "groupSize": [
      2,
      4
    ],
    "gold": [
      3,
      6,
      6
    ],
    "race": "不死",
    "mageResist": 0.0,
    "priestResist": 0.15,
    "swings": 1,
    "rear": true,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "毒無効",
    "boss": false,
    "icon": "☠",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "archer",
    "partnerRate": 0.5
  },
  {
    "id": "blackwolf",
    "name": "フェンリル狼",
    "unknown": "素早い牙",
    "floor": 3,
    "floors": [
      3
    ],
    "level": 3,
    "hp": [
      3,
      6,
      6
    ],
    "ac": 7,
    "hit": 3,
    "attack": [
      2,
      8,
      2
    ],
    "xp": 49.0,
    "groupSize": [
      1,
      5
    ],
    "gold": [
      3,
      6,
      0
    ],
    "race": "魔獣",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♞",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "rabbit",
    "partnerRate": 0.8
  },
  {
    "id": "shaman",
    "name": "オーク呪術師",
    "unknown": "鬼",
    "floor": 3,
    "floors": [
      3
    ],
    "level": 5,
    "hp": [
      3,
      6,
      10
    ],
    "ac": 7,
    "hit": 3,
    "attack": [
      2,
      6,
      2
    ],
    "xp": 51.0,
    "groupSize": [
      1,
      4
    ],
    "gold": [
      3,
      6,
      6
    ],
    "race": "人型",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0.1,
    "summon": 0.1,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 1,
    "priestSpellLevel": 0,
    "spell": 0.5,
    "partnerId": "blackwolf",
    "partnerRate": 0.4
  },
  {
    "id": "venomspider",
    "name": "髑髏武者グモ",
    "unknown": "おぞましい虫",
    "floor": 3,
    "floors": [
      3,
      9,
      10
    ],
    "level": 7,
    "hp": [
      3,
      8,
      5
    ],
    "ac": 6,
    "hit": 4,
    "attack": [
      3,
      7,
      0
    ],
    "xp": 53.0,
    "groupSize": [
      2,
      4
    ],
    "gold": [
      3,
      6,
      6
    ],
    "race": "虫",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "✥",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "dynamotuboro",
    "partnerRate": 0.3
  },
  {
    "id": "thief",
    "name": "影の盗人",
    "unknown": "怪しい人影",
    "floor": 3,
    "floors": [
      3
    ],
    "level": 3,
    "hp": [
      3,
      5,
      0
    ],
    "ac": 6,
    "hit": 4,
    "attack": [
      2,
      6,
      2
    ],
    "xp": 55.0,
    "groupSize": [
      2,
      4
    ],
    "gold": [
      3,
      6,
      0
    ],
    "race": "人型",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0.1,
    "summon": 0,
    "steal": 0.1,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "iron",
    "partnerRate": 0.6
  },
  {
    "id": "dragon",
    "name": "炎竜",
    "unknown": "竜",
    "floor": 3,
    "floors": [
      3
    ],
    "level": 7,
    "hp": [
      3,
      6,
      10
    ],
    "ac": 6,
    "hit": 4,
    "attack": [
      3,
      8,
      0
    ],
    "xp": 57.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      3,
      6,
      6
    ],
    "race": "竜",
    "mageResist": 0.15,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "poison",
        "chance": 0.15
      }
    ],
    "resistance": "炎半減",
    "boss": false,
    "icon": "♜",
    "summonCap": 4,
    "breath": {
      "element": "炎",
      "dice": [
        2,
        8,
        0
      ],
      "chance": 0.5
    },
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "archer",
    "partnerRate": 0.7
  },
  {
    "id": "rabbit",
    "name": "赤兎",
    "unknown": "獣",
    "floor": 3,
    "floors": [
      3
    ],
    "level": 3,
    "hp": [
      3,
      4,
      5
    ],
    "ac": 6,
    "hit": 4,
    "attack": [
      3,
      4,
      0
    ],
    "xp": 59.0,
    "groupSize": [
      2,
      5
    ],
    "gold": [
      3,
      6,
      0
    ],
    "race": "獣",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0.03,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♞",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "thief",
    "partnerRate": 0.5
  },
  {
    "id": "iron",
    "name": "鉄の番人",
    "unknown": "不気味な立像",
    "floor": 3,
    "floors": [
      3
    ],
    "level": 8,
    "hp": [
      4,
      10,
      10
    ],
    "ac": 6,
    "hit": 5,
    "attack": [
      3,
      7,
      5
    ],
    "xp": 61.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      3,
      6,
      0
    ],
    "race": "構造体",
    "mageResist": 0.5,
    "priestResist": 0.5,
    "swings": 1,
    "rear": true,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "paralysis",
        "chance": 0.1
      }
    ],
    "resistance": "毒無効",
    "boss": false,
    "icon": "◆",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 1,
    "priestSpellLevel": 0,
    "spell": 0.6,
    "partnerId": "shaman",
    "partnerRate": 0.7
  },
  {
    "id": "terror",
    "name": "テラー",
    "unknown": "幽霊",
    "floor": 3,
    "floors": [
      3
    ],
    "level": 5,
    "hp": [
      3,
      10,
      10
    ],
    "ac": 6,
    "hit": 4,
    "attack": [
      3,
      6,
      0
    ],
    "xp": 50.0,
    "groupSize": [
      1,
      1
    ],
    "gold": [
      3,
      10,
      0
    ],
    "race": "不死",
    "mageResist": 0.0,
    "priestResist": 0.5,
    "swings": 1,
    "rear": true,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0.1,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "☠",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "terror",
    "partnerRate": 0.7
  },
  {
    "id": "watcher",
    "name": "地獄の獄卒",
    "unknown": "武装した人影",
    "floor": 3,
    "floors": [
      3
    ],
    "level": 8,
    "hp": [
      4,
      6,
      10
    ],
    "ac": 5,
    "hit": 5,
    "attack": [
      3,
      6,
      2
    ],
    "xp": 83.0,
    "groupSize": [
      1,
      1
    ],
    "gold": [
      3,
      10,
      0
    ],
    "race": "悪魔",
    "mageResist": 0.5,
    "priestResist": 0.5,
    "swings": 2,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "poison",
        "chance": 0.15
      }
    ],
    "resistance": "なし",
    "boss": true,
    "icon": "♛",
    "regen": 1,
    "summonCap": 4,
    "breath": {
      "element": "氷",
      "dice": [
        2,
        8,
        0
      ],
      "chance": 0.6
    },
    "mageSpellLevel": 5,
    "priestSpellLevel": 0,
    "spell": 0.3,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "ogre",
    "name": "オーガ",
    "unknown": "巨大な鬼",
    "floor": 4,
    "floors": [
      4
    ],
    "level": 7,
    "hp": [
      4,
      8,
      20
    ],
    "ac": 5,
    "hit": 5,
    "attack": [
      2,
      8,
      2
    ],
    "xp": 70.0,
    "groupSize": [
      1,
      4
    ],
    "gold": [
      4,
      6,
      8
    ],
    "race": "人型",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "harpy",
    "partnerRate": 0.6
  },
  {
    "id": "zombie",
    "name": "ゾンビ",
    "unknown": "動く死体",
    "floor": 4,
    "floors": [
      4,
      5,
      6
    ],
    "level": 7,
    "hp": [
      4,
      6,
      6
    ],
    "ac": 7,
    "hit": 4,
    "attack": [
      2,
      6,
      2
    ],
    "xp": 55.0,
    "groupSize": [
      2,
      5
    ],
    "gold": [
      3,
      6,
      6
    ],
    "race": "不死",
    "mageResist": 0.0,
    "priestResist": 0.15,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "paralysis",
        "chance": 0.1
      }
    ],
    "resistance": "毒無効",
    "boss": false,
    "icon": "☠",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "archer",
    "partnerRate": 0.6
  },
  {
    "id": "harpy",
    "name": "ハーピー",
    "unknown": "有翼の女",
    "floor": 4,
    "floors": [
      4
    ],
    "level": 7,
    "hp": [
      3,
      8,
      10
    ],
    "ac": 5,
    "hit": 5,
    "attack": [
      1,
      8,
      2
    ],
    "xp": 60.0,
    "groupSize": [
      2,
      4
    ],
    "gold": [
      3,
      6,
      6
    ],
    "race": "魔獣",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 2,
    "rear": true,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♞",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "virusbat",
    "partnerRate": 0.7
  },
  {
    "id": "viper",
    "name": "大毒蛇",
    "unknown": "大きな蛇",
    "floor": 4,
    "floors": [
      4
    ],
    "level": 8,
    "hp": [
      4,
      6,
      6
    ],
    "ac": 6,
    "hit": 5,
    "attack": [
      2,
      6,
      0
    ],
    "xp": 65.0,
    "groupSize": [
      1,
      3
    ],
    "gold": [
      3,
      6,
      6
    ],
    "race": "獣",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "poison",
        "chance": 0.25
      }
    ],
    "resistance": "なし",
    "boss": false,
    "icon": "♞",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "armorant",
    "partnerRate": 1.0
  },
  {
    "id": "armorant",
    "name": "鎧蟻",
    "unknown": "巨大な虫",
    "floor": 4,
    "floors": [
      4
    ],
    "level": 7,
    "hp": [
      3,
      10,
      0
    ],
    "ac": 3,
    "hit": 4,
    "attack": [
      2,
      6,
      0
    ],
    "xp": 60.0,
    "groupSize": [
      2,
      5
    ],
    "gold": [
      3,
      6,
      6
    ],
    "race": "虫",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "✥",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "dynamotuboro",
    "partnerRate": 0.3
  },
  {
    "id": "darkpriest",
    "name": "闇の司祭",
    "unknown": "ローブの人影",
    "floor": 4,
    "floors": [
      4
    ],
    "level": 8,
    "hp": [
      3,
      8,
      2
    ],
    "ac": 6,
    "hit": 3,
    "attack": [
      1,
      8,
      0
    ],
    "xp": 75.0,
    "groupSize": [
      1,
      3
    ],
    "gold": [
      4,
      6,
      8
    ],
    "race": "人型",
    "mageResist": 0.05,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0.1,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 3,
    "priestSpellLevel": 3,
    "spell": 0.5,
    "partnerId": "zombie",
    "partnerRate": 0.6
  },
  {
    "id": "sorcerer",
    "name": "迷宮の妖術師",
    "unknown": "杖を持つ人影",
    "floor": 4,
    "floors": [
      4
    ],
    "level": 9,
    "hp": [
      3,
      8,
      0
    ],
    "ac": 6,
    "hit": 3,
    "attack": [
      1,
      6,
      0
    ],
    "xp": 85.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      4,
      6,
      8
    ],
    "race": "人型",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0.1,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 4,
    "priestSpellLevel": 0,
    "spell": 0.5,
    "partnerId": "poltergeist",
    "partnerRate": 0.5
  },
  {
    "id": "gargoyle",
    "name": "ガーゴイル",
    "unknown": "翼ある石像",
    "floor": 4,
    "floors": [
      4
    ],
    "level": 9,
    "hp": [
      4,
      8,
      6
    ],
    "ac": 4,
    "hit": 6,
    "attack": [
      1,
      8,
      2
    ],
    "xp": 85.0,
    "groupSize": [
      1,
      3
    ],
    "gold": [
      4,
      6,
      8
    ],
    "race": "構造体",
    "mageResist": 0.5,
    "priestResist": 0.5,
    "swings": 2,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "stone",
        "chance": 0.05
      }
    ],
    "resistance": "毒無効",
    "boss": false,
    "icon": "◆",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "zombie",
    "partnerRate": 0.6
  },
  {
    "id": "minogate",
    "name": "ミノタウロス",
    "unknown": "巨大な人影",
    "floor": 4,
    "floors": [
      4
    ],
    "level": 11,
    "hp": [
      10,
      8,
      40
    ],
    "ac": 3,
    "hit": 9,
    "attack": [
      3,
      8,
      5
    ],
    "xp": 400.0,
    "groupSize": [
      1,
      1
    ],
    "gold": [
      6,
      10,
      30
    ],
    "race": "人型",
    "mageResist": 1.0,
    "priestResist": 0.15,
    "swings": 2,
    "rear": true,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": true,
    "icon": "♛",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "wight",
    "name": "ワイト",
    "unknown": "動く死体",
    "floor": 5,
    "floors": [
      5
    ],
    "level": 9,
    "hp": [
      4,
      8,
      6
    ],
    "ac": 5,
    "hit": 6,
    "attack": [
      1,
      8,
      2
    ],
    "xp": 110.0,
    "groupSize": [
      1,
      3
    ],
    "gold": [
      4,
      8,
      10
    ],
    "race": "不死",
    "mageResist": 0.1,
    "priestResist": 0.2,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0.1,
    "death": 0,
    "statuses": [],
    "resistance": "毒無効",
    "boss": false,
    "icon": "☠",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "wight",
    "partnerRate": 0.5
  },
  {
    "id": "troll",
    "name": "トロル",
    "unknown": "醜い大男",
    "floor": 5,
    "floors": [
      5
    ],
    "level": 10,
    "hp": [
      6,
      8,
      30
    ],
    "ac": 5,
    "hit": 6,
    "attack": [
      2,
      8,
      3
    ],
    "xp": 120.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      4,
      8,
      10
    ],
    "race": "人型",
    "mageResist": 0.1,
    "priestResist": 0.1,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 2,
    "spell": 0.4,
    "partnerId": "ninja",
    "partnerRate": 0.3
  },
  {
    "id": "werewolf",
    "name": "人狼",
    "unknown": "素早い牙",
    "floor": 5,
    "floors": [
      5
    ],
    "level": 9,
    "hp": [
      4,
      8,
      8
    ],
    "ac": 4,
    "hit": 7,
    "attack": [
      1,
      10,
      3
    ],
    "xp": 115.0,
    "groupSize": [
      2,
      4
    ],
    "gold": [
      4,
      8,
      10
    ],
    "race": "魔獣",
    "mageResist": 0.1,
    "priestResist": 0.1,
    "swings": 2,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♞",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "blob",
    "partnerRate": 0.6
  },
  {
    "id": "scorpion",
    "name": "大蠍",
    "unknown": "巨大な甲虫",
    "floor": 5,
    "floors": [
      5
    ],
    "level": 9,
    "hp": [
      4,
      8,
      4
    ],
    "ac": 3,
    "hit": 6,
    "attack": [
      2,
      6,
      2
    ],
    "xp": 105.0,
    "groupSize": [
      1,
      3
    ],
    "gold": [
      4,
      8,
      10
    ],
    "race": "虫",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "poison",
        "chance": 0.15
      },
      {
        "type": "paralysis",
        "chance": 0.15
      }
    ],
    "resistance": "なし",
    "boss": false,
    "icon": "✥",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "troll",
    "partnerRate": 0.6
  },
  {
    "id": "ninja",
    "name": "忍びの者",
    "unknown": "怪しい人影",
    "floor": 5,
    "floors": [
      5
    ],
    "level": 10,
    "hp": [
      3,
      10,
      5
    ],
    "ac": 2,
    "hit": 8,
    "attack": [
      1,
      8,
      2
    ],
    "xp": 130.0,
    "groupSize": [
      2,
      4
    ],
    "gold": [
      4,
      8,
      10
    ],
    "race": "人型",
    "mageResist": 0.1,
    "priestResist": 0.1,
    "swings": 2,
    "rear": false,
    "flee": 0.1,
    "summon": 0,
    "steal": 0.1,
    "drain": 0,
    "death": 0.04,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "highmage",
    "name": "ハイメイジ",
    "unknown": "杖を持つ人影",
    "floor": 5,
    "floors": [
      5
    ],
    "level": 10,
    "hp": [
      3,
      8,
      4
    ],
    "ac": 5,
    "hit": 4,
    "attack": [
      1,
      6,
      0
    ],
    "xp": 125.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      4,
      8,
      10
    ],
    "race": "人型",
    "mageResist": 0.1,
    "priestResist": 0.1,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 5,
    "priestSpellLevel": 0,
    "spell": 0.9,
    "partnerId": "troll",
    "partnerRate": 0.5
  },
  {
    "id": "salamander",
    "name": "サラマンダー",
    "unknown": "赤い鱗",
    "floor": 5,
    "floors": [
      5
    ],
    "level": 10,
    "hp": [
      5,
      8,
      0
    ],
    "ac": 4,
    "hit": 6,
    "attack": [
      2,
      6,
      0
    ],
    "xp": 130.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      4,
      8,
      10
    ],
    "race": "竜",
    "mageResist": 0.2,
    "priestResist": 0.1,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "炎半減",
    "boss": false,
    "icon": "♜",
    "summonCap": 4,
    "breath": {
      "element": "炎",
      "dice": [
        3,
        8,
        0
      ],
      "chance": 0.25
    },
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "werewolf",
    "partnerRate": 0.7
  },
  {
    "id": "blob",
    "name": "ブロブ",
    "unknown": "泡立つ膜",
    "floor": 5,
    "floors": [
      5
    ],
    "level": 9,
    "hp": [
      8,
      8,
      0
    ],
    "ac": 9,
    "hit": 4,
    "attack": [
      3,
      6,
      0
    ],
    "xp": 90.0,
    "groupSize": [
      3,
      5
    ],
    "gold": [
      4,
      8,
      10
    ],
    "race": "不定形",
    "mageResist": 0.1,
    "priestResist": 0.1,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0.15,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "poison",
        "chance": 0.2
      }
    ],
    "resistance": "なし",
    "boss": false,
    "icon": "◉",
    "regen": 1,
    "summonCap": 6,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "necromancer",
    "name": "屍術師",
    "unknown": "ローブの人影",
    "floor": 5,
    "floors": [
      5
    ],
    "level": 13,
    "hp": [
      8,
      10,
      60
    ],
    "ac": 2,
    "hit": 8,
    "attack": [
      2,
      8,
      0
    ],
    "xp": 600.0,
    "groupSize": [
      1,
      1
    ],
    "gold": [
      8,
      10,
      40
    ],
    "race": "人型",
    "mageResist": 0.2,
    "priestResist": 0.2,
    "swings": 2,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0.1,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": true,
    "icon": "♛",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 5,
    "priestSpellLevel": 0,
    "spell": 0.5,
    "partnerId": "wight",
    "partnerRate": 1.0
  },
  {
    "id": "wraith",
    "name": "霧の幽霊",
    "unknown": "幽霊",
    "floor": 6,
    "floors": [
      6
    ],
    "level": 11,
    "hp": [
      5,
      8,
      20
    ],
    "ac": 3,
    "hit": 7,
    "attack": [
      1,
      10,
      0
    ],
    "xp": 170.0,
    "groupSize": [
      2,
      4
    ],
    "gold": [
      5,
      8,
      12
    ],
    "race": "不死",
    "mageResist": 0.1,
    "priestResist": 0.2,
    "swings": 1,
    "rear": true,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0.1,
    "death": 0,
    "statuses": [
      {
        "type": "fear",
        "chance": 0.15
      }
    ],
    "resistance": "毒無効",
    "boss": false,
    "icon": "☠",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 4,
    "priestSpellLevel": 0,
    "spell": 0.5,
    "partnerId": "darkknight",
    "partnerRate": 0.6
  },
  {
    "id": "stonegiant",
    "name": "岩石の巨人",
    "unknown": "巨大な石像",
    "floor": 6,
    "floors": [
      6
    ],
    "level": 12,
    "hp": [
      8,
      8,
      10
    ],
    "ac": 2,
    "hit": 8,
    "attack": [
      3,
      8,
      3
    ],
    "xp": 200.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      5,
      8,
      12
    ],
    "race": "構造体",
    "mageResist": 0.8,
    "priestResist": 0.8,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "stone",
        "chance": 0.08
      }
    ],
    "resistance": "毒無効",
    "boss": false,
    "icon": "◆",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 4,
    "spell": 0.5,
    "partnerId": "stonegiant",
    "partnerRate": 0.4
  },
  {
    "id": "chimera",
    "name": "キメラ",
    "unknown": "異形の獣",
    "floor": 6,
    "floors": [
      6
    ],
    "level": 12,
    "hp": [
      6,
      8,
      6
    ],
    "ac": 3,
    "hit": 7,
    "attack": [
      2,
      8,
      0
    ],
    "xp": 210.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      5,
      8,
      12
    ],
    "race": "魔獣",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 2,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "炎半減",
    "boss": false,
    "icon": "♞",
    "summonCap": 4,
    "breath": {
      "element": "炎",
      "dice": [
        3,
        8,
        0
      ],
      "chance": 0.2
    },
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "warbear",
    "partnerRate": 0.6
  },
  {
    "id": "darkknight",
    "name": "闇の騎士",
    "unknown": "武装した人影",
    "floor": 6,
    "floors": [
      6
    ],
    "level": 12,
    "hp": [
      6,
      8,
      12
    ],
    "ac": 0,
    "hit": 9,
    "attack": [
      2,
      8,
      4
    ],
    "xp": 220.0,
    "groupSize": [
      2,
      3
    ],
    "gold": [
      5,
      8,
      12
    ],
    "race": "人型",
    "mageResist": 0.1,
    "priestResist": 0.1,
    "swings": 2,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "darkelf",
    "partnerRate": 0.3
  },
  {
    "id": "fungus",
    "name": "猛毒タケ",
    "unknown": "爛れた苗床",
    "floor": 6,
    "floors": [
      6
    ],
    "level": 9,
    "hp": [
      5,
      8,
      0
    ],
    "ac": 8,
    "hit": 4,
    "attack": [
      2,
      6,
      0
    ],
    "xp": 150.0,
    "groupSize": [
      2,
      4
    ],
    "gold": [
      5,
      8,
      12
    ],
    "race": "植物",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "poison",
        "chance": 0.3
      },
      {
        "type": "paralysis",
        "chance": 0.1
      }
    ],
    "resistance": "毒無効",
    "boss": false,
    "icon": "♣",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "rafflesia",
    "partnerRate": 0.5
  },
  {
    "id": "darkelf",
    "name": "ダークエルフ",
    "unknown": "邪悪な妖精",
    "floor": 6,
    "floors": [
      6
    ],
    "level": 11,
    "hp": [
      4,
      8,
      0
    ],
    "ac": 3,
    "hit": 6,
    "attack": [
      1,
      8,
      0
    ],
    "xp": 190.0,
    "groupSize": [
      3,
      4
    ],
    "gold": [
      5,
      8,
      12
    ],
    "race": "人型",
    "mageResist": 0.1,
    "priestResist": 0.5,
    "swings": 1,
    "rear": true,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 5,
    "priestSpellLevel": 0,
    "spell": 0.5,
    "partnerId": "zombie",
    "partnerRate": 0.8
  },
  {
    "id": "vampbat",
    "name": "吸血蝙蝠",
    "unknown": "羽ばたく影",
    "floor": 6,
    "floors": [
      6
    ],
    "level": 10,
    "hp": [
      3,
      10,
      0
    ],
    "ac": 3,
    "hit": 8,
    "attack": [
      1,
      6,
      2
    ],
    "xp": 140.0,
    "groupSize": [
      2,
      4
    ],
    "gold": [
      5,
      8,
      12
    ],
    "race": "獣",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 2,
    "rear": true,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "poison",
        "chance": 0.1
      }
    ],
    "resistance": "なし",
    "boss": false,
    "icon": "♞",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "vampbat",
    "partnerRate": 0.5
  },
  {
    "id": "vampire",
    "name": "吸血鬼",
    "unknown": "黒い死体",
    "floor": 6,
    "floors": [
      6
    ],
    "level": 15,
    "hp": [
      10,
      8,
      30
    ],
    "ac": 0,
    "hit": 10,
    "attack": [
      2,
      8,
      4
    ],
    "xp": 900.0,
    "groupSize": [
      1,
      1
    ],
    "gold": [
      10,
      10,
      60
    ],
    "race": "不死",
    "mageResist": 0.2,
    "priestResist": 0.3,
    "swings": 2,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0.2,
    "death": 0,
    "statuses": [],
    "resistance": "毒無効",
    "boss": true,
    "icon": "♛",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 5,
    "priestSpellLevel": 0,
    "spell": 0.2,
    "partnerId": "vampbat",
    "partnerRate": 1.0
  },
  {
    "id": "gasdragon",
    "name": "毒竜",
    "unknown": "竜",
    "floor": 7,
    "floors": [
      7
    ],
    "level": 13,
    "hp": [
      8,
      8,
      0
    ],
    "ac": 2,
    "hit": 8,
    "attack": [
      2,
      8,
      0
    ],
    "xp": 320.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      6,
      8,
      15
    ],
    "race": "竜",
    "mageResist": 0.3,
    "priestResist": 0.2,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "毒無効",
    "boss": false,
    "icon": "♜",
    "summonCap": 4,
    "breath": {
      "element": "毒",
      "dice": [
        4,
        8,
        0
      ],
      "chance": 0.3
    },
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "crawler",
    "partnerRate": 0.3
  },
  {
    "id": "minotaur",
    "name": "真紅のミノタウロス",
    "unknown": "巨大な人影",
    "floor": 7,
    "floors": [
      7
    ],
    "level": 13,
    "hp": [
      8,
      8,
      16
    ],
    "ac": 2,
    "hit": 11,
    "attack": [
      3,
      8,
      10
    ],
    "xp": 330.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      6,
      8,
      15
    ],
    "race": "人型",
    "mageResist": 0.2,
    "priestResist": 0.2,
    "swings": 2,
    "rear": true,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "fleshgolem",
    "partnerRate": 0.3
  },
  {
    "id": "fleshgolem",
    "name": "肉の巨像",
    "unknown": "蠢く石像",
    "floor": 7,
    "floors": [
      7
    ],
    "level": 14,
    "hp": [
      10,
      8,
      20
    ],
    "ac": 4,
    "hit": 9,
    "attack": [
      3,
      10,
      0
    ],
    "xp": 340.0,
    "groupSize": [
      1,
      1
    ],
    "gold": [
      6,
      8,
      15
    ],
    "race": "構造体",
    "mageResist": 1.0,
    "priestResist": 0.8,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "毒無効",
    "boss": false,
    "icon": "◆",
    "regen": 3,
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "crawler",
    "partnerRate": 0.5
  },
  {
    "id": "ninjachief",
    "name": "忍びの頭目",
    "unknown": "怪しい人影",
    "floor": 7,
    "floors": [
      7
    ],
    "level": 13,
    "hp": [
      6,
      8,
      0
    ],
    "ac": 0,
    "hit": 11,
    "attack": [
      2,
      6,
      2
    ],
    "xp": 350.0,
    "groupSize": [
      1,
      3
    ],
    "gold": [
      6,
      8,
      15
    ],
    "race": "人型",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 2,
    "rear": false,
    "flee": 0.1,
    "summon": 0,
    "steal": 0.1,
    "drain": 0,
    "death": 0.06,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "hellhound",
    "partnerRate": 0.3
  },
  {
    "id": "deathmage",
    "name": "死霊魔導士",
    "unknown": "ローブの死体",
    "floor": 7,
    "floors": [
      7
    ],
    "level": 13,
    "hp": [
      6,
      8,
      0
    ],
    "ac": 2,
    "hit": 7,
    "attack": [
      1,
      10,
      0
    ],
    "xp": 360.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      6,
      8,
      15
    ],
    "race": "不死",
    "mageResist": 0.2,
    "priestResist": 0.3,
    "swings": 1,
    "rear": true,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0.05,
    "death": 0,
    "statuses": [],
    "resistance": "毒無効",
    "boss": false,
    "icon": "☠",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 7,
    "priestSpellLevel": 0,
    "spell": 0.5,
    "partnerId": "fleshgolem",
    "partnerRate": 0.4
  },
  {
    "id": "hellhound",
    "name": "ヘルハウンド",
    "unknown": "燃える獣",
    "floor": 7,
    "floors": [
      7
    ],
    "level": 12,
    "hp": [
      6,
      8,
      0
    ],
    "ac": 3,
    "hit": 9,
    "attack": [
      2,
      8,
      0
    ],
    "xp": 300.0,
    "groupSize": [
      2,
      3
    ],
    "gold": [
      6,
      8,
      15
    ],
    "race": "魔獣",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "fear",
        "chance": 0.15
      }
    ],
    "resistance": "炎半減",
    "boss": false,
    "icon": "♞",
    "summonCap": 4,
    "breath": {
      "element": "炎",
      "dice": [
        4,
        6,
        0
      ],
      "chance": 0.3
    },
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "minotaur",
    "partnerRate": 0.3
  },
  {
    "id": "crawler",
    "name": "感電ムカデ",
    "unknown": "巨大な虫",
    "floor": 7,
    "floors": [
      7
    ],
    "level": 12,
    "hp": [
      7,
      8,
      0
    ],
    "ac": 4,
    "hit": 8,
    "attack": [
      2,
      6,
      0
    ],
    "xp": 280.0,
    "groupSize": [
      1,
      3
    ],
    "gold": [
      6,
      8,
      15
    ],
    "race": "虫",
    "mageResist": 0.2,
    "priestResist": 0.2,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "paralysis",
        "chance": 0.2
      }
    ],
    "resistance": "なし",
    "boss": false,
    "icon": "✥",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "crawler",
    "partnerRate": 0.4
  },
  {
    "id": "ettin",
    "name": "ドウニモコウニモ",
    "unknown": "異形の大男",
    "floor": 7,
    "floors": [
      7
    ],
    "level": 17,
    "hp": [
      14,
      8,
      50
    ],
    "ac": -1,
    "hit": 12,
    "attack": [
      3,
      10,
      5
    ],
    "xp": 1400.0,
    "groupSize": [
      1,
      1
    ],
    "gold": [
      12,
      10,
      80
    ],
    "race": "人型",
    "mageResist": 0.3,
    "priestResist": 0.3,
    "swings": 2,
    "rear": true,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "fear",
        "chance": 0.15
      },
      {
        "type": "poison",
        "chance": 0.1
      }
    ],
    "resistance": "なし",
    "boss": true,
    "icon": "♛",
    "regen": 3,
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "lesserdemon",
    "name": "レッサーデーモン",
    "unknown": "悪魔",
    "floor": 8,
    "floors": [
      8
    ],
    "level": 15,
    "hp": [
      9,
      8,
      10
    ],
    "ac": -1,
    "hit": 11,
    "attack": [
      3,
      8,
      0
    ],
    "xp": 500.0,
    "groupSize": [
      1,
      3
    ],
    "gold": [
      8,
      8,
      20
    ],
    "race": "悪魔",
    "mageResist": 0.5,
    "priestResist": 0.5,
    "swings": 2,
    "rear": false,
    "flee": 0,
    "summon": 0.1,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♜",
    "summonCap": 3,
    "breath": null,
    "mageSpellLevel": 5,
    "priestSpellLevel": 0,
    "spell": 0.2,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "bluedragon",
    "name": "雷竜",
    "unknown": "竜",
    "floor": 8,
    "floors": [
      8
    ],
    "level": 15,
    "hp": [
      10,
      8,
      0
    ],
    "ac": 0,
    "hit": 10,
    "attack": [
      3,
      8,
      0
    ],
    "xp": 520.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      8,
      8,
      20
    ],
    "race": "竜",
    "mageResist": 0.3,
    "priestResist": 0.2,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♜",
    "summonCap": 4,
    "breath": {
      "element": "雷",
      "dice": [
        4,
        8,
        0
      ],
      "chance": 0.25,
      "statuses": [
        {
          "type": "paralysis",
          "chance": 0.1
        }
      ]
    },
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "deathknight",
    "name": "死の騎士",
    "unknown": "武装した死体",
    "floor": 8,
    "floors": [
      8
    ],
    "level": 15,
    "hp": [
      10,
      8,
      15
    ],
    "ac": -2,
    "hit": 12,
    "attack": [
      3,
      8,
      5
    ],
    "xp": 560.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      8,
      8,
      20
    ],
    "race": "不死",
    "mageResist": 0.2,
    "priestResist": 0.3,
    "swings": 2,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0.1,
    "death": 0,
    "statuses": [],
    "resistance": "毒無効",
    "boss": false,
    "icon": "☠",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "witch",
    "name": "魔女",
    "unknown": "ローブの人影",
    "floor": 8,
    "floors": [
      8
    ],
    "level": 14,
    "hp": [
      6,
      8,
      0
    ],
    "ac": 2,
    "hit": 8,
    "attack": [
      1,
      8,
      0
    ],
    "xp": 480.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      8,
      8,
      20
    ],
    "race": "人型",
    "mageResist": 0.2,
    "priestResist": 0.2,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 3,
    "spell": 0.5,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "hydra",
    "name": "多頭竜",
    "unknown": "竜",
    "floor": 8,
    "floors": [
      8
    ],
    "level": 15,
    "hp": [
      12,
      8,
      0
    ],
    "ac": 3,
    "hit": 10,
    "attack": [
      2,
      8,
      0
    ],
    "xp": 540.0,
    "groupSize": [
      1,
      1
    ],
    "gold": [
      8,
      8,
      20
    ],
    "race": "竜",
    "mageResist": 0.3,
    "priestResist": 0.2,
    "swings": 3,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♜",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "assassin",
    "name": "影の暗殺者",
    "unknown": "怪しい人影",
    "floor": 8,
    "floors": [
      8
    ],
    "level": 14,
    "hp": [
      7,
      8,
      0
    ],
    "ac": -2,
    "hit": 12,
    "attack": [
      2,
      8,
      0
    ],
    "xp": 500.0,
    "groupSize": [
      1,
      3
    ],
    "gold": [
      8,
      8,
      20
    ],
    "race": "人型",
    "mageResist": 0.2,
    "priestResist": 0.2,
    "swings": 2,
    "rear": true,
    "flee": 0.15,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0.1,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "evileye",
    "name": "邪眼",
    "unknown": "跳ねる眼球",
    "floor": 8,
    "floors": [
      8
    ],
    "level": 14,
    "hp": [
      6,
      8,
      0
    ],
    "ac": 0,
    "hit": 8,
    "attack": [
      1,
      10,
      0
    ],
    "xp": 3000.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      8,
      8,
      20
    ],
    "race": "魔獣",
    "mageResist": 0.2,
    "priestResist": 0.2,
    "swings": 1,
    "rear": true,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "paralysis",
        "chance": 0.3
      },
      {
        "type": "stone",
        "chance": 0.1
      }
    ],
    "resistance": "なし",
    "boss": false,
    "icon": "♞",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 1,
    "priestSpellLevel": 0,
    "spell": 0.4,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "demongeneral",
    "name": "魔将軍",
    "unknown": "異形の巨人",
    "floor": 8,
    "floors": [
      8
    ],
    "level": 19,
    "hp": [
      14,
      8,
      35
    ],
    "ac": -3,
    "hit": 13,
    "attack": [
      4,
      8,
      4
    ],
    "xp": 2200.0,
    "groupSize": [
      1,
      1
    ],
    "gold": [
      15,
      10,
      100
    ],
    "race": "悪魔",
    "mageResist": 0.5,
    "priestResist": 0.5,
    "swings": 2,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": true,
    "icon": "♛",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 7,
    "priestSpellLevel": 0,
    "spell": 0.3,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "greaterdemon",
    "name": "グレーターデーモン",
    "unknown": "悪魔",
    "floor": 9,
    "floors": [
      9,
      10
    ],
    "level": 17,
    "hp": [
      11,
      8,
      20
    ],
    "ac": -3,
    "hit": 13,
    "attack": [
      3,
      8,
      0
    ],
    "xp": 900.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      10,
      8,
      30
    ],
    "race": "悪魔",
    "mageResist": 0.5,
    "priestResist": 0.5,
    "swings": 2,
    "rear": false,
    "flee": 0,
    "summon": 0.05,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♜",
    "regen": 3,
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 8,
    "priestSpellLevel": 0,
    "spell": 0.1,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "frostgiant",
    "name": "霜の巨人",
    "unknown": "巨大な人影",
    "floor": 9,
    "floors": [
      9
    ],
    "level": 17,
    "hp": [
      14,
      8,
      20
    ],
    "ac": -1,
    "hit": 13,
    "attack": [
      3,
      10,
      0
    ],
    "xp": 2000.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      10,
      8,
      30
    ],
    "race": "人型",
    "mageResist": 0.3,
    "priestResist": 0.3,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "vampirelord",
    "name": "夜の貴族",
    "unknown": "青白い貴人",
    "floor": 9,
    "floors": [
      9
    ],
    "level": 18,
    "hp": [
      12,
      8,
      0
    ],
    "ac": -3,
    "hit": 13,
    "attack": [
      2,
      10,
      0
    ],
    "xp": 1000.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      10,
      8,
      30
    ],
    "race": "不死",
    "mageResist": 0.3,
    "priestResist": 0.4,
    "swings": 2,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0.2,
    "death": 0,
    "statuses": [],
    "resistance": "毒無効",
    "boss": false,
    "icon": "☠",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 7,
    "priestSpellLevel": 0,
    "spell": 0.15,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "reddragon",
    "name": "赤竜",
    "unknown": "竜",
    "floor": 9,
    "floors": [
      9
    ],
    "level": 18,
    "hp": [
      14,
      8,
      0
    ],
    "ac": -2,
    "hit": 12,
    "attack": [
      4,
      8,
      0
    ],
    "xp": 1050.0,
    "groupSize": [
      1,
      1
    ],
    "gold": [
      10,
      8,
      30
    ],
    "race": "竜",
    "mageResist": 0.4,
    "priestResist": 0.3,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "炎半減",
    "boss": false,
    "icon": "♜",
    "summonCap": 4,
    "breath": {
      "element": "炎",
      "dice": [
        5,
        8,
        0
      ],
      "chance": 0.25
    },
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "masterninja",
    "name": "上忍",
    "unknown": "怪しい人影",
    "floor": 9,
    "floors": [
      9
    ],
    "level": 17,
    "hp": [
      9,
      8,
      0
    ],
    "ac": -4,
    "hit": 14,
    "attack": [
      2,
      6,
      2
    ],
    "xp": 950.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      10,
      8,
      30
    ],
    "race": "人型",
    "mageResist": 0.3,
    "priestResist": 0.3,
    "swings": 3,
    "rear": false,
    "flee": 0.1,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0.08,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "lich",
    "name": "リッチ",
    "unknown": "ローブの死体",
    "floor": 9,
    "floors": [
      9
    ],
    "level": 18,
    "hp": [
      10,
      8,
      0
    ],
    "ac": -2,
    "hit": 10,
    "attack": [
      2,
      8,
      0
    ],
    "xp": 1100.0,
    "groupSize": [
      1,
      1
    ],
    "gold": [
      10,
      8,
      30
    ],
    "race": "不死",
    "mageResist": 0.3,
    "priestResist": 0.4,
    "swings": 1,
    "rear": true,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0.15,
    "death": 0,
    "statuses": [],
    "resistance": "毒無効",
    "boss": false,
    "icon": "☠",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 8,
    "priestSpellLevel": 0,
    "spell": 0.5,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "fiendhound",
    "name": "魔界の猟犬",
    "unknown": "燃える獣",
    "floor": 9,
    "floors": [
      9
    ],
    "level": 16,
    "hp": [
      9,
      8,
      0
    ],
    "ac": -1,
    "hit": 12,
    "attack": [
      2,
      8,
      0
    ],
    "xp": 820.0,
    "groupSize": [
      1,
      3
    ],
    "gold": [
      10,
      8,
      30
    ],
    "race": "魔獣",
    "mageResist": 0.3,
    "priestResist": 0.3,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "fear",
        "chance": 0.15
      }
    ],
    "resistance": "炎半減",
    "boss": false,
    "icon": "♞",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "ancientdragon",
    "name": "古竜",
    "unknown": "竜",
    "floor": 9,
    "floors": [
      9
    ],
    "level": 21,
    "hp": [
      16,
      8,
      32
    ],
    "ac": -4,
    "hit": 14,
    "attack": [
      5,
      8,
      0
    ],
    "xp": 3500.0,
    "groupSize": [
      1,
      1
    ],
    "gold": [
      20,
      10,
      150
    ],
    "race": "竜",
    "mageResist": 0.5,
    "priestResist": 0.4,
    "swings": 2,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "炎半減",
    "boss": true,
    "icon": "♛",
    "summonCap": 4,
    "breath": {
      "element": "炎",
      "dice": [
        7,
        8,
        0
      ],
      "chance": 0.25
    },
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "royalguard",
    "name": "魔王の近衛",
    "unknown": "武装した人影",
    "floor": 10,
    "floors": [
      10
    ],
    "level": 19,
    "hp": [
      14,
      8,
      20
    ],
    "ac": -5,
    "hit": 15,
    "attack": [
      3,
      8,
      4
    ],
    "xp": 1500.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      12,
      8,
      40
    ],
    "race": "人型",
    "mageResist": 0.3,
    "priestResist": 0.3,
    "swings": 2,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "archmage",
    "partnerRate": 0.5
  },
  {
    "id": "fallenangel",
    "name": "堕天使",
    "unknown": "醜いカラス",
    "floor": 10,
    "floors": [
      10
    ],
    "level": 20,
    "hp": [
      13,
      8,
      0
    ],
    "ac": -4,
    "hit": 14,
    "attack": [
      2,
      10,
      0
    ],
    "xp": 1700.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      12,
      8,
      40
    ],
    "race": "悪魔",
    "mageResist": 1.0,
    "priestResist": 0.5,
    "swings": 2,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♜",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 8,
    "priestSpellLevel": 0,
    "spell": 0.15,
    "partnerId": "succubus",
    "partnerRate": 0.6
  },
  {
    "id": "reaper",
    "name": "死神",
    "unknown": "黒衣の影",
    "floor": 10,
    "floors": [
      10
    ],
    "level": 20,
    "hp": [
      12,
      8,
      0
    ],
    "ac": -4,
    "hit": 14,
    "attack": [
      3,
      8,
      0
    ],
    "xp": 1600.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      12,
      8,
      40
    ],
    "race": "不死",
    "mageResist": 0.3,
    "priestResist": 0.4,
    "swings": 1,
    "rear": true,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0.15,
    "death": 0.1,
    "statuses": [
      {
        "type": "fear",
        "chance": 0.2
      }
    ],
    "resistance": "毒無効",
    "boss": false,
    "icon": "☠",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "chaosdragon",
    "name": "混沌の竜",
    "unknown": "竜",
    "floor": 10,
    "floors": [
      10
    ],
    "level": 20,
    "hp": [
      16,
      8,
      0
    ],
    "ac": -3,
    "hit": 14,
    "attack": [
      3,
      10,
      0
    ],
    "xp": 1800.0,
    "groupSize": [
      1,
      1
    ],
    "gold": [
      12,
      8,
      40
    ],
    "race": "竜",
    "mageResist": 0.4,
    "priestResist": 0.3,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♜",
    "summonCap": 4,
    "breath": {
      "element": "氷",
      "dice": [
        6,
        8,
        0
      ],
      "chance": 0.25
    },
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "chaosspawn",
    "name": "地震雲",
    "unknown": "意思を持つ煙",
    "floor": 10,
    "floors": [
      10
    ],
    "level": 18,
    "hp": [
      18,
      6,
      0
    ],
    "ac": 2,
    "hit": 12,
    "attack": [
      3,
      8,
      0
    ],
    "xp": 1300.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      12,
      8,
      40
    ],
    "race": "不定形",
    "mageResist": 0.3,
    "priestResist": 0.3,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0.1,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "poison",
        "chance": 0.3
      },
      {
        "type": "paralysis",
        "chance": 0.1
      },
      {
        "type": "stone",
        "chance": 0.05
      }
    ],
    "resistance": "なし",
    "boss": false,
    "icon": "◉",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "archmage",
    "name": "大魔導師",
    "unknown": "杖を持つ人影",
    "floor": 10,
    "floors": [
      10
    ],
    "level": 20,
    "hp": [
      10,
      8,
      0
    ],
    "ac": -2,
    "hit": 10,
    "attack": [
      2,
      8,
      0
    ],
    "xp": 1800.0,
    "groupSize": [
      1,
      1
    ],
    "gold": [
      12,
      8,
      40
    ],
    "race": "人型",
    "mageResist": 0.3,
    "priestResist": 0.3,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 13,
    "priestSpellLevel": 0,
    "spell": 0.5,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "succubus",
    "name": "サッキュバス",
    "unknown": "悪魔",
    "floor": 9,
    "floors": [
      9,
      10
    ],
    "level": 12,
    "hp": [
      10,
      7,
      8
    ],
    "ac": 1,
    "hit": 11,
    "attack": [
      2,
      10,
      0
    ],
    "xp": 1000.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      10,
      8,
      30
    ],
    "race": "悪魔",
    "mageResist": 0.5,
    "priestResist": 0.5,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0.1,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "stone",
        "chance": 0.1
      }
    ],
    "resistance": "なし",
    "boss": false,
    "icon": "♜",
    "summonCap": 3,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "lich",
    "partnerRate": 0.5
  },
  {
    "id": "daidaraboti",
    "name": "ダイダラボチ",
    "unknown": "巨大な影",
    "floor": 9,
    "floors": [
      9,
      10
    ],
    "level": 10,
    "hp": [
      15,
      10,
      0
    ],
    "ac": -3,
    "hit": 12,
    "attack": [
      5,
      9,
      0
    ],
    "xp": 4500.0,
    "groupSize": [
      1,
      1
    ],
    "gold": [
      10,
      8,
      80
    ],
    "race": "人型",
    "mageResist": 0.3,
    "priestResist": 0.0,
    "swings": 2,
    "rear": true,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "paralysis",
        "chance": 0.2
      }
    ],
    "resistance": "炎半減・氷半減",
    "boss": false,
    "icon": "♟",
    "regen": 2,
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "kashadokuro",
    "name": "火車髑髏",
    "unknown": "巨大な骸骨",
    "floor": 9,
    "floors": [
      9,
      10
    ],
    "level": 23,
    "hp": [
      10,
      8,
      14
    ],
    "ac": -5,
    "hit": 11,
    "attack": [
      5,
      8,
      0
    ],
    "xp": 3600.0,
    "groupSize": [
      1,
      1
    ],
    "gold": [
      100,
      3,
      0
    ],
    "race": "不死",
    "mageResist": 0.3,
    "priestResist": 0.4,
    "swings": 2,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "炎半減",
    "boss": false,
    "icon": "☠",
    "summonCap": 4,
    "breath": {
      "element": "炎",
      "dice": [
        15,
        8,
        0
      ],
      "chance": 0.25
    },
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "labyrinthlord",
    "name": "迷宮の主",
    "unknown": "玉座の影",
    "floor": 10,
    "floors": [
      10
    ],
    "level": 25,
    "hp": [
      44,
      8,
      110
    ],
    "ac": -6,
    "hit": 16,
    "attack": [
      5,
      10,
      0
    ],
    "xp": 10000.0,
    "groupSize": [
      1,
      1
    ],
    "gold": [
      30,
      10,
      300
    ],
    "race": "悪魔",
    "mageResist": 0.7,
    "priestResist": 0.7,
    "swings": 4,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0.1,
    "death": 0,
    "statuses": [],
    "resistance": "毒無効",
    "boss": true,
    "icon": "♛",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 13,
    "priestSpellLevel": 0,
    "spell": 0.35,
    "partnerId": "royalguard",
    "partnerRate": 1.0
  },
  {
    "id": "takenoko",
    "name": "猛攻竹",
    "unknown": "繁茂する植物",
    "floor": 1,
    "floors": [
      1,
      2
    ],
    "level": 4,
    "hp": [
      2,
      9,
      0
    ],
    "ac": 8,
    "hit": 3,
    "attack": [
      3,
      3,
      0
    ],
    "xp": 25.0,
    "groupSize": [
      3,
      4
    ],
    "gold": [
      2,
      4,
      0
    ],
    "race": "植物",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0.1,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♣",
    "summonCap": 5,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "takenoko",
    "partnerRate": 0.4
  },
  {
    "id": "kinoko",
    "name": "テングダケ",
    "unknown": "腐乱する苗床",
    "floor": 1,
    "floors": [
      1,
      2
    ],
    "level": 2,
    "hp": [
      3,
      5,
      3
    ],
    "ac": 8,
    "hit": 3,
    "attack": [
      2,
      10,
      0
    ],
    "xp": 25.0,
    "groupSize": [
      1,
      3
    ],
    "gold": [
      2,
      5,
      0
    ],
    "race": "植物",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♣",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "takenoko",
    "partnerRate": 0.6
  },
  {
    "id": "sirakaba",
    "name": "武者のくくり樹",
    "unknown": "首吊りの木",
    "floor": 2,
    "floors": [
      2,
      3
    ],
    "level": 6,
    "hp": [
      3,
      10,
      10
    ],
    "ac": 6,
    "hit": 3,
    "attack": [
      3,
      5,
      0
    ],
    "xp": 20.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      2,
      4,
      0
    ],
    "race": "植物",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♣",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "poisonslime",
    "partnerRate": 0.8
  },
  {
    "id": "insectivore",
    "name": "髑髏カヅラ",
    "unknown": "食人植物",
    "floor": 3,
    "floors": [
      3,
      4
    ],
    "level": 8,
    "hp": [
      3,
      4,
      10
    ],
    "ac": 6,
    "hit": 4,
    "attack": [
      2,
      5,
      0
    ],
    "xp": 50.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      3,
      10,
      0
    ],
    "race": "植物",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0.03,
    "statuses": [
      {
        "type": "poison",
        "chance": 0.15
      }
    ],
    "resistance": "なし",
    "boss": false,
    "icon": "♣",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "venomspider",
    "partnerRate": 0.6
  },
  {
    "id": "dendenko",
    "name": "デンデンツボロ",
    "unknown": "小さな蝸牛",
    "floor": 2,
    "floors": [
      2,
      3,
      4
    ],
    "level": 4,
    "hp": [
      3,
      6,
      10
    ],
    "ac": 6,
    "hit": 2,
    "attack": [
      2,
      5,
      0
    ],
    "xp": 25.0,
    "groupSize": [
      1,
      3
    ],
    "gold": [
      2,
      5,
      0
    ],
    "race": "虫",
    "mageResist": 0.1,
    "priestResist": 0.5,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "paralysis",
        "chance": 0.08
      }
    ],
    "resistance": "なし",
    "boss": false,
    "icon": "✥",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "dendenko",
    "partnerRate": 0.5
  },
  {
    "id": "dynamotuboro",
    "name": "ダイナモツボロ",
    "unknown": "巨大な蝸牛",
    "floor": 3,
    "floors": [
      3,
      4
    ],
    "level": 8,
    "hp": [
      3,
      7,
      10
    ],
    "ac": 5,
    "hit": 3,
    "attack": [
      2,
      10,
      5
    ],
    "xp": 50.0,
    "groupSize": [
      1,
      2
    ],
    "gold": [
      3,
      10,
      0
    ],
    "race": "虫",
    "mageResist": 0.2,
    "priestResist": 0.2,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "✥",
    "summonCap": 4,
    "breath": {
      "element": "麻痺",
      "dice": [
        2,
        8,
        0
      ],
      "chance": 0.5,
      "statuses": [
        {
          "type": "paralysis",
          "chance": 0.1
        }
      ]
    },
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "dendenko",
    "partnerRate": 1.0
  },
  {
    "id": "akumaikire",
    "name": "悪魔いきれ",
    "unknown": "意思を持つ煙",
    "floor": 3,
    "floors": [
      3,
      4
    ],
    "level": 8,
    "hp": [
      3,
      8,
      10
    ],
    "ac": 6,
    "hit": 4,
    "attack": [
      2,
      5,
      2
    ],
    "xp": 40.0,
    "groupSize": [
      1,
      5
    ],
    "gold": [
      2,
      15,
      0
    ],
    "race": "不定形",
    "mageResist": 0.0,
    "priestResist": 0.5,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "◉",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "archer",
    "partnerRate": 0.6
  },
  {
    "id": "poisongiant",
    "name": "毒の巨人",
    "unknown": "ただれた大男",
    "floor": 7,
    "floors": [
      7,
      8,
      9
    ],
    "level": 7,
    "hp": [
      16,
      9,
      0
    ],
    "ac": -1,
    "hit": 10,
    "attack": [
      3,
      7,
      0
    ],
    "xp": 500.0,
    "groupSize": [
      1,
      3
    ],
    "gold": [
      10,
      10,
      0
    ],
    "race": "人型",
    "mageResist": 0.4,
    "priestResist": 0.4,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": {
      "element": "毒",
      "dice": [
        7,
        8,
        0
      ],
      "chance": 0.25,
      "statuses": [
        {
          "type": "poison",
          "chance": 0.3
        }
      ]
    },
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "ameba",
    "name": "アメーバ",
    "unknown": "意志を持つ液体",
    "floor": 1,
    "floors": [
      1,
      2
    ],
    "level": 2,
    "hp": [
      2,
      10,
      0
    ],
    "ac": 7,
    "hit": 2,
    "attack": [
      1,
      3,
      0
    ],
    "xp": 10.0,
    "groupSize": [
      3,
      4
    ],
    "gold": [
      1,
      10,
      0
    ],
    "race": "不定形",
    "mageResist": 0.5,
    "priestResist": 0.5,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "◉",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "slime",
    "partnerRate": 0.5
  },
  {
    "id": "rafflesia",
    "name": "ラフレシア",
    "unknown": "巨大な花",
    "floor": 4,
    "floors": [
      4,
      5,
      6
    ],
    "level": 5,
    "hp": [
      4,
      9,
      5
    ],
    "ac": 3,
    "hit": 5,
    "attack": [
      2,
      10,
      0
    ],
    "xp": 50.0,
    "groupSize": [
      1,
      1
    ],
    "gold": [
      5,
      2,
      0
    ],
    "race": "植物",
    "mageResist": 0.5,
    "priestResist": 0.5,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♣",
    "regen": 1,
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "dynamotuboro",
    "partnerRate": 0.3
  },
  {
    "id": "virusbat",
    "name": "ウイルス蝙蝠",
    "unknown": "蝙蝠",
    "floor": 4,
    "floors": [
      4,
      5
    ],
    "level": 5,
    "hp": [
      4,
      8,
      0
    ],
    "ac": 4,
    "hit": 3,
    "attack": [
      2,
      5,
      2
    ],
    "xp": 20.0,
    "groupSize": [
      2,
      5
    ],
    "gold": [
      5,
      2,
      0
    ],
    "race": "獣",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "poison",
        "chance": 0.15
      }
    ],
    "resistance": "なし",
    "boss": false,
    "icon": "♞",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "armorant",
    "partnerRate": 0.6
  },
  {
    "id": "cathuman",
    "name": "チシャ猫",
    "unknown": "人面猫",
    "floor": 3,
    "floors": [
      3,
      4
    ],
    "level": 5,
    "hp": [
      3,
      8,
      2
    ],
    "ac": 4,
    "hit": 3,
    "attack": [
      3,
      3,
      0
    ],
    "xp": 20.0,
    "groupSize": [
      2,
      4
    ],
    "gold": [
      2,
      3,
      0
    ],
    "race": "獣",
    "mageResist": 0.5,
    "priestResist": 0.5,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♞",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "cathuman2",
    "name": "人間チシャ猫",
    "unknown": "人面猫",
    "floor": 4,
    "floors": [
      4,
      5
    ],
    "level": 6,
    "hp": [
      4,
      8,
      2
    ],
    "ac": 4,
    "hit": 3,
    "attack": [
      2,
      9,
      0
    ],
    "xp": 50.0,
    "groupSize": [
      1,
      3
    ],
    "gold": [
      5,
      3,
      0
    ],
    "race": "獣",
    "mageResist": 0.9,
    "priestResist": 0.9,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♞",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "cathuman3",
    "name": "地獄チシャ猫",
    "unknown": "人面猫",
    "floor": 6,
    "floors": [
      6,
      7
    ],
    "level": 10,
    "hp": [
      6,
      5,
      2
    ],
    "ac": 3,
    "hit": 7,
    "attack": [
      1,
      5,
      3
    ],
    "xp": 150.0,
    "groupSize": [
      3,
      4
    ],
    "gold": [
      5,
      5,
      0
    ],
    "race": "魔獣",
    "mageResist": 1.0,
    "priestResist": 1.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♞",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": null,
    "partnerRate": 0.0
  },
  {
    "id": "poltergeist",
    "name": "ポルターガイスト",
    "unknown": "動き出す物体",
    "floor": 4,
    "floors": [
      4,
      5
    ],
    "level": 7,
    "hp": [
      5,
      8,
      6
    ],
    "ac": 5,
    "hit": 4,
    "attack": [
      3,
      5,
      2
    ],
    "xp": 100.0,
    "groupSize": [
      1,
      4
    ],
    "gold": [
      4,
      4,
      0
    ],
    "race": "構造体",
    "mageResist": 1.0,
    "priestResist": 0.0,
    "swings": 2,
    "rear": true,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "毒無効",
    "boss": false,
    "icon": "◆",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 1,
    "spell": 0.5,
    "partnerId": "kitousha3",
    "partnerRate": 0.6
  },
  {
    "id": "namakubi",
    "name": "罪人の視線",
    "unknown": "生首",
    "floor": 4,
    "floors": [
      4,
      5
    ],
    "level": 8,
    "hp": [
      5,
      8,
      0
    ],
    "ac": 5,
    "hit": 2,
    "attack": [
      1,
      10,
      0
    ],
    "xp": 20.0,
    "groupSize": [
      1,
      3
    ],
    "gold": [
      4,
      4,
      0
    ],
    "race": "不死",
    "mageResist": 0.0,
    "priestResist": 0.2,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0.1,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "☠",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "namakubi",
    "partnerRate": 0.4
  },
  {
    "id": "ganyu",
    "name": "巌熊",
    "unknown": "山のような羆",
    "floor": 9,
    "floors": [
      9,
      10
    ],
    "level": 16,
    "hp": [
      10,
      8,
      50
    ],
    "ac": 1,
    "hit": 9,
    "attack": [
      8,
      5,
      10
    ],
    "xp": 5000.0,
    "groupSize": [
      1,
      1
    ],
    "gold": [
      100,
      2,
      0
    ],
    "race": "獣",
    "mageResist": 0.4,
    "priestResist": 0.2,
    "swings": 2,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0.08,
    "statuses": [
      {
        "type": "paralysis",
        "chance": 0.2
      }
    ],
    "resistance": "なし",
    "boss": false,
    "icon": "♞",
    "regen": 3,
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 8,
    "priestSpellLevel": 0,
    "spell": 0.4,
    "partnerId": "ganyu",
    "partnerRate": 0.5
  },
  {
    "id": "namakubi2",
    "name": "遊女の流し目",
    "unknown": "女の生首",
    "floor": 6,
    "floors": [
      6,
      7
    ],
    "level": 7,
    "hp": [
      5,
      8,
      0
    ],
    "ac": 3,
    "hit": 9,
    "attack": [
      5,
      3,
      0
    ],
    "xp": 230.0,
    "groupSize": [
      3,
      5
    ],
    "gold": [
      4,
      6,
      0
    ],
    "race": "不死",
    "mageResist": 0.2,
    "priestResist": 0.6,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "☠",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "darkelf",
    "partnerRate": 1.0
  },
  {
    "id": "warbear",
    "name": "戦闘グマ",
    "unknown": "大熊",
    "floor": 5,
    "floors": [
      5,
      6
    ],
    "level": 6,
    "hp": [
      10,
      5,
      0
    ],
    "ac": 5,
    "hit": 5,
    "attack": [
      3,
      7,
      0
    ],
    "xp": 110.0,
    "groupSize": [
      3,
      7
    ],
    "gold": [
      4,
      4,
      0
    ],
    "race": "獣",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [
      {
        "type": "paralysis",
        "chance": 0.15
      }
    ],
    "resistance": "なし",
    "boss": false,
    "icon": "♞",
    "regen": 1,
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 0,
    "spell": 0.0,
    "partnerId": "rafflesia",
    "partnerRate": 0.3
  },
  {
    "id": "kitousha",
    "name": "闇の祈祷者",
    "unknown": "僧侶",
    "floor": 2,
    "floors": [
      2
    ],
    "level": 3,
    "hp": [
      2,
      5,
      2
    ],
    "ac": 8,
    "hit": 3,
    "attack": [
      3,
      5,
      0
    ],
    "xp": 40.0,
    "groupSize": [
      3,
      5
    ],
    "gold": [
      2,
      10,
      0
    ],
    "race": "人型",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 1,
    "spell": 0.7,
    "partnerId": "orc",
    "partnerRate": 0.5
  },
  {
    "id": "kitousha2",
    "name": "悪魔の祈祷者",
    "unknown": "僧侶",
    "floor": 3,
    "floors": [
      3
    ],
    "level": 4,
    "hp": [
      3,
      5,
      3
    ],
    "ac": 6,
    "hit": 3,
    "attack": [
      2,
      5,
      0
    ],
    "xp": 50.0,
    "groupSize": [
      3,
      5
    ],
    "gold": [
      3,
      5,
      0
    ],
    "race": "人型",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 5,
    "spell": 0.7,
    "partnerId": "terror",
    "partnerRate": 0.6
  },
  {
    "id": "kitousha3",
    "name": "地獄の祈祷者",
    "unknown": "僧侶",
    "floor": 4,
    "floors": [
      4
    ],
    "level": 7,
    "hp": [
      4,
      8,
      0
    ],
    "ac": 5,
    "hit": 5,
    "attack": [
      3,
      7,
      0
    ],
    "xp": 55.0,
    "groupSize": [
      3,
      5
    ],
    "gold": [
      3,
      7,
      0
    ],
    "race": "人型",
    "mageResist": 0.0,
    "priestResist": 0.0,
    "swings": 1,
    "rear": false,
    "flee": 0,
    "summon": 0,
    "steal": 0,
    "drain": 0,
    "death": 0,
    "statuses": [],
    "resistance": "なし",
    "boss": false,
    "icon": "♟",
    "summonCap": 4,
    "breath": null,
    "mageSpellLevel": 0,
    "priestSpellLevel": 5,
    "spell": 0.7,
    "partnerId": "gargoyle",
    "partnerRate": 0.4
  }
];
