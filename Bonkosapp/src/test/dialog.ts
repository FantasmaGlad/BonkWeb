const opened = new WeakMap<HTMLDialogElement, Element | null>();

export const supportDialogs = () => {
  Object.assign(HTMLDialogElement.prototype, {
    showModal(this: HTMLDialogElement) {
      opened.set(this, document.activeElement);
      this.open = true;
      this.querySelector<HTMLElement>("a, button, select")?.focus();
    },
    close(this: HTMLDialogElement) {
      if (this.open) {
        this.open = false;
        (opened.get(this) as HTMLElement | null)?.focus();
        this.dispatchEvent(new Event("close"));
      }
    },
  });
};
