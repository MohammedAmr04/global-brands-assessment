interface CircularProgressProps {
  progress: number;
  size?: number;
  strokeWidth?: number;
}

export function CircularProgress({ progress }: CircularProgressProps) {
  return (
    <div className="relative size-30 flex items-center rounded-full p-4 bg-brand-light border-2 border-brand  justify-center">
      <div className="flex items-center justify-center w-full h-full rounded-full flex-col bg-brand-light/20 border border-brand/70">
        <span className="text-xl font-black text-foreground leading-none tracking-tighter">
          {progress}%
        </span>
        <span className="text-[10px] font-bold text-brand mt-1 tracking-widest uppercase">
          DONE
        </span>
      </div>
    </div>
  );
}
