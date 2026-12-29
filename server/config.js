const fs = require("fs");
const path = require("path");

const RENDER_APP = "sawarras-io";
const FULL_HOST = `${RENDER_APP}.onrender.com`;

const ALL_MODES = [
    { id: "ffa", name: "FFA", modes: ["ffa"] },
    { id: "halloween", name: "Halloween", modes: ["halloween"] },
    { id: "classic-ffa", name: "Classic FFA", modes: ["ffa", "classic"] },
    { id: "diep-ffa", name: "Diep FFA", modes: ["ffa", "diep"] },
    { id: "fast-ffa", name: "Fast FFA", modes: ["ffa", "fast"] },
    { id: "retrograde-ffa", name: "Retrograde FFA", modes: ["ffa", "retrograde"] },
    { id: "blackout-ffa", name: "Blackout FFA", modes: ["ffa", "blackout"] },
    { id: "portal-ffa", name: "Portal FFA", modes: ["ffa", "portal"] },
    { id: "rock-ffa", name: "Rock FFA", modes: ["ffa", "rock"] },
    { id: "duos", name: "Duos", modes: ["duos"] },
    { id: "trios", name: "Trios", modes: ["trios"] },
    { id: "squads", name: "Squads", modes: ["squads"] },
    { id: "clan-wars", name: "Clan Wars", modes: ["clan_wars"] },
    { id: "train-wars", name: "Train Wars", modes: ["train_wars"] },
    { id: "2tdm", name: "2TDM", modes: ["tdm"], props: { teams: 2 } },
    { id: "3tdm", name: "3TDM", modes: ["tdm"], props: { teams: 3 } },
    { id: "4tdm", name: "4TDM", modes: ["tdm"], props: { teams: 4 } },
    { id: "open-2tdm", name: "Open 2TDM", modes: ["open_tdm"], props: { teams: 2 } },
    { id: "open-3tdm", name: "Open 3TDM", modes: ["open_tdm"], props: { teams: 3 } },
    { id: "open-4tdm", name: "Open 4TDM", modes: ["open_tdm"], props: { teams: 4 } },
    { id: "tetromino", name: "4 Team Tetromino", modes: ["tetromino"], props: { teams: 4 } },
    { id: "maze-ffa", name: "Maze FFA", modes: ["ffa", "maze"] },
    { id: "maze-2tdm", name: "Maze 2TDM", modes: ["tdm", "maze"], props: { teams: 2 } },
    { id: "maze-4tdm", name: "Maze 4TDM", modes: ["tdm", "maze"], props: { teams: 4 } },
    { id: "growth-2tdm", name: "Growth 2TDM", modes: ["tdm", "growth"], props: { teams: 2 } },
    { id: "growth-4tdm", name: "Growth 4TDM", modes: ["tdm", "growth"], props: { teams: 4 } },
    { id: "arms-2tdm", name: "Arms Race 2TDM", modes: ["tdm", "arms_race"], props: { teams: 2 } },
    { id: "arms-4tdm", name: "Arms Race 4TDM", modes: ["tdm", "arms_race"], props: { teams: 4 } },
    { id: "ar-growth-maze", name: "Growth Arms Race Maze 4TDM", modes: ["tdm", "growth", "arms_race", "maze"], props: { teams: 4 } },
    { id: "assault-acropolis", name: "Assault Acropolis", modes: ["assault_acropolis"] },
    { id: "assault-booster", name: "Assault Booster", modes: ["assault_booster"] },
    { id: "assault-bunker", name: "Assault Bunker", modes: ["assault_bunker"] },
    { id: "assault-eye", name: "Assault Eye", modes: ["assault_eye"] },
    { id: "assault-line", name: "Assault Line", modes: ["assault_line"] },
    { id: "assault-trenches", name: "Assault Trenches", modes: ["assault_trenches"] },
    { id: "assault-yinyang", name: "Assault Yin Yang", modes: ["assault_yinyang"] },
    { id: "siege-blitz", name: "Siege Blitz Arms Race", modes: ["siege_blitz", "arms_race"] },
    { id: "siege-citadel", name: "Siege Citadel", modes: ["siege_citadel"] },
    { id: "siege-classic", name: "Siege Classic", modes: ["siege_classic"] },
    { id: "siege-fortress", name: "Siege Fortress", modes: ["siege_fortress"] },
    { id: "old-siege", name: "Old Siege", modes: ["old_siege"] },
    { id: "domination", name: "Domination", modes: ["domination"], props: { teams: 2 } },
    { id: "mothership", name: "Mothership", modes: ["mothership"], props: { teams: 2 } },
    { id: "tag", name: "4 Team Tag", modes: ["tag"], props: { teams: 4 } },
    { id: "space", name: "Space Open 3TDM", modes: ["space", "open_tdm"], props: { round_arena: true, teams: 3 } },
    { id: "dreadnoughts", name: "Old Dreadnoughts", modes: ["old_dreadnoughts"] },
    { id: "outbreak", name: "Outbreak", modes: ["outbreak"] },
    { id: "march-madness", name: "March Madness", modes: ["march_madness"] },
    { id: "tartarus", name: "Tartarus", modes: ["tartarus"] },
    { id: "limbo", name: "Limbo", modes: ["limbo"] },
    { id: "nexus", name: "Nexus", modes: ["nexus"] },
    { id: "sandbox", name: "Sandbox", modes: ["sandbox"] }
];

// Filter out any modes whose config file does not exist in this fork
const VALID_MODES = ALL_MODES.filter(room =>
    room.modes.every(m => fs.existsSync(path.join(__dirname, "game/gamemodes/config", `${m}.js`)))
);

// Shuffle all valid modes and pick 5 random unique servers on startup/rotation
const shuffled = [...VALID_MODES].sort(() => Math.random() - 0.5);
const ACTIVE_ROOMS = shuffled.slice(0, 5);

module.exports = {
    // Public
    index: "index.html",
    host: FULL_HOST,
    port: process.env.PORT || 3000,

    // Server
    broadcast_divisor: 2,
    enable_entity_sleep: true,
    load_all_mockups: false,
    verbose_logs: false,
    visible_list_interval: 250,
    delta_entities: true,
    per_message_deflate: false,
    max_fov: 25000,
    view_extra_margin: 150,
    editor: true,

    servers: ACTIVE_ROOMS.map((room, i) => ({
        share_client_server: true,
        host: `${FULL_HOST}/${room.id}`,
        id: room.id,
        region: "sawarras.io",
        location: room.name,
        gamemode: room.modes,
        player_cap: 80,
        featured: i === 0,
        hidden: false,
        private: false,
        properties: {
            allow_server_travel: true,
            bot_cap: 5,
            ...(room.props || {})
        }
    })),

    // Web Server
    allow_ACAO: false,

    // Map
    map_tile_width: 420,
    map_tile_height: 420,

    spawn_message: "You have spawned! Welcome to the game.\n"
                 + "You will be invulnerable until you move or shoot.",

    chat_message_duration: 15_000,
    popup_message_duration: 10_000,
    sanitize_chat_input: true,
    broadcast_leader_usurped: false,

    // Seasonal
    seasonal_events: true,
    force_fireworks: false,
    force_spooky_theme: false,
    force_thanksgiving: false,

    // Gameplay
    game_speed: 1,
    run_speed: 1.5,
    max_heartbeat_interval: 300_000,
    respawn_delay: 0,
    instant_respawn: false,
    afk_key_commands: false,

    upgrade_delay: 3_000,
    upgrade_delay_reminder: 20_000,
    reverse_tank_cooldown: true,

    bullet_spawn_offset: 1,
    damage_multiplier: 1,
    knockback_multiplier: 1.1,
    glass_health_factor: 2,
    room_bound_force: 0.01,
    soft_max_skill: 0.59,

    mothership_time_limit: 0,

    defineLevelSkillPoints: level => {
        if (level < 2) return 0;
        if (level <= 40) return 1;
        if (level <= 45 && level & 1 === 1) return 1;
        return 0;
    },

    level_cap: 45,
    level_cap_cheat: 45,

    skill_cap: 9,
    skill_cap_soft: 0,
    tier_multiplier: 15,

    // Bots
    bot_cap: 0,
    bot_xp_gain: 60,
    bot_start_level: 45,
    bot_skill_upgrade_chances: new Array(1, 1, 3, 4, 4, 4, 4, 2, 1, 1),
    bot_class_upgrade_chances: new Array(1, 5, 20, 37, 37),
    bot_name_prefix: "[AI] ",

    spawn_class: "basic",
    regenerate_tick: 100,

    // Food
    enable_food: true,
    food_cap: 150,
    food_cap_nest: 15,
    enemy_cap_nest: 10,
    food_group_cap: 6,

    // Tiered Food
    food_types: Array(3).fill().map((_, i, a) => [
        4 ** (a.length - i),
        Array(3).fill().map((_, j, b) => [
            5 ** (b.length - j),
            Array(6).fill().map((_, k, c) => [
                k ? 10 ** (c.length - k - 1) : 200_000_000,
                [
                    [24, `laby_${i}_${j}_${k}_0`],
                    [1, `laby_${i}_0_${k}_1`]
                ]
            ])
        ])
    ]),
    food_types_nest: Array(2).fill().map((_, i, a) => [
        4 ** (a.length - i),
        Array(3).fill().map((_, j, b) => [
            5 ** (b.length - j),
            Array(6).fill().map((_, k, c) => [
                k ? 10 ** (c.length - k - 1) : 200_000_000,
                [
                    [24, `laby_${i + 3}_${j}_${k}_0`],
                    [1, `laby_${i + 3}_0_${k}_1`]
                ]
            ])
        ])
    ]),

    // Classic Food
    classic_food: false,
    classic_food_types: [
        [1, [
            [65, "egg"], [64, "triangle"], [45, "square"], [7, "pentagon"]
        ]],
        [1 / 50000, [
            [625, "gem"], [125, "shinyTriangle"], [25, "shinySquare"], [5, "shinyPentagon"]
        ]],
        [1 / 1000000, [
            [1296, "jewel"], [216, "legendaryTriangle"], [36, "legendarySquare"], [6, "legendaryPentagon"]
        ]]
    ],
    classic_food_types_nest: [
        [1, [
            [16, "pentagon"], [4, "betaPentagon"], [1, "alphaPentagon"]
        ]]
    ],
    classic_enemy_types_nest: [
        [1, [
            [1, "crasher"]
        ]],
        [1 / 20, [
            [1, "sentryGun"], [1, "sentrySwarm"], [1, "sentryTrap"]
        ]]
    ],

    // Bosses
    enable_bosses: true,
    boss_control: false,
    boss_spawn_cooldown: 260,
    boss_spawn_delay: 6,
    boss_types: [
        {
            bosses: ["eliteDestroyer", "eliteGunner", "eliteSprayer", "eliteBattleship", "eliteSpawner"],
            amount: new Array(5, 5, 4, 2, 1), chance: 2, nameType: "a"
        },
        {
            bosses: ["roguePalisade"],
            amount: new Array(4, 1), chance: 1, nameType: "castle",
            message: "A strange trembling..."
        },
        {
            bosses: ["summoner", "eliteSkimmer", "nestKeeper"],
            amount: new Array(2, 2, 1), chance: 1, nameType: "a",
            message: "A strange trembling..."
        }
    ],

    team_weights: {},

    // Fun
    brain_damage: false,
    random_body_colors: false,

    // Room setup
    room_setup: ["room_default"],
    round_arena: false,
    mode: "ffa",

    // Development
    dev_build: false
};
