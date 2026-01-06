import { Pane } from 'tweakpane';

export class UI {
    constructor(config, container) {
        this.config = config;
        this.pane = new Pane({ container });
        this.build(this.config, this.pane);
    }

    build(obj, folder) {
        for (const key in obj) {
            const item = obj[key];
            if (item && typeof item === 'object') {
                if ('value' in item) {
                    // It's a configurable item
                    const params = {};
                    if (item.min !== undefined) params.min = item.min;
                    if (item.max !== undefined) params.max = item.max;
                    if (item.step !== undefined) params.step = item.step;
                    if (item.label !== undefined) params.label = item.label;

                    folder.addBinding(item, 'value', params).on('change', (ev) => {
                        if (item.onChange) {
                            item.onChange(ev.value);
                        }
                    });
                } else if (this.hasBindableChildren(item)) {
                    // It's a folder (nested object that contains bindable items or folders)
                    const subFolder = folder.addFolder({ title: key });
                    this.build(item, subFolder);
                }
            }
        }
    }

    hasBindableChildren(obj) {
        if (!obj || typeof obj !== 'object') return false;
        for (const key in obj) {
            const item = obj[key];
            if (item && typeof item === 'object') {
                if ('value' in item) return true;
                if (this.hasBindableChildren(item)) return true;
            }
        }
        return false;
    }
}
