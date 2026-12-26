import { PATHS, systemPath } from "../../../app/routes";
import { hasPage } from "../../../data/systemPages";
import type { Params } from "../../../router/address";
import { PARAMS } from "./filter";

export const systemLink = (id: string, params: Params = {}): { to: string; params: Params } =>
  hasPage(id)
    ? { to: systemPath(id), params }
    : { to: PATHS.marketplace, params: { ...params, [PARAMS.system]: id } };
