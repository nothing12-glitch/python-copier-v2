/** Plugin registry for extensibility */
import { EventBus } from './event-bus';
class PluginStoreImpl {
    store = new Map();
    prefix;
    constructor(pluginName) {
        this.prefix = `plugin:${pluginName}:`;
    }
    get(key) {
        return this.store.get(this.prefix + key);
    }
    set(key, value) {
        this.store.set(this.prefix + key, value);
    }
    delete(key) {
        this.store.delete(this.prefix + key);
    }
    clear() {
        for (const key of this.store.keys()) {
            if (key.startsWith(this.prefix))
                this.store.delete(key);
        }
    }
}
export class PluginRegistry {
    plugins = new Map();
    codeRunners = new Map();
    uiPanels = new Map();
    menuItems = new Map();
    commands = new Map();
    eventBus;
    constructor(eventBus) {
        this.eventBus = eventBus;
    }
    async register(plugin) {
        if (this.plugins.has(plugin.name)) {
            throw new Error(`Plugin "${plugin.name}" already registered`);
        }
        // Check dependencies
        for (const req of plugin.requires || []) {
            if (!this.plugins.has(req)) {
                throw new Error(`Plugin "${plugin.name}" requires "${req}" which is not installed`);
            }
        }
        const context = {
            registerCodeRunner: (name, runner) => this.codeRunners.set(name, runner),
            registerUIPanel: (panel) => this.uiPanels.set(panel.id, panel),
            registerMenuItem: (item) => this.menuItems.set(item.id, item),
            registerCommand: (cmd) => this.commands.set(cmd.id, cmd),
            store: new PluginStoreImpl(plugin.name),
            events: this.eventBus,
        };
        this.plugins.set(plugin.name, plugin);
        await plugin.install(context);
        this.eventBus.emit('plugin:install', { name: plugin.name });
    }
    async unregister(name) {
        const plugin = this.plugins.get(name);
        if (!plugin)
            return;
        if (plugin.uninstall)
            await plugin.uninstall();
        // Clean up registrations
        for (const [key, runner] of this.codeRunners) {
            if (runner.name === name)
                this.codeRunners.delete(key);
        }
        for (const [key, panel] of this.uiPanels) {
            if (panel.id.startsWith(name))
                this.uiPanels.delete(key);
        }
        for (const [key, item] of this.menuItems) {
            if (item.id.startsWith(name))
                this.menuItems.delete(key);
        }
        for (const [key, cmd] of this.commands) {
            if (cmd.id.startsWith(name))
                this.commands.delete(key);
        }
        this.plugins.delete(name);
        this.eventBus.emit('plugin:uninstall', { name });
    }
    getPlugin(name) {
        return this.plugins.get(name);
    }
    getAllPlugins() {
        return Array.from(this.plugins.values());
    }
    // Interface compatibility methods
    get(name) {
        return this.getPlugin(name);
    }
    getAll() {
        return this.getAllPlugins();
    }
    getCodeRunner(name) {
        return this.codeRunners.get(name);
    }
    getCodeRunners() {
        return this.getAllCodeRunners();
    }
    getAllCodeRunners() {
        return Array.from(this.codeRunners.values());
    }
    getUIPanels() {
        return Array.from(this.uiPanels.values());
    }
    getMenuItems() {
        return Array.from(this.menuItems.values());
    }
    getCommands() {
        return Array.from(this.commands.values());
    }
}
export const pluginRegistry = new PluginRegistry(new EventBus());
