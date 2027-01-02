export const catalogGaps = ({ images }, described) => {
  const listed = new Set(images.map(({ family }) => family));
  const known = new Set(described);
  return [
    ...[...known.difference(listed)].map((id) => `${id}: described, no image`),
    ...[...listed.difference(known)].map((id) => `${id}: image, no description`),
  ];
};
