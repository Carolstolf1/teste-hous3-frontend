import { renderHook, act } from "@testing-library/react";
import { useAnimatedNumber } from "@/hooks/useAnimatedNumber";

describe("useAnimatedNumber", () => {
  beforeEach(() => {
    let now = 0;
    vi.spyOn(performance, "now").mockImplementation(() => now);
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
      now = 1000;
      cb(1000);
      return 1;
    });
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("animates toward the target when active", () => {
    const { result, rerender } = renderHook(
      ({ active }) => useAnimatedNumber(100, active, 1000),
      { initialProps: { active: false } },
    );

    expect(result.current).toBe(0);

    act(() => {
      rerender({ active: true });
    });

    expect(result.current).toBe(100);
  });
});
