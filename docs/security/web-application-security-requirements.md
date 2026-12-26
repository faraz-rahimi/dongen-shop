# Web Application Security Requirements

> A practical security specification for a website with a frontend, REST API, user accounts, and order placement.
>
> **Applies to:** frontend, backend/API, authentication, database, deployment, and third-party integrations.

## 1. Secrets and API keys

- [ ] Never put private API keys, service-role keys, database credentials, signing secrets, or payment-provider secret keys in frontend code.
- [ ] Store secrets in server-side environment variables or a dedicated secrets manager.
- [ ] Never prefix private secrets with public frontend prefixes such as `NEXT_PUBLIC_` in Next.js.
- [ ] Only expose a key to the browser if the provider explicitly documents it as a public/client-side key and it has appropriately limited permissions.
- [ ] Add `.env*` files containing secrets to `.gitignore` (while keeping safe example files such as `.env.example`).
- [ ] Commit placeholders, not real credentials, in `.env.example`.
- [ ] Rotate any secret that has been committed, logged, shared, or otherwise exposed. Removing it from the latest commit is not enough.
- [ ] Give each key the minimum permissions and scope it needs; use separate keys for development, staging, and production.
- [ ] Do not send secrets to logs, analytics, error reports, or client responses.

## 2. Password storage and account security

- [ ] Never store passwords as plain text.
- [ ] Hash passwords with a password-hashing algorithm designed for this purpose, preferably **Argon2id**. Use a well-maintained library and its recommended parameters.
- [ ] If Argon2id is unavailable, use an appropriately configured bcrypt or scrypt implementation.
- [ ] Use a unique salt per password. Use the library's standard password-hashing API rather than designing a custom scheme.
- [ ] Never encrypt passwords for later decryption; password verification should compare the submitted password with the stored hash.
- [ ] Never log passwords or include them in URLs, analytics, or error messages.
- [ ] Enforce sensible password length limits and allow password managers and paste.
- [ ] Use generic login errors so the response does not reveal whether an email address has an account.
- [ ] Rate-limit login, registration, password-reset, and verification endpoints. Apply progressive delays or temporary throttling without creating an easy denial-of-service path against a victim account.
- [ ] Require re-authentication for sensitive account changes, such as changing the password or email address.
- [ ] Notify users about important account-security events where appropriate.

## 3. Cookies, sessions, and consent

### Authentication cookies

- [ ] Store browser-based session identifiers or appropriately designed authentication tokens in cookies configured with `HttpOnly`, `Secure`, and an appropriate `SameSite` value.
- [ ] Set `Secure` in production so cookies are sent only over HTTPS.
- [ ] Set `HttpOnly` so client-side JavaScript cannot read the authentication cookie.
- [ ] Choose `SameSite=Lax` or `Strict` where the application flow allows it. If cross-site cookie use is genuinely required, configure `SameSite=None; Secure` and implement robust CSRF protection.
- [ ] Prefer server-managed sessions for applications that do not need stateless token authentication. Generate unpredictable session identifiers.
- [ ] Set an appropriate expiration and idle timeout. Invalidate sessions on logout, password changes, and other security events.
- [ ] Regenerate the session identifier after login and privilege changes to prevent session fixation.
- [ ] Do not store session identifiers or sensitive authentication tokens in `localStorage` or `sessionStorage`.
- [ ] Use the narrowest practical cookie `Domain` and `Path` scope. Avoid setting a broad domain unless required.
- [ ] Do not put passwords, API keys, or sensitive personal information in cookies.

### Cookie consent and privacy

- [ ] Explain cookie use in a clear, accessible cookie/privacy notice.
- [ ] Separate **strictly necessary cookies** (for example, a session cookie required to log in or protect the service) from optional analytics, advertising, and tracking cookies.
- [ ] Do not treat `HttpOnly` as a consent mechanism: it is a security attribute, not user permission.
- [ ] Do not assume every cookie requires the same consent. Follow the privacy and cookie rules applicable to the users' locations. In many privacy regimes, strictly necessary authentication cookies can be used without opt-in consent, but users must still be informed; optional tracking cookies generally need prior consent where required.
- [ ] Ask for consent before setting optional non-essential cookies where the law requires it.
- [ ] Provide clear **Accept**, **Reject**, and **Manage preferences** choices. Rejecting optional cookies should be as easy as accepting them.
- [ ] Do not load optional analytics/advertising scripts or set their cookies before valid consent where prior consent is required.
- [ ] Let users change or withdraw optional-cookie consent later.
- [ ] Store the consent choice and the notice/version shown, without using the consent mechanism to track users unnecessarily.
- [ ] Do not block essential login/session cookies behind an optional-cookie banner if they are genuinely necessary for the requested service and applicable law permits them.

## 4. Authentication, authorization, and account recovery

- [ ] Require authentication for private account and order endpoints.
- [ ] Check authorization on the server for **every** protected resource and action. Never rely only on hidden buttons or frontend route guards.
- [ ] Verify that the authenticated user owns the requested order, address, profile, or other resource before allowing access or changes.
- [ ] Deny access by default; grant only the permissions required for each role.
- [ ] Keep administrative permissions separate from ordinary user permissions.
- [ ] Protect password-reset flows with random, single-use, short-lived tokens stored securely (for example, as hashes).
- [ ] Do not reveal whether an email address exists during password reset.
- [ ] Invalidate used or expired reset tokens and relevant sessions after a password reset.
- [ ] Verify email ownership before treating an email address as verified.
- [ ] Use multi-factor authentication for administrator accounts and offer it to users when appropriate.
- [ ] Protect account deletion and other sensitive actions with appropriate confirmation and re-authentication.

## 5. REST API and input validation

- [ ] Use HTTPS for all production traffic. Redirect HTTP to HTTPS and enable HSTS after confirming the HTTPS setup.
- [ ] Validate every request on the server, including body, query parameters, route parameters, headers, types, lengths, formats, and allowed values.
- [ ] Use allowlists and strict schemas. Reject unexpected fields where practical.
- [ ] Treat all frontend data as untrusted, even if it came from your own UI.
- [ ] Never trust client-supplied prices, discounts, tax, shipping costs, user IDs, roles, stock levels, or order totals. Derive sensitive values from trusted server-side data.
- [ ] Use parameterized queries or a safe ORM. Never build SQL queries by concatenating untrusted input.
- [ ] Enforce request-body size limits, pagination limits, and sensible timeouts.
- [ ] Apply rate limits to login, registration, search, checkout, password reset, and other abuse-prone endpoints.
- [ ] Use appropriate HTTP methods and status codes. Do not use `GET` for actions that change data.
- [ ] Configure CORS with an explicit allowlist of trusted origins. Do not combine credentialed requests with a wildcard origin.
- [ ] Return only the data the caller is allowed to see. Avoid returning password hashes, internal IDs where unnecessary, secrets, or private fields.
- [ ] Use consistent, safe error responses. Do not expose stack traces, SQL errors, filesystem paths, or internal implementation details in production.
- [ ] Consider idempotency keys for operations that clients may safely retry, such as order creation or payment initiation.

## 6. CSRF, XSS, and browser security

- [ ] Protect cookie-authenticated state-changing requests against Cross-Site Request Forgery (CSRF), using an appropriate CSRF-token or equivalent origin-checking strategy.
- [ ] Do not rely on `SameSite` alone as the only CSRF defense for sensitive applications.
- [ ] Escape or safely render untrusted content. Avoid unsafe HTML insertion and dangerous DOM APIs.
- [ ] Sanitize user-provided rich HTML with a maintained sanitizer and a strict allowlist if rich HTML is genuinely needed.
- [ ] Add a Content Security Policy (CSP) appropriate to the app. Avoid broad `unsafe-inline` and `unsafe-eval` allowances where possible.
- [ ] Set appropriate security headers, including `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and a suitable `frame-ancestors` CSP directive.
- [ ] Use a clickjacking defense through CSP `frame-ancestors` (and compatible legacy headers if needed).
- [ ] Avoid putting sensitive information in URLs because URLs can appear in browser history, logs, and referrer data.

## 7. Secure order placement and payments

- [ ] Derive the customer identity from the authenticated server-side session, not from a user ID supplied by the browser.
- [ ] Accept product identifiers and quantities from the client; fetch current prices, availability, and product status from the database.
- [ ] Calculate totals, discounts, taxes, and shipping on the server.
- [ ] Validate quantity limits and stock immediately before creating the order.
- [ ] Use a database transaction and atomic/conditional stock updates to prevent overselling and inconsistent orders.
- [ ] Ensure a customer cannot read, edit, or cancel another customer's order.
- [ ] Use idempotency protection for order/payment creation to avoid duplicate orders from retries.
- [ ] Verify payment-provider webhooks using the provider's signature-verification method. Do not trust a browser redirect as proof of payment.
- [ ] Make webhook processing idempotent and verify event amount, currency, and related order.
- [ ] Use a reputable payment provider's hosted checkout or tokenized components. Do not store raw card numbers or card security codes.
- [ ] Keep payment secret keys on the server only.

## 8. Database and data protection

- [ ] Use separate database credentials for development and production.
- [ ] Give the application database user only the permissions it needs.
- [ ] Never expose the database directly to the public internet unless there is a specific, secured operational need.
- [ ] Encrypt network connections to the database and use provider-supported encryption at rest where available.
- [ ] Collect only personal data needed for the service.
- [ ] Define retention and deletion rules for personal data and logs.
- [ ] Restrict access to production data and use anonymized or synthetic data for development and testing.
- [ ] Back up important data regularly, protect backup access, and test restoration.
- [ ] Use database constraints and transactions to preserve data integrity.

## 9. File uploads

- [ ] Allow only required file types and verify actual file content, not just the filename or browser-provided MIME type.
- [ ] Set file-size and count limits.
- [ ] Generate server-side filenames; do not trust user-supplied paths or filenames.
- [ ] Store uploads outside executable/public application paths where possible.
- [ ] Prevent uploaded files from being executed as code.
- [ ] Restrict access to private uploads and authorize every download.
- [ ] Use malware scanning where the risk and file types justify it.

## 10. Dependencies, code, and deployment

- [ ] Keep the runtime, framework, dependencies, and server packages updated.
- [ ] Remove unused packages and review dependency changes before installing them.
- [ ] Use lockfiles and automated dependency/security alerts.
- [ ] Run static analysis, linting, tests, and dependency/security checks in CI.
- [ ] Never deploy development secrets or debug settings to production.
- [ ] Disable production debug mode and source-map exposure where they could reveal sensitive implementation details.
- [ ] Restrict deployment permissions and protect production environment variables.
- [ ] Use separate development, staging, and production environments.
- [ ] Restrict admin dashboards and deployment tools to authorized people.
- [ ] Have a process to rotate credentials and respond to a suspected compromise.

## 11. Logging, monitoring, and incident response

- [ ] Log security-relevant events such as failed logins, permission denials, suspicious rate-limit activity, and administrator actions.
- [ ] Never log passwords, session cookies, access tokens, API keys, payment details, or full sensitive request bodies.
- [ ] Limit who can access logs and define how long they are retained.
- [ ] Monitor unusual spikes, repeated failures, and unexpected administrative activity.
- [ ] Return generic errors to users while keeping carefully redacted diagnostic details in protected server logs.
- [ ] Prepare a response plan for exposed secrets, account compromise, data loss, and security incidents.

## 12. Minimum security tests before release

- [ ] A logged-out visitor cannot access private account or order data.
- [ ] User A cannot read or modify User B's order by changing an ID.
- [ ] Invalid, missing, oversized, and unexpected request fields are rejected.
- [ ] Client-side price or role tampering does not affect server-side decisions.
- [ ] Repeated login and reset attempts are rate-limited.
- [ ] Authentication cookies have the intended `HttpOnly`, `Secure`, `SameSite`, expiry, and scope settings.
- [ ] Logout and password changes invalidate the appropriate sessions.
- [ ] CSRF protections reject untrusted state-changing requests.
- [ ] User-generated content cannot execute script in another user's browser.
- [ ] Concurrent checkout attempts cannot oversell stock.
- [ ] Repeated order/payment requests do not create unintended duplicates.
- [ ] Payment webhooks with invalid signatures are rejected.
- [ ] Production responses do not reveal secrets, stack traces, or internal details.
- [ ] Backups can be restored successfully.

---

## Implementation notes

1. Security must be enforced by the backend/API. Frontend checks improve user experience but are not an authorization boundary.
2. Choose cookie, session, CSRF, CORS, and consent settings based on the actual deployment domains and authentication flow.
3. Cookie-consent requirements depend on the jurisdictions and technologies involved. Get qualified privacy/legal guidance before launch if the site serves users in multiple regions.
4. This checklist is a baseline, not a guarantee that an application is secure. Review the finished implementation and test it before production.
