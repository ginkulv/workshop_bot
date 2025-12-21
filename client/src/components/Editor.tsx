import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface EditorProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export const Editor = forwardRef<HTMLTextAreaElement, EditorProps>(
  ({ className, label, ...props }, ref) => {
    return (
      <div className="flex flex-col h-full relative group">
        {label && (
          <div className="absolute top-0 right-0 px-3 py-1 bg-background/80 backdrop-blur text-xs font-mono text-muted-foreground rounded-bl-lg border-l border-b border-border z-10">
            {label}
          </div>
        )}
        <textarea
          ref={ref}
          className={cn(
            "flex-1 w-full bg-[#0d1117] text-gray-200 font-mono text-sm leading-relaxed p-6",
            "resize-none focus:outline-none border-none",
            "selection:bg-primary/20",
            "placeholder:text-gray-700",
            className
          )}
          spellCheck={false}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          {...props}
        />
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]" />
      </div>
    );
  }
);

Editor.displayName = "Editor";
