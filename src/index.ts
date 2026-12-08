import { createReadStream, fstat, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import { parser } from "stream-json";
import { pick } from "stream-json/filters/Pick";
import { streamArray } from "stream-json/streamers/StreamArray";
import { chunkStream, sbomPrefix, writeSbomChunk } from "./sbom/chunking";
import { randomUUID } from "node:crypto";

const reportLocation = randomUUID();
const fileOutputDir = path.join(
  "C:\\Users\\gaikw\\Desktop\\Developer\\Dependency-management-system\\backend\\generator",
  "output",
  reportLocation,
);

// Create the output directory if it doesn't exist

mkdirSync(fileOutputDir, { recursive: true });

const filePathFull = path.join(
  "C:\\Users\\gaikw\\Desktop\\Developer\\Dependency-management-system\\backend\\generator",
  "input",
  "sbom-vul.json",
);
chunkStream("vulnerabilities", filePathFull, async (dataStream) => {await writeSbomChunk("vulnerabilities", fileOutputDir, dataStream)} )
chunkStream("dependencies", filePathFull, async (dataStream) => {await writeSbomChunk("dependencies", fileOutputDir, dataStream)} )
chunkStream("components", filePathFull, async (dataStream) => {await writeSbomChunk("components", fileOutputDir, dataStream)} )

// chunkStream("vulnerabilities", filePathFull, async (dataStream) => {
//   let index = 0;
//   const sbomPrefix: sbomPrefix = "vulnerabilities";
//   const location = path.join(fileOutputDir, sbomPrefix);
//   mkdirSync(location, { recursive: true });
  

//   for await (const { value } of dataStream) {
//     console.log({location})

//     writeFileSync(path.join(location, `${index}.json`), JSON.stringify(value));
//     index++;
//   }
// }).catch((error) => {
//   console.log("error --- ", error);
// });

// chunkStream("components", filePathFull, async (dataStream) => {
//   let index = 0;
//   const sbomPrefix: sbomPrefix = "components";
//   const location = path.join(fileOutputDir, sbomPrefix);
//   const abc = mkdirSync(location, { recursive: true });
//   console.log({abc})

//   for await (const { value } of dataStream) {
//     console.log({location})

//     writeFileSync(path.join(location, `${index}.json`), JSON.stringify(value));
//     index++;
//   }
// }).catch((error) => {
//   console.log("error --- ", error);
// });

// chunkStream("dependencies", filePathFull, async (dataStream) => {
//   let index = 0;
//   const sbomPrefix: sbomPrefix = "dependencies";
//   const location = path.join(fileOutputDir, sbomPrefix);
//   const abc = mkdirSync(location, { recursive: true });
//   console.log({abc})

//   for await (const { value } of dataStream) {
//     console.log({location})

//     writeFileSync(path.join(location, `${index}.json`), JSON.stringify(value));
//     index++;
//   }
// }).catch((error) => {
//   console.log("error --- ", error);
// });
