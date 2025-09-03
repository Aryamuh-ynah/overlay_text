/** @odoo-module **/
import publicWidget from 'web.public.widget';

publicWidget.registry.ProductOverlayLive = publicWidget.Widget.extend({
  selector: '#product_detail_main',
  start() {
    const $imgWrap = this.$('.o_wsale_product_images');
    if (!$imgWrap.length) return this._super(...arguments);

    let $overlay = $imgWrap.find('.prod-name-overlay');
    if (!$overlay.length) $overlay = $('<div/>', { class: 'prod-name-overlay' }).appendTo($imgWrap);

    const defaultText = (this.$('h1[itemprop="name"]').text() || '').trim();
    $overlay.text(defaultText);

    const $input = this.$('.js-overlay-input');
    $input.on('input', () => {
      const v = ($input.val() || '').trim();
      $overlay.text(v || defaultText);
    });

    return this._super(...arguments);
  },
});