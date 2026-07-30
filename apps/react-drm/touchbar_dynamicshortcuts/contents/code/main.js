// SPDX-License-Identifier: GPL-3.0-only

let active = null;

function emit(window) {
    callDBus('org.touchbar.DynamicShortcuts',
             '/org/touchbar/DynamicShortcuts',
             'org.touchbar.DynamicShortcuts',
             'SetActiveWindow',
             window ? window.resourceClass : '',
             window ? window.caption : '',
             window ? window.pid : 0);
}

function onCaption() {
    emit(active);
}

function onActivated(win) {
    if (active) {
        try { active.captionChanged.disconnect(onCaption); } catch (e) { console.warn(e); }
    }
    active = win;
    if (win) {
        try { win.captionChanged.connect(onCaption); } catch (e) { console.warn(e); }
    }
    emit(win);
}

workspace.windowActivated.connect(onActivated);
onActivated(workspace.activeWindow);
