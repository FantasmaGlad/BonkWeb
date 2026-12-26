import { Component, type ReactNode, Suspense } from "react";
import { useDocumentTitle } from "../../app/usePageTitle";
import { useText } from "../../i18n/I18nProvider";

type Props = { title: string; children: ReactNode };

export class LoadBoundary extends Component<Props, { failed: boolean }> {
  override state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  override render() {
    const { title, children } = this.props;
    return this.state.failed ? (
      <Unloaded title={title} />
    ) : (
      <Suspense fallback={<div aria-busy="true" />}>{children}</Suspense>
    );
  }
}

function Unloaded({ title }: { title: string }) {
  const text = useText().common;
  useDocumentTitle(title);
  return (
    <p role="alert" className="notice">
      {text.loadFailed}
    </p>
  );
}
