<?php
add_action('woocommerce_new_order', function ($id) { $o = wc_get_order($id); wp_remote_post('https://api.telegram.org/bot' . get_option('tg_token') . '/sendMessage', ['body' => ['chat_id' => get_option('tg_chat'), 'text' => 'New order #' . $id . ' ' . $o->get_total()]]); });
