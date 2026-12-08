export var Agent00;
(function (Agent00) {
    function getCommand(_state) {
        console.log("test hi");
        console.log("State: ", JSON.stringify(_state, null, 2));
        const names = Object.keys(_state);
        console.log("Module names: ", names);
        const command = { module: "Chassis", method: "logDescription" };
        return command;
    }
    Agent00.getCommand = getCommand;
})(Agent00 || (Agent00 = {}));
