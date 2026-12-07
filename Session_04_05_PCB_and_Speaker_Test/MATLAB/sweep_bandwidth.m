%% Electric Circuits Exercises - Session 4 (Task 5): Frequency Sweep Waveforms
% Based on the course-provided sweep.m, extended to generate WAV files for:
%   1) Original sweep.m parameters (50 Hz -> 100 Hz linear sweep, stereo I/Q)
%   2) Low-frequency bandwidth sweep (5 Hz -> 500 Hz log sweep) to pinpoint f_L (~25-28 Hz)
%   3) Full audio-band sweep (10 Hz -> 20 kHz log sweep) for overall passband check
%
% Using logarithmic sweeps gives equal time per decade, making -3 dB corner
% frequency readings on the oscilloscope much easier and more accurate.

clear; clc;

Fs = 48000;
scriptDir = fileparts(mfilename('fullpath'));
outDir = fullfile(scriptDir, '..', 'Audio_Waveforms');
if ~exist(outDir, 'dir')
    mkdir(outDir);
end

%% 1) Original course sweep.m (50 Hz -> 100 Hz, linear chirp + hold)
Fi = 50;
Fe = 100;
Ti = 4;
Te = 6;
df = (Fe - Fi) / (2 * (Te - Ti));
t = 0 : 1/Fs : Te + 6;
Len = size(t, 2);

angle = zeros(1, Len);
angle(1 : Ti*Fs) = 2 * pi * Fi * t(1 : Ti*Fs);
idxSweep = Ti*Fs : Te*Fs;
angle(idxSweep) = 2 * pi * Fi * t(idxSweep) + 2 * pi * df * (t(idxSweep) - t(Ti*Fs)).^2;
Offset = 2 * pi * Fe * t(Te*Fs) - angle(Te*Fs);
angle(Te*Fs : Len) = 2 * pi * Fe * t(Te*Fs : Len) - Offset;

y_orig = zeros(Len, 2);
y_orig(:, 1) = 0.9 * sin(angle);
y_orig(:, 2) = 0.9 * sin(angle - pi/2);

audiowrite(fullfile(outDir, 'sweep_original_50Hz_100Hz.wav'), y_orig, Fs, 'BitsPerSample', 16);
fprintf('Saved sweep_original_50Hz_100Hz.wav (%.1f s, linear 50->100 Hz)\n', t(end));

%% 2) Low-frequency log sweep (5 Hz -> 500 Hz, 10 s sweep + 1 s hold at each end)
% Instantaneous frequency during sweep: f(tau) = f0 * (f1/f0)^(tau/T_sweep)
% At tau [s] after sweep start (t = 1 + tau):
%   f(tau) = 5 * 100^(tau/10)  ->  25 Hz at tau = 3.50 s, 28 Hz at tau = 3.74 s
y_low = make_log_sweep(Fs, 5, 500, 1.0, 10.0, 1.0, 0.9);
audiowrite(fullfile(outDir, 'sweep_low_5Hz_500Hz_log.wav'), y_low, Fs, 'BitsPerSample', 16);
fprintf('Saved sweep_low_5Hz_500Hz_log.wav (12.0 s, log 5->500 Hz)\n');

%% 3) Full audio-band log sweep (10 Hz -> 20 kHz, 12 s sweep + 1 s hold at each end)
y_full = make_log_sweep(Fs, 10, 20000, 1.0, 12.0, 1.0, 0.9);
audiowrite(fullfile(outDir, 'sweep_audio_10Hz_20kHz_log.wav'), y_full, Fs, 'BitsPerSample', 16);
fprintf('Saved sweep_audio_10Hz_20kHz_log.wav (14.0 s, log 10->20000 Hz)\n');

function y = make_log_sweep(Fs, f0, f1, tPre, tSweep, tPost, amp)
    t1 = (0 : 1/Fs : tPre - 1/Fs)';
    phi1 = 2 * pi * f0 * t1;

    t2 = (0 : 1/Fs : tSweep - 1/Fs)';
    k = log(f1 / f0) / tSweep;
    phi2 = phi1(end) + 2 * pi * f0 / Fs + (2 * pi * f0 / k) * (exp(k * t2) - 1);

    t3 = (0 : 1/Fs : tPost - 1/Fs)';
    phi3 = phi2(end) + 2 * pi * f1 / Fs + 2 * pi * f1 * t3;

    phi = [phi1; phi2; phi3];
    y = amp * sin(phi);
end
