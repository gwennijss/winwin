"use client";

import { Analytics } from "@vercel/analytics/next";

/** Set in a browser that should not be counted: our own, when we look at the site ourselves. */
const OFF = "ww-niet-meten";

/**
 * Whether this browser is counted. An address with `?meten=uit` leaves it
 * out from then on, `?meten=aan` counts it again. It is read on every
 * report, so the choice also holds when the address changes without a load,
 * as it does after the gate.
 */
function counted() {
  try {
    const choice = new URLSearchParams(window.location.search).get("meten");
    if (choice === "uit") localStorage.setItem(OFF, "1");
    if (choice === "aan") localStorage.removeItem(OFF);
    return localStorage.getItem(OFF) !== "1";
  } catch {
    // A browser that refuses storage is simply counted.
    return true;
  }
}

/**
 * Counts visitors and page views with Vercel Web Analytics: no cookies, and
 * nothing that identifies a person. Vercel's script leaves automated
 * browsers out by itself.
 */
export function Measure() {
  return <Analytics beforeSend={(event) => (counted() ? event : null)} />;
}
