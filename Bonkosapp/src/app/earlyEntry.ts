const putIn = (field: HTMLTextAreaElement, value: string) => {
  Reflect.set(HTMLTextAreaElement.prototype, "value", value, field);
  field.dispatchEvent(new Event("input", { bubbles: true }));
};

export const keepEntry = (container: HTMLElement): (() => void) => {
  const kept = [...container.querySelectorAll("textarea")].map((field) => ({
    id: field.id,
    value: field.value,
    cursor: [field.selectionStart, field.selectionEnd] as const,
    focused: field === document.activeElement,
  }));
  return () => {
    for (const { id, value, cursor, focused } of kept) {
      const field = document.getElementById(id);
      if (!(field instanceof HTMLTextAreaElement)) {
        continue;
      }
      if (value) {
        putIn(field, value);
      }
      if (focused) {
        field.focus({ preventScroll: true });
        field.setSelectionRange(...cursor);
      }
    }
  };
};
