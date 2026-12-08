
import { createReadStream, existsSync, fstat, writeFileSync } from "node:fs";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import { parser } from "stream-json";
import { pick } from "stream-json/filters/Pick";
import StreamArray, { streamArray } from "stream-json/streamers/StreamArray";

export type sbomPrefix = "components" | "vulnerabilities" | "dependencies";
export function chunkStream(prefix: string, filePath: string, processChunk: (stream: StreamArray) => Promise<void> ) {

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
