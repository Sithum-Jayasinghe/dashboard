import { useState } from "react";
import { ChevronDown, ChevronRight, Calendar, Check } from "lucide-react";
import { getSeniorManagerById } from "../data/mockData";
import { getProgressColor } from "../components/ProgressBar";
import { cn } from "../lib/utils";

interface ProgressViewProps {
  selectedSeniorManager: string;
}

export function ProgressView({ selectedSeniorManager }: ProgressViewProps) {
  const seniorManager = getSeniorManagerById(selectedSeniorManager);
  const [expandedDepts, setExpandedDepts] = useState<Set<string>>(new Set());
  const [expandedManagers, setExpandedManagers] = useState<Set<string>>(new Set());
  const [expandedSystems, setExpandedSystems] = useState<Set<string>>(new Set());
  const [taskProgress, setTaskProgress] = useState<Record<string, number>>({});

  if (!seniorManager) return null;

  const getTaskProgress = (taskId: string, defaultProgress: number) => {
    return taskProgress[taskId] ?? defaultProgress;
  };

  const updateTaskProgress = (taskId: string, progress: number) => {
    const clampedProgress = Math.max(0, Math.min(100, progress));
    setTaskProgress((prev) => ({ ...prev, [taskId]: clampedProgress }));
  };

  const toggleDept = (deptId: string) => {
    const newExpanded = new Set(expandedDepts);
    if (newExpanded.has(deptId)) {
      newExpanded.delete(deptId);
    } else {
      newExpanded.add(deptId);
    }
    setExpandedDepts(newExpanded);
  };

  const toggleManager = (managerId: string) => {
    const newExpanded = new Set(expandedManagers);
    if (newExpanded.has(managerId)) {
      newExpanded.delete(managerId);
    } else {
      newExpanded.add(managerId);
    }
    setExpandedManagers(newExpanded);
  };

  const toggleSystem = (systemId: string) => {
    const newExpanded = new Set(expandedSystems);
    if (newExpanded.has(systemId)) {
      newExpanded.delete(systemId);
    } else {
      newExpanded.add(systemId);
    }
    setExpandedSystems(newExpanded);
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "Run":
        return "bg-[#22c55e] text-white";
      case "Improve":
        return "bg-[#fbbf24] text-black";
      case "Transform":
        return "bg-[#ff6b35] text-white";
      default:
        return "bg-secondary text-foreground";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2">Progress Tracking</h2>
        <p className="text-sm text-muted-foreground">
          {seniorManager.name} - {seniorManager.title}
        </p>
      </div>

      <div className="space-y-4">
        {seniorManager.departments.map((dept) => {
          const isDeptExpanded = expandedDepts.has(dept.id);
          const deptTasks = dept.managers.flatMap((m) =>
            m.systems.flatMap((sys) => sys.tasks)
          );
          const deptProgress = deptTasks.length > 0
            ? Math.round(deptTasks.reduce((acc, t) => acc + t.progress, 0) / deptTasks.length)
            : 0;

          return (
            <div key={dept.id} className="bg-white border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => toggleDept(dept.id)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  {isDeptExpanded ? (
                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  )}
                  <div className="text-left">
                    <h4 className="font-medium">{dept.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {dept.managers.length} managers • {deptTasks.length} tasks
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-32">
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full transition-all duration-500"
                        style={{
                          width: `${deptProgress}%`,
                          backgroundColor: getProgressColor(deptProgress),
                        }}
                      />
                    </div>
                  </div>
                  <span className="text-sm font-medium w-12 text-right">{deptProgress}%</span>
                </div>
              </button>

              {isDeptExpanded && (
                <div className="border-t border-border bg-muted/30">
                  {dept.managers.map((manager) => {
                    const isManagerExpanded = expandedManagers.has(manager.id);
                    const managerTasks = manager.systems.flatMap((sys) => sys.tasks);
                    const managerProgress = managerTasks.length > 0
                      ? Math.round(managerTasks.reduce((acc, t) => acc + t.progress, 0) / managerTasks.length)
                      : 0;

                    return (
                      <div key={manager.id} className="border-b border-border last:border-b-0">
                        <button
                          onClick={() => toggleManager(manager.id)}
                          className="w-full px-6 py-3 pl-16 flex items-center justify-between hover:bg-muted/50 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            {isManagerExpanded ? (
                              <ChevronDown className="w-4 h-4 text-muted-foreground" />
                            ) : (
                              <ChevronRight className="w-4 h-4 text-muted-foreground" />
                            )}
                            <div className="text-left">
                              <h5 className="text-sm font-medium">{manager.name}</h5>
                              <p className="text-xs text-muted-foreground">
                                {manager.role} • {manager.systems.length} systems
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-24">
                              <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                                <div
                                  className="h-full transition-all duration-500"
                                  style={{
                                    width: `${managerProgress}%`,
                                    backgroundColor: getProgressColor(managerProgress),
                                  }}
                                />
                              </div>
                            </div>
                            <span className="text-xs font-medium w-10 text-right">
                              {managerProgress}%
                            </span>
                          </div>
                        </button>

                        {isManagerExpanded && (
                          <div className="bg-white">
                            {manager.systems.map((system) => {
                              const isSystemExpanded = expandedSystems.has(system.id);
                              const systemProgress = system.tasks.length > 0
                                ? Math.round(system.tasks.reduce((acc, t) => acc + t.progress, 0) / system.tasks.length)
                                : 0;

                              return (
                                <div key={system.id} className="border-t border-border">
                                  <button
                                    onClick={() => toggleSystem(system.id)}
                                    className="w-full px-6 py-3 pl-28 flex items-center justify-between hover:bg-muted/30 transition-colors"
                                  >
                                    <div className="flex items-center gap-3">
                                      {isSystemExpanded ? (
                                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                                      ) : (
                                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                                      )}
                                      <div className="text-left">
                                        <h6 className="text-sm font-medium">{system.name}</h6>
                                        <p className="text-xs text-muted-foreground">
                                          {system.tasks.length} tasks
                                        </p>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                      <div className="w-20">
                                        <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                                          <div
                                            className="h-full transition-all duration-500"
                                            style={{
                                              width: `${systemProgress}%`,
                                              backgroundColor: getProgressColor(systemProgress),
                                            }}
                                          />
                                        </div>
                                      </div>
                                      <span className="text-xs font-medium w-10 text-right">
                                        {systemProgress}%
                                      </span>
                                    </div>
                                  </button>

                                  {isSystemExpanded && (
                                    <div className="bg-muted/10">
                                      {system.tasks.map((task) => {
                                        const currentProgress = getTaskProgress(task.id, task.progress);
                                        const isComplete = currentProgress >= 100;

                                        return (
                                          <div
                                            key={task.id}
                                            className="px-6 py-4 pl-40 border-t border-border hover:bg-muted/30 transition-colors"
                                          >
                                            <div className="flex items-start justify-between gap-6">
                                              <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2 mb-2">
                                                  <h6 className="text-sm font-medium">{task.name}</h6>
                                                  <span
                                                    className={cn(
                                                      "px-2 py-0.5 rounded text-xs font-medium",
                                                      getStatusBadgeColor(task.status)
                                                    )}
                                                  >
                                                    {task.status}
                                                  </span>
                                                </div>
                                                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                                  <div className="flex items-center gap-1">
                                                    <Calendar className="w-3 h-3" />
                                                    Due: {new Date(task.dueDate).toLocaleDateString()}
                                                  </div>
                                                </div>
                                              </div>
                                              <div className="flex items-center gap-4">
                                                <div className="w-48 space-y-2">
                                                  <div className="flex items-center justify-between text-sm">
                                                    <span className="text-muted-foreground">Progress</span>
                                                    <span className="font-medium flex items-center gap-1">
                                                      {currentProgress}%
                                                      {isComplete && <Check className="w-4 h-4 text-[#22c55e]" />}
                                                    </span>
                                                  </div>
                                                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                                    <div
                                                      className="h-full transition-all duration-500"
                                                      style={{
                                                        width: `${Math.min(currentProgress, 100)}%`,
                                                        backgroundColor: getProgressColor(currentProgress),
                                                      }}
                                                    />
                                                  </div>
                                                </div>
                                                <input
                                                  type="number"
                                                  min="0"
                                                  max="100"
                                                  value={currentProgress}
                                                  onChange={(e) => updateTaskProgress(task.id, Number(e.target.value))}
                                                  className="w-16 px-2 py-1 text-sm border border-border rounded bg-white focus:outline-none focus:ring-2 focus:ring-ring"
                                                />
                                              </div>
                                            </div>
                                          </div>
                                        );
                                      })}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
