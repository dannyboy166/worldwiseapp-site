// Illustrative mock of a WorldWise question, not a product screenshot.
export function QuizMock() {
  const options = [
    { label: "37", state: "idle" },
    { label: "57", state: "correct" },
    { label: "48", state: "idle" },
    { label: "147", state: "idle" },
  ] as const;

  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="rounded-[2rem] bg-white p-5 shadow-2xl shadow-sky/40 ring-1 ring-black/5">
        <div className="mb-4 flex items-center justify-between text-xs font-semibold">
          <span className="rounded-full bg-sky-light px-3 py-1 text-sky-800">Stage 2 · Maths</span>
          <span className="text-gray-400">Question 4 of 10</span>
        </div>

        <div className="mb-1 h-2 overflow-hidden rounded-full bg-gray-100">
          <div className="h-full w-[40%] rounded-full bg-lime" />
        </div>

        <div className="mt-5 flex items-start gap-3">
          <span
            aria-hidden
            className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-yellow-light text-lg"
          >
            🔊
          </span>
          <p className="text-xl font-semibold leading-snug text-gray-800">
            Which number is 10 more than 47?
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {options.map((o) => (
            <div
              key={o.label}
              className={
                o.state === "correct"
                  ? "rounded-2xl border-2 border-lime-dark bg-lime/20 py-3 text-center text-lg font-bold text-gray-800"
                  : "rounded-2xl border-2 border-gray-100 bg-gray-50 py-3 text-center text-lg font-semibold text-gray-600"
              }
            >
              {o.label}
              {o.state === "correct" && <span className="ml-1">✓</span>}
            </div>
          ))}
        </div>

        <div className="mt-5 flex gap-2 text-sm font-semibold">
          <span className="flex-1 rounded-full bg-pink-light py-2 text-center text-pink-900">💡 Hint</span>
          <span className="flex-1 rounded-full bg-sky-light py-2 text-center text-sky-900">▶ Get Help</span>
        </div>
      </div>

      <div className="absolute -right-3 -top-4 rotate-6 rounded-2xl bg-yellow px-3 py-1.5 text-sm font-bold text-gray-800 shadow-md">
        Great job! ⭐
      </div>
    </div>
  );
}
