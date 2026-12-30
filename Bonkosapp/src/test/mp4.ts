type Box = { type: string; start: number; end: number };

const boxesIn = (bytes: Buffer, start: number, end: number): Box[] => {
  const boxes: Box[] = [];
  for (let at = start; at < end; ) {
    const size = bytes.readUInt32BE(at);
    boxes.push({
      type: bytes.toString("latin1", at + 4, at + 8),
      start: at + 8,
      end: at + size,
    });
    at += size;
  }
  return boxes;
};

const HEADER = { timescale: 12, duration: 16 };

export const mp4Facts = (bytes: Buffer) => {
  const top = boxesIn(bytes, 0, bytes.length);
  const order = top.map(({ type }) => type);
  const inside = (parent: Box | undefined, type: string): Box[] =>
    parent ? boxesIn(bytes, parent.start, parent.end).filter((box) => box.type === type) : [];
  const moov = top.find(({ type }) => type === "moov");
  const [header] = inside(moov, "mvhd");
  const tracks = inside(moov, "trak");
  const [shape] = inside(tracks[0], "tkhd");
  if (!header || !shape) {
    throw new Error("not a film");
  }
  return {
    width: bytes.readUInt32BE(shape.end - 8) / 65_536,
    height: bytes.readUInt32BE(shape.end - 4) / 65_536,
    seconds:
      bytes.readUInt32BE(header.start + HEADER.duration) /
      bytes.readUInt32BE(header.start + HEADER.timescale),
    tracks: tracks.length,
    startsAtOnce: order.indexOf("moov") < order.indexOf("mdat"),
  };
};
