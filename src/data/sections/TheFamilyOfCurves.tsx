import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH2, EditableParagraph, InlineFormula } from "@/components/atoms";
import { ConstantFunnel } from "./visuals/ConstantFunnel";
import { PracticeQuestion } from "./shared/PracticeQuestion";

export const familyOfCurvesBlocks: ReactElement[] = [
    <StackLayout key="layout-family-heading" maxWidth="xl">
        <Block id="family-heading" padding="md">
            <EditableH2 id="h2-family-heading" blockId="family-heading">
                The Family of Curves
            </EditableH2>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-family-setup" maxWidth="xl">
        <Block id="family-setup" padding="sm">
            <EditableParagraph id="para-family-setup" blockId="family-setup">
                Differentiate <InlineFormula latex="x^2 + 1" /> and you get{" "}
                <InlineFormula latex="2x" />; differentiate{" "}
                <InlineFormula latex="x^2 + 7" /> and you get{" "}
                <InlineFormula latex="2x" /> again. A constant never changes as{" "}
                <InlineFormula latex="x" /> changes, so differentiating wipes it
                out. Add your own constant below and watch where its arrow lands.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-family-visual" maxWidth="xl">
        <Block id="family-visual" padding="sm" hasVisualization>
            <ConstantFunnel />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-family-summary" maxWidth="xl">
        <Block id="family-summary" padding="sm">
            <EditableParagraph id="para-family-summary" blockId="family-summary">
                So when you run the machine backwards from{" "}
                <InlineFormula latex="2x" />, you cannot tell which constant was
                there before. We write the answer as{" "}
                <InlineFormula latex="x^2 + C" />, where{" "}
                <InlineFormula latex="C" /> stands for every possible constant at
                once.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-family-practice-intruder" maxWidth="xl">
        <Block id="family-practice-intruder" padding="sm">
            <PracticeQuestion
                questionId="para-family-practice-intruder"
                blockId="family-practice-intruder"
                prompt={
                    <>
                        Which of these could <em>not</em> have been the function
                        that was differentiated to give{" "}
                        <InlineFormula latex="2x" />?
                    </>
                }
                choices={[
                    { id: "plus-hundred", label: <InlineFormula latex="x^2 + 100" /> },
                    { id: "minus-half", label: <InlineFormula latex="x^2 - 0.5" /> },
                    { id: "two-x-squared", label: <InlineFormula latex="2x^2 + 3" /> },
                    { id: "bare-square", label: <InlineFormula latex="x^2" /> },
                ]}
                correctChoiceId="two-x-squared"
                correctFeedback={
                    <>
                        Correct. Only the constant is free to be anything —
                        changing the <InlineFormula latex="x^2" /> part itself
                        changes the answer, and{" "}
                        <InlineFormula latex="2x^2 + 3" /> differentiates to{" "}
                        <InlineFormula latex="4x" />.
                    </>
                }
                hints={[
                    <>
                        Not quite. Every function in the row above has the same{" "}
                        <InlineFormula latex="x^2" /> part and differs only by a
                        number. Which option breaks that pattern?
                    </>,
                    <>
                        Try adding your option to the funnel in your head: keep
                        the constant free, but ask what happens to the answer if
                        the <InlineFormula latex="x^2" /> is doubled.
                    </>,
                    <>
                        It is <InlineFormula latex="2x^2 + 3" />. Doubling the{" "}
                        <InlineFormula latex="x^2" /> doubles the answer to{" "}
                        <InlineFormula latex="4x" />, so it lands in a different
                        box.
                    </>,
                ]}
            />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-family-practice-meaning" maxWidth="xl">
        <Block id="family-practice-meaning" padding="sm">
            <PracticeQuestion
                questionId="para-family-practice-meaning"
                blockId="family-practice-meaning"
                prompt={
                    <>
                        Running <InlineFormula latex="3x^2" /> backwards gives{" "}
                        <InlineFormula latex="x^3 + C" />. Priya says{" "}
                        <InlineFormula latex="C" /> has to be 0, because there was
                        no number on the end of <InlineFormula latex="3x^2" />.
                        What has she missed?
                    </>
                }
                choices={[
                    {
                        id: "vanished",
                        label: (
                            <>
                                Any constant would already have vanished, so it
                                could have been any number
                            </>
                        ),
                    },
                    { id: "agree", label: <>Nothing — she is right that C is 0</> },
                    {
                        id: "must-be-three",
                        label: (
                            <>
                                C must be 3, to match the 3 in{" "}
                                <InlineFormula latex="3x^2" />
                            </>
                        ),
                    },
                    {
                        id: "always-one",
                        label: <>C is always 1 unless the question says otherwise</>,
                    },
                ]}
                correctChoiceId="vanished"
                correctFeedback={
                    <>
                        Yes. A missing constant is not evidence that it was zero —
                        it is evidence that it was destroyed on the way forwards.{" "}
                        <InlineFormula latex="C" /> records that we can never get
                        it back.
                    </>
                }
                hints={[
                    <>
                        Not yet. Look at the funnel above: pick any card in the
                        row and ask whether you could tell, from the box at the
                        bottom alone, which card it came from.
                    </>,
                    <>
                        Add the constant 50 to the row. The answer at the bottom
                        stays <InlineFormula latex="2x" /> — so an answer with no
                        constant showing tells you nothing about what was there.
                    </>,
                    <>
                        She has missed that constants vanish. Since every constant
                        leads to the same result,{" "}
                        <InlineFormula latex="C" /> could be any number at all.
                    </>,
                ]}
            />
        </Block>
    </StackLayout>,
];
