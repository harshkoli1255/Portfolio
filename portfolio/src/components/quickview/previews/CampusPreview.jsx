import React, { useState } from 'react';
import { GraduationCap, Calendar, Clock, Award, Users, BookCheck } from 'lucide-react';

export default function CampusPreview() {
  const [activeTab, setActiveTab] = useState('attendance');

  return (
    <div className="w-full h-full min-h-[220px] bg-[#0C1E28] text-[#F0FDF4] p-4 flex flex-col justify-between font-sans select-none border-b border-white/10">
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-[#34D399]" />
          <span className="text-xs font-semibold text-white">Campus-OS Academic Hub</span>
        </div>
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/10 text-white/60">
          Demo Dashboard
        </span>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 py-2">
        {[
          { id: 'attendance', label: 'Attendance' },
          { id: 'schedule', label: 'Schedule' },
          { id: 'grades', label: 'Grades' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveTab(tab.id);
            }}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              activeTab === tab.id
                ? 'bg-[#059669] text-white shadow-xs font-semibold'
                : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Panels */}
      <div className="flex-1 py-1">
        {activeTab === 'attendance' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-white/80">Overall Attendance</span>
              <span className="font-mono font-bold text-[#34D399]">88.5% (Safe)</span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#10B981] to-[#34D399] rounded-full w-[88.5%]" />
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
              <div className="bg-white/5 p-2 rounded-lg">
                <span className="text-white/50 block">Algorithms</span>
                <span className="font-semibold text-white">24 / 26 attended</span>
              </div>
              <div className="bg-white/5 p-2 rounded-lg">
                <span className="text-white/50 block">Distributed OS</span>
                <span className="font-semibold text-white">21 / 24 attended</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'schedule' && (
          <div className="space-y-1.5 text-xs">
            <div className="bg-white/5 p-2 rounded-lg flex items-center justify-between">
              <div>
                <span className="font-semibold block text-white">Network Security Lab</span>
                <span className="text-[10px] text-white/60">Room 304 · Prof. Mehta</span>
              </div>
              <span className="text-[11px] font-mono bg-[#059669]/30 text-[#6EE7B7] px-2 py-0.5 rounded">
                10:30 AM
              </span>
            </div>
            <div className="bg-white/5 p-2 rounded-lg flex items-center justify-between">
              <div>
                <span className="font-semibold block text-white">Cloud Computing Seminar</span>
                <span className="text-[10px] text-white/60">Auditorium B</span>
              </div>
              <span className="text-[11px] font-mono text-white/50 px-2 py-0.5 rounded">
                02:00 PM
              </span>
            </div>
          </div>
        )}

        {activeTab === 'grades' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-white/80">Cumulative GPA</span>
              <span className="font-mono font-bold text-[#FCD34D]">8.94 / 10.0</span>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-1 text-[11px] text-center">
              <div className="bg-white/5 p-2 rounded-lg">
                <span className="text-[10px] text-white/50 block">Sem V</span>
                <span className="font-bold text-[#34D399]">9.12</span>
              </div>
              <div className="bg-white/5 p-2 rounded-lg">
                <span className="text-[10px] text-white/50 block">Sem IV</span>
                <span className="font-bold text-[#34D399]">8.86</span>
              </div>
              <div className="bg-white/5 p-2 rounded-lg">
                <span className="text-[10px] text-white/50 block">Credits</span>
                <span className="font-bold text-white">124</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
