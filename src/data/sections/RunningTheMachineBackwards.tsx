import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH2, EditableParagraph, InlineFormula } from "@/components/atoms";
import { DerivativeMatchingBoard } from "./visuals/DerivativeMatchingBoard";
import { PracticeQuestion } from "./shared/PracticeQuestion";

export const runningMachineBackwardsBlocks: ReactElement[] = [
    <StackLayout key="layout-machine-heading" maxWidth="xl">
        <Block id="machine-heading" padding="md">
            <EditableH2 id="h2-machine-heading" blockId="machine-heading">
                Running the Machine Backwards
            </EditableH2>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-machine-setup" maxWidth="xl">
        <Block id="machine-setup" padding="sm">
            <EditableParagraph id="para-machine-setup" blockId="machine-setup">
                Think of differentiation as a machine. Feed in{" "}
                <InlineFormula latex="x^3" /> and{" "}
                <InlineFormula latex="3x^2" /> comes out the other end.
                Integration is that same machine running backwards. Match each
                function below with what it differentiates to.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-machine-visual" maxWidth="xl">
        <Block id="machine-visual" padding="sm" hasVisualization>
            <DerivativeMatchingBoard />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-machine-summary" maxWidth="xl">
        <Block id="machine-summary" padding="sm">
            <EditableParagraph id="para-machine-summary" blockId="machine-summary">
                Each row holds one link that serves both arrows. Going forwards
                the power drops by one and multiplies out the front, so going
                backwards those two steps are undone in the opposite order.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-machine-practice-origin" maxWidth="xl">
        <Block id="machine-practice-origin" padding="sm">
            <PracticeQuestion
                questionId="para-machine-practice-origin"
                blockId="machine-practice-origin"
                prompt={
                    <>
                        A function was sent forwards through the machine and{" "}
                        <InlineFormula latex="7x^6" /> came out. Which function
                        went in?
                    </>
                }
                choices={[
                    { id: "x7", label: <InlineFormula latex="x^7" /> },
                    { id: "seven-x7", label: <InlineFormula latex="7x^7" /> },
                    { id: "forty-two-x5", label: <InlineFormula latex="42x^5" /> },
                    { id: "six-x7", label: <InlineFormula latex="6x^7" /> },
                ]}
                correctChoiceId="x7"
                correctFeedback={
                    <>
                        Right. Differentiating <InlineFormula latex="x^7" /> brings
                        the 7 out the front and drops the power to 6, which lands
                        exactly on <InlineFormula latex="7x^6" />.
                    </>
                }
                hints={[
                    <>
                        Not yet. Try sending each option forwards through the
                        machine instead, and see which one arrives at{" "}
                        <InlineFormula latex="7x^6" />.
                    </>,
                    <>
                        Look at the row for <InlineFormula latex="x^3" /> in the
                        board above. The number out the front came from the power,
                        so what power do you need to make a 7 appear?
                    </>,
                    <>
                        The answer is <InlineFormula latex="x^7" />. The power 7
                        drops to 6 and steps out the front as the 7 in{" "}
                        <InlineFormula latex="7x^6" />.
                    </>,
                ]}
            />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-machine-practice-check" maxWidth="xl">
        <Block id="machine-practice-check" padding="sm">
            <PracticeQuestion
                questionId="para-machine-practice-check"
                blockId="machine-practice-check"
                prompt={
                    <>
                        You have decided that <InlineFormula latex="4x^3" /> came
                        from <InlineFormula latex="x^4" />, but you are not sure.
                        What is the quickest way to check?
                    </>
                }
                choices={[
                    {
                        id: "differentiate-answer",
                        label: (
                            <>
                                Differentiate <InlineFormula latex="x^4" /> and see
                                whether <InlineFormula latex="4x^3" /> comes out
                            </>
                        ),
                    },
                    {
                        id: "integrate-again",
                        label: (
                            <>
                                Run <InlineFormula latex="4x^3" /> backwards a
                                second time
                            </>
                        ),
                    },
                    {
                        id: "substitute",
                        label: (
                            <>
                                Put <InlineFormula latex="x = 1" /> into both and
                                compare the numbers
                            </>
                        ),
                    },
                    {
                        id: "add-powers",
                        label: (
                            <>
                                Add the two powers together and check they make 7
                            </>
                        ),
                    },
                ]}
                correctChoiceId="differentiate-answer"
                correctFeedback={
                    <>
                        Exactly. The two machines undo each other, so running your
                        answer forwards must bring you straight back to where you
                        started — that is a complete check every time.
                    </>
                }
                hints={[
                    <>
                        Not quite. Look at the two arrows on a matched row above:
                        if one direction got you to your answer, what does
                        travelling the other way do?
                    </>,
                    <>
                        Think about which check would catch a mistake. Comparing
                        one value at <InlineFormula latex="x = 1" /> can agree by
                        luck, but a full journey back cannot.
                    </>,
                    <>
                        The check is to differentiate your answer. If{" "}
                        <InlineFormula latex="x^4" /> differentiates to{" "}
                        <InlineFormula latex="4x^3" />, your backwards step was
                        correct.
                    </>,
                ]}
            />
        </Block>
    </StackLayout>,
];
