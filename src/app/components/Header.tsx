import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/Select";
import { BarChart3 } from "lucide-react";
import { mockSeniorManagers } from "../data/mockData";

interface HeaderProps {
  selectedSeniorManager: string;
  onSeniorManagerChange: (id: string) => void;
}

export function Header({ selectedSeniorManager, onSeniorManagerChange }: HeaderProps) {
  return (
    <header className="bg-white border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-semibold text-xl">Progress Tracker</h1>
              <p className="text-sm text-muted-foreground">Yearly Plan Evaluation</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <label className="text-sm font-medium">Senior Manager:</label>
              <Select value={selectedSeniorManager} onValueChange={onSeniorManagerChange}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {mockSeniorManagers.map((sm) => (
                    <SelectItem key={sm.id} value={sm.id}>
                      {sm.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
