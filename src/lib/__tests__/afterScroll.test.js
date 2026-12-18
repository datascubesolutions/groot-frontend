import { afterScroll } from "@/lib/afterScroll";

describe("afterScroll", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it("runs straight away when nobody is scrolling", () => {
    const cb = jest.fn();
    afterScroll(cb);
    jest.advanceTimersByTime(1);
    expect(cb).toHaveBeenCalledTimes(1);
  });

  it("waits for a pause in scrolling, then runs once", () => {
    const cb = jest.fn();
    afterScroll(cb, { quiet: 250 });
    for (let i = 0; i < 5; i++) {
      window.dispatchEvent(new Event("scroll"));
      jest.advanceTimersByTime(100);
    }
    expect(cb).not.toHaveBeenCalled();
    jest.advanceTimersByTime(400);
    expect(cb).toHaveBeenCalledTimes(1);
  });

  it("gives up waiting after maxWait", () => {
    const cb = jest.fn();
    afterScroll(cb, { quiet: 250, maxWait: 1000 });
    for (let i = 0; i < 15; i++) {
      window.dispatchEvent(new Event("scroll"));
      jest.advanceTimersByTime(100);
    }
    expect(cb).toHaveBeenCalledTimes(1);
  });

  it("does nothing once cancelled", () => {
    const cb = jest.fn();
    afterScroll(cb)();
    jest.advanceTimersByTime(10000);
    expect(cb).not.toHaveBeenCalled();
  });
});
