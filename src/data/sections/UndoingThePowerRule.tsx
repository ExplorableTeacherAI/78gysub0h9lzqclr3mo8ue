import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH2, EditableParagraph, InlineFormula } from "@/components/atoms";
import { FormulaBlock } from "@/components/molecules";
import { PowerDial } from "./visuals/PowerDial";
import { PracticeQuestion } from "./shared/PracticeQuestion";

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
                power, then divide by the new power you have just made. Turn the
                dial below and walk through it one step at a time.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-power-rule-formula" maxWidth="xl">
        <Block id="power-rule-formula" padding="lg">
            <FormulaBlock latex="\int x^n \, dx = \frac{x^{n+1}}{n+1} + C" />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-power-rule-visual" maxWidth="xl">
        <Block id="power-rule-visual" padding="sm" hasVisualization>
            <PowerDial />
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

    <StackLayout key="layout-power-rule-practice-basic" maxWidth="xl">
        <Block id="power-rule-practice-basic" padding="sm">
            <PracticeQuestion
                questionId="para-power-rule-practice-basic"
                blockId="power-rule-practice-basic"
                prompt={
                    <>
                        What is <InlineFormula latex="\int x^8 \, dx" />?
                    </>
                }
                choices={[
                    { id: "correct", label: <InlineFormula latex="\frac{x^9}{9} + C" /> },
                    { id: "old-power", label: <InlineFormula latex="\frac{x^9}{8} + C" /> },
                    { id: "differentiated", label: <InlineFormula latex="8x^7 + C" /> },
                    { id: "power-down", label: <InlineFormula latex="\frac{x^7}{7} + C" /> },
                ]}
                correctChoiceId="correct"
                correctFeedback={
                    <>
                        Right. The power 8 goes up to 9, and the dividing is done
                        by that new 9 — which is exactly what makes the 9 cancel
                        when you differentiate back.
                    </>
                }
                hints={[
                    <>
                        Not yet. Set the dial above to{" "}
                        <InlineFormula latex="n = 4" /> and press through the
                        steps, watching carefully which number ends up underneath.
                    </>,
                    <>
                        Two of the options went up to <InlineFormula latex="x^9" />
                        . The difference is what they divided by — the old power
                        or the new one. Step 2 above tells you which.
                    </>,
                    <>
                        It is <InlineFormula latex="\frac{x^9}{9} + C" />. Add one
                        to 8 to get 9, then divide by that 9.
                    </>,
                ]}
            />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-power-rule-practice-negative" maxWidth="xl">
        <Block id="power-rule-practice-negative" padding="sm">
            <PracticeQuestion
                questionId="para-power-rule-practice-negative"
                blockId="power-rule-practice-negative"
                prompt={
                    <>
                        Now a negative power. What is{" "}
                        <InlineFormula latex="\int x^{-4} \, dx" />?
                    </>
                }
                choices={[
                    { id: "correct", label: <InlineFormula latex="\frac{x^{-3}}{-3} + C" /> },
                    { id: "went-down", label: <InlineFormula latex="\frac{x^{-5}}{-5} + C" /> },
                    { id: "sign-slip", label: <InlineFormula latex="\frac{x^{-3}}{3} + C" /> },
                    { id: "differentiated", label: <InlineFormula latex="-4x^{-5} + C" /> },
                ]}
                correctChoiceId="correct"
                correctFeedback={
                    <>
                        Well done. Adding one to{" "}
                        <InlineFormula latex="-4" /> moves it up to{" "}
                        <InlineFormula latex="-3" />, and you divide by that same{" "}
                        <InlineFormula latex="-3" />, minus sign included.
                    </>
                }
                hints={[
                    <>
                        Careful with the direction. Set the dial above to{" "}
                        <InlineFormula latex="n = -3" /> and take the first step —
                        does the power move towards zero or away from it?
                    </>,
                    <>
                        Adding one to <InlineFormula latex="-4" /> gives{" "}
                        <InlineFormula latex="-3" />, not{" "}
                        <InlineFormula latex="-5" />. Now decide what goes
                        underneath, and whether its minus sign travels with it.
                    </>,
                    <>
                        It is <InlineFormula latex="\frac{x^{-3}}{-3} + C" />. The
                        new power is <InlineFormula latex="-3" />, and you divide
                        by exactly that.
                    </>,
                ]}
            />
        </Block>
    </StackLayout>,
];
