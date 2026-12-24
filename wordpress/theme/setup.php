<?php
defined('ABSPATH') || exit;
add_action('admin_menu', function () {
    add_theme_page('ARDOM', 'ARDOM', 'manage_options', 'ardom', 'ardom_admin');
});
function ardom_admin() {
    $ids = ardom_ids();
    ?>
    <div class="wrap" style="max-width:780px">
    <h1>ARDOM · Facem loc pentru joacă</h1>
    <?php if (!$ids) : ?>
        <p>Folosește o instalare WordPress separată, de test. Fă o copie de siguranță înainte de import.</p>
        <p>Importul publică 24 de pagini în această instalare și setează pagina Acasă ca pagină principală. Nu șterge pagini. Dacă există adrese ocupate, importul se oprește înainte de a crea pagini.</p>
        <p>Alege <strong>Nume articol</strong> în <a href="<?php echo esc_url(admin_url('options-permalink.php')); ?>">Setări → Legături permanente</a>. Alege limba română și dezactivează indexarea pe mediul de test.</p>
        <form action="<?php echo esc_url(admin_url('admin-post.php')); ?>" method="post">
        <input type="hidden" name="action" value="ardom_import">
        <?php wp_nonce_field('ardom_import'); submit_button('Importă cele 24 de pagini și setează pagina principală'); ?>
        </form>
    <?php else : ?>
        <p><strong><?php echo count($ids); ?> pagini importate.</strong> <a href="<?php echo esc_url(home_url('/')); ?>">Vezi site-ul</a></p>
        <p>Deschide o pagină și extinde secțiunea dorită. Poți modifica textele și fotografiile sau adăuga blocuri WordPress. Verifică rezultatul în previzualizare, apoi salvează. Păstrează tema activă pentru a afișa secțiunile ARDOM.</p>
        <p>Adresele paginilor importate sunt fixe pentru compatibilitate cu site-ul anterior. Actualizează separat textele care se repetă în alte pagini, fișa PDF și versiunea pentru tipar.</p>
        <ul><?php foreach ($ids as $path=>$id) : ?>
        <li><a href="<?php echo esc_url(get_edit_post_link($id)); ?>"><?php echo esc_html(get_the_title($id)); ?></a> · <?php echo esc_html($path); ?></li>
        <?php endforeach; ?></ul>
    <?php endif; ?>
    </div><?php
}
add_action('admin_post_ardom_import', function () {
    if (!current_user_can('manage_options') || !current_user_can('publish_pages')) wp_die('Acces interzis.', '', ['response'=>403]);
    check_admin_referer('ardom_import');
    if (ardom_ids()) wp_die('Paginile au fost deja importate.');
    if (!get_option('permalink_structure')) wp_die('Activează legăturile permanente de tip „Nume articol” înainte de import.');
    $pages = ardom_data()['pages'];
    foreach ($pages as $path=>$p) {
        $target = $p['parent'].'/'.$p['slug'];
        foreach (array_unique([$path,$target]) as $candidate) {
            if ($candidate !== '/' && get_page_by_path(trim($candidate,'/'))) wp_die('Adresă ocupată. Verifică pagina existentă '.esc_html($candidate));
        }
    }
    if (!add_option('ardom_import_lock',time(),'','no')) wp_die('Un import este deja în curs.');
    $ids = [];
    try {
        foreach ($pages as $path=>$p) {
            $blocks = array_map(fn($attrs)=>get_comment_delimited_block_content('ardom/section',$attrs,''), $p['blocks']);
            $id = wp_insert_post(wp_slash([
                'post_type'=>'page', 'post_status'=>'publish', 'post_title'=>$p['title'],
                'post_name'=>$p['slug'], 'post_parent'=>$ids[$p['parent']] ?? 0,
                'post_content'=>implode("\n\n",$blocks), 'comment_status'=>'closed', 'ping_status'=>'closed',
            ]), true);
            if (is_wp_error($id)) throw new RuntimeException($id->get_error_message());
            $ids[$path] = $id;
        }
        update_option('ardom_page_ids',$ids);
        update_option('page_on_front',$ids['/']);
        update_option('show_on_front','page');
    } catch (Throwable $e) {
        foreach (array_reverse($ids) as $id) wp_trash_post($id);
        delete_option('ardom_import_lock');
        wp_die(esc_html($e->getMessage()));
    }
    delete_option('ardom_import_lock');
    wp_safe_redirect(admin_url('themes.php?page=ardom'));
    exit;
});
