import { useState, type ReactNode } from "react";
import {
    Button,
    EditableParagraph,
    Label,
    RadioGroup,
    RadioGroupItem,
} from "@/components/atoms";

export interface PracticeChoice {
    /** Stable identifier for this choice */
    id: string;
    /** What the student reads on the option row */
    label: ReactNode;
}

export interface PracticeQuestionProps {
    /** Unique id, used for the editable prompt */
    questionId: string;
    /** Id of the parent Block, so the prompt stays editable */
    blockId: string;
    /** The question itself */
    prompt: ReactNode;
    choices: PracticeChoice[];
    correctChoiceId: string;
    /** Shown when the student picks the correct choice — say WHY it is right */
    correctFeedback: ReactNode;
    /**
     * Progressive support for a wrong answer: a nudge first, then a direction,
     * then the answer. The last entry is repeated if they keep trying.
     */
    hints: ReactNode[];
}

/**
 * A single multiple-choice practice question with progressive feedback.
 * A wrong answer never reveals the result straight away — the student is sent
 * back to the section's visual with something specific to try.
 */
export const PracticeQuestion = ({
    questionId,
    blockId,
    prompt,
    choices,
    correctChoiceId,
    correctFeedback,
    hints,
}: PracticeQuestionProps) => {
    const [selected, setSelected] = useState<string | null>(null);
    const [attempts, setAttempts] = useState(0);
    const [checked, setChecked] = useState(false);

    const isCorrect = checked && selected === correctChoiceId;
    const isWrong = checked && selected !== null && selected !== correctChoiceId;
    const hint = hints[Math.min(attempts - 1, hints.length - 1)];

    const handleCheck = () => {
        if (selected === null) return;
        setChecked(true);
        if (selected !== correctChoiceId) {
            setAttempts((previous) => previous + 1);
        }
    };

    return (
        <div className="rounded-xl border border-slate-200 bg-white/70 p-5">
            <EditableParagraph id={questionId} blockId={blockId}>
                {prompt}
            </EditableParagraph>

            <RadioGroup
                className="mt-4 gap-3"
                value={selected ?? ""}
                onValueChange={(value) => {
                    setSelected(value);
                    setChecked(false);
                }}
                disabled={isCorrect}
            >
                {choices.map((choice) => (
                    <div key={choice.id} className="flex items-center gap-3">
                        <RadioGroupItem
                            value={choice.id}
                            id={`${questionId}-${choice.id}`}
                        />
                        <Label
                            htmlFor={`${questionId}-${choice.id}`}
                            className="cursor-pointer text-base font-normal text-slate-700"
                        >
                            {choice.label}
                        </Label>
                    </div>
                ))}
            </RadioGroup>

            {!isCorrect && (
                <Button
                    className="mt-4"
                    variant="outline"
                    disabled={selected === null}
                    onClick={handleCheck}
                >
                    Check my answer
                </Button>
            )}

            {isCorrect && (
                <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
                    {correctFeedback}
                </div>
            )}

            {isWrong && (
                <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                    {hint}
                </div>
            )}
        </div>
    );
};
