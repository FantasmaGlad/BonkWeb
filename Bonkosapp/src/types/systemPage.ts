import type { SystemPageId } from "../data/systemPages";

export type SystemPageText = {
  title: string;
  description: string;
  choose: string;
  verify: string;
  limits: string;
};

export type SystemPageLabels = {
  choose: string;
  verify: string;
  limits: string;
};

export type SystemPagesText = {
  labels: SystemPageLabels;
  systems: Record<SystemPageId, SystemPageText>;
};
