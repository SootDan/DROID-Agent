export namespace Agent00 {
  interface STATE {
    [module: string]: object
  }
  interface COMMAND {
    module: string, method: string, data?: unknown
  }

  export function getCommand(_state: STATE): COMMAND {
    console.log(_state);
    console.log("test hi :3");
    const command: COMMAND = { module: "Chassis", method: "logDescription" };
    return command;
  }
}