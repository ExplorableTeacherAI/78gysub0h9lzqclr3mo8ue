import { type ReactElement } from "react";

// Initialize variables and their colors from this file's variable definitions
import { useVariableStore, initializeVariableColors } from "@/stores";
import { getDefaultValues, variableDefinitions } from "./variables";

import { reversingDifferentiationBlocks } from "./sections/ReversingDifferentiation";
import { runningMachineBackwardsBlocks } from "./sections/RunningTheMachineBackwards";
import { familyOfCurvesBlocks } from "./sections/TheFamilyOfCurves";
import { undoingPowerRuleBlocks } from "./sections/UndoingThePowerRule";
import { wrappingUpBlocks } from "./sections/WrappingUp";

useVariableStore.getState().initialize(getDefaultValues());
initializeVariableColors(variableDefinitions);

export const blocks: ReactElement[] = [
    ...reversingDifferentiationBlocks,
    ...runningMachineBackwardsBlocks,
    ...familyOfCurvesBlocks,
    ...undoingPowerRuleBlocks,
    ...wrappingUpBlocks,
];
