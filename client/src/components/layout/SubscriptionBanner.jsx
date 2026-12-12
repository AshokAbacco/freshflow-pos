import { Link } from "react-router-dom";
import { LuCircleAlert, LuClock, LuLock } from "react-icons/lu";
import { useAuthStore } from "../../store/authStore";

/**
 * A line at the top of the app telling the shop where it stands.
 *
 * There are four things worth saying, and they are rungs on one ladder:
 *
 *   ending soon   the plan runs out within a week — a nudge, nothing more
 *   GRACE_PERIOD  it has run out; the till works normally for a few more days
 *   LIMITED       grace is over; a fixed number of bills left, counting down
 *   blocked       those are used up, and only Billing is left
 *
 * The count on the LIMITED rung is the whole store's, not this person's: every till and
 * every cashier draws on the same allowance, so a manager watching one register does not
 * get a misleading picture of how long the shop has.
 *
 * Cashiers are told the same facts but pointed at their admin, because they cannot pay.
 */
export function SubscriptionBanner() {
  const subscription = useAuthStore((s) => s.subscription);
  const isAdmin = useAuthStore((s) => s.user?.role === "ADMIN");
  if (!subscription) return null;

  const { state, invoicesLeft, invoiceAllowance } = subscription;

  // Older sessions can still hold a response from before `state` existed; fall back to the
  // active flag rather than showing nothing at all.
  const blocked =
    subscription.canWrite === false ||
    state === "EXPIRED" ||
    state === "SUSPENDED" ||
    state === "CANCELLED";
  const limited = state === "LIMITED";
  const inGrace = state === "GRACE_PERIOD";
  const endingSoon =
    !blocked &&
    !limited &&
    !inGrace &&
    subscription.active &&
    subscription.daysLeft <= 7;

  if (!blocked && !limited && !inGrace && !endingSoon) return null;

  let Icon = LuClock;
  let tone = "bg-[#FFF1E6] text-[#9A3F0B]";
  let message;
  let cta = "View plans";

  if (blocked) {
    Icon = LuLock;
    tone = "bg-rose-50 text-rose-900";
    cta = "Renew now";
    message =
      state === "SUSPENDED"
        ? isAdmin
          ? "This store is suspended. Contact FreshFlow support to resolve it."
          : "This store is suspended. Ask the store owner to contact FreshFlow support."
        : isAdmin
          ? "Billing is stopped — your last bills are used up. Renew to reopen the register."
          : "Billing is stopped. Ask your admin to renew the plan.";
  } else if (limited) {
    Icon = LuCircleAlert;
    tone = "bg-rose-50 text-rose-900";
    cta = "Renew now";
    const n = invoicesLeft ?? 0;
    const bills = `${n} bill${n === 1 ? "" : "s"}`;
    message = isAdmin
      ? `Your plan has ended. ${bills} left${invoiceAllowance ? ` of ${invoiceAllowance}` : ""} for the whole store, then the register stops.`
      : `This store’s plan has ended. ${bills} left for the whole store — tell your admin now.`;
  } else if (inGrace) {
    Icon = LuCircleAlert;
    const d = subscription.graceDaysLeft ?? subscription.daysLeft ?? 0;
    const days = `${d} day${d === 1 ? "" : "s"}`;
    message = isAdmin
      ? `Your plan has ended. You have ${days} to renew before the register starts limiting bills.`
      : `This store’s plan has ended. ${days} left to renew — tell your admin.`;
    cta = "Renew now";
  } else {
    const d = subscription.daysLeft;
    const what = subscription.isTrial ? "Free trial" : "Your plan";
    const whatStaff = subscription.isTrial ? "Free trial" : "The plan";
    message = `${isAdmin ? what : whatStaff} ends in ${d} day${d === 1 ? "" : "s"}.`;
  }

  return (
    <div
      className={`flex items-center gap-2 border-b border-black/5 px-4 py-2 text-desc sm:px-6 ${tone}`}
      role="status"
    >
      <Icon className="shrink-0" aria-hidden />
      <p className="min-w-0 flex-1">{message}</p>
      {isAdmin && state !== "SUSPENDED" ? (
        <Link
          to="/app/billing"
          className="shrink-0 rounded-full bg-white px-3 py-1 font-bold shadow-sm ring-1 ring-black/5 hover:bg-white/80"
        >
          {cta}
        </Link>
      ) : null}
    </div>
  );
}
