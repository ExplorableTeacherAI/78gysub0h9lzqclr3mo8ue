import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH1, EditableParagraph, InlineFormula } from "@/components/atoms";

export const reversingDifferentiationBlocks: ReactElement[] = [
    <StackLayout key="layout-reversing-title" maxWidth="xl">
        <Block id="reversing-title" padding="md">
            <EditableH1 id="h1-reversing-title" blockId="reversing-title">
                Reversing Differentiation
            </EditableH1>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-reversing-opening" maxWidth="xl">
        <Block id="reversing-opening" padding="sm">
            <EditableParagraph id="para-reversing-opening" blockId="reversing-opening">
                Almost every app on your phone has an undo button. Draw the wrong
                line in a sketching app, tap undo, and the line disappears — the
                app knows how to run its last step backwards. Maths has an undo
                button too. You can already take{" "}
                <InlineFormula latex="x^5" /> and differentiate it to get{" "}
                <InlineFormula latex="5x^4" />. Here you will learn to go the
                other way: someone hands you <InlineFormula latex="5x^4" /> and
                you work out what it came from. That backwards move is called
                integration.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-reversing-catch" maxWidth="xl">
        <Block id="reversing-catch" padding="sm">
            <EditableParagraph id="para-reversing-catch" blockId="reversing-catch">
                There is one catch, and it is a strange one. Unlike the undo
                button on your phone, integration cannot tell you exactly where
                you started — it always leaves a little uncertainty behind. By
                the end you will know what that uncertainty is, and why every
                answer finishes with <InlineFormula latex="+\,C" />.
            </EditableParagraph>
        </Block>
    </StackLayout>,
];
