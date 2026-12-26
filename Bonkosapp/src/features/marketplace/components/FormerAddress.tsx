import { useLayoutEffect } from "react";
import type { SystemPageId } from "../../../data/systemPages";
import { useHref, useLocation, useNavigate, useSearchParams } from "../../../router/Router";
import { PARAMS } from "../lib/filter";
import { systemLink } from "../lib/systemLink";

export function FormerAddress({ system }: { system: SystemPageId }) {
  const [params] = useSearchParams();
  const { hash } = useLocation();
  const navigate = useNavigate();
  const { [PARAMS.system]: _, ...kept } = Object.fromEntries(params);
  const link = systemLink(system, kept);
  const address = useHref()(`${link.to}${hash}`, link.params);
  useLayoutEffect(() => navigate(address, { replace: true }), [address, navigate]);
  return null;
}
