import { useState, useEffect } from "react";
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { getAllTasks } from "../data/excelData";
import { TrendingUp, Activity, Target } from "lucide-react";

interface AnalysisViewProps {
  selectedSeniorManager: string;
}

export function AnalysisView({ selectedSeniorManager }: AnalysisViewProps) {
  const [allTasks, setAllTasks] = useState<any[]>([]);

  useEffect(() => {
    const loadData = async () => {
      const tasks = await getAllTasks(selectedSeniorManager);
      setAllTasks(tasks || []);
    };
    loadData();
  }, [selectedSeniorManager]);

  const runTasks = allTasks.filter((t) => t.status === "Run");
  const improveTasks = allTasks.filter((t) => t.status === "Improve");
  const transformTasks = allTasks.filter((t) => t.status === "Transform");

  const totalTasks = allTasks.length;
  const completedTasks = allTasks.filter((t) => t.progress === 100).length;
  const avgProgress = totalTasks > 0
    ? Math.round(allTasks.reduce((acc, task) => acc + task.progress, 0) / totalTasks)
    : 0;

  const statusData = [
    { name: "Run", value: runTasks.length, color: "#22c55e" },
    { name: "Improve", value: improveTasks.length, color: "#fbbf24" },
    { name: "Transform", value: transformTasks.length, color: "#ff6b35" },
  ];

  const progressDistribution = [
    {
      name: "0-25%",
      Run: runTasks.filter((t) => t.progress <= 25).length,
      Improve: improveTasks.filter((t) => t.progress <= 25).length,
      Transform: transformTasks.filter((t) => t.progress <= 25).length,
    },
    {
      name: "26-50%",
      Run: runTasks.filter((t) => t.progress > 25 && t.progress <= 50).length,
      Improve: improveTasks.filter((t) => t.progress > 25 && t.progress <= 50).length,
      Transform: transformTasks.filter((t) => t.progress > 25 && t.progress <= 50).length,
    },
    {
      name: "51-75%",
      Run: runTasks.filter((t) => t.progress > 50 && t.progress <= 75).length,
      Improve: improveTasks.filter((t) => t.progress > 50 && t.progress <= 75).length,
      Transform: transformTasks.filter((t) => t.progress > 50 && t.progress <= 75).length,
    },
    {
      name: "76-99%",
      Run: runTasks.filter((t) => t.progress > 75 && t.progress < 100).length,
      Improve: improveTasks.filter((t) => t.progress > 75 && t.progress < 100).length,
      Transform: transformTasks.filter((t) => t.progress > 75 && t.progress < 100).length,
    },
    {
      name: "100%",
      Run: runTasks.filter((t) => t.progress === 100).length,
      Improve: improveTasks.filter((t) => t.progress === 100).length,
      Transform: transformTasks.filter((t) => t.progress === 100).length,
    },
  ];

  const avgProgressByStatus = [
    {
      name: "Run",
      progress: runTasks.length > 0
        ? Math.round(runTasks.reduce((acc, t) => acc + t.progress, 0) / runTasks.length)
        : 0,
    },
    {
      name: "Improve",
      progress: improveTasks.length > 0
        ? Math.round(improveTasks.reduce((acc, t) => acc + t.progress, 0) / improveTasks.length)
        : 0,
    },
    {
      name: "Transform",
      progress: transformTasks.length > 0
        ? Math.round(transformTasks.reduce((acc, t) => acc + t.progress, 0) / transformTasks.length)
        : 0,
    },
  ];

  const summaryCards = [
    {
      title: "Total Tasks",
      value: totalTasks,
      icon: Activity,
      color: "bg-black",
    },
    {
      title: "Completed",
      value: completedTasks,
      icon: Target,
      color: "bg-[#22c55e]",
    },
    {
      title: "Avg Progress",
      value: `${avgProgress}%`,
      icon: TrendingUp,
      color: "bg-[#ff6b35]",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="mb-2">Analysis & Insights</h2>
        <p className="text-sm text-muted-foreground">
          Visualize task distribution and progress across different statuses
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="bg-white border border-border rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">{card.title}</p>
                  <p className="text-3xl font-semibold">{card.value}</p>
                </div>
                <div className={`${card.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-border rounded-lg p-6">
          <h3 className="mb-6">Task Distribution by Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-6 flex justify-center gap-6">
            {statusData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-sm">{item.name}: {item.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-border rounded-lg p-6">
          <h3 className="mb-6">Average Progress by Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={avgProgressByStatus}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
              <Tooltip formatter={(v) => [`${v}%`, "Avg Progress"]} />
              <Bar dataKey="progress" radius={[8, 8, 0, 0]}>
                {avgProgressByStatus.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={entry.name === "Run" ? "#22c55e" : entry.name === "Improve" ? "#fbbf24" : "#ff6b35"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 flex justify-center gap-6">
            {[{ name: "Run", color: "#22c55e" }, { name: "Improve", color: "#fbbf24" }, { name: "Transform", color: "#ff6b35" }].map((s) => (
              <div key={s.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: s.color }} />
                <span className="text-sm">{s.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        <h3 className="mb-2">Progress Distribution by Status</h3>
        <p className="text-sm text-muted-foreground mb-6">Task count per progress range, broken down by status type</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "Run", color: "#22c55e", dataKey: "Run" },
            { label: "Improve", color: "#fbbf24", dataKey: "Improve" },
            { label: "Transform", color: "#ff6b35", dataKey: "Transform" },
          ].map(({ label, color, dataKey }) => (
            <div key={label} className="bg-white border border-border rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
                <h4 className="font-medium">{label} Tasks</h4>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={progressDistribution} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(v) => [v, `${label} tasks`]} />
                  <Bar dataKey={dataKey} fill={color} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
