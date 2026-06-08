import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Navigation } from "./components/Navigation";
import { OverviewView } from "./views/OverviewView";
import { ProgressView } from "./views/ProgressView";
import { AnalysisView } from "./views/AnalysisView";
import { loadExcelData } from "./data/excelData";

export default function App() {
  const [selectedSeniorManager, setSelectedSeniorManager] = useState<string>("");
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeData = async () => {
      try {
        const data = await loadExcelData();
        if (data.length > 0) {
          setSelectedSeniorManager(data[0].id);
        }
      } catch (error) {
        console.error("Failed to load Excel data:", error);
      } finally {
        setLoading(false);
      }
    };

    initializeData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-secondary/30 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-lg text-muted-foreground">Loading data...</p>
        </div>
      </div>
    );
  }

  if (!selectedSeniorManager) {
    return (
      <div className="min-h-screen bg-secondary/30 flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-red-600">No data available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary/30">
      <Header
        selectedSeniorManager={selectedSeniorManager}
        onSeniorManagerChange={setSelectedSeniorManager}
      />
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="container mx-auto px-6 py-8">
        {activeTab === "overview" && <OverviewView selectedSeniorManager={selectedSeniorManager} />}
        {activeTab === "progress" && <ProgressView selectedSeniorManager={selectedSeniorManager} />}
        {activeTab === "analysis" && <AnalysisView selectedSeniorManager={selectedSeniorManager} />}
      </main>
    </div>
  );
}