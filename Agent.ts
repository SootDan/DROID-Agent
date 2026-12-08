export namespace Agent00 {
  interface STATE {
    [module: string]: object
  }
  interface COMMAND {
    module: string, method: string, data?: unknown
  }

  export function getCommand(_state: STATE): COMMAND {
    console.log("test hi");
    console.log("State: ", JSON.stringify(_state, null, 2));
    const names: string[] = Object.keys(_state);
    console.log("Module names: ", names)
    const command: COMMAND = { module: "Chassis", method: "logDescription" };
    return command;
  }
}