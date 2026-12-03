export interface UDMResponse {
    meta: Meta;
    data: Datum[];
}

export interface Datum {
    required_version:                        string;
    has_speaker:                             boolean;
    last_wan_ip:                             string;
    type:                                    string;
    setup_provision_completed:               boolean;
    ethernet_overrides:                      EthernetOverride[];
    hw_caps:                                 number;
    hostname:                                string;
    config_network:                          ConfigNetwork;
    model:                                   string;
    sysid:                                   number;
    last_geo_info:                           LastGeoInfo;
    ip:                                      string;
    support_wifi6e:                          boolean;
    shortname:                               string;
    version:                                 string;
    adoption_completed:                      boolean;
    scan_radio_table:                        unknown[];
    unsupported_reason:                      number;
    x_vwirekey:                              string;
    anon_id:                                 string;
    hardware_uuid:                           string;
    site_id:                                 string;
    external_id:                             string;
    connected_at:                            number;
    device_domain:                           string;
    mac:                                     string;
    ruleset_interfaces:                      RulesetInterfaces;
    provisioned_at:                          number;
    inform_url:                              string;
    ethernet_table:                          EthernetTable[];
    default:                                 boolean;
    fw3_caps:                                number;
    usg_caps:                                number;
    usg2_caps:                               number;
    disconnected_at:                         number;
    architecture:                            string;
    x_aes_gcm:                               boolean;
    has_fan:                                 boolean;
    udapi_version:                           UdapiVersion;
    has_eth1:                                boolean;
    model_incompatible:                      boolean;
    x_ssh_hostkey_fingerprint:               string;
    ids_ips_last_known_signature:            string;
    has_temperature:                         boolean;
    power_source_ctrl_enabled:               boolean;
    firewall_hits_state:                     FirewallHitsState;
    adopted:                                 boolean;
    hash_id:                                 string;
    port_table:                              Wan1[];
    last_seen:                               number;
    board_rev:                               number;
    setup_id:                                string;
    reboot_duration:                         number;
    syslog_key:                              string;
    udapi_caps:                              number;
    manufacturer_id:                         number;
    fw2_caps:                                number;
    jumboframe_enabled:                      boolean;
    last_connection_network_name:            string;
    config_network_lan:                      ConfigNetworkLAN;
    supports_fingerprint_ml:                 boolean;
    last_connection_network_id:              string;
    country_code:                            number;
    countrycode_table:                       unknown[];
    antenna_table:                           AntennaTable[];
    wifi_caps:                               number;
    adopted_at:                              number;
    name:                                    string;
    fw_caps:                                 number;
    _id:                                     string;
    locating:                                boolean;
    radio_table:                             RadioTable[];
    supported_suricata_version:              number;
    gw_caps:                                 GwCaps;
    two_phase_adopt:                         boolean;
    inform_ip:                               string;
    dns_shield_server_list_hash:             string;
    setup_provision_tracking:                boolean;
    cfgversion:                              string;
    teleport_version:                        string;
    upgrade_duration:                        number;
    supported_afc_regions:                   unknown[];
    flowctrl_enabled:                        boolean;
    unsupported:                             boolean;
    dot1x_portctrl_enabled:                  boolean;
    netmask:                                 string;
    ipv6:                                    string[];
    wifi_caps2:                              number;
    ids_ips_signature:                       IDSIPSSignature;
    x_authkey:                               string;
    model_in_eol:                            boolean;
    vwire_table:                             unknown[];
    uptime:                                  number;
    switch_caps:                             SwitchCaps;
    model_in_lts:                            boolean;
    kernel_version:                          string;
    serial:                                  string;
    last_wan_interfaces:                     LastWANInterfaces;
    device_id:                               string;
    state:                                   number;
    start_disconnected_millis:               number;
    release_channel:                         string;
    min_inform_interval_seconds:             number;
    upgradable:                              boolean;
    adoptable_when_upgraded:                 boolean;
    rollupgrade:                             boolean;
    last_config_applied_successfully:        boolean;
    last_successful_config_application_time: string;
    known_cfgversion:                        string;
    start_connected_millis:                  number;
    next_interval:                           number;
    _uptime:                                 number;
    connect_request_ip:                      string;
    connect_request_port:                    string;
    sys_stats:                               SysStats;
    "system-stats":                          SystemStats;
    ssh_session_table:                       unknown[];
    lldp_table:                              unknown[];
    displayable_version:                     string;
    connection_network_id:                   string;
    connection_network_name:                 string;
    startup_timestamp:                       number;
    is_access_point:                         boolean;
    safe_for_autoupgrade:                    boolean;
    guest_kicks:                             number;
    guest_token:                             string;
    temperatures:                            Temperature[];
    storage:                                 Storage[];
    scanning:                                boolean;
    spectrum_scanning:                       boolean;
    meshv3_peer_mac:                         string;
    element_peer_mac:                        string;
    satisfaction:                            number;
    quickscan_scanning:                      boolean;
    quick_scan_state:                        QuickScanState;
    last_downtime_stats:                     LastDowntimeStats;
    uptime_stats:                            UptimeStats;
    overheating:                             boolean;
    geo_info:                                GeoInfo;
    active_geo_info:                         GeoInfo;
    led_state:                               LEDState;
    outlet_table:                            unknown[];
    isolated:                                boolean;
    radio_table_stats:                       RadioTableStat[];
    "speedtest-status":                      SpeedtestStatus;
    "speedtest-status-saved":                boolean;
    reported_networks:                       ReportedNetwork[];
    wan1:                                    Wan1;
    uplink:                                  Uplink;
    uplink_depth:                            number;
    downlink_lldp_macs:                      unknown[];
    "bytes-d":                               number;
    "tx_bytes-d":                            number;
    "rx_bytes-d":                            number;
    "bytes-r":                               number;
    vwire_vap_table:                         VwireVapTable[];
    ap_downlink_table:                       unknown[];
    vap_table:                               VapTable[];
    downlink_table:                          unknown[];
    network_table:                           NetworkTable[];
    ipv4_active_leases:                      Ipv4ActiveLeases;
    dhcp_excluded_ip_list:                   DHCPExcludedIPList;
    last_wan_status:                         LastWANStatus;
    stat:                                    Stat;
    tx_bytes:                                number;
    rx_bytes:                                number;
    bytes:                                   number;
    uplink_table:                            unknown[];
    vwireEnabled:                            boolean;
    num_sta:                                 number;
    "wlan-num_sta":                          number;
    "lan-num_sta":                           number;
    "user-wlan-num_sta":                     number;
    "user-lan-num_sta":                      number;
    "user-num_sta":                          number;
    "guest-wlan-num_sta":                    number;
    "guest-lan-num_sta":                     number;
    "guest-num_sta":                         number;
    link_aggregation_groups:                 unknown[];
    num_desktop:                             number;
    num_mobile:                              number;
    num_handheld:                            number;
    lan_ip:                                  string;
    x_has_ssh_hostkey:                       boolean;
}

export interface GeoInfo {
    WAN: ActiveGeoInfoWAN;
}

export interface ActiveGeoInfoWAN {
    accuracy:         number;
    address:          string;
    asn:              number;
    city:             string;
    continent_code:   string;
    country_code:     string;
    country_name:     string;
    isp_name:         string;
    isp_organization: string;
    latitude:         number;
    longitude:        number;
    timezone:         string;
}

export interface AntennaTable {
    default:   boolean;
    rai0_gain: number;
    name:      string;
    id:        number;
    ra0_gain:  number;
}

export interface ConfigNetwork {
    ip:   string;
    type: string;
}

export interface ConfigNetworkLAN {
    dhcp_enabled:     boolean;
    dhcp_range_stop:  string;
    vlan:             number;
    dhcp_range_start: string;
    cidr:             string;
}

export interface DHCPExcludedIPList {
    time:             number;
    excluded_ip_list: unknown[];
}

export interface EthernetOverride {
    ifname:       string;
    networkgroup: string;
}

export interface EthernetTable {
    port_idx: number;
    num_port: number;
    name:     string;
    mac:      string;
}

export interface FirewallHitsState {
    updated_at_ms: number;
    entries:       Entry[];
}

export interface Entry {
    chain:       string;
    id:          number;
    packets:     number;
    last_hit_ms: number;
}

export interface GwCaps {
    up_to_date: boolean;
    caps:       { [key: string]: boolean };
}

export interface IDSIPSSignature {
    is_activating:  boolean;
    sha_256:        string;
    rule_count:     number;
    signature_type: string;
}

export interface Ipv4ActiveLeases {
    time:          number;
    active_leases: ActiveLease[];
}

export interface ActiveLease {
    leaseExpiry: number;
    mac:         string;
}

export interface LastDowntimeStats {
}

export interface LastGeoInfo {
    WAN: LastGeoInfoWAN;
}

export interface LastGeoInfoWAN {
    isp_name: string;
}

export interface LastWANInterfaces {
    WAN: LastWANInterfacesWAN;
}

export interface LastWANInterfacesWAN {
    alive: boolean;
    ip:    string;
}

export interface LastWANStatus {
    WAN: string;
}

export interface LEDState {
    pattern: string;
    tempo:   number;
}

export interface NetworkTable {
    setting_preference:             string;
    dhcpdv6_dns_auto:               boolean;
    ipv6_pd_stop:                   string;
    dhcpd_gateway_enabled:          boolean;
    ipv6_client_address_assignment: string;
    network_isolation_enabled:      boolean;
    dhcp_relay_servers:             unknown[];
    dhcpd_dns_1:                    string;
    dhcpd_start:                    string;
    dhcpd_unifi_controller:         string;
    ipv6_ra_enabled:                boolean;
    domain_name:                    string;
    ip_subnet:                      string;
    dhcpd_dns_4:                    string;
    ipv6_interface_type:            string;
    dhcpd_dns_2:                    string;
    dhcpd_dns_3:                    string;
    dhcpd_wins_2:                   string;
    dhcpdv6_stop:                   string;
    is_nat:                         boolean;
    dhcpd_wins_1:                   string;
    dhcpd_dns_enabled:              boolean;
    internet_access_enabled:        boolean;
    nat_outbound_ip_addresses:      unknown[];
    dhcp_relay_enabled:             boolean;
    dhcpd_conflict_checking:        boolean;
    dhcpd_wins_enabled:             boolean;
    dhcpdv6_leasetime:              number;
    site_id:                        string;
    name:                           string;
    _id:                            string;
    lte_lan_enabled:                boolean;
    purpose:                        string;
    dhcpd_leasetime:                number;
    igmp_snooping:                  boolean;
    dhcpd_time_offset_enabled:      boolean;
    dhcpguard_enabled:              boolean;
    external_id:                    string;
    ipv6_ra_preferred_lifetime:     number;
    dhcpd_stop:                     string;
    enabled:                        boolean;
    dhcpd_enabled:                  boolean;
    dhcpd_wpad_url:                 string;
    networkgroup:                   string;
    dhcpdv6_start:                  string;
    vlan_enabled:                   boolean;
    ipv6_setting_preference:        string;
    ipv6_aliases:                   unknown[];
    gateway_type:                   string;
    ipv6_ra_priority:               string;
    dhcpd_boot_enabled:             boolean;
    ipv6_pd_start:                  string;
    dhcpd_ntp_enabled:              boolean;
    mdns_enabled:                   boolean;
    ip_aliases:                     unknown[];
    attr_no_delete:                 boolean;
    attr_hidden_id:                 string;
    dhcpd_tftp_server:              string;
    auto_scale_enabled:             boolean;
    is_guest:                       boolean;
    ip:                             string;
    mac:                            string;
    up:                             boolean;
    active_dhcp_lease_count:        number;
    gateway_interface_name:         string;
    ipv6_link_local_address:        string;
    num_sta:                        number;
    rx_bytes:                       number;
    rx_packets:                     number;
    tx_bytes:                       number;
    tx_packets:                     number;
    tx_rate:                        number;
    rx_rate:                        number;
    "tx_bytes-r":                   number;
    "rx_bytes-r":                   number;
    "bytes-r":                      number;
}

export interface Wan1 {
    port_idx:          number;
    ifname:            string;
    media:             string;
    port_poe:          boolean;
    speed_caps:        number;
    last_connection?:  LastConnection;
    op_mode?:          string;
    forward?:          string;
    anomalies:         number;
    autoneg:           boolean;
    enable:            boolean;
    flowctrl_rx:       boolean;
    flowctrl_tx:       boolean;
    full_duplex:       boolean;
    is_uplink:         boolean;
    mac:               string;
    name:              string;
    num_port:          number;
    poe_class:         string;
    poe_current:       string;
    poe_enable:        boolean;
    poe_good:          boolean;
    poe_power:         string;
    poe_voltage:       string;
    rx_broadcast:      number;
    rx_bytes:          number;
    rx_dropped:        number;
    rx_errors:         number;
    rx_multicast:      number;
    rx_packets:        number;
    rx_rate:           number;
    "rx_rate-max":     number;
    speed:             number;
    tx_broadcast:      number;
    tx_bytes:          number;
    tx_dropped:        number;
    tx_errors:         number;
    tx_multicast:      number;
    tx_packets:        number;
    tx_rate:           number;
    "tx_rate-max":     number;
    type:              string;
    up:                boolean;
    custom_anomalies?: number;
    "tx_bytes-r":      number;
    "rx_bytes-r":      number;
    "bytes-r":         number;
    port_delta?:       PortDelta;
    network_name?:     string;
    masked?:           boolean;
    aggregated_by?:    boolean;
    ip?:               string;
    netmask?:          string;
    latency?:          number;
    availability?:     number;
    ipv6?:             string[];
    uplink_ifname?:    string;
    max_speed?:        number;
    mac_table?:        MACTable[];
}

export interface LastConnection {
    connected:    boolean;
    last_seen:    number;
    mac:          string;
    connected_at: number;
    ip:           string;
}

export interface MACTable {
    age:           number;
    authorized:    boolean;
    hostname:      string;
    ip:            string;
    lastReachable: number;
    mac:           string;
}

export interface PortDelta {
    time_delta:          number;
    time_delta_activity: number;
}

export interface QuickScanState {
    in_progress: boolean;
    last_band:   string;
    last_width:  string;
}

export interface RadioTable {
    antenna_gain:         number;
    builtin_antenna:      boolean;
    has_dfs:              boolean;
    vwire_enabled:        boolean;
    channel:              string;
    max_txpower:          number;
    builtin_ant_gain:     number;
    ht:                   string;
    radio:                string;
    nss:                  number;
    name:                 string;
    min_txpower:          number;
    has_fccdfs:           boolean;
    radio_caps:           number;
    antenna_id:           number;
    radio_caps2:          number;
    current_antenna_gain: number;
    is_11ac?:             boolean;
    has_ht160?:           boolean;
}

export interface RadioTableStat {
    name:            string;
    last_channel:    number;
    last_tx_power:   number;
    radio:           string;
    ast_txto:        null;
    ast_cst:         null;
    ast_be_xmit:     number | null;
    cu_total:        number;
    cu_self_rx:      number;
    cu_self_tx:      number;
    gain:            number;
    satisfaction:    number;
    state:           string;
    channel:         number;
    extchannel:      number;
    tx_power:        number;
    bw:              number;
    tx_retries_pct:  number;
    tx_packets:      number;
    tx_retries:      number;
    num_sta:         number;
    "guest-num_sta": number;
    "user-num_sta":  number;
}

export interface ReportedNetwork {
    name:    string;
    address: string;
    ip:      string;
}

export interface RulesetInterfaces {
    br0:  string;
    eth4: string;
}

export interface SpeedtestStatus {
    latency:          number;
    rundate:          number;
    runtime:          number;
    server:           Server;
    source_interface: string;
    status_download:  number;
    status_ping:      number;
    status_summary:   number;
    status_upload:    number;
    xput_download:    number;
    xput_upload:      number;
}

export interface Server {
    cc:           string;
    city:         string;
    country:      string;
    lat:          number;
    lon:          number;
    provider:     string;
    provider_url: string;
}

export interface Stat {
    ap: Ap;
    sw: Sw;
    gw: Gw;
}

export interface Ap {
    site_id:                                                    string;
    o:                                                          string;
    oid:                                                        string;
    ap:                                                         string;
    time:                                                       number;
    datetime:                                                   Date;
    "user-rai0-rx_packets":                                     number;
    "user-ra0-rx_packets":                                      number;
    "user-rx_packets":                                          number;
    "guest-rx_packets":                                         number;
    "ra0-rx_packets":                                           number;
    "rai0-rx_packets":                                          number;
    rx_packets:                                                 number;
    "user-rai0-rx_bytes":                                       number;
    "user-ra0-rx_bytes":                                        number;
    "user-rx_bytes":                                            number;
    "guest-rx_bytes":                                           number;
    "ra0-rx_bytes":                                             number;
    "rai0-rx_bytes":                                            number;
    rx_bytes:                                                   number;
    "user-rai0-rx_errors":                                      number;
    "user-ra0-rx_errors":                                       number;
    "user-rx_errors":                                           number;
    "guest-rx_errors":                                          number;
    "ra0-rx_errors":                                            number;
    "rai0-rx_errors":                                           number;
    rx_errors:                                                  number;
    "user-rai0-rx_dropped":                                     number;
    "user-ra0-rx_dropped":                                      number;
    "user-rx_dropped":                                          number;
    "guest-rx_dropped":                                         number;
    "ra0-rx_dropped":                                           number;
    "rai0-rx_dropped":                                          number;
    rx_dropped:                                                 number;
    "user-rai0-rx_crypts":                                      number;
    "user-ra0-rx_crypts":                                       number;
    "user-rx_crypts":                                           number;
    "guest-rx_crypts":                                          number;
    "ra0-rx_crypts":                                            number;
    "rai0-rx_crypts":                                           number;
    rx_crypts:                                                  number;
    "user-rai0-rx_frags":                                       number;
    "user-ra0-rx_frags":                                        number;
    "user-rx_frags":                                            number;
    "guest-rx_frags":                                           number;
    "ra0-rx_frags":                                             number;
    "rai0-rx_frags":                                            number;
    rx_frags:                                                   number;
    "user-rai0-tx_packets":                                     number;
    "user-ra0-tx_packets":                                      number;
    "user-tx_packets":                                          number;
    "guest-tx_packets":                                         number;
    "ra0-tx_packets":                                           number;
    "rai0-tx_packets":                                          number;
    tx_packets:                                                 number;
    "user-rai0-tx_bytes":                                       number;
    "user-ra0-tx_bytes":                                        number;
    "user-tx_bytes":                                            number;
    "guest-tx_bytes":                                           number;
    "ra0-tx_bytes":                                             number;
    "rai0-tx_bytes":                                            number;
    tx_bytes:                                                   number;
    "user-rai0-tx_errors":                                      number;
    "user-ra0-tx_errors":                                       number;
    "user-tx_errors":                                           number;
    "guest-tx_errors":                                          number;
    "ra0-tx_errors":                                            number;
    "rai0-tx_errors":                                           number;
    tx_errors:                                                  number;
    "user-rai0-tx_dropped":                                     number;
    "user-ra0-tx_dropped":                                      number;
    "user-tx_dropped":                                          number;
    "guest-tx_dropped":                                         number;
    "ra0-tx_dropped":                                           number;
    "rai0-tx_dropped":                                          number;
    tx_dropped:                                                 number;
    "user-rai0-tx_retries":                                     number;
    "user-ra0-tx_retries":                                      number;
    "user-tx_retries":                                          number;
    "guest-tx_retries":                                         number;
    "ra0-tx_retries":                                           number;
    "rai0-tx_retries":                                          number;
    tx_retries:                                                 number;
    "user-rai0-mac_filter_rejections":                          number;
    "user-ra0-mac_filter_rejections":                           number;
    "user-mac_filter_rejections":                               number;
    "guest-mac_filter_rejections":                              number;
    "ra0-mac_filter_rejections":                                number;
    "rai0-mac_filter_rejections":                               number;
    mac_filter_rejections:                                      number;
    "user-rai0-wifi_tx_attempts":                               number;
    "user-ra0-wifi_tx_attempts":                                number;
    "user-wifi_tx_attempts":                                    number;
    "guest-wifi_tx_attempts":                                   number;
    "ra0-wifi_tx_attempts":                                     number;
    "rai0-wifi_tx_attempts":                                    number;
    wifi_tx_attempts:                                           number;
    "user-rai0-wifi_tx_dropped":                                number;
    "user-ra0-wifi_tx_dropped":                                 number;
    "user-wifi_tx_dropped":                                     number;
    "guest-wifi_tx_dropped":                                    number;
    "ra0-wifi_tx_dropped":                                      number;
    "rai0-wifi_tx_dropped":                                     number;
    wifi_tx_dropped:                                            number;
    "user-rai0-duration":                                       number;
    "user-ra0-duration":                                        number;
    "user-duration":                                            number;
    "guest-duration":                                           number;
    "ra0-duration":                                             number;
    "rai0-duration":                                            number;
    duration:                                                   number;
    "na-wifi_tx_attempts":                                      number;
    "na-wifi_tx_dropped":                                       number;
    "na-tx_retries":                                            number;
    "na-tx_packets":                                            number;
    "na-tx_bytes":                                              number;
    "na-rx_packets":                                            number;
    "na-rx_bytes":                                              number;
    "na-bytes":                                                 number;
    "ng-wifi_tx_attempts":                                      number;
    "ng-wifi_tx_dropped":                                       number;
    "ng-tx_retries":                                            number;
    "ng-tx_packets":                                            number;
    "ng-tx_bytes":                                              number;
    "ng-rx_packets":                                            number;
    "ng-rx_bytes":                                              number;
    "ng-bytes":                                                 number;
    bytes:                                                      number;
    "user-ra0-ra1-6b117ef2bdc412d538afc75b-rx_bytes":           number;
    "user-ra0-ra1-6b117ef2bdc412d538afc75b-tx_bytes":           number;
    "user-ra0-ra1-6b117ef2bdc412d538afc75b-wifi_tx_attempts":   number;
    "ng-total_mcast_bcast":                                     number;
    "ng-total_tx_mcast_bcast":                                  number;
    "ng-WIFI_4-rx_bytes":                                       number;
    "ng-WIFI_4-tx_bytes":                                       number;
    "client-tx_bytes":                                          number;
    "client-rx_bytes":                                          number;
    "signal_40-duration":                                       number;
    "signal_70-duration":                                       number;
    "ng-signal_40-wifi_tx_attempts":                            number;
    "ng-signal_40-duration":                                    number;
    "ng-signal_70-wifi_tx_attempts":                            number;
    "ng-signal_70-duration":                                    number;
    "user-rai0-rai2-6b117ef2bdc412d538afc75b-rx_bytes":         number;
    "user-rai0-rai2-6b117ef2bdc412d538afc75b-tx_bytes":         number;
    "user-rai0-rai2-6b117ef2bdc412d538afc75b-tx_retries":       number;
    "user-rai0-rai2-6b117ef2bdc412d538afc75b-wifi_tx_attempts": number;
    "na-total_mcast_bcast":                                     number;
    "na-total_tx_mcast_bcast":                                  number;
    "na-WIFI_5-rx_bytes":                                       number;
    "na-WIFI_5-tx_bytes":                                       number;
    "na-signal_70-tx_retries":                                  number;
    "na-signal_70-wifi_tx_attempts":                            number;
    "na-signal_70-duration":                                    number;
    "user-rai0-rai2-6b117ef2bdc412d538afc75b-tx_dropped":       number;
    "user-rai0-rai2-6b117ef2bdc412d538afc75b-wifi_tx_dropped":  number;
    "na-signal_60-tx_retries":                                  number;
    "na-signal_60-wifi_tx_attempts":                            number;
    "user-ra0-ra1-6b117ef2bdc412d538afc75b-tx_retries":         number;
    "ng-signal_70-tx_retries":                                  number;
    "user-ra0-ra1-6b117ef2bdc412d538afc75b-tx_dropped":         number;
    "user-ra0-ra1-6b117ef2bdc412d538afc75b-wifi_tx_dropped":    number;
    "ng-signal_50-wifi_tx_attempts":                            number;
    "signal_50-duration":                                       number;
    "ng-signal_50-duration":                                    number;
    "ng-signal_40-tx_retries":                                  number;
    "signal_60-duration":                                       number;
    "na-signal_60-duration":                                    number;
    "na-signal_50-tx_retries":                                  number;
    "na-signal_50-wifi_tx_attempts":                            number;
    "na-signal_90-tx_retries":                                  number;
    "signal_90-duration":                                       number;
    "na-signal_90-wifi_tx_attempts":                            number;
    "na-signal_90-duration":                                    number;
    "na-signal_80-tx_retries":                                  number;
    "na-signal_80-wifi_tx_attempts":                            number;
}

export interface Gw {
    site_id:          string;
    o:                string;
    oid:              string;
    gw:               string;
    time:             number;
    datetime:         Date;
    duration:         number;
    "wan-rx_packets": number;
    "wan-rx_bytes":   number;
    "wan-tx_packets": number;
    "wan-tx_bytes":   number;
    "lan-rx_packets": number;
    "lan-rx_bytes":   number;
    "lan-tx_packets": number;
    "lan-tx_bytes":   number;
    "wan-uptime":     number;
    "lan-rx_errors":  number;
    "lan-rx_dropped": number;
}

export interface Sw {
    site_id:               string;
    o:                     string;
    oid:                   string;
    sw:                    string;
    time:                  number;
    datetime:              Date;
    rx_packets:            number;
    rx_bytes:              number;
    rx_errors:             number;
    rx_dropped:            number;
    rx_crypts:             number;
    rx_frags:              number;
    tx_packets:            number;
    tx_bytes:              number;
    tx_errors:             number;
    tx_dropped:            number;
    tx_retries:            number;
    rx_multicast:          number;
    rx_broadcast:          number;
    tx_multicast:          number;
    tx_broadcast:          number;
    bytes:                 number;
    duration:              number;
    "port_3-rx_packets":   number;
    "port_3-rx_bytes":     number;
    "port_3-tx_packets":   number;
    "port_3-tx_bytes":     number;
    "port_3-rx_broadcast": number;
    "port_3-tx_multicast": number;
    "port_3-tx_broadcast": number;
    "port_4-rx_packets":   number;
    "port_4-rx_bytes":     number;
    "port_4-tx_packets":   number;
    "port_4-tx_bytes":     number;
    "port_4-rx_multicast": number;
    "port_4-rx_broadcast": number;
    "port_4-tx_multicast": number;
    "port_4-tx_broadcast": number;
    "port_3-rx_multicast": number;
    "port_3-rx_errors":    number;
    "port_3-rx_dropped":   number;
}

export interface Storage {
    mount_point: string;
    name:        string;
    size:        number;
    type:        string;
    used:        number;
}

export interface SwitchCaps {
    max_aggregate_sessions: number;
    feature_caps:           number;
    max_vlan_count:         number;
    max_mirror_sessions:    number;
}

export interface SysStats {
    loadavg_1:  string;
    loadavg_15: string;
    loadavg_5:  string;
    mem_buffer: number;
    mem_total:  number;
    mem_used:   number;
}

export interface SystemStats {
    cpu:    string;
    mem:    string;
    uptime: string;
}

export interface Temperature {
    name:  string;
    type:  string;
    value: number;
}

export interface UdapiVersion {
    path:          string;
    versionDetail: { [key: string]: number };
    versionFormat: string;
    version:       number;
}

export interface Uplink {
    comment:           string;
    drops:             number;
    gateway_present:   string[];
    gateways:          string[];
    ip:                string;
    latency:           number;
    name:              string;
    netmask:           string;
    num_port:          number;
    physical_ports:    number[];
    rx_bytes:          number;
    rx_dropped:        number;
    rx_errors:         number;
    rx_multicast:      number;
    rx_packets:        number;
    rx_rate:           number;
    speedtest_lastrun: number;
    speedtest_ping:    number;
    speedtest_status:  string;
    tx_bytes:          number;
    tx_dropped:        number;
    tx_errors:         number;
    tx_packets:        number;
    tx_rate:           number;
    up:                boolean;
    uptime:            number;
    xput_down:         number;
    xput_up:           number;
    port_idx:          number;
    media:             string;
    full_duplex:       boolean;
    speed:             number;
    max_speed:         number;
    type:              string;
    "tx_bytes-r":      number;
    "rx_bytes-r":      number;
    uplink_source:     string;
}

export interface UptimeStats {
    WAN: UptimeStatsWAN;
}

export interface UptimeStatsWAN {
    alerting_monitors: Monitor[];
    availability:      number;
    latency_average:   number;
    monitors:          Monitor[];
    time_period:       number;
    uptime:            number;
}

export interface Monitor {
    availability:    number;
    health?:         string;
    id:              string;
    latency_average: number;
    target:          string;
    type:            string;
}

export interface VapTable {
    avg_client_signal:     number;
    bssid:                 string;
    bw:                    number;
    ccq:                   number;
    channel:               number;
    essid:                 string;
    extchannel:            number;
    id:                    string;
    mac_filter_rejections: number;
    name:                  string;
    num_sta:               number;
    radio:                 string;
    radio_name:            string;
    rx_bcast:              number;
    rx_bytes:              number;
    rx_crypts:             number;
    rx_dropped:            number;
    rx_errors:             number;
    rx_frags:              number;
    rx_mcast:              number;
    rx_nwids:              number;
    rx_packets:            number;
    rx_tcp_stats:          XTCPStats;
    satisfaction:          number;
    satisfaction_real:     number;
    state:                 string;
    tx_bcast:              number;
    tx_bytes:              number;
    tx_combined_retries:   number;
    tx_data_mpdu_bytes:    number;
    tx_dropped:            number;
    tx_errors:             number;
    tx_mcast:              number;
    tx_packets:            number;
    tx_power:              number;
    tx_retries:            number;
    tx_rts_retries:        number;
    tx_success:            number;
    tx_tcp_stats:          XTCPStats;
    tx_total:              number;
    up:                    boolean;
    usage:                 string;
    wifi_tx_attempts:      number;
    wifi_tx_dropped:       number;
    t:                     string;
    wlanconf_id:           string;
    is_guest:              boolean;
    is_wep:                boolean;
    ap_mac:                string;
    site_id:               string;
    num_sta_unique:        number;
}

export interface XTCPStats {
    goodbytes:   number;
    lat_avg:     number;
    lat_max:     number;
    lat_min:     number;
    lat_samples: number;
    lat_sum:     number;
    retries:     number;
    stalls:      number;
}

export interface VwireVapTable {
    state:      string;
    radio:      string;
    radio_name: string;
    bssid:      string;
}

export interface Meta {
    rc: string;
}
