# Password management API

The recovery endpoints are public and use the existing email OTP and JWT configuration. Self-service password changes require a bearer access token and only affect the authenticated account.

## Forgot password

`POST /auth/forgot-password`

```json
{ "email": "person@example.com" }
```

The response is the same for unknown, inactive, unverified, and eligible accounts:

```json
{
  "message": "If an eligible account exists, a password reset code has been sent.",
  "verificationToken": "<short-lived OTP challenge token>"
}
```

For eligible accounts the code is emailed when delivery succeeds. On delivery failure the server logs the failure and returns a non-verifiable decoy challenge, keeping the response shape generic. The challenge token alone cannot reset a password; an emailed code must first be verified.

## Verify reset code

`POST /auth/verify-reset-otp`

```json
{
  "verificationToken": "<OTP challenge token>",
  "otp": "123456"
}
```

On success, the API returns a short-lived `resetToken`. Codes expire after five minutes and allow at most five verification attempts.

## Resend reset code

`POST /auth/resend-password-reset-otp`

```json
{ "verificationToken": "<OTP challenge token>" }
```

On success, the response contains a replacement `verificationToken`. The previous challenge and outstanding reset authorizations for that email are invalidated. Requests are limited to one per minute and five per hour.

## Reset password

`POST /auth/reset-password`

```json
{
  "resetToken": "<token returned by verify-reset-otp>",
  "newPassword": "at-least-8-characters"
}
```

The new password must be at least eight characters. Each reset authorization is single-use.

## Change the authenticated user's password

All routes below require `Authorization: Bearer <access-token>`. They accept the same body and never accept a target user ID:

```json
{
  "currentPassword": "current-password",
  "newPassword": "at-least-8-characters"
}
```

| Role | Method and route |
| --- | --- |
| Admin | `PATCH /admin/auth/change-password` |
| MPR | `PATCH /mpr/change-password` |
| Volunteer | `PATCH /volunteer/change-password` |
| Case Officer | `PATCH /case-officer/change-password` |

Each route checks the current password and the authenticated user's role and account status before saving the new password. Password changes do not revoke already-issued stateless access tokens; those remain usable until they expire.
