<?php
defined('ABSPATH') || exit;
function ardom_data() {
    static $data;
    return $data ??= json_decode(require __DIR__ . '/content.php', true, 512, JSON_THROW_ON_ERROR);
}
function ardom_ids() {
    return (array) get_option('ardom_page_ids', []);
}
function ardom_route($id) {
    return array_search((int) $id, ardom_ids(), true);
}
function ardom_assets() {
    return get_template_directory_uri() . '/assets';
}
add_action('after_setup_theme', function () {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('responsive-embeds');
    add_theme_support('html5', ['style', 'script', 'gallery', 'caption']);
});
require_once __DIR__ . '/setup.php';
require_once __DIR__ . '/sections.php';

add_filter('page_link', function ($link, $id) {
    $route = ardom_route($id);
    return $route === false ? $link : home_url($route);
}, 10, 2);

// Resolve the original paths even when WordPress would interpret them as search or pagination.
add_action('parse_request', function ($wp) {
    $path = '/' . trim($wp->request, '/');
    $document = ardom_data()['documents'][rawurldecode($path)] ?? '';
    if ($document && ardom_ids()) {
        wp_safe_redirect(ardom_assets() . $document, 301);
        exit;
    }
    if ($path === '/' || is_admin() || isset($wp->query_vars['rest_route'])) return;
    $ids = ardom_ids();
    if (!$ids) return;
    if (isset($ids[$path])) {
        $wp->query_vars = ['page_id' => (int) $ids[$path]] + array_intersect_key($wp->query_vars, array_flip(['preview','preview_id','preview_nonce']));
    }
});
add_action('template_redirect', function () {
    global $wp;
    if (!ardom_ids() || is_preview() || !in_array($_SERVER['REQUEST_METHOD'] ?? '', ['GET','HEAD'],true)) return;
    $path = '/' . trim($wp->request, '/');
    $alias = ardom_data()['aliases'][$path] ?? '';
    if ($alias) {
        wp_safe_redirect(home_url($alias), 301);
        exit;
    }
    if (in_array($path, ['/output/pdf/ARDOM-Grow-Together.pdf','/output/pdf/ARDOM-Centru-de-zi-Respiro.pdf'],true)) {
        wp_safe_redirect(ardom_assets() . '/output/pdf/ARDOM-Centru-de-zi-Respiro.pdf', 301);
        exit;
    }
}, 1);
add_filter('redirect_canonical', function ($url) {
    global $wp;
    return isset(ardom_ids()['/' . trim($wp->request, '/')]) ? false : $url;
});
add_action('template_redirect', function () {
    if (is_user_logged_in() || is_customize_preview() || is_preview()) return;
    header('Referrer-Policy: no-referrer');
    header('X-Content-Type-Options: nosniff');
    header('X-Frame-Options: DENY');
    header('X-DNS-Prefetch-Control: off');
    header('Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()');
    header("Content-Security-Policy: default-src 'self'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; frame-src 'none'; form-action 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'");
});
add_action('init',function () {
    remove_action('wp_head','print_emoji_detection_script',7);
    remove_action('wp_head','wp_resource_hints',2);
    remove_action('wp_head','wp_generator');
    remove_action('wp_footer','wp_print_speculation_rules');
    remove_action('wp_enqueue_scripts','wp_enqueue_emoji_styles');
});
add_action('wp_enqueue_scripts', function () {
    $version = wp_get_theme()->get('Version');
    wp_enqueue_style('ardom-site', ardom_assets().'/site.css', [], $version);
    wp_enqueue_style('ardom', get_stylesheet_uri(), ['ardom-site'], $version);
    wp_enqueue_script('ardom', get_template_directory_uri().'/site.js', [], $version, ['strategy'=>'defer','in_footer'=>true]);
});
add_action('wp_head', function () {
    $page = ardom_data()['pages'][ardom_route(get_queried_object_id())] ?? null;
    if ($page) echo '<meta name="description" content="'.esc_attr($page['description']).'">';
    if (!has_site_icon()) echo '<link rel="icon" href="'.esc_url(ardom_assets().'/icon.svg').'">';
});
add_filter('document_title_parts', function ($parts) {
    $route = ardom_route(get_queried_object_id());
    if ($route === '/') return ['title'=>'ARDOM · Asociația pentru Respectarea Drepturilor Omului'];
    if ($route) $parts['site'] = 'ARDOM';
    return $parts;
});
add_filter('document_title_separator', fn()=>'·');
