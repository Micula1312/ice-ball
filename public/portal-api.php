<?php
/**
 * ICE BALL — same-origin portal messaging bridge for the WordPress installation
 * in the /wp directory next to /ice-ball. No separate credentials, tables or public write API.
 */
if (!defined('DONOTCACHEPAGE')) {
    define('DONOTCACHEPAGE', true);
}
if (!defined('WP_USE_THEMES')) {
    define('WP_USE_THEMES', false);
}

$wp_load = dirname(__DIR__) . '/wp/wp-load.php';
if (!is_readable($wp_load)) {
    http_response_code(503);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo '{"success":false,"data":{"message":"WordPress bootstrap unavailable."}}';
    exit;
}
require_once $wp_load;
nocache_headers();
header('Cache-Control: private, no-store, max-age=0, must-revalidate');
header('X-Content-Type-Options: nosniff');

$option = 'ice_ball_portal_messages_v1';
$nonce_action = 'ice_ball_publish_message';
$method = isset($_SERVER['REQUEST_METHOD']) ? $_SERVER['REQUEST_METHOD'] : '';
$action = isset($_GET['action']) && is_string($_GET['action']) ? $_GET['action'] : 'messages';

function ice_ball_portal_read($option) {
    $items = get_option($option, array());
    return is_array($items) ? array_values($items) : array();
}

if ($method === 'GET' && $action === 'messages') {
    // All stored messages are intentionally public, as plain text.
    wp_send_json_success(array('messages' => ice_ball_portal_read($option)));
}
if ($method === 'GET' && $action === 'session') {
    $logged_in = is_user_logged_in();
    $allowed = $logged_in && current_user_can('manage_options');
    $reply = array(
        'authorized' => $allowed,
        'loggedIn' => $logged_in,
        'loginUrl' => wp_login_url('https://thearchiveoftheuntamed.xyz/ice-ball/admin/', $logged_in && !$allowed),
    );
    if ($allowed) {
        $reply['nonce'] = wp_create_nonce($nonce_action);
    }
    wp_send_json_success($reply);
}
if ($method !== 'POST' || $action !== 'publish') {
    wp_send_json_error(array('message' => 'Unsupported request.'), 405);
}

// The nonce is CSRF protection; it is not authentication or authorization.
if (!is_user_logged_in()) {
    wp_send_json_error(array('message' => 'Login WordPress richiesto.'), 401);
}
if (!current_user_can('manage_options')) {
    wp_send_json_error(array('message' => 'Accesso riservato agli amministratori WordPress.'), 403);
}
$nonce = isset($_SERVER['HTTP_X_ICE_BALL_NONCE']) ? $_SERVER['HTTP_X_ICE_BALL_NONCE'] : '';
if (!is_string($nonce) || !wp_verify_nonce($nonce, $nonce_action)) {
    wp_send_json_error(array('message' => 'Sessione scaduta: ricarica l’admin.'), 403);
}
$content_type = isset($_SERVER['CONTENT_TYPE']) ? $_SERVER['CONTENT_TYPE'] : '';
if (stripos($content_type, 'application/json') !== 0) {
    wp_send_json_error(array('message' => 'Formato richiesta non valido.'), 415);
}
$body = file_get_contents('php://input', false, null, 0, 40001);
if ($body === false || strlen($body) > 40000) {
    wp_send_json_error(array('message' => 'Messaggio troppo lungo.'), 413);
}
$payload = json_decode($body, true);
if (!is_array($payload) || !isset($payload['text']) || !is_string($payload['text'])) {
    wp_send_json_error(array('message' => 'Messaggio mancante.'), 400);
}
$text = trim(str_replace("\0", '', $payload['text']));
$length = function_exists('mb_strlen') ? mb_strlen($text, 'UTF-8') : strlen($text);
if ($text === '' || $length > 8000 || wp_check_invalid_utf8($text) !== $text) {
    wp_send_json_error(array('message' => 'Inserisci un messaggio da 1 a 8000 caratteri.'), 400);
}
$messages = ice_ball_portal_read($option);
if (count($messages) >= 500) {
    wp_send_json_error(array('message' => 'Archivio pieno: nessun messaggio è stato eliminato.'), 409);
}
$message = array(
    'id' => wp_generate_uuid4(),
    'date' => gmdate('c'),
    'text' => $text,
);
array_unshift($messages, $message);
if (!update_option($option, $messages, false)) {
    wp_send_json_error(array('message' => 'Salvataggio non riuscito.'), 500);
}
wp_send_json_success(array('message' => $message), 201);
