import React, { useState, useEffect } from 'react';
import { Activity, Flame, ShieldAlert, CheckCircle, RefreshCcw, Power } from 'lucide-react';

export const AerationSimulator: React.FC = () => {
  const [ambientHeatSpike, setAmbientHeatSpike] = useState(false);
  const [dataPoints, setDataPoints] = useState<{ time: number; temp: number }[]>([
    { time: 0, temp: 26.2 },
    { time: 2, temp: 26.3 },
    { time: 4, temp: 26.5 },
    { time: 6, temp: 26.8 },
    { time: 8, temp: 27.2 },
    { time: 10, temp: 27.7 },
  ]);

  // Rolling regression calculation
  const n = dataPoints.length;
  const sumX = dataPoints.reduce((acc, p) => acc + p.time, 0);
  const sumY = dataPoints.reduce((acc, p) => acc + p.temp, 0);
  const sumXY = dataPoints.reduce((acc, p) => acc + p.time * p.temp, 0);
  const sumX2 = dataPoints.reduce((acc, p) => acc + p.time * p.time, 0);

  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;

  const currentTemp = dataPoints[dataPoints.length - 1].temp;
  const criticalThreshold = 28.5; // °C
  const projectedTempIn10Min = currentTemp + slope * 10;
  const isRelayTriggered = projectedTempIn10Min >= criticalThreshold || currentTemp >= criticalThreshold;

  const toggleSpike = () => {
    if (!ambientHeatSpike) {
      setAmbientHeatSpike(true);
      setDataPoints([
        { time: 0, temp: 26.2 },
        { time: 2, temp: 26.5 },
        { time: 4, temp: 27.1 },
        { time: 6, temp: 27.8 },
        { time: 8, temp: 28.4 },
        { time: 10, temp: 28.9 },
      ]);
    } else {
      setAmbientHeatSpike(false);
      setDataPoints([
        { time: 0, temp: 26.2 },
        { time: 2, temp: 26.3 },
        { time: 4, temp: 26.4 },
        { time: 6, temp: 26.5 },
        { time: 8, temp: 26.6 },
        { time: 10, temp: 26.7 },
      ]);
    }
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-[#0d121c] p-6 text-slate-100 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-950/60 border border-amber-800/50 text-amber-400">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-100 text-lg">ESP32 Edge Linear Regression</span>
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                Rolling Window dT/dt
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Proactive thermal threshold forecasting deployed on esp32doit-devkit-v1
            </p>
          </div>
        </div>

        <button
          onClick={toggleSpike}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
            ambientHeatSpike
              ? 'bg-amber-600 hover:bg-amber-500 text-white'
              : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
          }`}
        >
          <Flame className="h-3.5 w-3.5" />
          {ambientHeatSpike ? 'Reset to Nominal Temp' : 'Simulate Thermal Surge'}
        </button>
      </div>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="rounded-lg bg-slate-900/60 border border-slate-800 p-3.5">
          <div className="text-xs text-slate-400 mb-1">Current Water Temp (DS18B20)</div>
          <div className="text-2xl font-bold font-mono text-slate-100 tabular-nums">
            {currentTemp.toFixed(1)}°C
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            Critical Threshold: <span className="font-mono text-slate-300">28.5°C</span>
          </div>
        </div>

        <div className="rounded-lg bg-slate-900/60 border border-slate-800 p-3.5">
          <div className="text-xs text-slate-400 mb-1">Computed Slope (dT/dt)</div>
          <div className="text-2xl font-bold font-mono text-amber-400 tabular-nums">
            +{slope.toFixed(3)} °C/min
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            Linear slope across 6-reading window
          </div>
        </div>

        <div className="rounded-lg bg-slate-900/60 border border-slate-800 p-3.5">
          <div className="text-xs text-slate-400 mb-1">Proactive Relay Actuation</div>
          <div className="flex items-center gap-2 mt-1">
            <div
              className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                isRelayTriggered
                  ? 'bg-red-500/20 text-red-400 border border-red-500/50'
                  : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50'
              }`}
            >
              <Power className="h-3.5 w-3.5" />
            </div>
            <span
              className={`text-sm font-bold font-mono uppercase ${
                isRelayTriggered ? 'text-red-400' : 'text-emerald-400'
              }`}
            >
              {isRelayTriggered ? 'Aerator Pump Active' : 'Standby / Optimal'}
            </span>
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            {isRelayTriggered
              ? 'Triggered pre-emptively prior to critical crossing'
              : 'Slope within safe thermal tolerance'}
          </div>
        </div>
      </div>

      {/* SVG Slope Chart */}
      <div className="mt-5 rounded-lg bg-slate-950/60 border border-slate-800 p-4">
        <div className="flex justify-between items-center text-xs text-slate-400 mb-3">
          <span>Real-Time Sensor Ingestion & Rolling Forecast</span>
          <span className="font-mono text-[11px] text-slate-400">Time window (minutes)</span>
        </div>

        <div className="h-32 w-full flex items-end gap-3 pt-6 relative border-b border-slate-800">
          {/* Critical Threshold line */}
          <div
            className="absolute left-0 right-0 border-b border-dashed border-red-500/60 z-10 flex items-center justify-end pr-2"
            style={{ bottom: `${((criticalThreshold - 25.5) / 4) * 100}%` }}
          >
            <span className="text-[10px] font-mono text-red-400 bg-slate-950 px-1 rounded">
              Critical 28.5°C
            </span>
          </div>

          {dataPoints.map((p, i) => {
            const heightPct = Math.max(10, Math.min(100, ((p.temp - 25.5) / 4) * 100));
            return (
              <div key={i} className="flex-1 flex flex-col items-center z-20">
                <span className="text-[10px] font-mono text-slate-400 mb-1">
                  {p.temp.toFixed(1)}°
                </span>
                <div
                  className={`w-full max-w-[28px] rounded-t transition-all duration-500 ${
                    p.temp >= criticalThreshold ? 'bg-red-500' : 'bg-sky-500'
                  }`}
                  style={{ height: `${heightPct}%` }}
                />
                <span className="text-[10px] font-mono text-slate-500 mt-1.5">
                  t+{p.time}m
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
