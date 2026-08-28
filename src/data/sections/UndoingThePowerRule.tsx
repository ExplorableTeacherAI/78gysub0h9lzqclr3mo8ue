import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH2, EditableParagraph, InlineFormula } from "@/components/atoms";
import { FormulaBlock } from "@/components/molecules";
import { VisualOptionCards } from "@/components/organisms";

export const undoingPowerRuleBlocks: ReactElement[] = [
    <StackLayout key="layout-power-rule-heading" maxWidth="xl">
        <Block id="power-rule-heading" padding="md">
            <EditableH2 id="h2-power-rule-heading" blockId="power-rule-heading">
                Undoing the Power Rule, Step by Step
            </EditableH2>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-power-rule-setup" maxWidth="xl">
        <Block id="power-rule-setup" padding="sm">
            <EditableParagraph id="para-power-rule-setup" blockId="power-rule-setup">
                Going forwards you multiply by the power, then subtract one from
                it. Backwards you do the opposite of each step: add one to the
                power, then divide by the new power you just made.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-power-rule-formula" maxWidth="xl">
        <Block id="power-rule-formula" padding="lg">
            <FormulaBlock latex="\int x^n \, dx = \frac{x^{n+1}}{n+1} + C" />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-power-rule-visual" maxWidth="xl">
        <Block id="power-rule-visual" padding="sm">
            <VisualOptionCards
                blockId="power-rule-visual"
                intro="Pick how your students will practise the two steps of the reverse power rule."
                cards={[
                    {
                        id: "guided-worked-example",
                        title: "A worked example that unfolds one line at a time, with the reason for each line",
                        looks: "A single question at the top and the working underneath, hidden until it is needed, with a short note beside each line.",
                        manipulate: "Students press next to reveal the following line, and can rewind to any earlier step.",
                        reveals: "The order matters: the power goes up first, and only then does the dividing happen.",
                        recommended: true,
                    },
                    {
                        id: "power-dial",
                        title: "A dial that sets the power and builds the answer piece by piece",
                        looks: "A control for choosing the power, with the resulting answer written out beside it as it is built.",
                        manipulate: "Students turn the dial through different powers, including negative and fractional ones.",
                        reveals: "The same two steps work for every power, so one rule covers all of them.",
                    },
                    {
                        id: "side-by-side-table",
                        title: "A table putting differentiating and integrating side by side for the same terms",
                        looks: "Rows of terms with what each one differentiates to on one side and what it integrates to on the other.",
                        manipulate: "Students fill in the blank cells and reveal the answers row by row.",
                        reveals: "Reading a row left to right and right to left gives the two opposite procedures.",
                    },
                ]}
            />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-power-rule-summary" maxWidth="xl">
        <Block id="power-rule-summary" padding="sm">
            <EditableParagraph id="para-power-rule-summary" blockId="power-rule-summary">
                The two steps must happen in that order. Add one to the power
                first, then divide by the number you have just made — not by the
                power you started with. And never lose the{" "}
                <InlineFormula latex="+\,C" />.
            </EditableParagraph>
        </Block>
    </StackLayout>,
];
