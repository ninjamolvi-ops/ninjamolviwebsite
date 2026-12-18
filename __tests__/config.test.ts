import { WA_NUMBER, WA_TEXT, WA_URL } from "@/lib/config";

describe("WhatsApp config", () => {
  it("builds a wa.me link with the number and an encoded message", () => {
    expect(WA_URL).toBe(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_TEXT)}`);
  });

  it("uses digits (or the XXXX placeholder) only for the number", () => {
    expect(WA_NUMBER).toMatch(/^[0-9X]+$/);
  });
});
