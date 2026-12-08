/** Plugin registry for extensibility */
import { EventBus } from './event-bus';
import type { Plugin, CodeRunner, UIPanelDefinition, MenuItemDefinition, CommandDefinition } from './types';
export declare class PluginRegistry {
    private plugins;
    private codeRunners;
    private uiPanels;
    private menuItems;
    private commands;
    private eventBus;
    constructor(eventBus: EventBus);
    register(plugin: Plugin): Promise<void>;
    unregister(name: string): Promise<void>;
    getPlugin(name: string): Plugin | undefined;
    getAllPlugins(): Plugin[];
    get(name: string): Plugin | undefined;
    getAll(): Plugin[];
    getCodeRunner(name: string): CodeRunner | undefined;
    getCodeRunners(): CodeRunner[];
    getAllCodeRunners(): CodeRunner[];
    getUIPanels(): UIPanelDefinition[];
    getMenuItems(): MenuItemDefinition[];
    getCommands(): CommandDefinition[];
}
export declare const pluginRegistry: PluginRegistry;
//# sourceMappingURL=plugin-registry.d.ts.map