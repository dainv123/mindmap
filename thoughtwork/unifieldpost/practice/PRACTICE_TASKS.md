# Practice Tasks (Unifiedpost Style)

## Mandatory (Core)
1. Replace demo token with JWT; add `authMiddleware` and protect `/invoices` routes
2. Add RBAC: only `admin` can `PATCH /invoices/:id/status` to `void`
3. Add OpenAPI spec (YAML) documenting all endpoints and error responses
4. Add tests:
   - Unit: validation and idempotency middleware
   - Integration: invoices listing, creation, status update
5. Harden input validation (max items length, string length, numeric ranges)

## Bonus
1. Persist invoices in Postgres (Docker service) with migrations
2. Implement `If-None-Match` caching on GET /invoices
3. Introduce correlation IDs and structured JSON logs
4. Add CI workflow and multi-stage Docker build (production image)

