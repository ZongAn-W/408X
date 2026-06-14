import { GitCompare, X } from "lucide-react";
import { getSelectionMessage } from "../lib/dashboard";
import type { ProgramRecord } from "../types/program";

interface CompareBarProps {
  selectedPrograms: ProgramRecord[];
  onCompare: () => void;
  onClear: () => void;
  onRemove: (programId: string) => void;
}

export function CompareBar({
  selectedPrograms,
  onCompare,
  onClear,
  onRemove,
}: CompareBarProps) {
  const canCompare = selectedPrograms.length >= 2;

  return (
    <aside className="compare-bar" aria-label="Selected programs">
      <div>
        <strong>{selectedPrograms.length} selected</strong>
        <p>{getSelectionMessage(selectedPrograms.length)}</p>
      </div>

      <div className="selected-chips" aria-label="Selected program list">
        {selectedPrograms.map((program) => (
          <span className="selected-chip" key={program.id}>
            {program.schoolName} / {program.majorCode}
            <button
              aria-label={`Remove ${program.schoolName} ${program.majorName}`}
              type="button"
              onClick={() => onRemove(program.id)}
            >
              <X aria-hidden="true" size={14} />
            </button>
          </span>
        ))}
      </div>

      <div className="compare-actions">
        <button className="text-button" type="button" onClick={onClear}>
          Clear
        </button>
        <button
          className="primary-button"
          disabled={!canCompare}
          type="button"
          onClick={onCompare}
        >
          <GitCompare aria-hidden="true" size={18} />
          Compare selected programs
        </button>
      </div>
    </aside>
  );
}
