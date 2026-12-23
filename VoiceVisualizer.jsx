import React from 'react';
import { Mic, Square, Volume2 } from 'lucide-react';

export function VoiceVisualizer({ state = 'idle', onToggle, compact = false, ariaLabel }) {
    const isListening = state === 'listening';
    const isSpeaking = state === 'speaking';

    const defaultLabel = isSpeaking
        ? 'Stop speaking'
        : isListening
            ? 'Stop recording'
            : 'Start voice recording';

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: compact ? 10 : 14 }}>
            <div className={`voice-orb-wrap ${compact ? 'compact' : ''} ${state}`}>
                <div className="voice-ring r1" />
                <div className="voice-ring r2" />
                <button
                    type="button"
                    className="voice-orb-btn"
                    onClick={onToggle}
                    aria-label={ariaLabel || defaultLabel}
                    aria-pressed={isListening}
                >
                    {isSpeaking ? (
                        <Volume2 size={compact ? 26 : 38} />
                    ) : isListening ? (
                        <Square size={compact ? 20 : 28} fill="currentColor" />
                    ) : (
                        <Mic size={compact ? 26 : 38} />
                    )}
                </button>
            </div>

            <div className={`waveform ${isListening || isSpeaking ? 'active' : ''}`} aria-hidden="true">
                {Array.from({ length: 8 }).map((_, i) => (
                    <span key={i} className="waveform-bar" />
                ))}
            </div>
        </div>
    );
}

