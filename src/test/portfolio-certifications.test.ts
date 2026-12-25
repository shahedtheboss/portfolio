import { describe, expect, it } from "vitest";

import { certifications, researchWork } from "@/data/portfolio";

describe("certifications", () => {
  it("opens with the 1st Prize CUET ML Contest 2.0 award", () => {
    expect(certifications[0]).toMatchObject({
      award: "1st Prize",
      title: "CUET ML Contest 2.0",
      issuer: "IEEE Computer Society CUET Student Branch Chapter",
    });
  });

  it("lists all eight certificates with issuer and description", () => {
    expect(certifications).toHaveLength(8);
    for (const item of certifications) {
      expect(item.title.length).toBeGreaterThan(0);
      expect(item.issuer.length).toBeGreaterThan(0);
      expect(item.body.length).toBeGreaterThan(0);
    }
  });

  it("records the PyTorch Bootcamp grade and issue date", () => {
    const pytorch = certifications.find((item) => item.key === "pytorchBootcamp");
    expect(pytorch).toMatchObject({
      award: "Certificate of Excellence",
      title: "PyTorch Bootcamp",
      issuer: "OpenCV University · OpenCV.org",
      period: "October 19, 2026",
    });
    expect(pytorch?.body).toContain("100% grade");
  });

  it("credits the ICCIT 2026 paper under the title printed on its certificate", () => {
    const paper = researchWork.find((w) => w.venue === "IEEE ICCIT 2026");
    const cert = certifications.find((c) => c.key === "iccit2026");
    expect(paper?.title).toBeTruthy();
    expect(cert?.body).toContain(paper!.title);
    expect(paper?.cite.bibtex.replace(/[{}]/g, "")).toContain(paper!.title);
  });

  it("keeps one unique media key per certificate", () => {
    const keys = certifications.map((item) => item.key);
    expect(new Set(keys).size).toBe(keys.length);
  });
});
