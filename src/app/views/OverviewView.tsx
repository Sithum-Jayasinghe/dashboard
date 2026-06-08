import { useState, useEffect } from "react";
import { BarChart3, Users, ListChecks, TrendingUp } from "lucide-react";
import { getSeniorManagerById, getAllManagers, getAllTasks } from "../data/excelData";
import { getProgressColor } from "../components/ProgressBar";

interface OverviewViewProps {
  selectedSeniorManager: string;
}

export function OverviewView({ selectedSeniorManager }: OverviewViewProps) {
  const [data, setData] = useState<{
    seniorManager: any;
    managers: any[];
    allTasks: any[];
    totalDepartments: number;
    totalManagers: number;
    totalSystems: number;
    totalTasks: number;
    avgProgress: number;
  } | null>(null);

  useEffect(() => {
    const loadData = async () => {
      const seniorManager = await getSeniorManagerById(selectedSeniorManager);
      if (!seniorManager) {
        setData(null);
        return;
      }

      const managers = await getAllManagers(selectedSeniorManager);
      const totalDepartments = seniorManager.departments.length;
      const totalManagers = managers.length;
      const totalSystems = managers.reduce((acc, m) => acc + m.systems.length, 0);
      const totalTasks = managers.reduce(
        (acc, m) => acc + m.systems.reduce((a, sys) => a + sys.tasks.length, 0),
        0
      );

      const allTasks = await getAllTasks(selectedSeniorManager);
      const avgProgress = allTasks.length > 0
        ? Math.round(allTasks.reduce((acc, task) => acc + task.progress, 0) / allTasks.length)
        : 0;

      setData({
        seniorManager,
        managers,
        allTasks,
        totalDepartments,
        totalManagers,
        totalSystems,
        totalTasks,
        avgProgress,
      });
    };

    loadData();
  }, [selectedSeniorManager]);

  if (!data) return <div>Loading...</div>;

  const { seniorManager, managers, allTasks, totalDepartments, totalManagers, totalSystems, totalTasks, avgProgress } = data;

  const cards = [
    {
      title: "Departments",
      value: totalDepartments,
      icon: BarChart3,
      color: "bg-black",
    },
    {
      title: "Managers",
      value: totalManagers,
      icon: Users,
      color: "bg-[#ff6b35]",
    },
    {
      title: "Total Tasks",
      value: totalTasks,
      icon: ListChecks,
      color: "bg-black",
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
        <h2 className="mb-2">Dashboard Overview</h2>
        <p className="text-sm text-muted-foreground">
          {seniorManager.name} - {seniorManager.title}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => {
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

      <div>
        <h3 className="mb-4">Department Summary</h3>
        <div className="space-y-4">
          {seniorManager.departments.map((dept) => {
            const deptTasks = dept.managers.flatMap((m) =>
              m.systems.flatMap((sys) => sys.tasks)
            );
            const deptProgress = deptTasks.length > 0
              ? Math.round(deptTasks.reduce((acc, t) => acc + t.progress, 0) / deptTasks.length)
              : 0;

            return (
              <div key={dept.id} className="bg-white border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-medium">{dept.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {dept.managers.length} managers • {deptTasks.length} tasks
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-32 h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full transition-all duration-500"
                        style={{
                          width: `${deptProgress}%`,
                          backgroundColor: getProgressColor(deptProgress),
                        }}
                      />
                    </div>
                    <span className="text-sm font-medium w-12">{deptProgress}%</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {dept.managers.map((manager) => {
                    const managerTasks = manager.systems.flatMap((sys) => sys.tasks);
                    const managerProgress = managerTasks.length > 0
                      ? Math.round(managerTasks.reduce((acc, t) => acc + t.progress, 0) / managerTasks.length)
                      : 0;

                    return (
                      <div
                        key={manager.id}
                        className="border border-border rounded-lg p-4 hover:bg-muted/30 transition-colors"
                      >
                        <div className="mb-3">
                          <div className="font-medium text-sm">{manager.name}</div>
                          <div className="text-xs text-muted-foreground">{manager.role}</div>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">
                            {manager.systems.length} systems • {managerTasks.length} tasks
                          </span>
                        </div>
                        <div className="mt-3 flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                            <div
                              className="h-full transition-all duration-500"
                              style={{
                                width: `${managerProgress}%`,
                                backgroundColor: getProgressColor(managerProgress),
                              }}
                            />
                          </div>
                          <span className="text-xs font-medium">{managerProgress}%</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
