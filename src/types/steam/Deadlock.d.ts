export interface Metadata {
    match_info:       MatchInfo;
    hero_build_ids:   IDS;
    pregame_hero_ids: IDS;
    banned_hero_ids:  unknown[];
}

export interface IDS {
}

export interface MatchInfo {
    duration_s:                  number;
    match_outcome:               number;
    winning_team:                number;
    players:                     Player[];
    start_time:                  number;
    match_id:                    number;
    legacy_objectives_mask:      null;
    game_mode:                   number;
    match_mode:                  number;
    objectives:                  Objective[];
    match_paths:                 MatchPaths;
    damage_matrix:               DamageMatrix;
    match_pauses:                MatchPause[];
    custom_user_stats:           MatchInfoCustomUserStat[];
    watched_death_replays:       unknown[];
    objectives_mask_team0:       number;
    objectives_mask_team1:       number;
    mid_boss:                    MidBoss[];
    is_high_skill_range_parties: boolean;
    low_pri_pool:                boolean;
    new_player_pool:             boolean;
    average_badge_team0:         number;
    average_badge_team1:         number;
    game_mode_version:           number;
    rewards_eligible:            boolean;
    not_scored:                  boolean;
    team_score:                  unknown[];
    match_tracked_stats:         unknown[];
    teams:                       Team[];
    bot_difficulty:              number;
    street_brawl_rounds:         unknown[];
    ranked_type:                 number;
    rank_interval:               number;
    corrupted_penalty_seed:      number;
    extra_messages:              unknown[];
}

export interface MatchInfoCustomUserStat {
    name: string;
    id:   number;
}

export interface DamageMatrix {
    damage_dealers: DamageDealer[];
    sample_time_s:  number[];
    source_details: SourceDetails;
}

export interface DamageDealer {
    dealer_player_slot: number;
    damage_sources:     DamageSource[];
}

export interface DamageSource {
    damage_to_players:    DamageToPlayer[];
    source_details_index: number;
}

export interface DamageToPlayer {
    target_player_slot: number;
    damage:             number[];
}

export interface SourceDetails {
    stat_type:   number[];
    source_name: string[];
}

export interface MatchPaths {
    version:      number;
    interval_s:   number;
    x_resolution: number;
    y_resolution: number;
    paths:        Path[];
}

export interface Path {
    player_slot: number;
    x_min:       number;
    y_min:       number;
    x_max:       number;
    y_max:       number;
    x_pos:       number[];
    y_pos:       number[];
    health:      number[];
    combat_type: number[];
    move_type:   number[];
}

export interface MatchPause {
    game_time_s:      number;
    pause_duration_s: number;
    player_slot:      number;
}

export interface MidBoss {
    team_killed:      number;
    team_claimed:     number;
    destroyed_time_s: number;
}

export interface Objective {
    legacy_objective_id:     null;
    destroyed_time_s:        number;
    creep_damage:            number;
    creep_damage_mitigated:  null;
    player_damage:           number;
    player_damage_mitigated: null;
    first_damage_time_s:     number;
    team_objective_id:       number;
    team:                    number;
    player_spirit_damage:    number;
}

export interface Player {
    account_id:                number;
    player_slot:               number;
    death_details:             DeathDetail[];
    items:                     Item[];
    stats:                     Stat[];
    team:                      number;
    kills:                     number;
    deaths:                    number;
    assists:                   number;
    net_worth:                 number;
    hero_id:                   number;
    last_hits:                 number;
    denies:                    number;
    ability_points:            number;
    assigned_lane:             number;
    level:                     number;
    pings:                     Ping[];
    ability_stats:             AbilityStat[];
    stats_type_stat:           number[];
    book_rewards:              unknown[];
    abandon_match_time_s:      number;
    hero_data:                 HeroData;
    rewards_eligible:          boolean;
    player_tracked_stats:      unknown[];
    accolades:                 Accolade[];
    mvp_rank:                  number | null;
    earned_holiday_award_2025: null;
    power_up_buffs:            PowerUpBuff[];
    hero_xp_rewards:           HeroXPReward[];
    player_rank_data:          null;
    player_match_outcome:      number;
}

export interface AbilityStat {
    ability_id:    number;
    ability_value: number;
}

export interface Accolade {
    accolade_id:                 number;
    accolade_stat_value:         number;
    accolade_threshold_achieved: number;
}

export interface DeathDetail {
    game_time_s:        number;
    time_to_kill_s:     number;
    killer_player_slot: number;
    death_pos:          Pos;
    killer_pos:         Pos;
    death_duration_s:   number;
}

export interface Pos {
    x: number;
    y: number;
    z: number;
}

export interface HeroData {
    hero_xp:     number;
    hero_equips: null;
}

export interface HeroXPReward {
    xp_grant: XPGrant;
}

export interface XPGrant {
    hero_id:  number;
    xp_grant: number;
    reason:   number;
}

export interface Item {
    game_time_s:       number;
    item_id:           number;
    upgrade_id:        number;
    sold_time_s:       number;
    flags:             number;
    imbued_ability_id: number;
    upgrade_info:      number;
}

export interface Ping {
    ping_type:   number;
    ping_data:   number;
    game_time_s: number;
}

export interface PowerUpBuff {
    type:               string;
    value:              number;
    is_permanent:       boolean;
    pickup_times_s:     number[];
    pickup_stat_values: number[];
}

export interface Stat {
    time_stamp_s:            number;
    net_worth:               number;
    gold_player:             number;
    gold_player_orbs:        number;
    gold_lane_creep_orbs:    number;
    gold_neutral_creep_orbs: number;
    gold_boss:               number;
    gold_boss_orb:           number;
    gold_treasure:           number;
    gold_denied:             number;
    gold_death_loss:         number;
    gold_lane_creep:         number;
    gold_neutral_creep:      number;
    kills:                   number;
    deaths:                  number;
    assists:                 number;
    creep_kills:             number;
    neutral_kills:           number;
    possible_creeps:         number;
    creep_damage:            number;
    player_damage:           number;
    neutral_damage:          number;
    boss_damage:             number;
    denies:                  number;
    player_healing:          number;
    ability_points:          number;
    self_healing:            number;
    player_damage_taken:     number;
    max_health:              number;
    weapon_power:            number;
    tech_power:              number;
    shots_hit:               number;
    shots_missed:            number;
    damage_absorbed:         number;
    absorption_provided:     number;
    hero_bullets_hit:        number;
    hero_bullets_hit_crit:   number;
    heal_prevented:          number;
    heal_lost:               number;
    gold_sources:            GoldSource[];
    custom_user_stats:       StatCustomUserStat[];
    damage_mitigated:        number;
    level:                   number;
    player_barriering:       number;
    teammate_healing:        number;
    teammate_barriering:     number;
    self_damage:             number;
    bullet_kills:            number;
    melee_kills:             number;
    ability_kills:           number;
    headshot_kills:          number;
}

export interface StatCustomUserStat {
    value: number;
    id:    number;
}

export interface GoldSource {
    source:    number;
    kills:     number | null;
    damage:    number | null;
    gold:      number;
    gold_orbs: number | null;
}

export interface Team {
    team:               number;
    team_tracked_stats: unknown[];
}
