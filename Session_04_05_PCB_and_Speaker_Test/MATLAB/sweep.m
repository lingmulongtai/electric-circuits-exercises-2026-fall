%Sound Replay, Load and Save
%To replay a waveform, you can use
%   sound(wave,samplerate);
%To ensure that the waveform is scaled to the range –1 .. +1 before replay, use
%   soundsc(wave,samplerate);
%instead.
 
%To save a waveform to a file, use
%   save filename variable;
%To load a waveform from a file, use
%   load filename variable;
%To save a waveform in a Windows compatible audio file format, use
%   wavwrite(waveform,samplerate,filename);
%To load a Windows compatible audio file, use
%   [waveform,samplerate,nbits]=wavread(filename);
clear all;
clc;
Fs = 48000;
Fi = 50;
Fe =100;
Ti = 4;
Te = 6;
df = (Fe-Fi)/(2*(Te-Ti));
dt = 1/Fs;
t = 0:1/Fs:Te+6; % 2 sec at the end
Len = size(t,2);
angle = 2*pi*Fi*t(1:Ti*Fs);
%angl = angle;
%for i=Ti*Fs:Te*Fs
%    angl(i) = angl(i-1)+2*pi*(Fi+df*(i-Ti*Fs))*dt;
%    if mod(i,2000) == 0
%        fprintf('Mancano %6.0f\n',Te*Fs-i);
%    end
%end
angle(Ti*Fs:Te*Fs) = 2*pi*Fi*t(Ti*Fs:Te*Fs) + 2*pi*df*(t(Ti*Fs:Te*Fs)-t(Ti*Fs)).^2;
Offset = 2*pi*Fe*t(Te*Fs) - angle(Te*Fs);
angle(Te*Fs:Len) = 2*pi*Fe*t(Te*Fs:Len) - Offset;
%You can then generate a sinewave at frequency F with the expression
y(:,1) = 0.9*sin(angle);
y(:,2) = 0.9*sin(angle-pi/2);
plot(t,y);

