import {
  STATES,
  evaluateEntitlement,
} from "../services/entitlement.service.js";
import { getGraceDays } from "../services/platform-settings.service.js";
import { HttpError } from "../utils/http.js";

/**
 * Blocks work that adds data once a trial or paid period has lapsed, while leaving sign-in,
 * billing and read-only screens reachable so the store can pay and carry on. Bills already
 * queued on a till are never rejected for this reason -- they describe sales that already
 * happened.
 *
 * This now asks `evaluateEntitlement`, the same function the platform panel uses, instead of
 * its own shorter rule. Two things were wrong with having two rules:
 *
 *   1. The grace period did nothing for the shop. The panel reported a lapsed store as "in
 *      grace, can still sell for 7 days" while this middleware blocked it the moment the
 *      period ended. The shopkeeper saw "your subscription has ended" on a day support had
 *      been told they were still trading.
 *
 *   2. A suspension recorded only as `suspendedAt`, without the status column being moved,
 *      would not have stopped anything here. Entitlement treats either as suspended.
 *
 * The grace window comes from platform settings, so changing it in the panel changes what
 * tills actually do.
 */

/** Everything the client needs to render the right banner and route the user. */
function entitlementPayload(e) {
  return {
    state: e.state,
    daysLeft: e.daysLeft ?? null,
    graceEndsAt: e.graceEndsAt ?? null,
    invoiceAllowance: e.invoiceAllowance ?? null,
    invoicesLeft: e.invoicesLeft ?? null,
  };
}

const MESSAGES = {
  [STATES.SUSPENDED]: {
    admin:
      "This store has been suspended. Contact FreshFlow support to resolve it.",
    staff:
      "This store has been suspended. Ask the store owner to contact FreshFlow support.",
  },
  [STATES.CANCELLED]: {
    admin:
      "Your subscription was cancelled. Choose a plan in Billing to start again.",
    staff:
      "This store’s subscription was cancelled. Ask the store admin to renew it.",
  },
  [STATES.EXPIRED]: {
    admin:
      "Your subscription has ended and the last bills are used up. Renew in Billing to carry on.",
    staff:
      "This store’s subscription has ended and the last bills are used up. Ask the store admin to renew it.",
  },
};

export async function requireActiveSubscription(req, _res, next) {
  try {
    const graceDays = await getGraceDays();
    const entitlement = evaluateEntitlement(
      req.organization,
      req.subscription,
      new Date(),
      {
        graceDays,
      },
    );

    if (entitlement.canWrite) {
      // Handed on so a route can warn without blocking, e.g. "3 days left in your grace period".
      req.entitlement = entitlement;
      return next();
    }

    const isAdmin = req.user?.role === "ADMIN";
    const copy = MESSAGES[entitlement.state] ?? MESSAGES[STATES.EXPIRED];

    return next(
      new HttpError(
        402,
        isAdmin ? copy.admin : copy.staff,
        entitlement.state === STATES.SUSPENDED
          ? "STORE_SUSPENDED"
          : "SUBSCRIPTION_REQUIRED",
        entitlementPayload(entitlement),
      ),
    );
  } catch (err) {
    return next(err);
  }
}

/**
 * The last step of the ladder: once a store has used its post-grace allowance, close the shop
 * floor as well as the till.
 *
 * `requireActiveSubscription` above guards writes. This guards reading the working screens too
 * -- the catalogue, the ledger, reports, staff -- so an unpaid store is left with one thing it
 * can do, which is renew. Billing, signing in, settings and notifications stay reachable on
 * purpose: taking those away would leave nowhere to pay from.
 *
 * It is deliberately narrower than it sounds. A store in its grace period, or still working
 * through its last allowance, passes straight through; only a hard EXPIRED, SUSPENDED or
 * CANCELLED is stopped.
 */
export async function requireNotBlocked(req, _res, next) {
  try {
    const graceDays = await getGraceDays();
    const entitlement = evaluateEntitlement(
      req.organization,
      req.subscription,
      new Date(),
      { graceDays },
    );
    req.entitlement = entitlement;
    if (entitlement.canWrite) return next();

    const isAdmin = req.user?.role === "ADMIN";
    const copy = MESSAGES[entitlement.state] ?? MESSAGES[STATES.EXPIRED];

    return next(
      new HttpError(
        402,
        isAdmin ? copy.admin : copy.staff,
        entitlement.state === STATES.SUSPENDED
          ? "STORE_SUSPENDED"
          : "SUBSCRIPTION_REQUIRED",
        entitlementPayload(entitlement),
      ),
    );
  } catch (err) {
    return next(err);
  }
}
