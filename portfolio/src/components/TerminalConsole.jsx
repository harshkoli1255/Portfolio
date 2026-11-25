import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Send, CornerDownLeft, Sparkles } from 'lucide-react';
import { sound } from '../utils/audio';
import { PixelDiamond, PixelButton } from './game/PixelElements';

export default function TerminalConsole({ profile, projectCount = 5 }) {
  const [history, setHistory] = useState([
    { type: 'system', text: 'MIRAI GAME WORLD OS v5.8.2 // NOCTURNE REALM' },
    { type: 'system', text: 'Type "help" to inspect world directives or "quest" for active missions.' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    sound.playBlip(900);
    const newHistory = [...history, { type: 'user', text: `> ${inputVal}` }];

    switch (cmd) {
      case 'help':
        newHistory.push({
          type: 'response',
          text: `AVAILABLE WORLD DIRECTIVES:
  • help       - Display this command catalog
  • bio        - Inspect developer avatar & identity
  • quest      - View current active missions & projects
  • stack      - Enumerate equipped programming tools
  • contact    - Display communication outpost relays
  • clear      - Flush terminal scrollback buffer
  • hire       - Initiate recruitment dialogue sequence`
        });
        break;

      case 'bio':
        newHistory.push({
          type: 'response',
          text: `CHARACTER: ${profile?.name || 'Harsh Koli'}
CLASS:     ${profile?.title || 'Senior Creative Engineer & Systems Architect'}
LOCATION:  ${profile?.location || 'Worldwide / Remote'}
BIO:       ${profile?.bio || 'Building immersive game-like developer portfolios.'}`
        });
        break;

      case 'quest':
      case 'projects':
        newHistory.push({
          type: 'response',
          text: `ACTIVE MISSIONS: ${projectCount} published projects cataloged in SQLite.
Navigate to Sector 03 (#projects) to inspect schematics and launch live demos.`
        });
        break;

      case 'stack':
      case 'skills':
        newHistory.push({
          type: 'response',
          text: `EQUIPPED ARSENAL:
  Languages:  Rust, TypeScript, Go, Python, C++, SQL
  Frontend:   React 19, Tailwind CSS v4, daisyUI v5, WebGL/WebGPU, GSAP
  Backend:    Node.js, Express, SQLite (WAL), Redis, gRPC, Docker`
        });
        break;

      case 'contact':
        newHistory.push({
          type: 'response',
          text: `COMM OUTPOST:
  Email:    ${profile?.email || 'harsh@mirai.dev'}
  GitHub:   ${profile?.github_url || 'https://github.com/saadeghi'}
  LinkedIn: ${profile?.linkedin_url || 'https://linkedin.com'}`
        });
        break;

      case 'hire':
        newHistory.push({
          type: 'response',
          text: `[QUEST ACCEPTED]: Scroll to Sector 08 (#contact) to send a dispatch message directly to the developer terminal.`
        });
        break;

      case 'clear':
        setHistory([
          { type: 'system', text: 'Console buffer cleared.' },
          { type: 'system', text: 'Type "help" for a list of directives.' }
        ]);
        setInputVal('');
        return;

      default:
        newHistory.push({
          type: 'error',
          text: `Unknown directive: "${cmd}". Type "help" for a list of valid commands.`
        });
        break;
    }

    setHistory(newHistory);
    setInputVal('');
  };

  return (
    <section className="py-16 px-4 sm:px-8 relative bg-[#0b1f4b] border-t-2 border-[#2b4c8a]">
      <div className="max-w-4xl mx-auto">
        <div className="game-card p-0 overflow-hidden shadow-[4px_4px_0_0_#061431]">
          
          {/* Terminal Title Bar */}
          <div className="bg-[#061431] border-b-2 border-[#2b4c8a] px-4 py-2.5 flex items-center justify-between font-hud text-xs">
            <div className="flex items-center gap-2 text-[#a8e27c]">
              <Terminal size={14} />
              <span>TERMINAL REPL // REALM CONSOLE</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-[#ff5f56] inline-block"></span>
              <span className="w-2.5 h-2.5 bg-[#ffbd2e] inline-block"></span>
              <span className="w-2.5 h-2.5 bg-[#27c93f] inline-block"></span>
            </div>
          </div>

          {/* Console Output Screen */}
          <div className="p-4 sm:p-6 bg-[#040c1d] min-h-[220px] max-h-[340px] overflow-y-auto font-mono text-xs text-[#f3f1e2] space-y-2 select-text">
            {history.map((line, idx) => (
              <div 
                key={idx} 
                className={`${
                  line.type === 'system' ? 'text-[#6ad5e7]' :
                  line.type === 'user' ? 'text-[#a8e27c] font-bold' :
                  line.type === 'error' ? 'text-[#ff7b72]' : 'text-[#f3f1e2]/90 whitespace-pre-wrap'
                }`}
              >
                {line.text}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Input Prompt */}
          <form onSubmit={handleCommand} className="bg-[#061431] border-t-2 border-[#2b4c8a] p-2 sm:p-3 flex items-center gap-2">
            <span className="text-[#a8e27c] font-mono font-bold text-sm pl-2">&gt;</span>
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder='Type "help", "quest", "stack", or "hire"...'
              className="flex-1 bg-transparent border-none text-[#f3f1e2] font-mono text-xs focus:outline-none placeholder:text-[#a7b6d6]/40"
            />
            <button
              type="submit"
              className="px-3 py-1 bg-[#173571] text-[#a8e27c] font-hud text-xs border border-[#2b4c8a] hover:bg-[#a8e27c] hover:text-[#061431] transition-all cursor-pointer"
            >
              EXECUTE
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}
