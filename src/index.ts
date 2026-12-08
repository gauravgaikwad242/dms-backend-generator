import { createReadStream, fstat, writeFileSync } from "node:fs";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import { parser } from "stream-json";
import { pick } from "stream-json/filters/Pick";
import { streamArray } from "stream-json/streamers/StreamArray";
import { chunkStream } from "./sbom/chunking";
import { randomUUID } from "node:crypto";



console.log(randomUUID())

const filePathFull = path.join("C:\\Users\\gaikw\\Desktop\\Developer\\Dependency-management-system\\backend\\generator","input","sbom-vul.json");
chunkStream("vulnerabilities", filePathFull, async (dataStream) => {
  for await (const { value } of dataStream) {
    //console.log(value)
  }
}).catch((error) => {
  console.log("error --- ", error);
});

