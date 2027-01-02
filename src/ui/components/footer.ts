/**
 * Stopka aplikacji z informacją o prawach autorskich.
 */

import { h } from '../../utils/dom';
import { t } from '../../i18n';

export const COPYRIGHT = '© 2026 CappySoft.pl';

export function Footer(): HTMLElement {
  return h(
    'footer',
    { class: 'app-footer' },
    h(
      'div',
      { class: 'footer-inner' },
      h('span', { class: 'footer-note' }, t('footer.disclaimer')),
      h('a', { class: 'footer-copy', href: 'https://cappysoft.pl', target: '_blank', rel: 'noopener', style: 'color:inherit;text-decoration:none' }, COPYRIGHT), h('a', { class: 'cs-o', href: 'https://cappysoft.pl/2026/11/17/civislex/', target: '_blank', rel: 'noopener' }, h('span', { lang: 'pl' }, 'O aplikacji na CappySoft.pl'), h('span', { lang: 'en' }, 'About this app on CappySoft.pl')),
    ),
  );
}
