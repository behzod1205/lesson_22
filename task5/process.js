export function processInfo(){
  return {
    pid: process.pid,
    platform: process.platform,
    nodeVersion: process.version,
    cwd: process.cwd(),
    execPath: process.execPath,
    memoryUsage: process.memoryUsage()
  }
}