export const RESULTS_ID = "results";
export const SYSTEMS_ID = "systems";

export const focusResults = () =>
  document.getElementById(RESULTS_ID)?.focus({ preventScroll: true });

export const showFirstSystems = () => {
  const list = document.getElementById(SYSTEMS_ID);
  if (list && list.getBoundingClientRect().top < 0) {
    list.scrollIntoView({ behavior: "instant" });
  }
};
