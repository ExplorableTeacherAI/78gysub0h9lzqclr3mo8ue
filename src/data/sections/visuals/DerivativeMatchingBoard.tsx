import { useState } from "react";
import { Button, InlineFormula } from "@/components/atoms";

interface MatchingPair {
    id: string;
    /** The function, as LaTeX */
    functionLatex: string;
    /** What that function differentiates to, as LaTeX */
    derivativeLatex: string;
}

/** Left column, in the order students read it. */
const PAIRS: MatchingPair[] = [
    { id: "cube", functionLatex: "x^3", derivativeLatex: "3x^2" },
    { id: "quartic", functionLatex: "x^4", derivativeLatex: "4x^3" },
    { id: "square", functionLatex: "x^2", derivativeLatex: "2x" },
    { id: "double-quintic", functionLatex: "2x^5", derivativeLatex: "10x^4" },
];

/** The pool is deliberately out of order so the pairing is not a giveaway. */
const POOL_ORDER = ["square", "double-quintic", "quartic", "cube"];

const findPair = (id: string) => PAIRS.find((pair) => pair.id === id);

export const DerivativeMatchingBoard = () => {
    const [placed, setPlaced] = useState<Record<string, string>>({});
    const [held, setHeld] = useState<string | null>(null);
    const [message, setMessage] = useState<string | null>(null);
    const [shakingSlot, setShakingSlot] = useState<string | null>(null);

    const matchedCount = Object.keys(placed).length;
    const remaining = POOL_ORDER.filter((id) => placed[id] === undefined);

    const attemptPlacement = (slotId: string, cardId: string | null) => {
        if (cardId === null || placed[slotId] !== undefined) return;
        if (cardId === slotId) {
            setPlaced((previous) => ({ ...previous, [slotId]: cardId }));
            setHeld(null);
            setMessage(null);
        } else {
            setShakingSlot(slotId);
            setHeld(null);
            const wrong = findPair(cardId);
            const slot = findPair(slotId);
            setMessage(
                `Not that one. Differentiating drops the power by one, so ${wrong?.derivativeLatex ?? "that card"} cannot come from ${slot?.functionLatex ?? "this function"}.`,
            );
            window.setTimeout(() => { setShakingSlot(null); }, 400);
        }
    };

    const reset = () => {
        setPlaced({});
        setHeld(null);
        setMessage(null);
    };

    return (
        <div className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
            <div className="mb-4 flex items-baseline justify-between gap-4">
                <span className="text-sm font-medium text-slate-600">
                    Matched {matchedCount} of {PAIRS.length}
                </span>
                <Button variant="ghost" size="sm" onClick={reset}>
                    Start again
                </Button>
            </div>

            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-x-3 gap-y-3">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Function
                </span>
                <span />
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Differentiates to
                </span>

                {PAIRS.map((pair) => {
                    const isMatched = placed[pair.id] !== undefined;
                    return (
                        <div key={pair.id} className="contents">
                            <div
                                className={`rounded-lg border-2 px-4 py-3 text-center text-lg ${
                                    isMatched
                                        ? "border-emerald-300 bg-emerald-50"
                                        : "border-slate-300 bg-white"
                                }`}
                            >
                                <InlineFormula latex={pair.functionLatex} />
                            </div>

                            <div className="min-w-[104px] px-1 text-center leading-tight">
                                {isMatched ? (
                                    <>
                                        <div className="text-[11px] text-slate-500">
                                            differentiate →
                                        </div>
                                        <div className="text-[11px] text-slate-500">
                                            ← integrate
                                        </div>
                                    </>
                                ) : (
                                    <div className="text-[11px] text-slate-400">?</div>
                                )}
                            </div>

                            <button
                                type="button"
                                onClick={() => { attemptPlacement(pair.id, held); }}
                                onDragOver={(event) => { event.preventDefault(); }}
                                onDrop={(event) => {
                                    event.preventDefault();
                                    attemptPlacement(
                                        pair.id,
                                        event.dataTransfer.getData("text/plain"),
                                    );
                                }}
                                className={`w-full rounded-lg border-2 px-4 py-3 text-center text-lg transition-transform ${
                                    isMatched
                                        ? "border-emerald-300 bg-emerald-50"
                                        : "border-dashed border-slate-300 bg-white hover:border-indigo-400"
                                } ${shakingSlot === pair.id ? "border-rose-400 bg-rose-50" : ""}`}
                            >
                                {isMatched ? (
                                    <InlineFormula latex={pair.derivativeLatex} />
                                ) : (
                                    <span className="text-sm text-slate-400">
                                        drop a card here
                                    </span>
                                )}
                            </button>
                        </div>
                    );
                })}
            </div>

            <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4">
                <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Cards to place — drag one across, or tap it and then tap a space
                </div>
                <div className="flex min-h-[52px] flex-wrap gap-3">
                    {remaining.length === 0 ? (
                        <span className="text-sm text-emerald-700">
                            Every pair is matched. Read a row left to right and you
                            have differentiated; read it right to left and you have
                            integrated.
                        </span>
                    ) : (
                        remaining.map((cardId) => {
                            const pair = findPair(cardId);
                            if (!pair) return null;
                            return (
                                <button
                                    key={cardId}
                                    type="button"
                                    draggable
                                    onDragStart={(event) => {
                                        event.dataTransfer.setData("text/plain", cardId);
                                        setHeld(cardId);
                                    }}
                                    onClick={() => {
                                        setHeld(held === cardId ? null : cardId);
                                        setMessage(null);
                                    }}
                                    className={`cursor-grab rounded-lg border-2 px-4 py-2 text-lg ${
                                        held === cardId
                                            ? "border-indigo-500 bg-indigo-50"
                                            : "border-slate-300 bg-white hover:border-indigo-300"
                                    }`}
                                >
                                    <InlineFormula latex={pair.derivativeLatex} />
                                </button>
                            );
                        })
                    )}
                </div>
            </div>

            {message !== null && (
                <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2 text-sm text-amber-900">
                    {message}
                </div>
            )}
        </div>
    );
};
