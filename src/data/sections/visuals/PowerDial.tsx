import { useState } from "react";
import { Button, InlineFormula, Slider } from "@/components/atoms";
import { FormulaBlock } from "@/components/molecules";

interface PowerEntry {
    /** The starting power, as LaTeX */
    power: string;
    /** The power after adding one, as LaTeX */
    raisedPower: string;
    /** The full answer written as a fraction */
    rawAnswer: string;
    /** A tidied-up version, when the fraction can be simplified */
    tidyAnswer: string | null;
}

const POWERS: PowerEntry[] = [
    { power: "-3", raisedPower: "-2", rawAnswer: "\\frac{x^{-2}}{-2}", tidyAnswer: "-\\frac{1}{2}x^{-2}" },
    { power: "-2", raisedPower: "-1", rawAnswer: "\\frac{x^{-1}}{-1}", tidyAnswer: "-x^{-1}" },
    { power: "-\\frac{1}{2}", raisedPower: "\\frac{1}{2}", rawAnswer: "\\frac{x^{1/2}}{1/2}", tidyAnswer: "2x^{1/2}" },
    { power: "0", raisedPower: "1", rawAnswer: "\\frac{x^{1}}{1}", tidyAnswer: "x" },
    { power: "\\frac{1}{2}", raisedPower: "\\frac{3}{2}", rawAnswer: "\\frac{x^{3/2}}{3/2}", tidyAnswer: "\\frac{2}{3}x^{3/2}" },
    { power: "1", raisedPower: "2", rawAnswer: "\\frac{x^{2}}{2}", tidyAnswer: null },
    { power: "2", raisedPower: "3", rawAnswer: "\\frac{x^{3}}{3}", tidyAnswer: null },
    { power: "3", raisedPower: "4", rawAnswer: "\\frac{x^{4}}{4}", tidyAnswer: null },
    { power: "4", raisedPower: "5", rawAnswer: "\\frac{x^{5}}{5}", tidyAnswer: null },
    { power: "5", raisedPower: "6", rawAnswer: "\\frac{x^{6}}{6}", tidyAnswer: null },
];

const DEFAULT_INDEX = 6;
const LAST_STEP = 3;

const STEP_CAPTIONS = [
    "Here is the term, waiting to be integrated. Nothing has happened yet.",
    "Step 1 — add one to the power. Only the power changes here.",
    "Step 2 — divide by the new power you have just made, not the one you started with.",
    "Step 3 — add C, because any constant would have vanished on the way forwards.",
];

export const PowerDial = () => {
    const [index, setIndex] = useState(DEFAULT_INDEX);
    const [step, setStep] = useState(0);

    const entry = POWERS[index];

    const workingLatex = (() => {
        if (step === 0) return `\\int x^{${entry.power}} \\, dx`;
        if (step === 1) return `\\int x^{${entry.power}} \\, dx = x^{${entry.raisedPower}} \\; ?`;
        if (step === 2) return `\\int x^{${entry.power}} \\, dx = ${entry.rawAnswer}`;
        return `\\int x^{${entry.power}} \\, dx = ${entry.rawAnswer} + C`;
    })();

    return (
        <div className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-medium text-slate-600">
                    Set the power:{" "}
                    <span className="text-base">
                        <InlineFormula latex={`n = ${entry.power}`} />
                    </span>
                </span>
                <span className="text-xs uppercase tracking-wide text-slate-500">
                    step {step} of {LAST_STEP}
                </span>
            </div>

            <Slider
                className="my-4"
                min={0}
                max={POWERS.length - 1}
                step={1}
                value={[index]}
                onValueChange={(next) => {
                    setIndex(next[0]);
                    setStep(0);
                }}
            />

            <div className="rounded-xl border border-slate-200 bg-white px-4 py-6">
                <FormulaBlock latex={workingLatex} />
            </div>

            <div className="mt-3 min-h-[44px] rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm text-indigo-900">
                {STEP_CAPTIONS[step]}
            </div>

            {step === LAST_STEP && entry.tidyAnswer !== null && (
                <div className="mt-3 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700">
                    Tidied up, that is{" "}
                    <InlineFormula latex={`${entry.tidyAnswer} + C`} />.
                </div>
            )}

            {step === LAST_STEP && (
                <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm text-emerald-900">
                    Check it: differentiate{" "}
                    <InlineFormula latex={entry.rawAnswer} /> and the power drops
                    back to <InlineFormula latex={entry.power} />, landing on{" "}
                    <InlineFormula latex={`x^{${entry.power}}`} /> again.
                </div>
            )}

            <div className="mt-4 flex flex-wrap gap-3">
                <Button
                    variant="outline"
                    disabled={step >= LAST_STEP}
                    onClick={() => { setStep((previous) => Math.min(previous + 1, LAST_STEP)); }}
                >
                    Next step
                </Button>
                <Button
                    variant="ghost"
                    disabled={step === 0}
                    onClick={() => { setStep(0); }}
                >
                    Back to the start
                </Button>
            </div>
        </div>
    );
};
