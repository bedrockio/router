## 0.8.0

- Added `navigate.withoutScroll` and `keepScroll` to `Link`.
- Going back or forward no longer scrolls to the top.

## 0.7.0

- Added `base` to `BrowserRouter`.
- Removed `subdomain`.

## 0.6.0

- Link `preventDefault` fix.
- Moved to pnpm.
- Moved to vitest.

## 0.5.0

- Allow `back` prop in link with fallback.

## 0.4.3

- `data-active` to boolean attr.

## 0.4.2

- Pass `onClick` handler through.

## 0.4.1

- Throw error when context not provided.

## 0.4.0

- Capture and retrieve redirect URL.

## 0.3.2

- Fix for meta keys on link clicks.

## 0.3.1

- Fix for spreading query params.

## 0.3.0

- `useSearch` -> `useQuery`.
- Query object allows `set` or proxied properties.
- Query object can `set`, `append`, `delete`, or `clear` which will cause
  navigation.

## 0.2.5

- Ensure BrowserRouter mounts first.
- Allow an empty string to remove query params in `useNavigate`.

## 0.2.4

- Mapped history `back`, `forward` and `go` onto `useNavigate`.
- Documented navigation functions.

## 0.2.3

- Update peer deps.

## 0.2.2

- Ensure that useLocation contains latest history state.

## 0.2.1

- Support redirect with params.

## 0.2.0

- Added unit tests
- Fixed issues around NavLink.

## 0.1.2

- Basic scroll restoration

## 0.1.0

- Basic routing
- Initial commit
