"use client";

import { Check, Coffee, Heart, Repeat, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/components/layout/Toast";
import { ShareButton } from "@/components/sections/ShareButton";
import { SmartLink } from "@/components/ui/SmartLink";
import { siteConfig } from "@/config/site";
import { donationTiers, supportNeeds } from "@/data/donate";

function formatAmount(value: number): string {
  return `₹${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(value)}`;
}

/**
 * Interactive donation panel — picks a tier or a custom amount, toggles
 * one-time/monthly and hands off to whichever support links are configured.
 */
export function DonatePanel() {
  const { notify } = useToast();
  const [selected, setSelected] = useState<number | "custom">(donationTiers[1].amount);
  const [custom, setCustom] = useState("");
  const [frequency, setFrequency] = useState<"once" | "monthly">("once");

  const parsedCustom = Math.round(Number(custom));
  const amount =
    selected === "custom"
      ? Number.isFinite(parsedCustom) && parsedCustom > 0
        ? parsedCustom
        : 0
      : selected;
  const valid = amount > 0;
  const tier =
    selected === "custom" ? undefined : donationTiers.find((item) => item.amount === selected);

  const primaryLabel = `${frequency === "monthly" ? "Donate monthly" : "Donate"}${
    valid ? ` ${formatAmount(amount)}` : ""
  }`;

  return (
    <div className="donate-grid">
      <div className="card donate-panel">
        <div className="donate-panel-head">
          <span className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            Choose your support
          </span>
          <h2>Every contribution keeps Veda free.</h2>
          <p>
            Pick an amount that feels right. There is no limit, no minimum and no
            premium tier — supporters and everyone else get exactly the same app.
          </p>
        </div>

        <fieldset className="donate-fieldset">
          <legend>Amount</legend>
          <div className="donate-tiers">
            {donationTiers.map((item) => {
              const active = selected === item.amount;
              return (
                <button
                  key={item.amount}
                  type="button"
                  className="donate-tier"
                  data-active={active}
                  aria-pressed={active}
                  onClick={() => setSelected(item.amount)}
                >
                  <strong>{formatAmount(item.amount)}</strong>
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              className="donate-tier donate-tier--custom"
              data-active={selected === "custom"}
              aria-pressed={selected === "custom"}
              onClick={() => setSelected("custom")}
            >
              <strong>Custom</strong>
              <span>Your own amount</span>
            </button>
          </div>
        </fieldset>

        {selected === "custom" ? (
          <div className="donate-custom">
            <label htmlFor="donate-custom-amount">Custom amount (₹)</label>
            <div className="donate-custom-input">
              <span aria-hidden="true">₹</span>
              <input
                id="donate-custom-amount"
                type="number"
                inputMode="numeric"
                min={1}
                step={1}
                value={custom}
                onChange={(event) => setCustom(event.target.value)}
                placeholder="Enter any amount"
              />
            </div>
            {custom && !valid ? (
              <span className="contact-error" role="alert">
                Enter a whole number above zero.
              </span>
            ) : null}
          </div>
        ) : null}

        <fieldset className="donate-fieldset">
          <legend>Frequency</legend>
          <div className="donate-freq" role="group" aria-label="Donation frequency">
            <button
              type="button"
              className="donate-freq-btn"
              data-active={frequency === "once"}
              aria-pressed={frequency === "once"}
              onClick={() => setFrequency("once")}
            >
              One-time
            </button>
            <button
              type="button"
              className="donate-freq-btn"
              data-active={frequency === "monthly"}
              aria-pressed={frequency === "monthly"}
              onClick={() => setFrequency("monthly")}
            >
              <Repeat size={14} aria-hidden="true" />
              Monthly
            </button>
          </div>
        </fieldset>

        <div className="donate-impact-line" role="status">
          <Sparkles size={15} aria-hidden="true" />
          <span>
            {selected === "custom"
              ? valid
                ? `${formatAmount(amount)} ${frequency === "monthly" ? "a month" : "once"} — thank you for keeping Veda independent.`
                : "Choose an amount to see the difference it makes."
              : tier?.impact}
          </span>
        </div>

        <div className="donate-actions">
          {valid ? (
            <SmartLink
              href={siteConfig.links.donate}
              className="btn btn-primary btn-lg donate-cta"
              fallbackMessage="Donations are opening very soon. Thank you for wanting to support Veda!"
            >
              <Heart size={18} aria-hidden="true" />
              {primaryLabel}
            </SmartLink>
          ) : (
            <button
              type="button"
              className="btn btn-primary btn-lg donate-cta"
              onClick={() => notify("Enter an amount first — even ₹10 helps.")}
            >
              <Heart size={18} aria-hidden="true" />
              {primaryLabel}
            </button>
          )}
          <SmartLink
            href={siteConfig.links.coffee}
            className="btn btn-ghost btn-lg"
            fallbackMessage="Our international coffee page is opening soon — thank you for wanting to support Veda!"
          >
            <Coffee size={17} aria-hidden="true" />
            Buy me a coffee
          </SmartLink>
          <ShareButton />
        </div>

        <p className="donate-fineprint">
          <ShieldCheck size={14} aria-hidden="true" />
          Checkout is handled by our payment partners (such as Razorpay or Buy Me a
          Coffee). Veda never sees or stores your card details. Monthly giving
          depends on your chosen provider&apos;s checkout — if it is not offered
          there, you will only ever be charged once.
        </p>
      </div>

      <aside className="card donate-side" aria-label="What your support keeps alive">
        <span className="eyebrow">
          <span className="eyebrow-line" aria-hidden="true" />
          What it keeps alive
        </span>
        <h3>No ads. No data selling. No paywalls.</h3>
        <ul className="donate-side-list">
          {supportNeeds.map((need) => (
            <li key={need.title}>
              <span className="donate-side-icon" aria-hidden="true">
                <Check size={14} />
              </span>
              <div>
                <strong>{need.title}</strong>
                <p>{need.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="donate-side-note">
          <Heart size={15} aria-hidden="true" />
          Cannot donate? Sharing Veda with one film-loving friend helps just as much.
        </div>
      </aside>
    </div>
  );
}
