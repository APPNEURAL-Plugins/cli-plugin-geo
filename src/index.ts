import { Command } from "commander";
import { registerCommands } from "./commands/index.js";

const plugin = {
  name: "plugin-geo",
  version: "0.1.0",
  install(cli: Command) {
    let toolsCmd = cli.commands.find(cmd => cmd.name() === "tools");
    if (!toolsCmd) toolsCmd = cli.command("tools");

    let cmd = toolsCmd.commands.find(cmd => cmd.name() === "plugin-geo");
    if (!cmd) cmd = toolsCmd.command("plugin-geo");

    registerCommands(cmd, { prefix: "", plugin: "plugin-geo" });
  },
};

export default plugin;
