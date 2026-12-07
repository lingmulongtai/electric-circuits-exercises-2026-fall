%% Electric Circuits Exercises - Session 4: Test Waveform Generator
% Generates unit-amplitude single-tone sine waves (Task 1) and
% two-tone composite sine waves (Task 4) as 48 kHz / 16-bit WAV files.
% Compatible with modern MATLAB (uses audiowrite instead of legacy wavwrite).

clear; clc;

Fs = 48000;          % Sampling frequency [Hz]
duration = 10;       % Duration [s] (long enough for oscilloscope capture)
t = (0 : 1/Fs : duration - 1/Fs)';

scriptDir = fileparts(mfilename('fullpath'));
outDir = fullfile(scriptDir, '..', 'Audio_Waveforms');
if ~exist(outDir, 'dir')
    mkdir(outDir);
end

%% Task 1: Single sinusoidal test waveforms (unit amplitude = 1.0)
% Volume is controlled on the computer, as specified in ECE_2026_Session4.pdf.
singleFreqs = [20, 200, 2000, 20000];
singleNames = {'sine_20Hz.wav', 'sine_200Hz.wav', 'sine_2kHz.wav', 'sine_20kHz.wav'};

fprintf('=== Task 1: Single Sinusoidal Waveforms (Fs = %d Hz, T = %d s) ===\n', Fs, duration);
for k = 1:numel(singleFreqs)
    f = singleFreqs(k);
    y = sin(2 * pi * f * t); % Unit amplitude [-1, +1]
    outPath = fullfile(outDir, singleNames{k});
    audiowrite(outPath, y, Fs, 'BitsPerSample', 16);
    fprintf('  Saved %-18s (f = %5d Hz, peak = %.3f)\n', singleNames{k}, f, max(abs(y)));
end

%% Task 4: Sum of two sinusoids at different frequencies
% Normalized to unit peak amplitude (0.5 + 0.5 = 1.0) so the DAC does not clip.
twoTonePairs = [1000, 2000; 200, 2000];
twoToneNames = {'sum_1kHz_2kHz.wav', 'sum_200Hz_2kHz.wav'};

fprintf('\n=== Task 4: Two-Tone Composite Waveforms (normalized to unit peak) ===\n');
for k = 1:size(twoTonePairs, 1)
    f1 = twoTonePairs(k, 1);
    f2 = twoTonePairs(k, 2);
    y = 0.5 * sin(2 * pi * f1 * t) + 0.5 * sin(2 * pi * f2 * t);
    outPath = fullfile(outDir, twoToneNames{k});
    audiowrite(outPath, y, Fs, 'BitsPerSample', 16);
    fprintf('  Saved %-18s (f1 = %4d Hz, f2 = %4d Hz, peak = %.3f)\n', ...
        twoToneNames{k}, f1, f2, max(abs(y)));
end

fprintf('\nDone. To listen in MATLAB:\n');
fprintf('  [y, Fs] = audioread(''../Audio_Waveforms/sine_2kHz.wav''); sound(y, Fs);\n');
