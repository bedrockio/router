import { toBrowserPath } from './base';
import history from './history';

/**
 * @param {string} [base] - The path the app is served under.
 * @param {(keepScroll: boolean) => void} [onNavigate] - Called just before each
 * push or replace with whether to leave the page scrolled where it is.
 */
export function createNavigate(base, onNavigate) {
  /**
   * Pushes a new entry onto the session history stack.
   *
   * @param {string} [path] A new URL or path to show in the address bar.
   * @param {any} [state] The state object associated with the new history entry.
   */
  function navigate(path, state) {
    onNavigate?.(false);
    history.pushState(state, undefined, toBrowserPath(base, path));
  }

  /**
   * Pushes a new entry, leaving the page scrolled where it is.
   *
   * @param {string} [path] A new URL or path to show in the address bar.
   * @param {any} [state] The state object associated with the new history entry.
   */
  function withoutScroll(path, state) {
    onNavigate?.(true);
    history.pushState(state, undefined, toBrowserPath(base, path));
  }

  /**
   * Wraps history.go, loading a specific page from the session history.
   * If no argument is provided, the current page is reloaded.
   *
   * @param {number} [delta=0] The relative position in the history stack (e.g. -1 for back, 1 for forward).
   * @see https://developer.mozilla.org/docs/Web/API/History/go
   */
  function go(delta = 0) {
    history.go(delta);
  }

  /**
   * Wraps history.back, moving one entry back in the session history.
   * @see https://developer.mozilla.org/docs/Web/API/History/back
   */
  function back() {
    history.back();
  }

  /**
   * Wraps history.forward, moving one entry forward in the session history.
   * @see https://developer.mozilla.org/docs/Web/API/History/forward
   */

  function forward() {
    history.forward();
  }

  /**
   * Replaces the current session history entry.
   *
   * @param {string} [path] A new URL or path to show in the address bar.
   * @param {any} [state] The state object associated with the new history entry.
   */
  function replace(path, state) {
    onNavigate?.(false);
    history.replaceState(state, undefined, toBrowserPath(base, path));
  }

  navigate.go = go;
  navigate.back = back;
  navigate.forward = forward;
  navigate.replace = replace;
  navigate.withoutScroll = withoutScroll;

  return navigate;
}
