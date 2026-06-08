import { useState, useEffect } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/Select";
import { BarChart3 } from "lucide-react";
import { SeniorManager } from "../data/mockData";
import { loadExcelData } from "../data/excelData";

interface HeaderProps {
  selectedSeniorManager: string;
  onSeniorManagerChange: (id: string) => void;
}

export function Header({ selectedSeniorManager, onSeniorManagerChange }: HeaderProps) {
  const [managers, setManagers] = useState<SeniorManager[]>([]);

  useEffect(() => {
    const loadManagers = async () => {
      const data = await loadExcelData();
      setManagers(data);
    };
    loadManagers();
  }, []);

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
              <label className="text-sm font-medium whitespace-nowrap">Senior Manager:</label>
              <Select value={selectedSeniorManager} onValueChange={onSeniorManagerChange}>
                <SelectTrigger className="w-[320px] md:w-[400px]">
                  <SelectValue>
                    {managers.find(m => m.id === selectedSeniorManager)?.name}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent className="max-w-[400px]">
                  {managers.map((sm) => (
                    <SelectItem key={sm.id} value={sm.id}>
                      <div className="max-w-[360px] truncate" title={sm.name}>
                        {sm.name}
                      </div>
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
