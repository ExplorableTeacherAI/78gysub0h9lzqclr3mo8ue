import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH2, EditableParagraph, InlineFormula } from "@/components/atoms";

export const wrappingUpBlocks: ReactElement[] = [
    <StackLayout key="layout-wrapping-heading" maxWidth="xl">
        <Block id="wrapping-heading" padding="md">
            <EditableH2 id="h2-wrapping-heading" blockId="wrapping-heading">
                Wrapping Up
            </EditableH2>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-wrapping-closing" maxWidth="xl">
        <Block id="wrapping-closing" padding="sm">
            <EditableParagraph id="para-wrapping-closing" blockId="wrapping-closing">
                Hand someone <InlineFormula latex="5x^4" /> now and you can tell
                them where it came from: add one to the power, divide by the new
                power, and finish with <InlineFormula latex="+\,C" />. That is
                the undo button working, and the two steps are simply the power
                rule performed in reverse.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-wrapping-next" maxWidth="xl">
        <Block id="wrapping-next" padding="sm">
            <EditableParagraph id="para-wrapping-next" blockId="wrapping-next">
                The <InlineFormula latex="+\,C" /> is the part worth carrying
                away. It is not decoration — it is an honest admission that the
                backwards trip lands you on a whole family of functions rather
                than a single one. Next you will meet the extra piece of
                information that pins the family down to one curve, and the
                remarkable fact that this same backwards move measures the area
                trapped underneath a graph.
            </EditableParagraph>
        </Block>
    </StackLayout>,
];
