import type { ComponentProps, KeyboardEvent } from "react";
import styles from "./EntryField.module.css";

type Props = Omit<ComponentProps<"textarea">, "onChange"> & {
  value: string;
  answer: string;
  invalid: boolean;
  onEntry: (entered: string) => void;
  onEnter?: (field: HTMLTextAreaElement) => void;
};

export function EntryField({ answer, invalid, onEntry, onEnter, className, ...rest }: Props) {
  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.nativeEvent.isComposing) {
      event.preventDefault();
      onEnter?.(event.currentTarget);
    } else if (event.key === "Escape") {
      onEntry("");
    }
  };
  return (
    <textarea
      {...rest}
      className={[styles.field, className].filter(Boolean).join(" ")}
      rows={1}
      wrap="off"
      aria-invalid={invalid || undefined}
      aria-errormessage={invalid ? answer : undefined}
      autoCapitalize="off"
      autoComplete="off"
      autoCorrect="off"
      spellCheck={false}
      onChange={(event) => onEntry(event.target.value)}
      onKeyDown={onKeyDown}
    />
  );
}
