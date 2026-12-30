<?php
/**
 * This file is read by WordPress to generate the plugin information in the plugin
 * admin area. This file also includes all of the dependencies used by the plugin,
 * registers the activation and deactivation functions, and defines a function
 * that starts the plugin.
 *
 * @link              https://shapedplugin.com
 * @since             1.0
 * @package           Testimonial
 *
 * Plugin Name:     Real Testimonials
 * Plugin URI:      https://realtestimonials.io/?ref=1
 * Description:     Real Testimonials is a responsive and customizable testimonial plugin for WordPress. Easily collect customer reviews and video testimonials with review forms, display them in beautiful layouts, and publish them—all in just a few minutes.
 * Version:         4.1.6
 * Requires at least: 6.3
 * Requires PHP:      7.4
 * Author:          ShapedPlugin LLC
 * Author URI:      https://shapedplugin.com/
 * License: GPLv2 or later
 * License URI: https://www.gnu.org/licenses/old-licenses/gpl-2.0.html
 * Text Domain:     testimonial-free
 * Domain Path:     /languages
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

require_once __DIR__ . '/vendor/autoload.php';

define( 'SP_TFREE_NAME', 'Real Testimonials' );
define( 'SP_TFREE_VERSION', '4.1.6' );
define( 'SP_RT_PLUGIN_PATH', plugin_dir_path( __FILE__ ) );
define( 'SP_RT_PLUGIN_URL', plugin_dir_url( __FILE__ ) );
define( 'SP_TFREE_PATH', SP_RT_PLUGIN_PATH . 'src/' );
define( 'SP_TFREE_URL', SP_RT_PLUGIN_URL . 'src/' );
define( 'SP_TFREE_BASENAME', plugin_basename( __FILE__ ) );
define( 'SP_TFREE_SDR_KEY', '994rrss275890de8eFFdf90EE60d7734c8469211' );

/**
 * Pro version check.
 *
 * @return boolean
 */
function is_testimonial_pro_active() {
	require_once ABSPATH . 'wp-admin/includes/plugin.php';

	if (
		is_plugin_active( 'testimonial-pro/testimonial-pro.php' ) ||
		is_plugin_active_for_network( 'testimonial-pro/testimonial-pro.php' )
	) {
		return true;
	}

	return false;
}

/**
 * Returns the main instance.
 *
 * @since 2.0 SP_Testimonial_FREE
 * @return void
 */
function sp_testimonial_free() {
	if ( is_admin() ) {
		// Shared ShapedPlugin offer notice.
		require_once SP_TFREE_PATH . 'Admin/Views/Notices/offer-notice/shapedplugin-offer-notice.php';

		// On init, so translations don't load too early.
		add_action(
			'init',
			function () {
				ShapedPlugin_Offer_Notice::register(
					array(
						'slug'       => 'testimonial-free',
						'icon'       => SP_TFREE_URL . 'Admin/assets/images/offer-banner/offer-notice-icon.webp',
						'post_types' => array( 'spt_testimonial', 'spt_shortcodes', 'spt_testimonial_form' ),
						'campaign'   => array(
							'id'       => 'holiday-2026',
							'start'    => '2026-12-22T00:00:00-05:00',
							'end'      => '2027-01-07T20:59:59-05:00', // 3h before the store sale ends.
							'type'     => 'bar',
							'name'     => 'Real Testimonials Pro',
							'discount' => '50%',
							'link'     => 'https://realtestimonials.io/pricing/?utm_source=dashboard&utm_medium=rt_dealbutton&utm_campaign=holiday27',
							'strings'  => array(
								'heading' => __( 'Holiday & New Year Sale:', 'testimonial-free' ),
								/* translators: 1: Pro plugin name, 2: discount, e.g. 50% */
								'message' => __( 'get %1$s at up to <strong>%2$s off</strong>.', 'testimonial-free' ),
								'button'  => __( 'Upgrade now', 'testimonial-free' ),
								'dismiss' => __( 'Dismiss this offer', 'testimonial-free' ),
								'label'   => __( 'Holiday sale offer', 'testimonial-free' ),
							),
						),
					)
				);
			}
		);
	}

	new ShapedPlugin\TestimonialFree\Includes\TestimonialFree();
}

// End of the class.
if ( ! function_exists( 'sp_testimonial' ) ) {
	/**
	 * Shortcode converter function
	 *
	 * @param  int $post_id shortcode id.
	 * @return void
	 */
	function sp_testimonial( $post_id ) {
		echo do_shortcode( '[sp_testimonial id="' . esc_attr( $post_id ) . '"]' );
	}
}

if ( ! is_testimonial_pro_active() ) {
	sp_testimonial_free();
	new ShapedPlugin\TestimonialFree\Admin\Views\Notices\Testimonial_Review();
	new ShapedPlugin\TestimonialFree\Admin\Views\Framework\Classes\SPFTESTIMONIAL();
}
