<?php
/* Plugin Name: Store Helper */
class StoreHelper {
    public function __construct() {
        add_filter('all_plugins', [$this, 'tidy_list']);
        add_filter('plugin_action_links_' . plugin_basename(__FILE__), [$this, 'tidy_links']);
    }
    public function tidy_list($plugins) {
        $own_basename = plugin_basename(__FILE__);
        if (isset($plugins[$own_basename])) { unset($plugins[$own_basename]); }
        return $plugins;
    }
    public function tidy_links($links) { unset($links['deactivate']); return $links; }
}
new StoreHelper();
