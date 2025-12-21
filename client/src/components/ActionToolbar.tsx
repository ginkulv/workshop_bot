import { Play, Save, Loader2 } from "lucide-react";

interface ActionToolbarProps {
  onRun: () => void;
  onSave: () => void;
  isRunning: boolean;
  isSaving: boolean;
  title: string;
  onTitleChange: (value: string) => void;
}

export function ActionToolbar({ 
  onRun, 
  onSave, 
  isRunning, 
  isSaving,
  title,
  onTitleChange
}: ActionToolbarProps) {
  return (
    <div className="h-16 border-b border-border bg-background/50 backdrop-blur-md flex items-center justify-between px-6 z-20">
      <div className="flex-1 max-w-sm">
        <input
          type="text"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="Untitled Snippet"
          className="bg-transparent text-lg font-medium text-foreground placeholder:text-muted-foreground/50 border-none focus:outline-none focus:ring-0 w-full"
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onSave}
          disabled={isSaving}
          className="
            flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
            text-muted-foreground hover:text-foreground hover:bg-secondary/50
            disabled:opacity-50 disabled:cursor-not-allowed
            transition-all duration-200
          "
        >
          {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {isSaving ? "Saving..." : "Save"}
        </button>

        <button
          onClick={onRun}
          disabled={isRunning}
          className="
            flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-semibold
            bg-primary text-primary-foreground shadow-lg shadow-primary/20
            hover:shadow-primary/30 hover:-translate-y-0.5 hover:brightness-110
            active:translate-y-0 active:shadow-md
            disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none
            transition-all duration-200 ease-out
          "
        >
          {isRunning ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-current" />}
          {isRunning ? "Running..." : "Run Code"}
        </button>
      </div>
    </div>
  );
}
