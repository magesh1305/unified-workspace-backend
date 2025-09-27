import { parentPort } from "worker_threads";

parentPort.on("message", (data) => {
  // simulate heavy computation
  const result = data.numbers.reduce((acc, n) => acc + n, 0);
  parentPort.postMessage(result);
});

// Usage inside an API

// import { Worker } from "worker_threads";
// import path from "path";

// const runHeavyTask = (numbers) => {
//   return new Promise((resolve, reject) => {
//     const worker = new Worker(
//       path.resolve("./backend/workers/heavyTaskWorker.js")
//     );
//     worker.postMessage({ numbers });
//     worker.on("message", resolve);
//     worker.on("error", reject);
//   });
// };
