export type TaskStatus = "Run" | "Improve" | "Transform";

export interface Task {
  id: string;
  name: string;
  status: TaskStatus;
  progress: number;
  dueDate: string;
}

export interface System {
  id: string;
  name: string;
  tasks: Task[];
}

export interface Manager {
  id: string;
  name: string;
  role: string;
  systems: System[];
}

export interface Department {
  id: string;
  name: string;
  managers: Manager[];
}

export interface SeniorManager {
  id: string;
  name: string;
  title: string;
  departments: Department[];
}

export const mockSeniorManagers: SeniorManager[] = [
  {
    id: "sm1",
    name: "John Anderson",
    title: "GM - IT Division",
    departments: [
      {
        id: "dept1",
        name: "IT Systems",
        managers: [
          {
            id: "m1",
            name: "Sarah Johnson",
            role: "Manager - Infrastructure",
            systems: [
              {
                id: "sys1",
                name: "Server Management",
                tasks: [
                  {
                    id: "t1",
                    name: "Deploy new server infrastructure",
                    status: "Run",
                    progress: 100,
                    dueDate: "2026-03-15",
                  },
                  {
                    id: "t2",
                    name: "Optimize server performance",
                    status: "Improve",
                    progress: 75,
                    dueDate: "2026-04-20",
                  },
                  {
                    id: "t3",
                    name: "Implement containerization strategy",
                    status: "Transform",
                    progress: 45,
                    dueDate: "2026-06-30",
                  },
                ],
              },
              {
                id: "sys2",
                name: "Network Operations",
                tasks: [
                  {
                    id: "t4",
                    name: "Monitor network uptime",
                    status: "Run",
                    progress: 95,
                    dueDate: "2026-03-01",
                  },
                  {
                    id: "t5",
                    name: "Enhance network security protocols",
                    status: "Improve",
                    progress: 60,
                    dueDate: "2026-05-15",
                  },
                ],
              },
            ],
          },
          {
            id: "m2",
            name: "Michael Chen",
            role: "Manager - Database Systems",
            systems: [
              {
                id: "sys3",
                name: "Database Administration",
                tasks: [
                  {
                    id: "t6",
                    name: "Maintain database backups",
                    status: "Run",
                    progress: 100,
                    dueDate: "2026-02-28",
                  },
                  {
                    id: "t7",
                    name: "Optimize query performance",
                    status: "Improve",
                    progress: 70,
                    dueDate: "2026-04-10",
                  },
                  {
                    id: "t8",
                    name: "Migrate to cloud database",
                    status: "Transform",
                    progress: 35,
                    dueDate: "2026-08-15",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "dept2",
        name: "IT Business Systems",
        managers: [
          {
            id: "m3",
            name: "Emily Rodriguez",
            role: "Manager - ERP Systems",
            systems: [
              {
                id: "sys4",
                name: "Financial Systems",
                tasks: [
                  {
                    id: "t9",
                    name: "Run monthly financial reports",
                    status: "Run",
                    progress: 100,
                    dueDate: "2026-01-30",
                  },
                  {
                    id: "t10",
                    name: "Improve reporting accuracy",
                    status: "Improve",
                    progress: 80,
                    dueDate: "2026-03-25",
                  },
                ],
              },
              {
                id: "sys5",
                name: "Customer Affairs Systems",
                tasks: [
                  {
                    id: "t11",
                    name: "Maintain customer portal",
                    status: "Run",
                    progress: 90,
                    dueDate: "2026-02-15",
                  },
                  {
                    id: "t12",
                    name: "Redesign customer experience",
                    status: "Transform",
                    progress: 40,
                    dueDate: "2026-07-20",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "sm2",
    name: "Patricia Williams",
    title: "DPGM - IT Operations",
    departments: [
      {
        id: "dept3",
        name: "IT Operations & Service Management",
        managers: [
          {
            id: "m4",
            name: "David Kim",
            role: "Manager - Service Desk",
            systems: [
              {
                id: "sys6",
                name: "Helpdesk Operations",
                tasks: [
                  {
                    id: "t13",
                    name: "Process support tickets",
                    status: "Run",
                    progress: 88,
                    dueDate: "2026-03-05",
                  },
                  {
                    id: "t14",
                    name: "Improve ticket resolution time",
                    status: "Improve",
                    progress: 65,
                    dueDate: "2026-04-30",
                  },
                  {
                    id: "t15",
                    name: "Implement AI-powered support",
                    status: "Transform",
                    progress: 25,
                    dueDate: "2026-09-10",
                  },
                ],
              },
            ],
          },
          {
            id: "m5",
            name: "Lisa Thompson",
            role: "Manager - WAN/PAN Routing",
            systems: [
              {
                id: "sys7",
                name: "Network Operations Center",
                tasks: [
                  {
                    id: "t16",
                    name: "Monitor network traffic",
                    status: "Run",
                    progress: 92,
                    dueDate: "2026-02-20",
                  },
                  {
                    id: "t17",
                    name: "Optimize routing protocols",
                    status: "Improve",
                    progress: 55,
                    dueDate: "2026-05-10",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "dept4",
        name: "IT Business Systems (CCMS & CABS)",
        managers: [
          {
            id: "m6",
            name: "Robert Martinez",
            role: "Manager - Flight Operations IT",
            systems: [
              {
                id: "sys8",
                name: "AMOS Competency Center",
                tasks: [
                  {
                    id: "t18",
                    name: "Maintain AMOS system",
                    status: "Run",
                    progress: 95,
                    dueDate: "2026-03-12",
                  },
                  {
                    id: "t19",
                    name: "Enhance system integration",
                    status: "Improve",
                    progress: 68,
                    dueDate: "2026-04-25",
                  },
                  {
                    id: "t20",
                    name: "Digital transformation initiative",
                    status: "Transform",
                    progress: 30,
                    dueDate: "2026-08-30",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "sm3",
    name: "James Foster",
    title: "DPGM - IT Infrastructure",
    departments: [
      {
        id: "dept5",
        name: "IT Infrastructure & Data Governance",
        managers: [
          {
            id: "m7",
            name: "Amanda Parker",
            role: "Manager - Business Development",
            systems: [
              {
                id: "sys9",
                name: "Service & Data Governance",
                tasks: [
                  {
                    id: "t21",
                    name: "Enforce data policies",
                    status: "Run",
                    progress: 85,
                    dueDate: "2026-03-08",
                  },
                  {
                    id: "t22",
                    name: "Improve data quality",
                    status: "Improve",
                    progress: 72,
                    dueDate: "2026-05-05",
                  },
                ],
              },
            ],
          },
          {
            id: "m8",
            name: "Christopher Lee",
            role: "Manager - Corporate Quality IT",
            systems: [
              {
                id: "sys10",
                name: "Quality Assurance Systems",
                tasks: [
                  {
                    id: "t23",
                    name: "Run automated testing",
                    status: "Run",
                    progress: 100,
                    dueDate: "2026-02-18",
                  },
                  {
                    id: "t24",
                    name: "Transform QA processes",
                    status: "Transform",
                    progress: 50,
                    dueDate: "2026-07-15",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

export function getSeniorManagerById(id: string) {
  return mockSeniorManagers.find((sm) => sm.id === id);
}

export function getAllManagers(seniorManagerId?: string) {
  if (seniorManagerId) {
    const sm = getSeniorManagerById(seniorManagerId);
    return sm ? sm.departments.flatMap((dept) => dept.managers) : [];
  }
  return mockSeniorManagers.flatMap((sm) =>
    sm.departments.flatMap((dept) => dept.managers)
  );
}

export function getAllTasks(seniorManagerId?: string) {
  if (seniorManagerId) {
    const managers = getAllManagers(seniorManagerId);
    return managers.flatMap((manager) =>
      manager.systems.flatMap((system) => system.tasks)
    );
  }
  return mockSeniorManagers.flatMap((sm) =>
    sm.departments.flatMap((dept) =>
      dept.managers.flatMap((manager) =>
        manager.systems.flatMap((system) => system.tasks)
      )
    )
  );
}

export function getTasksByStatus(status: TaskStatus, seniorManagerId?: string) {
  return getAllTasks(seniorManagerId).filter((task) => task.status === status);
}
