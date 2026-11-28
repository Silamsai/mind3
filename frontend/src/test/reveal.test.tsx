import { act, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Reveal } from "@/components/motion";

// Minimal IntersectionObserver stand-in that lets the test move elements in and out of view.
type Callback = (entries: Array<{ isIntersecting: boolean }>) => void;
const observers: Array<{ cb: Callback; disconnected: boolean }> = [];

class FakeIntersectionObserver {
  private entry: { cb: Callback; disconnected: boolean };
  constructor(cb: Callback) {
    this.entry = { cb, disconnected: false };
    observers.push(this.entry);
  }
  observe() {}
  disconnect() {
    this.entry.disconnected = true;
  }
}

function scrollIntoView(visible: boolean) {
  act(() => {
    for (const o of observers) if (!o.disconnected) o.cb([{ isIntersecting: visible }]);
  });
}

afterEach(() => {
  observers.length = 0;
});

describe("Reveal", () => {
  it("animates in the first time it is scrolled into view, and only once", () => {
    globalThis.IntersectionObserver = FakeIntersectionObserver as unknown as typeof IntersectionObserver;
    const { getByText } = render(<Reveal>Card</Reveal>);
    const el = getByText("Card");

    expect(el).not.toHaveClass("is-visible"); // hidden until scrolled to

    scrollIntoView(true);
    expect(el).toHaveClass("is-visible"); // animates in

    scrollIntoView(false); // scrolled away…
    scrollIntoView(true); // …and back
    expect(el).toHaveClass("is-visible"); // stays shown, no replay
    expect(observers.every((o) => o.disconnected)).toBe(true); // stopped watching after the first time
  });
});
