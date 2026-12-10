import { describe, expect, it } from "vitest";
import { banners } from "./data";

describe("home banner slider", () => {
  it("has a Rice banner that opens the Rice category", () => {
    const rice = banners.find((b) => b.category === "rice");
    expect(rice).toBeDefined();
    expect(rice?.image).toContain("rice");
    expect(rice?.title).toMatch(/basmati/i);
  });

  it("has a Pulses & Oils banner with the requested heading and tagline", () => {
    const b = banners.find((x) => x.category === "pulses");
    expect(b?.title).toBe("Pulses & Oils");
    expect(b?.subtitle).toBe("Everyday Nutrition, Naturally Pure");
  });

  it("keeps one banner per category with a unique id and an image", () => {
    const ids = banners.map((b) => b.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const b of banners) {
      expect(b.image).toMatch(/^\/|^data:|^https?:/);
    }
    expect(banners.filter((b) => !b.video).map((b) => b.category)).toEqual(["vegetables", "fruits", "pulses", "rice"]);
  });

  it("opens with one video banner that has a still frame", () => {
    const videos = banners.filter((b) => b.video);
    expect(videos).toHaveLength(1);
    expect(banners[0]?.video).toMatch(/\.mp4/);
    expect(banners[0]?.image).toBeTruthy();
  });
});
