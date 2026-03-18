interface ProgressBarProps {
  progress: number;
  is_show_progress?: boolean;
}

export function ProgressBar({
  progress,
  is_show_progress = false,
}: ProgressBarProps) {
  return (
    <div className="flex gap-1 items-center">
      {is_show_progress && <span>{progress}%</span>}
      <div
        className="relative w-full h-1.5 bg-muted rounded-full overflow-hidden 
                 after:content-[''] after:absolute after:start-0 after:top-0 after:h-full 
                 after:bg-primary after:transition-all after:duration-700 after:ease-in-out
                 after:[width:var(--progress-width)]"
        style={
          {
            "--progress-width": `${progress}%`,
          } as React.CSSProperties
        }
      ></div>
    </div>
  );
}
