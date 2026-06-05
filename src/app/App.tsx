import { useState } from "react";
import { Header } from "./components/Header";
import { Navigation } from "./components/Navigation";
import { OverviewView } from "./views/OverviewView";
import { ProgressView } from "./views/ProgressView";
import { AnalysisView } from "./views/AnalysisView";

export default function App() {
  const [selectedSeniorManager, setSelectedSeniorManager] = useState("sm1");
  const [activeTab, setActiveTab] = useState("overview");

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