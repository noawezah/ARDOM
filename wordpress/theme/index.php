<?php
defined('ABSPATH') || exit;
$route = ardom_route(get_queried_object_id());
$story = in_array($route, ['/proiecte/grow-together','/proiecte/create-and-belong'],true);
?>
<!doctype html>
<html lang="ro" data-scroll-behavior="smooth">
<head>
<meta charset="<?php bloginfo('charset'); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
</head>
<body id="sus" <?php body_class(); ?> data-route="<?php echo esc_attr($route); ?>">
<?php wp_body_open(); ?>
<a class="skip" href="#continut">Mergi la conținut</a>
<?php ardom_chrome('header'); ?>
<main id="continut" tabindex="-1">
<?php if (is_404() || !have_posts()) : ?>
    <div class="shell block"><h1>Pagina nu a fost găsită.</h1><a class="button" href="<?php echo esc_url(home_url('/')); ?>">Înapoi acasă</a></div>
<?php elseif (is_singular() && $route !== false) : the_post(); ?>
    <?php if ($story) echo '<article class="story">'; ?>
    <?php the_content(); ?>
    <?php if ($story) echo '</article>'; ?>
<?php elseif (is_singular()) : the_post(); ?>
    <article class="shell split reading"><h1><?php the_title(); ?></h1><div class="prose"><?php the_content(); ?></div></article>
<?php else : ?>
    <div class="shell block"><h1><?php bloginfo('name'); ?></h1><div class="rows">
    <?php while (have_posts()) : the_post(); ?>
        <a class="row" href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
    <?php endwhile; ?></div><?php the_posts_navigation(); ?></div>
<?php endif; ?>
</main>
<?php ardom_chrome('footer'); ardom_chrome('dialog'); ?>
<script type="application/json" id="ardom-projects"><?php echo wp_json_encode(ardom_data()['projects'], JSON_HEX_TAG|JSON_HEX_AMP); ?></script>
<?php wp_footer(); ?>
</body>
</html>
