
import { createReadStream, existsSync, fstat, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import { parser } from "stream-json";
import { pick } from "stream-json/filters/Pick";
import StreamArray, { streamArray } from "stream-json/streamers/StreamArray";
import fs from "fs/promises";

export type sbomPrefix = "components" | "vulnerabilities" | "dependencies";
export function chunkStream(prefix: sbomPrefix, filePath: string, processChunk: (stream: StreamArray) => Promise<void> ) {

    if (!existsSync(filePath)) {
        throw Error("File does not exist --> "+filePath);
    }

    return pipeline(
        createReadStream(filePath),
        parser(),
        pick({ filter: prefix }),
        streamArray(),   
        processChunk
      )
}

export async function writeSbomChunk(
  prefix: sbomPrefix,
  fileOutputDir: string,
  dataStream: StreamArray
) {
  let index = 0;

  const location = path.join(fileOutputDir, prefix);

  await fs.mkdir(location, { recursive: true });

  for await (const { value } of dataStream) {
    const filePath = path.join(location, `${index}.json`);

    await fs.writeFile(filePath, JSON.stringify(value));

    index++;
  }
}
