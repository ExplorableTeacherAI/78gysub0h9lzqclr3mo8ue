import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH2, EditableParagraph, InlineFormula } from "@/components/atoms";
import { VisualOptionCards } from "@/components/organisms";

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
                <InlineFormula latex="2x" />. Differentiate{" "}
                <InlineFormula latex="x^2 + 7" /> and you get{" "}
                <InlineFormula latex="2x" /> again. A constant on the end never
                changes as <InlineFormula latex="x" /> changes, so
                differentiating wipes it out completely.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-family-visual" maxWidth="xl">
        <Block id="family-visual" padding="sm">
            <VisualOptionCards
                blockId="family-visual"
                intro="Pick how your students will discover where the + C comes from."
                cards={[
                    {
                        id: "shifting-stack",
                        title: "A curve that slides up and down while its derivative refuses to change",
                        looks: "One curve on a grid with its equation beside it, and underneath, the result of differentiating it.",
                        manipulate: "Students drag a slider to slide the curve up and down the screen.",
                        reveals: "The equation on top keeps changing, but the result underneath stays fixed, so many starting functions share one derivative.",
                        recommended: true,
                    },
                    {
                        id: "funnel-of-functions",
                        title: "Many different functions all funnelling down into the same single answer",
                        looks: "A row of expressions along the top, each with an arrow leading down into one shared box at the bottom.",
                        manipulate: "Students add their own expression to the row and watch where its arrow lands.",
                        reveals: "Every expression that differs only by a number lands in the same box, so the reverse trip has no single destination.",
                    },
                    {
                        id: "guess-the-original",
                        title: "A guessing game where students try to name the exact function that was differentiated",
                        looks: "A result is shown on its own, with a space for students to write the function it came from.",
                        manipulate: "Students type a guess and check it, then try to find a second guess that also works.",
                        reveals: "There is never just one right answer, which is exactly what the + C is there to record.",
                    },
                ]}
            />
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
];
