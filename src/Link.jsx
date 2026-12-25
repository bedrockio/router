import { toBrowserPath } from './base';
import { useRouter } from './context';
import useNavigate from './useNavigate';

/**
 * A link for client-side routing.
 *
 * @typedef {Object} LinkProps
 * @property {string} to - The path to link to.
 * @property {boolean} [back] - Attempt to navigate back with navigation.back.
 * @property {boolean} [keepScroll] - Leave the page scrolled where it is.
 * @property {Function} [onClick] - An additional onClick handler
 * @param {LinkProps & React.HTMLAttributes<HTMLAnchorElement>} props
 */
export default function Link(props) {
  const { to, back, keepScroll, ...rest } = props;

  const { base } = useRouter();
  const navigate = useNavigate();

  function canNavigate(evt) {
    return !isModifiedEvent(evt) && !evt.defaultPrevented;
  }

  function isModifiedEvent(evt) {
    return evt.altKey || evt.ctrlKey || evt.metaKey || evt.shiftKey;
  }

  function canGoBack() {
    return back && navigation.canGoBack;
  }

  function getHref() {
    let href;
    if (canGoBack()) {
      href = getPreviousHref();
    } else {
      href = toBrowserPath(base, to);
    }

    return href;
  }

  function getPreviousHref() {
    const { index } = navigation.currentEntry;
    const { url } = navigation.entries()[index - 1];

    if (url) {
      const { pathname, search, hash } = new URL(url);
      return pathname + search + hash;
    } else {
      return toBrowserPath(base, to);
    }
  }

  function onClick(evt) {
    props.onClick?.(evt);
    if (canNavigate(evt)) {
      evt.preventDefault();

      if (canGoBack()) {
        navigation.back();
      } else if (keepScroll) {
        navigate.withoutScroll(to);
      } else {
        navigate(to);
      }
    }
  }

  return <a {...rest} href={getHref()} onClick={onClick} />;
}
