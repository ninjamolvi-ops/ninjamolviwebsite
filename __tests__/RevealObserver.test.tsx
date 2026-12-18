import { render } from "@testing-library/react";
import RevealObserver from "@/components/RevealObserver";

type Callback = (entries: Partial<IntersectionObserverEntry>[]) => void;
let callback: Callback;
const observe = jest.fn();
const unobserve = jest.fn();
const disconnect = jest.fn();

beforeEach(() => {
  [observe, unobserve, disconnect].forEach((m) => m.mockClear());
  (window as any).IntersectionObserver = jest.fn((cb: Callback) => {
    callback = cb;
    return { observe, unobserve, disconnect };
  });
});

describe("RevealObserver", () => {
  it("observes every .rv element", () => {
    document.body.innerHTML = '<div class="rv"></div><div class="rv"></div><div></div>';
    render(<RevealObserver />);
    expect(observe).toHaveBeenCalledTimes(2);
  });

  it("adds 'in' once an element is visible, then stops watching it", () => {
    document.body.innerHTML = '<div class="rv" id="a"></div>';
    const el = document.getElementById("a")!;
    render(<RevealObserver />);
    callback([{ isIntersecting: false, target: el }]);
    expect(el).not.toHaveClass("in");
    callback([{ isIntersecting: true, target: el }]);
    expect(el).toHaveClass("in");
    expect(unobserve).toHaveBeenCalledWith(el);
  });

  it("disconnects on unmount", () => {
    const { unmount } = render(<RevealObserver />);
    unmount();
    expect(disconnect).toHaveBeenCalled();
  });
});
