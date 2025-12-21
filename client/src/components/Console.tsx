import { Terminal, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface ConsoleProps {
  output: string | null;
  error?: string | null;
  isRunning?: boolean;
}

export function Console({ output, error, isRunning }: ConsoleProps) {
  return (
    <div className="flex flex-col h-full bg-[#0d1117] border-t border-border/50">
      <div className="flex items-center px-4 py-2 bg-muted/30 border-b border-border/50">
        <Terminal className="w-4 h-4 text-muted-foreground mr-2" />
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Console Output</span>
      </div>
      
      <div className="flex-1 overflow-auto p-4 font-mono text-sm">
        {isRunning ? (
          <div className="flex items-center text-muted-foreground animate-pulse">
            <span className="w-2 h-2 bg-primary rounded-full mr-2 animate-bounce" />
            Running code...
          </div>
        ) : error ? (
          <div className="text-red-400 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <pre className="whitespace-pre-wrap break-all font-mono text-xs">{error}</pre>
          </div>
        ) : output ? (
          <pre className="text-green-400 whitespace-pre-wrap break-all font-mono leading-relaxed">
            {output}
          </pre>
        ) : (
          <div className="text-muted-foreground/40 italic text-xs">
            // Output will appear here after execution
          </div>
        )}
      </div>
    </div>
  );
}
