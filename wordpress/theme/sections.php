<?php
defined('ABSPATH') || exit;
add_action('init',function () {
    wp_register_script('ardom-editor', get_template_directory_uri().'/editor.js', ['wp-blocks','wp-element','wp-block-editor','wp-components'], wp_get_theme()->get('Version'), true);
    register_block_type('ardom/section', [
        'api_version'=>3, 'title'=>'Secțiune ARDOM', 'category'=>'design',
        'editor_script'=>'ardom-editor', 'render_callback'=>'ardom_section',
        'attributes'=>['layout'=>['type'=>'string'], 'values'=>['type'=>'array']],
        'supports'=>['html'=>false, 'inserter'=>false],
    ]);
});
add_action('enqueue_block_editor_assets', function () {
    $labels = [];
    foreach (ardom_data()['templates'] as $key=>$template) {
        $labels[$key] = ['title'=>$template['title'], 'fields'=>$template['fields']];
    }
    wp_localize_script('ardom-editor','ardomEditor',['assets'=>ardom_assets(), 'labels'=>$labels]);
});
function ardom_results() {
    $rows = '';
    foreach (get_posts(['post_type'=>'page','post_status'=>'publish','has_password'=>false,'numberposts'=>-1,'orderby'=>'menu_order title','order'=>'ASC','suppress_filters'=>false]) as $page) {
        $path = ardom_route($page->ID);
        if (in_array($path,['/search/node','/sistem'],true) || $page->post_name === 'sample-page') continue;
        $words = [];
        foreach (parse_blocks($page->post_content) as $block) {
            foreach (($block['attrs']['values'] ?? []) as $word) {
                if (is_string($word) && !preg_match('~^(https?:|/)~',$word)) $words[] = $word;
            }
            $words[] = wp_strip_all_tags($block['innerHTML'] ?? '');
        }
        $rows .= '<a class="row" href="'.esc_url(get_permalink($page)).'" data-search="'.esc_attr(implode(' ',$words)).'"><span class="row-inner"><span>'.esc_html(get_the_title($page)).'</span><span aria-hidden="true">↗</span></span></a>';
    }
    return $rows;
}
// Only theme-owned HTML is executable markup. Editor values always occupy typed slots.
function ardom_markup($html, $fields=[], $values=[]) {
    return preg_replace_callback('/\{\{(assets|home|results|[0-9]+)\}\}/', function($match) use ($fields,$values) {
        $i = $match[1];
        if ($i === 'home') return esc_url(untrailingslashit(home_url()));
        if ($i === 'assets') return esc_url(ardom_assets());
        if ($i === 'results') return ardom_results();
        $value = is_scalar($values[$i] ?? null) ? (string) $values[$i] : '';
        $type = $fields[$i]['type'] ?? 'text';
        if ($type === 'image') {
            if (ctype_digit($value)) return esc_url(wp_get_attachment_image_url((int)$value,'large') ?: '');
            return preg_match('~^/(photos|art)/[a-z0-9-]+\.(jpg|webp)$~',$value) ? esc_url(ardom_assets().$value) : '';
        }
        if ($type === 'url') {
            if (str_starts_with($value,'https://ardom.ro/sites/default/files/')) {
                $document = ardom_data()['documents'][rawurldecode(wp_parse_url($value, PHP_URL_PATH))] ?? '';
                if ($document) return esc_url(ardom_assets().$document);
            }
            return esc_url($value, ['http','https','mailto']);
        }
        return esc_html($value);
    }, $html);
}
function ardom_section($attrs) {
    $key = $attrs['layout'] ?? '';
    $template = ardom_data()['templates'][$key] ?? null;
    if (!$template) return '';
    return ardom_markup($template['html'],$template['fields'],$attrs['values'] ?? []);
}
function ardom_chrome($name) {
    echo ardom_markup(ardom_data()['chrome'][$name]);
}
