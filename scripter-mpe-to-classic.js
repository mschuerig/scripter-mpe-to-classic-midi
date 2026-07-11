var PluginParameters = [
    {
        name: "Target Channel",
        type: "lin",
        minValue: 1,
        maxValue: 16,
        numberOfSteps: 15,
        defaultValue: 1
    },
    {
        name: "Per-note Pressure",
        type: "menu",
        valueStrings: ["Discard", "Map to Channel Aftertouch", "Map to Poly Aftertouch"],
        defaultValue: 0
    },
    {
        name: "Poly Pressure",
        type: "menu",
        valueStrings: ["Discard", "Pass Through", "Map to Channel Aftertouch"],
        defaultValue: 0
    }
];

var channelNoteMap = {};

function HandleMIDI(event) {
    if (event instanceof PolyPressure) {
        handlePolyPressure(event);
        return;
    }

    if (event.channel === 1) {
        event.channel = GetParameter("Target Channel");
        event.send();
        return;
    }

    // Per-note channels (2-16)
    if (event instanceof NoteOn) {
        channelNoteMap[event.channel] = event.pitch;
        event.channel = GetParameter("Target Channel");
        event.send();
    } else if (event instanceof NoteOff) {
        delete channelNoteMap[event.channel];
        event.channel = GetParameter("Target Channel");
        event.send();
    } else if (event instanceof ChannelPressure) {
        handlePerNotePressure(event);
    }
    // All other per-note events (pitch bend, CC74, etc.) are discarded
}

function handlePerNotePressure(event) {
    var mode = GetParameter("Per-note Pressure");
    if (mode === 0) return;

    var target = GetParameter("Target Channel");

    if (mode === 1) {
        // Map to Channel Aftertouch
        event.channel = target;
        event.send();
    } else {
        // Map to Poly Aftertouch
        var pitch = channelNoteMap[event.channel];
        if (pitch === undefined) return;
        var poly = new PolyPressure();
        poly.pitch = pitch;
        poly.value = event.value;
        poly.channel = target;
        poly.send();
    }
}

function handlePolyPressure(event) {
    var mode = GetParameter("Poly Pressure");
    if (mode === 0) return;

    var target = GetParameter("Target Channel");

    if (mode === 1) {
        // Pass Through
        event.channel = target;
        event.send();
    } else {
        // Map to Channel Aftertouch
        var pressure = new ChannelPressure();
        pressure.value = event.value;
        pressure.channel = target;
        pressure.send();
    }
}
