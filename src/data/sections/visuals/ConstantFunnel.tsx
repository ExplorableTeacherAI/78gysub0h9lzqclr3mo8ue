import { useState } from "react";
import { Button, InlineFormula, Input } from "@/components/atoms";

const STARTING_CONSTANTS = [1, 7, -4, 0];
const MAX_CONSTANTS = 8;

/** Turns a constant into the LaTeX tail of "x^2 ..." */
const constantTail = (value: number): string => {
    if (value === 0) return "";
    return value > 0 ? ` + ${String(value)}` : ` - ${String(Math.abs(value))}`;
};

export const ConstantFunnel = () => {
    const [constants, setConstants] = useState<number[]>(STARTING_CONSTANTS);
    const [entry, setEntry] = useState("");
    const [note, setNote] = useState<string | null>(null);

    const addConstant = () => {
        const value = Number(entry.trim());
        if (entry.trim() === "" || Number.isNaN(value)) {
            setNote("Type a number, such as 12 or -3.5, then press Add.");
            return;
        }
        if (constants.length >= MAX_CONSTANTS) {
            setNote("The row is full — but you could keep going forever, and every arrow would still land in the same box.");
            return;
        }
        setConstants((previous) => [...previous, value]);
        setEntry("");
        setNote(null);
    };

    const reset = () => {
        setConstants(STARTING_CONSTANTS);
        setEntry("");
        setNote(null);
    };

    const count = constants.length;
    const columnCentre = (index: number) => ((index + 0.5) * 1000) / count;

    return (
        <div className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
            <div className="mb-3 flex items-baseline justify-between gap-4">
                <span className="text-sm font-medium text-slate-600">
                    {count} different functions, 1 answer
                </span>
                <Button variant="ghost" size="sm" onClick={reset}>
                    Start again
                </Button>
            </div>

            <div
                className="grid gap-2"
                style={{ gridTemplateColumns: `repeat(${String(count)}, minmax(0, 1fr))` }}
            >
                {constants.map((value, index) => (
                    <div
                        key={`${String(value)}-${String(index)}`}
                        className={`rounded-lg border-2 px-2 py-3 text-center ${
                            index >= STARTING_CONSTANTS.length
                                ? "border-indigo-400 bg-indigo-50"
                                : "border-slate-300 bg-white"
                        }`}
                    >
                        <InlineFormula latex={`x^2${constantTail(value)}`} />
                    </div>
                ))}
            </div>

            <svg
                className="h-24 w-full"
                viewBox="0 0 1000 120"
                preserveAspectRatio="none"
                aria-hidden="true"
            >
                {constants.map((value, index) => (
                    <line
                        key={`arrow-${String(value)}-${String(index)}`}
                        x1={columnCentre(index)}
                        y1={4}
                        x2={500}
                        y2={92}
                        stroke={index >= STARTING_CONSTANTS.length ? "#6366f1" : "#94a3b8"}
                        strokeWidth={2}
                        vectorEffect="non-scaling-stroke"
                    />
                ))}
                <line
                    x1={500}
                    y1={92}
                    x2={500}
                    y2={116}
                    stroke="#0f172a"
                    strokeWidth={2}
                    vectorEffect="non-scaling-stroke"
                />
            </svg>

            <div className="flex justify-center">
                <div className="rounded-xl border-2 border-emerald-400 bg-emerald-50 px-10 py-4 text-center">
                    <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-emerald-700">
                        after differentiating
                    </div>
                    <span className="text-xl">
                        <InlineFormula latex="2x" />
                    </span>
                </div>
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4">
                <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Add your own constant to the row
                </div>
                <div className="flex flex-wrap items-center gap-3">
                    <span className="text-lg">
                        <InlineFormula latex="x^2 \; + " />
                    </span>
                    <Input
                        value={entry}
                        onChange={(event) => { setEntry(event.target.value); }}
                        onKeyDown={(event) => {
                            if (event.key === "Enter") addConstant();
                        }}
                        className="w-28"
                        placeholder="e.g. 12"
                    />
                    <Button variant="outline" onClick={addConstant}>
                        Add to the row
                    </Button>
                </div>
            </div>

            {note !== null && (
                <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2 text-sm text-amber-900">
                    {note}
                </div>
            )}

            {count > STARTING_CONSTANTS.length && note === null && (
                <div className="mt-3 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm text-indigo-900">
                    Your function joined the row and its arrow landed in the same
                    box. Whatever constant you choose, the box never changes.
                </div>
            )}
        </div>
    );
};
