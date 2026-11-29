import React, { useState } from 'react';
import { Terminal, Play, RotateCcw } from 'lucide-react';

const SCRIPT_LOGS = {
  status: [
    '$ jiofiber status --gateway',
    '[OK] Connected to ONT Gateway: 192.168.29.1',
    '[INFO] WAN Status: UP (IPv4: 100.82.14.92)',
    '[INFO] Optical Rx Power: -19.4 dBm (Normal range)',
    '[INFO] Uptime: 14 days, 6 hours, 22 mins',
  ],
  speedtest: [
    '$ jiofiber speedtest --server auto',
    'Selecting closest node: Mumbai Jio Core (0.8ms)...',
    'Testing download bandwidth... [██████████] 100%',
    '  Download: 298.4 Mbps',
    'Testing upload bandwidth...   [██████████] 100%',
    '  Upload:   289.1 Mbps (Latency: 4.2ms, Jitter: 0.6ms)',
  ],
  devices: [
    '$ jiofiber devices --list-active',
    'Discovered 5 connected station(s):',
    '  01: MacBook-Pro-M2    (5GHz | -48 dBm | 192.168.29.102)',
    '  02: iPhone-15-Pro     (5GHz | -52 dBm | 192.168.29.108)',
    '  03: Apple-TV-4K       (LAN1 | 1 Gbps  | 192.168.29.115)',
    '  04: Smart-Thermostat  (2.4G | -62 dBm | 192.168.29.140)',
  ],
};

export default function TerminalPreview() {
  const [activeCmd, setActiveCmd] = useState('status');
  const lines = SCRIPT_LOGS[activeCmd];

  return (
    <div className="w-full h-full min-h-[220px] bg-[#0F172A] text-[#F8FAFC] font-mono text-xs flex flex-col justify-between border-b border-white/10 select-none">
      {/* Terminal Title Bar */}
      <div className="px-4 py-2.5 bg-[#1E293B] border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
          <span className="ml-2 text-[11px] text-white/60">jiofiber-cli v1.4</span>
        </div>
        <span className="text-[10px] text-white/40 tracking-wider uppercase">
          Simulated CLI
        </span>
      </div>

      {/* Terminal Screen Body */}
      <div className="p-4 flex-1 space-y-1.5 overflow-hidden text-[11px] leading-relaxed">
        {lines.map((line, idx) => (
          <p
            key={idx}
            className={`${
              idx === 0
                ? 'text-[#38BDF8] font-bold'
                : line.includes('[OK]') || line.includes('Download')
                ? 'text-[#4ADE80]'
                : line.includes('Optical') || line.includes('Latency')
                ? 'text-[#FCD34D]'
                : 'text-white/80'
            }`}
          >
            {line}
          </p>
        ))}
        <div className="flex items-center gap-1 text-[#38BDF8] pt-1">
          <span>&gt;</span>
          <span className="w-2 h-3.5 bg-[#38BDF8] animate-pulse" />
        </div>
      </div>

      {/* Interactive Command Runner Strip */}
      <div className="p-2.5 bg-[#1E293B]/60 border-t border-white/10 flex items-center justify-between gap-2">
        <span className="text-[10px] text-white/50 pl-1 hidden sm:inline">Run command:</span>
        <div className="flex items-center gap-1.5 ml-auto">
          {['status', 'speedtest', 'devices'].map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveCmd(cmd);
              }}
              className={`px-2.5 py-1 rounded text-[11px] transition-all cursor-pointer font-mono ${
                activeCmd === cmd
                  ? 'bg-[#38BDF8] text-[#0F172A] font-bold shadow-xs'
                  : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
              }`}
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
