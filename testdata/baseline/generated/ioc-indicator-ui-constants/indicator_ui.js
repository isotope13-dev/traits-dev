const INDICATOR_SELECTED = "●";
const INDICATOR_UNSELECTED = "○";

export function chooseIndicator(selected) {
  return selected ? INDICATOR_SELECTED : INDICATOR_UNSELECTED;
}
