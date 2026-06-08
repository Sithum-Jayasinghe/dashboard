import { SeniorManager, Task } from "./mockData";
import { staticExcelData } from "./staticData";

let cachedData: SeniorManager[] | null = null;

export async function loadExcelData(): Promise<SeniorManager[]> {
  if (cachedData) {
    return cachedData;
  }

  try {
    // Use static data directly from the Excel file
    cachedData = staticExcelData as SeniorManager[];
    return cachedData;
  } catch (error) {
    console.error('Error loading Excel data:', error);
    // Return empty array on error
    return [];
  }
}

export async function getSeniorManagerById(id: string): Promise<SeniorManager | undefined> {
  const data = await loadExcelData();
  return data.find((sm) => sm.id === id);
}

export async function getAllManagers(seniorManagerId?: string) {
  const data = await loadExcelData();
  if (seniorManagerId) {
    const sm = data.find((s) => s.id === seniorManagerId);
    return sm ? sm.departments.flatMap((dept) => dept.managers) : [];
  }
  return data.flatMap((sm) => sm.departments.flatMap((dept) => dept.managers));
}

export async function getAllTasks(seniorManagerId?: string): Promise<Task[]> {
  const data = await loadExcelData();
  if (seniorManagerId) {
    const managers = await getAllManagers(seniorManagerId);
    return managers.flatMap((manager) =>
      manager.systems.flatMap((system) => system.tasks)
    );
  }
  return data.flatMap((sm) =>
    sm.departments.flatMap((dept) =>
      dept.managers.flatMap((manager) =>
        manager.systems.flatMap((system) => system.tasks)
      )
    )
  );
}

export async function getAllSeniorManagers(): Promise<SeniorManager[]> {
  return loadExcelData();
}
