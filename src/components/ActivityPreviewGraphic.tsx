export function ActivityPreviewGraphic({ id }: { id: number }) {
  switch (id) {
    case 1:
      // 1. Palavra Secreta
      return (
        <div className="flex h-full w-full flex-col justify-between rounded-2xl bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] p-3.5 border border-sky-200/80">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-sky-700 shadow-2xs">
              Pistas Iniciais
            </span>
            <span className="animate-sparkle text-sm" aria-hidden="true">
              🔍
            </span>
          </div>
          <div className="flex items-center justify-center gap-2 my-1">
            {[
              { icon: "☀️", letter: "S", delay: "0s" },
              { icon: "🥚", letter: "O", delay: "0.25s" },
              { icon: "🍃", letter: "L", delay: "0.5s" },
            ].map((item) => (
              <div
                key={item.letter}
                style={{ animationDelay: item.delay }}
                className="animate-tile-pop flex flex-col items-center gap-1"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-sm shadow-xs">
                  {item.icon}
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-lg border-2 border-sky-400 bg-white font-display text-sm font-bold text-[#1E1B4B]">
                  {item.letter}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case 2:
      // 2. Figura Intrusa
      return (
        <div className="flex h-full w-full flex-col justify-between rounded-2xl bg-gradient-to-br from-[#FFF7ED] to-[#FFEDD5] p-3.5 border border-orange-200/80">
          <span className="self-start rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-orange-700 shadow-2xs">
            Qual não combina?
          </span>
          <div className="grid grid-cols-4 gap-1.5 my-1">
            {["🍎", "🍌", "🍇"].map((emoji) => (
              <span
                key={emoji}
                className="flex h-10 items-center justify-center rounded-xl bg-white text-lg shadow-xs"
              >
                {emoji}
              </span>
            ))}
            <span className="animate-tile-pop flex h-10 items-center justify-center rounded-xl border-2 border-dashed border-orange-500 bg-orange-100 text-lg font-bold shadow-xs">
              🚗
            </span>
          </div>
        </div>
      );

    case 3:
      // 3. Detetives da Leitura
      return (
        <div className="flex h-full w-full flex-col justify-between rounded-2xl bg-gradient-to-br from-[#F5F3FF] to-[#EDE9FE] p-3.5 border border-purple-200/80">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-purple-700 shadow-2xs">
              Pista de Leitura
            </span>
            <span className="animate-sparkle text-xs font-extrabold text-purple-600">
              ✓
            </span>
          </div>
          <div className="space-y-1.5 my-1">
            <div className="flex items-center justify-between rounded-xl bg-white px-2.5 py-1.5 text-xs font-bold text-[#1E1B4B] shadow-xs transition-transform duration-300 group-hover:translate-x-1">
              <span>PI • PA</span>
              <span className="rounded-md bg-purple-100 px-1.5 py-0.5 text-[10px] text-purple-700">
                Pipa
              </span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-white/85 px-2.5 py-1.5 text-xs font-bold text-[#1E1B4B] transition-transform duration-300 group-hover:translate-x-1">
              <span>DA • DO</span>
              <span className="rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] text-amber-800">
                Dado
              </span>
            </div>
          </div>
        </div>
      );

    case 4:
      // 4. Sílabas Embaralhadas
      return (
        <div className="flex h-full w-full flex-col justify-between rounded-2xl bg-gradient-to-br from-[#FEFCE8] to-[#FEF08A] p-3.5 border border-amber-200/90">
          <span className="self-start rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-amber-800 shadow-2xs">
            Ordene as Sílabas
          </span>
          <div className="flex items-center justify-center gap-1.5 my-1">
            <span className="animate-float-slow rounded-xl bg-white px-2.5 py-1.5 font-display text-xs font-bold text-amber-900 shadow-xs -rotate-3">
              LA
            </span>
            <span className="animate-float-reverse rounded-xl bg-white px-2.5 py-1.5 font-display text-xs font-bold text-amber-900 shadow-xs rotate-3">
              BO
            </span>
            <span className="animate-arrow-nudge text-xs font-bold text-amber-800">
              →
            </span>
            <span className="rounded-xl bg-[#F97316] px-2.5 py-1.5 font-display text-xs font-bold text-white shadow-xs">
              BOLA
            </span>
          </div>
        </div>
      );

    case 5:
      // 5. Gerador de Frases
      return (
        <div className="flex h-full w-full flex-col justify-between rounded-2xl bg-gradient-to-br from-[#EFF6FF] to-[#E0E7FF] p-3.5 border border-indigo-200/80">
          <span className="self-start rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-indigo-700 shadow-2xs">
            Monte a Frase
          </span>
          <div className="flex flex-wrap items-center gap-1 my-1">
            <span className="animate-tile-pop rounded-lg bg-sky-500 px-2 py-1 text-[11px] font-bold text-white">
              O GATO
            </span>
            <span
              style={{ animationDelay: "0.3s" }}
              className="animate-tile-pop rounded-lg bg-amber-400 px-2 py-1 text-[11px] font-bold text-[#1E1B4B]"
            >
              PULOU
            </span>
            <span
              style={{ animationDelay: "0.6s" }}
              className="animate-tile-pop rounded-lg bg-purple-500 px-2 py-1 text-[11px] font-bold text-white"
            >
              NO SOFÁ
            </span>
          </div>
        </div>
      );

    case 6:
      // 6. Palavra Dentro de Palavra
      return (
        <div className="flex h-full w-full flex-col justify-between rounded-2xl bg-gradient-to-br from-[#F5F3FF] to-[#FCE7F3] p-3.5 border border-purple-200/80">
          <span className="self-start rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-purple-700 shadow-2xs">
            Encontre Escondida
          </span>
          <div className="flex flex-col items-center gap-1 my-1">
            <div className="flex items-center rounded-xl bg-white px-3 py-1.5 font-display text-sm font-bold tracking-wide text-[#1E1B4B] shadow-xs">
              <span className="text-slate-400">CA</span>
              <span className="animate-tile-pop mx-0.5 rounded-md bg-[#FDE047] px-1.5 text-[#1E1B4B]">
                SA
              </span>
              <span className="text-slate-400">CO</span>
            </div>
            <span className="text-[10px] font-bold text-purple-700">
              SACO • ASA • CASA
            </span>
          </div>
        </div>
      );

    case 7:
      // 7. Forma Palavras
      return (
        <div className="flex h-full w-full flex-col justify-between rounded-2xl bg-gradient-to-br from-[#FFF7ED] to-[#FEF3C7] p-3.5 border border-orange-200/80">
          <span className="self-start rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-orange-700 shadow-2xs">
            Junte os Blocos
          </span>
          <div className="flex items-center justify-center gap-1.5 my-1">
            {["M", "A", "L", "A"].map((ch, idx) => (
              <span
                key={`${ch}-${idx}`}
                style={{ animationDelay: `${idx * 0.18}s` }}
                className="animate-tile-pop flex h-8 w-8 items-center justify-center rounded-xl border-b-2 border-orange-400 bg-white font-display text-sm font-bold text-[#1E1B4B] shadow-xs"
              >
                {ch}
              </span>
            ))}
          </div>
        </div>
      );

    case 8:
      // 8. Cubra e Descubra
      return (
        <div className="flex h-full w-full flex-col justify-between rounded-2xl bg-gradient-to-br from-[#FEFCE8] to-[#ECFDF5] p-3.5 border border-amber-200/80">
          <span className="self-start rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-emerald-700 shadow-2xs">
            Cubra &amp; Revele
          </span>
          <div className="grid grid-cols-3 gap-1.5 my-1">
            <span className="flex h-8 items-center justify-center rounded-lg bg-emerald-500 font-display text-xs font-bold text-white shadow-xs">
              CA
            </span>
            <span className="animate-sparkle flex h-8 items-center justify-center rounded-lg border-2 border-dashed border-amber-400 bg-amber-100/70 font-display text-xs font-bold text-amber-800">
              ?
            </span>
            <span className="flex h-8 items-center justify-center rounded-lg bg-sky-500 font-display text-xs font-bold text-white shadow-xs">
              SA
            </span>
          </div>
        </div>
      );

    case 9:
      // 9. Rima que Combina
      return (
        <div className="flex h-full w-full flex-col justify-between rounded-2xl bg-gradient-to-br from-[#F5F3FF] to-[#E0F2FE] p-3.5 border border-purple-200/80">
          <span className="self-start rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-purple-700 shadow-2xs">
            Mesmo Som Final
          </span>
          <div className="flex items-center justify-between gap-2 my-1">
            <span className="animate-tile-pop rounded-xl bg-white px-2.5 py-1.5 font-display text-xs font-bold text-[#1E1B4B] shadow-xs">
              PÃO
            </span>
            <span className="h-0.5 flex-1 rounded-full bg-gradient-to-r from-purple-400 to-sky-400" />
            <span
              style={{ animationDelay: "0.35s" }}
              className="animate-tile-pop rounded-xl bg-white px-2.5 py-1.5 font-display text-xs font-bold text-[#1E1B4B] shadow-xs"
            >
              MÃO
            </span>
          </div>
        </div>
      );

    case 10:
    default:
      // 10. Alfabeto 3 em 1
      return (
        <div className="flex h-full w-full flex-col justify-between rounded-2xl bg-gradient-to-br from-[#EFF6FF] via-[#FEF9C3] to-[#F5F3FF] p-3.5 border border-sky-200/80">
          <span className="self-start rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-sky-700 shadow-2xs">
            3 Formas + Figura
          </span>
          <div className="flex items-center justify-center gap-2 my-1">
            <span className="animate-tile-pop flex h-9 w-9 items-center justify-center rounded-xl bg-white font-display text-base font-bold text-sky-700 shadow-xs">
              A
            </span>
            <span
              style={{ animationDelay: "0.25s" }}
              className="animate-tile-pop flex h-9 w-9 items-center justify-center rounded-xl bg-white font-display text-base font-bold text-purple-700 shadow-xs"
            >
              a
            </span>
            <span
              style={{ animationDelay: "0.5s" }}
              className="animate-tile-pop flex h-9 w-9 items-center justify-center rounded-xl bg-white text-base shadow-xs"
            >
              🐝
            </span>
          </div>
        </div>
      );
  }
}
