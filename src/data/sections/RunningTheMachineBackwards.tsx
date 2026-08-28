import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH2, EditableParagraph, InlineFormula } from "@/components/atoms";
import { VisualOptionCards } from "@/components/organisms";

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
                Integration is that same machine running backwards: feed in{" "}
                <InlineFormula latex="3x^2" /> and you should get{" "}
                <InlineFormula latex="x^3" /> back. So what does the backwards
                machine actually do?
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-machine-visual" maxWidth="xl">
        <Block id="machine-visual" padding="sm">
            <VisualOptionCards
                blockId="machine-visual"
                intro="Pick how your students will meet integration as the reverse of differentiation."
                cards={[
                    {
                        id: "two-way-machine",
                        title: "A two-way machine that a function travels through and comes out changed",
                        looks: "A box labelled with an arrow. A function sits on the left, and its partner sits on the right, with the steps written along the arrow between them.",
                        manipulate: "Students choose a function, then flip the arrow to send it forwards or backwards through the machine.",
                        reveals: "Sending a function forwards and then backwards returns it to exactly where it started.",
                        recommended: true,
                    },
                    {
                        id: "matching-pairs",
                        title: "A matching board where functions are paired with what they differentiate to",
                        looks: "Two columns of cards. One column holds functions, the other holds the results of differentiating them, shuffled out of order.",
                        manipulate: "Students drag a card from one column onto its partner in the other and get an instant tick or cross.",
                        reveals: "Each pair can be read in either direction, so one link serves both differentiation and integration.",
                    },
                    {
                        id: "step-flow",
                        title: "A flow chart of the steps, which can be walked forwards or in reverse",
                        looks: "Boxes joined by arrows, each box showing one step of the working, with the whole chain lit up from start to finish.",
                        manipulate: "Students press a button to walk the chain one step at a time, in either direction.",
                        reveals: "The backwards route is the forwards route with each step swapped for its opposite.",
                    },
                ]}
            />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-machine-summary" maxWidth="xl">
        <Block id="machine-summary" padding="sm">
            <EditableParagraph id="para-machine-summary" blockId="machine-summary">
                Going forwards, the power drops by one and gets multiplied out
                the front. Backwards, both of those steps are undone — and in
                the opposite order.
            </EditableParagraph>
        </Block>
    </StackLayout>,
];
