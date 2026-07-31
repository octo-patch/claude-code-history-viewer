import { describe, expect, it } from "vitest";
import {
  calculateModelPrice,
  hasExplicitModelPricing,
} from "../components/AnalyticsDashboard/utils/calculations";

describe("MiniMax model pricing", () => {
  it("uses the explicit MiniMax-M3 rates without the default cache-write rate", () => {
    expect(hasExplicitModelPricing("MiniMax-M3")).toBe(true);

    expect(calculateModelPrice("MiniMax-M3", 1_000_000, 1_000_000, 1_000_000, 1_000_000)).toBeCloseTo(
      3.12,
    );
  });

  it("uses the explicit MiniMax-M2.7 rates, including cache write", () => {
    expect(hasExplicitModelPricing("MiniMax-M2.7")).toBe(true);

    expect(calculateModelPrice("MiniMax-M2.7", 1_000_000, 1_000_000, 1_000_000, 1_000_000)).toBeCloseTo(
      1.935,
    );
  });
});
