/** Plugin registry for extensibility */

import { EventBus } from './event-bus';
import type { Plugin, PluginContext, PluginStore, CodeRunner, UIPanelDefinition, MenuItemDefinition, CommandDefinition } from './types';

class PluginStoreImpl implements PluginStore {
  private store = new Map<string, unknown>();
  private prefix: string;

  constructor(pluginName: string) {
    this.prefix = `plugin:${pluginName}:`;
  }

  get<T>(key: string): T | undefined {
    return this.store.get(this.prefix + key) as T | undefined;
  }

  set<T>(key: string, value: T): void {
    this.store.set(this.prefix + key, value);
  }

  delete(key: string): void {
    this.store.delete(this.prefix + key);
  }

  clear(): void {
    for (const key of this.store.keys()) {
      if (key.startsWith(this.prefix)) this.store.delete(key);
    }
  }
}

export class PluginRegistry {
  private plugins = new Map<string, Plugin>();
  private codeRunners = new Map<string, CodeRunner>();
  private uiPanels = new Map<string, UIPanelDefinition>();
  private menuItems = new Map<string, MenuItemDefinition>();
  private commands = new Map<string, CommandDefinition>();
  private eventBus: EventBus;

  constructor(eventBus: EventBus) {
    this.eventBus = eventBus;
  }

  async register(plugin: Plugin): Promise<void> {
    if (this.plugins.has(plugin.name)) {
      throw new Error(`Plugin "${plugin.name}" already registered`);
    }

    // Check dependencies
    for (const req of plugin.requires || []) {
      if (!this.plugins.has(req)) {
        throw new Error(`Plugin "${plugin.name}" requires "${req}" which is not installed`);
      }
    }

    const context: PluginContext = {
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

  async unregister(name: string): Promise<void> {
    const plugin = this.plugins.get(name);
    if (!plugin) return;

    if (plugin.uninstall) await plugin.uninstall();

    // Clean up registrations
    for (const [key, runner] of this.codeRunners) {
      if (runner.name === name) this.codeRunners.delete(key);
    }
    for (const [key, panel] of this.uiPanels) {
      if (panel.id.startsWith(name)) this.uiPanels.delete(key);
    }
    for (const [key, item] of this.menuItems) {
      if (item.id.startsWith(name)) this.menuItems.delete(key);
    }
    for (const [key, cmd] of this.commands) {
      if (cmd.id.startsWith(name)) this.commands.delete(key);
    }

    this.plugins.delete(name);
    this.eventBus.emit('plugin:uninstall', { name });
  }

  getPlugin(name: string): Plugin | undefined {
    return this.plugins.get(name);
  }

  getAllPlugins(): Plugin[] {
    return Array.from(this.plugins.values());
  }

  // Interface compatibility methods
  get(name: string): Plugin | undefined {
    return this.getPlugin(name);
  }

  getAll(): Plugin[] {
    return this.getAllPlugins();
  }

  getCodeRunner(name: string): CodeRunner | undefined {
    return this.codeRunners.get(name);
  }

  getCodeRunners(): CodeRunner[] {
    return this.getAllCodeRunners();
  }

  getAllCodeRunners(): CodeRunner[] {
    return Array.from(this.codeRunners.values());
  }

  getUIPanels(): UIPanelDefinition[] {
    return Array.from(this.uiPanels.values());
  }

  getMenuItems(): MenuItemDefinition[] {
    return Array.from(this.menuItems.values());
  }

  getCommands(): CommandDefinition[] {
    return Array.from(this.commands.values());
  }
}

export const pluginRegistry = new PluginRegistry(new EventBus());