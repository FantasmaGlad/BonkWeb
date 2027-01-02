const STEP = "step";

export const onStep = (): boolean => history.state === STEP;

export const addStep = (): void => {
  if (!onStep()) {
    history.pushState(STEP, "");
  }
};
