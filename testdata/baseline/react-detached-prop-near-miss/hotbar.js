export function Hotbar(props) {
  return e.createElement("div", {className: "bar"}, e.createElement(Slot, {detached:!0, index: props.index}));
}
