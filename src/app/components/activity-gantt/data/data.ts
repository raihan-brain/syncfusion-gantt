export let GanttData: Object[] = [
  {
    id: 'dbc69b0a-8aff-4639-9273-ebb8ffe539ab',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    taskId: 12,
    name: 'Well engineering - Stimulation/Intervention',
    description: '',
    startDate: '2025-07-18T02:00:00.000Z',
    endDate: '2025-08-16T11:00:00.000Z',
    duration: 30,
    progress: 0,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
          actual: 0,
        },
        accountable: {
          planned: 0,
          actual: 0,
        },
        consulted: {
          planned: 0,
          actual: 0,
        },
        informed: {
          planned: 0,
          actual: 0,
        },
        quality: {
          planned: 0,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:00.0687076Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:04.878373Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"51000ff9-0000-0d00-0000-6821fc500000"',
    order: 0,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    parentId: null,
    milestone: false,
  },
  {
    id: '8a0d0485-9095-4b0c-989f-795fe08d34d3',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 12,
    taskId: 101,
    name: 'Stimulation design (if applicable)',
    description: '',
    startDate: '2025-07-18T02:00:00.000Z',
    endDate: '2025-08-04T11:00:00.000Z',
    duration: 18,
    progress: 0,
    parentId: 12,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '3e405b6b-ddb9-4bc9-aa11-7264be76e029',
          name: 'Stimulation Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:00.2882309Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:00.2882309Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510041f7-0000-0d00-0000-6821fc240000"',
    order: 1,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '3e405b6b-ddb9-4bc9-aa11-7264be76e029',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '17602e4a-9663-4e4a-91ee-0c3739faca59',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 101,
    taskId: 102,
    name: 'Coil and WL reach simulations',
    description: '',
    startDate: '2025-07-22T02:00:00.000Z',
    endDate: '2025-08-10T11:00:00.000Z',
    duration: 20,
    progress: 0,
    parentId: 12,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '3e405b6b-ddb9-4bc9-aa11-7264be76e029',
          name: 'Stimulation Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:00.8325923Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:00.8325923Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510042f7-0000-0d00-0000-6821fc240000"',
    order: 2,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '3e405b6b-ddb9-4bc9-aa11-7264be76e029',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '16d3bcb4-2cbf-45f2-9dd7-52d4fafced45',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 102,
    taskId: 203,
    name: 'Intervention designs and check (if applicable)',
    description: '',
    startDate: '2025-07-26T02:00:00.000Z',
    endDate: '2025-08-16T11:00:00.000Z',
    duration: 22,
    progress: 0,
    parentId: 12,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '3e405b6b-ddb9-4bc9-aa11-7264be76e029',
          name: 'Stimulation Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:01.1134905Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:01.1134905Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510043f7-0000-0d00-0000-6821fc240000"',
    order: 3,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '3e405b6b-ddb9-4bc9-aa11-7264be76e029',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'a4ad7bc7-7e94-4af4-b661-d2b49270fae6',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 12,
    taskId: 7,
    name: 'Risk management',
    description: '',
    startDate: '2025-04-26T02:00:00.000Z',
    endDate: '2025-04-26T11:00:00.000Z',
    duration: 1,
    progress: 40,
    hasChildren: false,
    status: 'InProgress',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
          actual: 0,
        },
        accountable: {
          planned: 0,
          actual: 0,
        },
        consulted: {
          planned: 0,
          actual: 0,
        },
        informed: {
          planned: 0,
          actual: 0,
        },
        quality: {
          planned: 0,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:50.5920711Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:27:57.9486231Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"51000ef7-0000-0d00-0000-6821fc230000"',
    order: 4,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    parentId: null,
  },
  {
    id: '287f461e-0eef-4d97-b0d1-a3691fd864e6',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 7,
    taskId: 1,
    name: 'DG3 to WG1 Individual well improvement phase',
    description: '',
    startDate: '2025-04-23T02:00:00.000Z',
    endDate: '2025-12-04T11:00:00.000Z',
    duration: 226,
    progress: 0,
    hasChildren: true,
    status: 'InProgress',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 79,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 15.8,
          actual: 0,
        },
        accountable: {
          planned: 15.8,
          actual: 0,
        },
        consulted: {
          planned: 15.8,
          actual: 0,
        },
        informed: {
          planned: 15.8,
          actual: 0,
        },
        quality: {
          planned: 15.8,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:48.6245775Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T19:36:54.2493248Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"520039fc-0000-0d00-0000-68224dd60000"',
    order: 5,
    plannedWorkload: 79,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    parentId: null,
    milestone: false,
  },
  {
    id: '611223ec-444e-40ce-af50-23d10dcc8123',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 1,
    taskId: 5,
    name: 'Establish D&W team and routines for project phase',
    description: '',
    startDate: '2025-04-24T02:00:00.000Z',
    endDate: '2025-05-08T11:00:00.000Z',
    duration: 15,
    progress: 50,
    parentId: 1,
    hasChildren: true,
    status: 'InProgress',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
          actual: 0,
        },
        accountable: {
          planned: 0,
          actual: 0,
        },
        consulted: {
          planned: 0,
          actual: 0,
        },
        informed: {
          planned: 0,
          actual: 0,
        },
        quality: {
          planned: 0,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:49.0615074Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:54.9867373Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"5100f5f9-0000-0d00-0000-6821fc820000"',
    order: 6,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: 'e13a714a-59b6-488a-878e-16bbb82b9fc9',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 5,
    taskId: 66,
    name: 'Trajectory in Compass&Petrel',
    description: '',
    startDate: '2025-05-07T02:00:00.000Z',
    endDate: '2025-05-08T11:00:00.000Z',
    duration: 2,
    progress: 80,
    parentId: 5,
    hasChildren: false,
    status: 'InProgress',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '784585f7-80ff-42e9-a5cf-73655b6d4cd8',
          name: 'ExpRes Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:51.8186497Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-07T08:40:56.0398165Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"510016f7-0000-0d00-0000-6821fc230000"',
    order: 7,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '784585f7-80ff-42e9-a5cf-73655b6d4cd8',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'bb9f9530-c70c-415b-b2df-511817f21eb1',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 66,
    taskId: 58,
    name: 'Establish Team',
    description: '',
    startDate: '2025-04-24T02:00:00.000Z',
    endDate: '2025-04-24T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 5,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:49.4598902Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-06T08:15:31.3651904Z',
    lastModifiedBy: {
      id: 'user|c1c284b6-c28a-4819-b754-134bc2ef2552',
      name: 'raihanYop za',
    },
    _etag: '"51000af7-0000-0d00-0000-6821fc230000"',
    order: 8,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '5aa35b5e-e56d-462f-bc12-24957af7ff95',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 58,
    taskId: 59,
    name: 'Hold kick off session',
    description: '',
    startDate: '2025-04-24T02:00:00.000Z',
    endDate: '2025-04-24T11:00:00.000Z',
    duration: 1,
    progress: 40,
    parentId: 5,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
          actual: 0,
        },
        accountable: {
          planned: 0,
          actual: 0,
        },
        consulted: {
          planned: 0,
          actual: 0,
        },
        informed: {
          planned: 0,
          actual: 0,
        },
        quality: {
          planned: 0,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:49.9149078Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:19.2263464Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"51005df9-0000-0d00-0000-6821fc5f0000"',
    order: 9,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: false,
    milestone: false,
  },
  {
    id: '7424870b-700a-4210-b97e-eab5432cb513',
    metadata: {
      format: {
        version: '2.0',
      },
    },
    previousTaskId: 59,
    taskId: 310,
    name: 'New activity 1',
    description: '',
    startDate: '2025-04-24T02:00:00.000Z',
    endDate: '2025-04-24T11:00:00.000Z',
    duration: 1,
    progress: 40,
    parentId: 59,
    hasChildren: false,
    status: 'InProgress',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      raci: {},
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    created: '2025-04-29T13:53:53.4548237Z',
    createdBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    lastModified: '2025-05-05T12:13:17.7285547Z',
    lastModifiedBy: {
      id: 'user|c1c284b6-c28a-4819-b754-134bc2ef2552',
      name: 'raihanYop za',
    },
    _etag: '"510056f8-0000-0d00-0000-6821fc290000"',
    order: 10,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: true,
  },
  {
    id: '7b3cdac7-2d70-49e1-97c3-84fdf741678d',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 5,
    taskId: 63,
    name: 'Review Well Spesific Risks with Team',
    description: '',
    startDate: '2025-04-26T02:00:00.000Z',
    endDate: '2025-11-08T02:00:00.000Z',
    duration: 196,
    progress: 20,
    parentId: 1,
    hasChildren: true,
    status: 'InProgress',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
          actual: 0,
        },
        accountable: {
          planned: 0,
          actual: 0,
        },
        consulted: {
          planned: 0,
          actual: 0,
        },
        informed: {
          planned: 0,
          actual: 0,
        },
        quality: {
          planned: 0,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:51.0611006Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:55.0101701Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"5100f7f9-0000-0d00-0000-6821fc830000"',
    order: 11,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: false,
    milestone: false,
  },
  {
    id: '95d3f79a-b25b-4752-957b-061a20d9fae9',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 63,
    taskId: 8,
    name: 'CWP session and Trajectory',
    description: '',
    startDate: '2025-04-26T02:00:00.000Z',
    endDate: '2025-11-08T02:00:00.000Z',
    duration: 196,
    progress: 20,
    parentId: 63,
    hasChildren: true,
    status: 'InProgress',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
          actual: 0,
        },
        accountable: {
          planned: 0,
          actual: 0,
        },
        consulted: {
          planned: 0,
          actual: 0,
        },
        informed: {
          planned: 0,
          actual: 0,
        },
        quality: {
          planned: 0,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:51.3474032Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:20.0942649Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"510065f9-0000-0d00-0000-6821fc600000"',
    order: 12,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: 'adc788be-4eaa-4a8b-b5a5-62b1b565b979',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 8,
    taskId: 64,
    name: 'Preparation work prior CWP session',
    description: '',
    startDate: '2025-04-26T02:00:00.000Z',
    endDate: '2025-05-01T11:00:00.000Z',
    duration: 6,
    progress: 0,
    parentId: 8,
    hasChildren: false,
    status: 'InProgress',
    type: 'Meeting',
    mandatory: false,
    raci: {
      accountable: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
      responsible: [
        {
          id: '3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
          name: 'Ops Geologist',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:51.5029403Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:51:39.0928422Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"510013f7-0000-0d00-0000-6821fc230000"',
    order: 13,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs:
      '3274ba86-3b42-4d6c-839d-3291ab9ab7b6,03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'RA',
    isExpand: true,
  },
  {
    id: 'ae048491-ec25-404c-9022-20caeb23850f',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 64,
    taskId: 61,
    name: 'Update Risk Register',
    description: '',
    startDate: '2025-05-09T08:00:00.000Z',
    endDate: '2025-05-10T08:00:00.000Z',
    duration: 1,
    progress: 20,
    parentId: 8,
    hasChildren: true,
    status: 'InProgress',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
          actual: 0,
        },
        accountable: {
          planned: 0,
          actual: 0,
        },
        consulted: {
          planned: 0,
          actual: 0,
        },
        informed: {
          planned: 0,
          actual: 0,
        },
        quality: {
          planned: 0,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:50.7464382Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:48:29.9669885Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"51006ef8-0000-0d00-0000-6821fc2d0000"',
    order: 14,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: false,
    milestone: false,
  },
  {
    id: 'd8d1ada4-5bfe-405a-bde8-63eaed412d76',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 61,
    taskId: 67,
    name: 'Anticollision Work',
    description: '',
    startDate: '2025-05-09T08:00:00.000Z',
    endDate: '2025-05-10T08:00:00.000Z',
    duration: 1,
    progress: 20,
    parentId: 61,
    hasChildren: false,
    status: 'InProgress',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:52.0089306Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-07T06:25:52.3795584Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"510017f7-0000-0d00-0000-6821fc230000"',
    order: 15,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '722b7201-3405-491d-aa74-d0c6e35b07a1',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 61,
    taskId: 65,
    name: 'CWP session',
    description:
      '<p><span style=" font-style: normal; font-weight: 400;">​</span><span style=" font-style: normal; font-weight: 400;">CWP sessions shall be the default approach to covisualise and test trajectory optimisation options</span><span style=" font-style: normal; font-weight: 400;">​</span><br></p>',
    startDate: '2025-11-08T02:00:00.000Z',
    endDate: '2025-11-08T02:00:00.000Z',
    duration: 0,
    progress: 0,
    parentId: 8,
    hasChildren: false,
    status: 'Planned',
    type: 'Meeting',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '784585f7-80ff-42e9-a5cf-73655b6d4cd8',
          name: 'ExpRes Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:51.6635749Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-07T06:33:10.9993587Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"510015f7-0000-0d00-0000-6821fc230000"',
    order: 16,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '784585f7-80ff-42e9-a5cf-73655b6d4cd8',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '259874b7-8a3c-4961-8e69-3c5e6233c37b',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 65,
    taskId: 69,
    name: 'Relief wells',
    description: '',
    startDate: '2025-05-16T08:00:00.000Z',
    endDate: '2025-05-19T08:00:00.000Z',
    duration: 3,
    progress: 60,
    parentId: 8,
    hasChildren: false,
    status: 'InProgress',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:52.3684696Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-06T06:05:47.3128279Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"510019f7-0000-0d00-0000-6821fc230000"',
    order: 17,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '0bf73beb-e0dd-49bd-a741-8ce8075c6ea1',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 69,
    taskId: 70,
    name: 'Freeze Trajectory',
    description: '',
    startDate: '2025-05-20T06:00:00.000Z',
    endDate: '2025-05-20T06:00:00.000Z',
    duration: 0,
    progress: 60,
    parentId: 8,
    hasChildren: false,
    status: 'InProgress',
    type: 'Milestone',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:52.5373207Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-05T16:11:06.7479581Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"51001af7-0000-0d00-0000-6821fc230000"',
    order: 18,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '502fa830-3295-453c-8127-092e0ea6b27f',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 63,
    taskId: 6,
    name: 'Lessoned Learned',
    description: '',
    startDate: '2025-04-26T02:00:00.000Z',
    endDate: '2025-06-25T11:00:00.000Z',
    duration: 61,
    progress: 0,
    parentId: 1,
    hasChildren: true,
    status: 'InProgress',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
          actual: 0,
        },
        accountable: {
          planned: 0,
          actual: 0,
        },
        consulted: {
          planned: 0,
          actual: 0,
        },
        informed: {
          planned: 0,
          actual: 0,
        },
        quality: {
          planned: 0,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:50.0709207Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:48:27.3284827Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"510061f8-0000-0d00-0000-6821fc2b0000"',
    order: 19,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: 'd09fcd79-46fb-418c-9763-03a2a87f631a',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 6,
    taskId: 60,
    name: 'Lessons learned database and gather relevant experiences',
    description: '',
    startDate: '2025-04-26T02:00:00.000Z',
    endDate: '2025-06-25T11:00:00.000Z',
    duration: 61,
    progress: 0,
    parentId: 6,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
          actual: 0,
        },
        accountable: {
          planned: 0,
          actual: 0,
        },
        consulted: {
          planned: 0,
          actual: 0,
        },
        informed: {
          planned: 0,
          actual: 0,
        },
        quality: {
          planned: 0,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:50.2301966Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-05T12:12:05.8660008Z',
    lastModifiedBy: {
      id: 'user|c1c284b6-c28a-4819-b754-134bc2ef2552',
      name: 'raihanYop za',
    },
    _etag: '"51000df7-0000-0d00-0000-6821fc230000"',
    order: 20,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'aa50312d-06d5-48a5-aaf2-3d6d787d2b57',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 6,
    taskId: 9,
    name: 'Well engineering (Ops Geologist)',
    description: '',
    startDate: '2025-05-09T02:00:00.000Z',
    endDate: '2025-07-11T11:00:00.000Z',
    duration: 64,
    progress: 0,
    parentId: 1,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
          actual: 0,
        },
        accountable: {
          planned: 0,
          actual: 0,
        },
        consulted: {
          planned: 0,
          actual: 0,
        },
        informed: {
          planned: 0,
          actual: 0,
        },
        quality: {
          planned: 0,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:52.7469483Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:50:01.2727983Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"510014fa-0000-0d00-0000-6821fc890000"',
    order: 21,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: 'b0e1f866-d2c4-4d05-ae7c-93e3599629c1',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 9,
    taskId: 71,
    name: 'Finalize Pore and fracture gradient (PPFG) curves in Reservoir',
    description: '',
    startDate: '2025-05-09T02:00:00.000Z',
    endDate: '2025-06-18T11:00:00.000Z',
    duration: 41,
    progress: 0,
    parentId: 9,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
          name: 'Ops Geologist',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:52.9033212Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:52.9033212Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51001cf7-0000-0d00-0000-6821fc230000"',
    order: 22,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '8d9693bd-b906-4304-934c-40969c465ec5',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 71,
    taskId: 72,
    name: 'Finalize Pore and fracture gradient (PPFG) curves in Overburden',
    description: '',
    startDate: '2025-05-09T02:00:00.000Z',
    endDate: '2025-06-18T11:00:00.000Z',
    duration: 41,
    progress: 0,
    parentId: 9,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
          name: 'Ops Geologist',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:53.0609029Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:53.0609029Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51001df7-0000-0d00-0000-6821fc230000"',
    order: 23,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'eb21ed1d-7e37-4904-bfca-b4f4f9a998d1',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 72,
    taskId: 73,
    name: 'Formation Tops',
    description: '',
    startDate: '2025-06-15T02:00:00.000Z',
    endDate: '2025-06-23T11:00:00.000Z',
    duration: 9,
    progress: 0,
    parentId: 9,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
          name: 'Ops Geologist',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:53.2181931Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:53.2181931Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51001ef7-0000-0d00-0000-6821fc230000"',
    order: 24,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '33d5a667-5d33-461c-aaba-6cae4a26cfd4',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 73,
    taskId: 74,
    name: 'Sources of inflow (SOI) definition (Classified/declassified)',
    description: '',
    startDate: '2025-06-23T02:00:00.000Z',
    endDate: '2025-06-27T11:00:00.000Z',
    duration: 5,
    progress: 0,
    parentId: 9,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
          name: 'Ops Geologist',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:53.3727568Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:53.3727568Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51001ff7-0000-0d00-0000-6821fc230000"',
    order: 25,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '0ab87ca6-da8f-4adf-8809-1cccc7ccfa0f',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 74,
    taskId: 75,
    name: 'Critical Seal Depth',
    description: '',
    startDate: '2025-06-26T02:00:00.000Z',
    endDate: '2025-07-01T11:00:00.000Z',
    duration: 6,
    progress: 0,
    parentId: 9,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
          name: 'Ops Geologist',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:53.527157Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:53.527157Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510020f7-0000-0d00-0000-6821fc230000"',
    order: 26,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'cfce38d7-b649-4c72-8906-75c80f65ede8',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 75,
    taskId: 76,
    name: 'Perform Offset Well Analysis',
    description: '',
    startDate: '2025-06-28T02:00:00.000Z',
    endDate: '2025-07-05T11:00:00.000Z',
    duration: 8,
    progress: 0,
    parentId: 9,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
          name: 'Ops Geologist',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:53.6830775Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:53.6830775Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510021f7-0000-0d00-0000-6821fc230000"',
    order: 27,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '11b2b097-df05-4b9c-a3d8-89ac79cf3e89',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 76,
    taskId: 77,
    name: 'Detailed data acquisition plan',
    description: '',
    startDate: '2025-07-02T02:00:00.000Z',
    endDate: '2025-07-11T11:00:00.000Z',
    duration: 10,
    progress: 0,
    parentId: 9,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '816a5caf-0148-4ac6-8cac-f880a33097e1',
          name: 'Petrophysicist',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:53.8404408Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-06T07:47:43.2928664Z',
    lastModifiedBy: {
      id: 'user|c1c284b6-c28a-4819-b754-134bc2ef2552',
      name: 'raihanYop za',
    },
    _etag: '"510022f7-0000-0d00-0000-6821fc230000"',
    order: 28,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '816a5caf-0148-4ac6-8cac-f880a33097e1',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '494ac68e-0eeb-4fe0-844b-4317e4e79555',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 9,
    taskId: 10,
    name: 'Well engineering - Drilling',
    description: '',
    startDate: '2025-06-23T02:00:00.000Z',
    endDate: '2025-08-22T11:00:00.000Z',
    duration: 61,
    progress: 0,
    parentId: 1,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
          actual: 0,
        },
        accountable: {
          planned: 0,
          actual: 0,
        },
        consulted: {
          planned: 0,
          actual: 0,
        },
        informed: {
          planned: 0,
          actual: 0,
        },
        quality: {
          planned: 0,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:53.9952251Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:50:36.9802761Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"51009dfa-0000-0d00-0000-6821fcac0000"',
    order: 29,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '11fa06c7-ce0a-470d-8519-bc1830332764',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 10,
    taskId: 78,
    name: 'Casing Shoe Criterias',
    description: '',
    startDate: '2025-06-23T02:00:00.000Z',
    endDate: '2025-06-27T11:00:00.000Z',
    duration: 5,
    progress: 0,
    parentId: 10,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:54.1497929Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:54.1497929Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510024f7-0000-0d00-0000-6821fc230000"',
    order: 30,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'e8ca959c-2288-42f2-a815-2f4d32efdcdb',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 78,
    taskId: 79,
    name: 'TD Criteria',
    description: '',
    startDate: '2025-06-26T02:00:00.000Z',
    endDate: '2025-07-01T11:00:00.000Z',
    duration: 6,
    progress: 0,
    parentId: 10,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
      consulted: [
        {
          id: '3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
          name: 'Ops Geologist',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:54.3048049Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:54.3048049Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510025f7-0000-0d00-0000-6821fc230000"',
    order: 31,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs:
      '03fc1875-ed4e-4d19-9a18-d059c5ae4a82,3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
    raciValue: 'RC',
    isExpand: true,
  },
  {
    id: 'bb0c2d2b-e644-405e-8cab-6acdd5592950',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 79,
    taskId: 80,
    name: 'Well Schematic',
    description: '',
    startDate: '2025-07-02T02:00:00.000Z',
    endDate: '2025-07-11T11:00:00.000Z',
    duration: 10,
    progress: 0,
    parentId: 10,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:54.4611049Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:54.4611049Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510026f7-0000-0d00-0000-6821fc230000"',
    order: 32,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '532e01ec-251a-4d26-85d0-204caf7265e1',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 80,
    taskId: 81,
    name: 'DWP (Digital Well Program)',
    description: '',
    startDate: '2025-07-06T02:00:00.000Z',
    endDate: '2025-07-17T11:00:00.000Z',
    duration: 12,
    progress: 0,
    parentId: 10,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
      consulted: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
        {
          id: '3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
          name: 'Ops Geologist',
          type: 'Role',
        },
        {
          id: '6c5c845c-dfda-458a-be4d-b0e6fddd2646',
          name: 'Wellhead Engineer',
          type: 'Role',
        },
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:54.6213789Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:54.6213789Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510027f7-0000-0d00-0000-6821fc230000"',
    order: 33,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs:
      '70b75098-2471-4e0c-b0ac-850bc90a8a1f,03fc1875-ed4e-4d19-9a18-d059c5ae4a82,03fc1875-ed4e-4d19-9a18-d059c5ae4a82,3274ba86-3b42-4d6c-839d-3291ab9ab7b6,6c5c845c-dfda-458a-be4d-b0e6fddd2646,2a241714-efc2-444a-9c38-3ba9ee65ecbc',
    raciValue: 'RC',
    isExpand: true,
  },
  {
    id: '306cef5a-9db5-4490-8eed-2f1ff57aa625',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 81,
    taskId: 82,
    name: 'Confirm Well Design limitations, casing wear and hanger loads from DG3 Well Design within planned design of current well',
    description: '',
    startDate: '2025-07-10T02:00:00.000Z',
    endDate: '2025-07-23T11:00:00.000Z',
    duration: 14,
    progress: 0,
    parentId: 10,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
      consulted: [
        {
          id: '6c5c845c-dfda-458a-be4d-b0e6fddd2646',
          name: 'Wellhead Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:54.7754544Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:54.7754544Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510028f7-0000-0d00-0000-6821fc230000"',
    order: 34,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs:
      '03fc1875-ed4e-4d19-9a18-d059c5ae4a82,6c5c845c-dfda-458a-be4d-b0e6fddd2646',
    raciValue: 'RC',
    isExpand: true,
  },
  {
    id: '46aaace0-c4a1-4fdf-b9ce-8a86bc4b3d95',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 82,
    taskId: 83,
    name: 'Develop the fluid strategy with planned mud weight for all section',
    description: '',
    startDate: '2025-06-28T02:00:00.000Z',
    endDate: '2025-07-05T11:00:00.000Z',
    duration: 8,
    progress: 0,
    parentId: 10,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:55.1014131Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:55.1014131Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510029f7-0000-0d00-0000-6821fc240000"',
    order: 35,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '5635ab4c-fe4e-4eae-ad78-4a6eca38b78f',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 83,
    taskId: 84,
    name: 'Develop a LCM strategy for drilling overburden and reservoir',
    description: '',
    startDate: '2025-07-02T02:00:00.000Z',
    endDate: '2025-07-11T11:00:00.000Z',
    duration: 10,
    progress: 0,
    parentId: 10,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      accountable: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
      responsible: [
        {
          id: 'c287da03-e343-41c7-a570-0f8372ea2a60',
          name: 'Fluids contractor',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:55.3131123Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:55.3131123Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51002af7-0000-0d00-0000-6821fc240000"',
    order: 36,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs:
      'c287da03-e343-41c7-a570-0f8372ea2a60,03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'RA',
    isExpand: true,
  },
  {
    id: 'ad8b93ee-9c82-4625-bfee-d03734346fe9',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 84,
    taskId: 85,
    name: 'Develop an overall mud programme',
    description: '',
    startDate: '2025-07-02T02:00:00.000Z',
    endDate: '2025-07-11T11:00:00.000Z',
    duration: 10,
    progress: 0,
    parentId: 10,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      accountable: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
      responsible: [
        {
          id: 'c287da03-e343-41c7-a570-0f8372ea2a60',
          name: 'Fluids contractor',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:55.5769503Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:55.5769503Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51002bf7-0000-0d00-0000-6821fc240000"',
    order: 37,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs:
      'c287da03-e343-41c7-a570-0f8372ea2a60,03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'RA',
    isExpand: true,
  },
  {
    id: 'd29e20ef-709b-4507-8ff4-c6fa05be76b4',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 85,
    taskId: 86,
    name: 'Perform hydraulic simulations for all sections',
    description: '',
    startDate: '2025-07-02T02:00:00.000Z',
    endDate: '2025-07-11T11:00:00.000Z',
    duration: 10,
    progress: 0,
    parentId: 10,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      accountable: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
      responsible: [
        {
          id: 'c287da03-e343-41c7-a570-0f8372ea2a60',
          name: 'Fluids contractor',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:55.8263425Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:55.8263425Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51002cf7-0000-0d00-0000-6821fc240000"',
    order: 38,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs:
      'c287da03-e343-41c7-a570-0f8372ea2a60,03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'RA',
    isExpand: true,
  },
  {
    id: '5928bf62-37e5-4099-bf1a-9c0e232b7eda',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 86,
    taskId: 87,
    name: 'Develop cement strategy for all section',
    description: '',
    startDate: '2025-07-02T02:00:00.000Z',
    endDate: '2025-07-11T11:00:00.000Z',
    duration: 10,
    progress: 0,
    parentId: 10,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      accountable: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
      responsible: [
        {
          id: '75372a9d-e260-4426-bdf6-ce5d2cba9832',
          name: 'Cement Contractor',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:56.0691825Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:56.0691825Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51002df7-0000-0d00-0000-6821fc240000"',
    order: 39,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs:
      '75372a9d-e260-4426-bdf6-ce5d2cba9832,03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'RA',
    isExpand: true,
  },
  {
    id: '5f616dd8-86e3-4ab6-b5e4-067e57ed92e7',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 87,
    taskId: 88,
    name: 'Perform cement simulations for all sections',
    description: '',
    startDate: '2025-07-02T02:00:00.000Z',
    endDate: '2025-07-11T11:00:00.000Z',
    duration: 10,
    progress: 0,
    parentId: 10,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      accountable: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
      responsible: [
        {
          id: '75372a9d-e260-4426-bdf6-ce5d2cba9832',
          name: 'Cement Contractor',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:56.29891Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:56.29891Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51002ef7-0000-0d00-0000-6821fc240000"',
    order: 40,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs:
      '75372a9d-e260-4426-bdf6-ce5d2cba9832,03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'RA',
    isExpand: true,
  },
  {
    id: '4765265b-0db3-47c0-b123-42a09464e0be',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 88,
    taskId: 89,
    name: 'Recommend centralizer strategy for all sections and perform stand-off simulations',
    description: '',
    startDate: '2025-07-02T02:00:00.000Z',
    endDate: '2025-07-11T11:00:00.000Z',
    duration: 10,
    progress: 0,
    parentId: 10,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      accountable: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
      responsible: [
        {
          id: '75372a9d-e260-4426-bdf6-ce5d2cba9832',
          name: 'Cement Contractor',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:56.5057529Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:56.5057529Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51002ff7-0000-0d00-0000-6821fc240000"',
    order: 41,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs:
      '75372a9d-e260-4426-bdf6-ce5d2cba9832,03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'RA',
    isExpand: true,
  },
  {
    id: '359ec056-3629-48ba-80f1-861ac34f1d06',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 89,
    taskId: 90,
    name: 'Identify and order Casing/Cemeting  equipment',
    description: '',
    startDate: '2025-07-02T02:00:00.000Z',
    endDate: '2025-07-11T11:00:00.000Z',
    duration: 10,
    progress: 0,
    parentId: 10,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      accountable: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
      responsible: [
        {
          id: '75372a9d-e260-4426-bdf6-ce5d2cba9832',
          name: 'Cement Contractor',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:56.7574482Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:56.7574482Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510030f7-0000-0d00-0000-6821fc240000"',
    order: 42,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs:
      '75372a9d-e260-4426-bdf6-ce5d2cba9832,03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'RA',
    isExpand: true,
  },
  {
    id: 'd58bb64d-e679-48cf-bbbd-d8fc630a0acc',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 90,
    taskId: 91,
    name: 'Develop BHA strategy for all sections',
    description: '',
    startDate: '2025-07-02T02:00:00.000Z',
    endDate: '2025-07-11T11:00:00.000Z',
    duration: 10,
    progress: 0,
    parentId: 10,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      accountable: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
      responsible: [
        {
          id: '16942224-73cf-4aa3-b2f3-c851240cd7fe',
          name: 'Directional Driller contractor',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:57.0230358Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:57.0230358Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510031f7-0000-0d00-0000-6821fc240000"',
    order: 43,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs:
      '16942224-73cf-4aa3-b2f3-c851240cd7fe,03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'RA',
    isExpand: true,
  },
  {
    id: '4127d113-9e27-4bc8-a89a-0f2a0f9cc5ed',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 91,
    taskId: 92,
    name: 'Provide BHA Schematics for all sections',
    description: '',
    startDate: '2025-07-02T02:00:00.000Z',
    endDate: '2025-07-11T11:00:00.000Z',
    duration: 10,
    progress: 0,
    parentId: 10,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      accountable: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
      responsible: [
        {
          id: '16942224-73cf-4aa3-b2f3-c851240cd7fe',
          name: 'Directional Driller contractor',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:57.2850878Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:57.2850878Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510032f7-0000-0d00-0000-6821fc240000"',
    order: 44,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs:
      '16942224-73cf-4aa3-b2f3-c851240cd7fe,03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'RA',
    isExpand: true,
  },
  {
    id: 'f187973e-ba99-4944-8866-85755cd555ea',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 92,
    taskId: 93,
    name: 'Develop Bit recommendation and Onepage Bit program',
    description: '',
    startDate: '2025-07-02T02:00:00.000Z',
    endDate: '2025-07-11T11:00:00.000Z',
    duration: 10,
    progress: 0,
    parentId: 10,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      accountable: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
      responsible: [
        {
          id: 'a6673e0b-e155-4588-9053-a6ad9a0f5b5f',
          name: 'Drill Bit contractor',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:57.5546497Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:57.5546497Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510035f7-0000-0d00-0000-6821fc240000"',
    order: 45,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs:
      'a6673e0b-e155-4588-9053-a6ad9a0f5b5f,03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'RA',
    isExpand: true,
  },
  {
    id: 'da06e06f-93bd-4f1a-88be-91d5c044feab',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 93,
    taskId: 94,
    name: 'Perform Torque & Drag simulations for all sections',
    description: '',
    startDate: '2025-07-02T02:00:00.000Z',
    endDate: '2025-07-11T11:00:00.000Z',
    duration: 10,
    progress: 0,
    parentId: 10,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      accountable: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
      responsible: [
        {
          id: '16942224-73cf-4aa3-b2f3-c851240cd7fe',
          name: 'Directional Driller contractor',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:57.7132401Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:57.7132401Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510038f7-0000-0d00-0000-6821fc240000"',
    order: 46,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs:
      '16942224-73cf-4aa3-b2f3-c851240cd7fe,03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'RA',
    isExpand: true,
  },
  {
    id: 'a495203f-b8a5-4e8c-aaea-b8516157857e',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 94,
    taskId: 95,
    name: 'Perform kick tolerance',
    description: '',
    startDate: '2025-07-18T02:00:00.000Z',
    endDate: '2025-08-04T11:00:00.000Z',
    duration: 18,
    progress: 0,
    parentId: 10,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:57.8686461Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:57.8686461Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510039f7-0000-0d00-0000-6821fc240000"',
    order: 47,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '87cace95-b194-4bc5-9517-455cf8784e11',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 95,
    taskId: 96,
    name: 'Casing Handling and Running Strategy',
    description: '',
    startDate: '2025-07-22T02:00:00.000Z',
    endDate: '2025-08-10T11:00:00.000Z',
    duration: 20,
    progress: 0,
    parentId: 10,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:58.3190636Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:58.3190636Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51003af7-0000-0d00-0000-6821fc240000"',
    order: 48,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '5f472328-0206-44c4-98ec-f00d094c46f5',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 96,
    taskId: 97,
    name: 'Create Well Barrier Schematics for the each phase.',
    description: '',
    startDate: '2025-07-26T02:00:00.000Z',
    endDate: '2025-08-16T11:00:00.000Z',
    duration: 22,
    progress: 0,
    parentId: 10,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:58.5074352Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:58.5074352Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51003bf7-0000-0d00-0000-6821fc240000"',
    order: 49,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '0ab7e300-c655-4d2a-8d07-fb2dd68154ba',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 97,
    taskId: 98,
    name: 'Ensure plans for future P&A',
    description: '',
    startDate: '2025-07-30T02:00:00.000Z',
    endDate: '2025-08-22T11:00:00.000Z',
    duration: 24,
    progress: 0,
    parentId: 10,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:58.802633Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:58.802633Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51003cf7-0000-0d00-0000-6821fc240000"',
    order: 50,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '22a9395b-8dc3-49c4-86fc-2391254dd274',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 10,
    taskId: 11,
    name: 'Well engineering - Completion',
    description: '',
    startDate: '2025-07-22T02:00:00.000Z',
    endDate: '2025-08-16T11:00:00.000Z',
    duration: 26,
    progress: 0,
    parentId: 1,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
          actual: 0,
        },
        accountable: {
          planned: 0,
          actual: 0,
        },
        consulted: {
          planned: 0,
          actual: 0,
        },
        informed: {
          planned: 0,
          actual: 0,
        },
        quality: {
          planned: 0,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:59.0795631Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:02.3706712Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"5100fff8-0000-0d00-0000-6821fc4e0000"',
    order: 51,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: 'e708c2ef-4144-477c-8c49-e456c272d1c6',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 11,
    taskId: 99,
    name: 'Gas lift design (if applicable)',
    description: '',
    startDate: '2025-07-22T02:00:00.000Z',
    endDate: '2025-08-10T11:00:00.000Z',
    duration: 20,
    progress: 0,
    parentId: 11,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:59.4857816Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:59.4857816Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51003ef7-0000-0d00-0000-6821fc240000"',
    order: 52,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'b15885b6-b8f7-460c-9960-82d226edab9c',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 99,
    taskId: 100,
    name: 'Create Well Barrier Schematics for the production phase (Well Integrity Detailed Format)',
    description: '',
    startDate: '2025-07-26T02:00:00.000Z',
    endDate: '2025-08-16T11:00:00.000Z',
    duration: 22,
    progress: 0,
    parentId: 11,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:59.8443015Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:24:59.8443015Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51003ff7-0000-0d00-0000-6821fc240000"',
    order: 53,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'ebac1b85-7a16-4210-8e9e-7240f9774dec',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 11,
    taskId: 13,
    name: 'Well engineering - Wellhead',
    description: '',
    startDate: '2025-06-23T02:00:00.000Z',
    endDate: '2025-07-11T11:00:00.000Z',
    duration: 19,
    progress: 0,
    parentId: 1,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
          actual: 0,
        },
        accountable: {
          planned: 0,
          actual: 0,
        },
        consulted: {
          planned: 0,
          actual: 0,
        },
        informed: {
          planned: 0,
          actual: 0,
        },
        quality: {
          planned: 0,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:01.3185708Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:05.9497824Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"510018f9-0000-0d00-0000-6821fc510000"',
    order: 54,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: 'd3d5f86e-fafc-407e-a97e-91e0a1992fc4',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 13,
    taskId: 104,
    name: 'Perform Landing String space out for all strings',
    description: '',
    startDate: '2025-06-23T02:00:00.000Z',
    endDate: '2025-07-05T11:00:00.000Z',
    duration: 13,
    progress: 0,
    parentId: 13,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '6c5c845c-dfda-458a-be4d-b0e6fddd2646',
          name: 'Wellhead Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:01.5585982Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:01.5585982Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510045f7-0000-0d00-0000-6821fc240000"',
    order: 55,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '6c5c845c-dfda-458a-be4d-b0e6fddd2646',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '2b78caea-2d0e-41fe-a794-70a796ce9a88',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 104,
    taskId: 105,
    name: 'Check and Order and follow up on Equipment Manufacturing',
    description: '',
    startDate: '2025-06-26T02:00:00.000Z',
    endDate: '2025-07-11T11:00:00.000Z',
    duration: 16,
    progress: 0,
    parentId: 13,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '6c5c845c-dfda-458a-be4d-b0e6fddd2646',
          name: 'Wellhead Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:01.7753618Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:01.7753618Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510046f7-0000-0d00-0000-6821fc240000"',
    order: 56,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '6c5c845c-dfda-458a-be4d-b0e6fddd2646',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '599e28ab-2d50-473b-a01c-653b8923dee2',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 13,
    taskId: 62,
    name: "Check relevant deviations/MoC's",
    description: '',
    startDate: '2025-08-17T02:00:00.000Z',
    endDate: '2025-08-17T02:00:00.000Z',
    duration: 0,
    progress: 0,
    parentId: 1,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
          actual: 0,
        },
        accountable: {
          planned: 0,
          actual: 0,
        },
        consulted: {
          planned: 0,
          actual: 0,
        },
        informed: {
          planned: 0,
          actual: 0,
        },
        quality: {
          planned: 0,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:50.9032487Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:48:36.4692504Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"51008bf8-0000-0d00-0000-6821fc340000"',
    order: 57,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: false,
    milestone: true,
  },
  {
    id: '11540419-5ec8-4d3f-86e3-ef48e211cf88',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 62,
    taskId: 14,
    name: 'Request MoC if changes to Design Basis causes change in well and/or facility design',
    description: '',
    startDate: '2025-08-17T02:00:00.000Z',
    endDate: '2025-08-17T02:00:00.000Z',
    duration: 0,
    progress: 0,
    parentId: 62,
    hasChildren: false,
    status: 'Planned',
    type: 'Milestone',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:01.9668772Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T12:12:30.2762612Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"510047f7-0000-0d00-0000-6821fc240000"',
    order: 58,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '21919af4-8f67-4a1d-887f-7795165fd0a5',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 62,
    taskId: 15,
    name: 'Draft Drilling program',
    description: '',
    startDate: '2025-08-11T02:00:00.000Z',
    endDate: '2025-09-11T11:00:00.000Z',
    duration: 32,
    progress: 0,
    parentId: 1,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
          actual: 0,
        },
        accountable: {
          planned: 0,
          actual: 0,
        },
        consulted: {
          planned: 0,
          actual: 0,
        },
        informed: {
          planned: 0,
          actual: 0,
        },
        quality: {
          planned: 0,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:02.1607551Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:50:16.4723875Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"510054fa-0000-0d00-0000-6821fc980000"',
    order: 59,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '9a98bb35-c96d-45e6-a795-f9a294713607',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 15,
    taskId: 106,
    name: 'General chapter',
    description: '',
    startDate: '2025-08-11T02:00:00.000Z',
    endDate: '2025-08-24T11:00:00.000Z',
    duration: 14,
    progress: 0,
    parentId: 15,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:02.5465759Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:02.5465759Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510049f7-0000-0d00-0000-6821fc240000"',
    order: 60,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'c97d9009-66a2-4a13-b406-f1db4a777ff7',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 106,
    taskId: 107,
    name: 'HSEQ chapter',
    description: '',
    startDate: '2025-08-11T02:00:00.000Z',
    endDate: '2025-08-24T11:00:00.000Z',
    duration: 14,
    progress: 0,
    parentId: 15,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:02.7035796Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:02.7035796Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51004af7-0000-0d00-0000-6821fc240000"',
    order: 61,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'a2f133c5-7953-40b2-ac80-e1764f27f167',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 107,
    taskId: 108,
    name: 'Geology chapter',
    description: '',
    startDate: '2025-08-11T02:00:00.000Z',
    endDate: '2025-08-24T11:00:00.000Z',
    duration: 14,
    progress: 0,
    parentId: 15,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
          name: 'Ops Geologist',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:02.8657847Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:02.8657847Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51004bf7-0000-0d00-0000-6821fc240000"',
    order: 62,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'e7115987-762f-4e0b-92c6-c8ed6cecd86c',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 108,
    taskId: 109,
    name: 'Well design chapters',
    description: '',
    startDate: '2025-08-11T02:00:00.000Z',
    endDate: '2025-08-24T11:00:00.000Z',
    duration: 14,
    progress: 0,
    parentId: 15,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:03.0155601Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:03.0155601Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51004cf7-0000-0d00-0000-6821fc240000"',
    order: 63,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '7f4ab00a-1571-4b5c-ab13-2521b28ace9b',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 109,
    taskId: 110,
    name: 'Operational sequence and technical data chapters',
    description: '',
    startDate: '2025-08-11T02:00:00.000Z',
    endDate: '2025-08-24T11:00:00.000Z',
    duration: 14,
    progress: 0,
    parentId: 15,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:03.28091Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:03.28091Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51004df7-0000-0d00-0000-6821fc240000"',
    order: 64,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '788566a5-f7ec-4c42-89da-ac8774e511fe',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 110,
    taskId: 111,
    name: 'Appendix',
    description: '',
    startDate: '2025-08-11T02:00:00.000Z',
    endDate: '2025-08-24T11:00:00.000Z',
    duration: 14,
    progress: 0,
    parentId: 15,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:03.4514992Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:03.4514992Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51004ef7-0000-0d00-0000-6821fc240000"',
    order: 65,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '910549dd-aeb9-4608-92bd-91b0e181b59c',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 111,
    taskId: 112,
    name: 'Review draft program',
    description: '',
    startDate: '2025-08-25T02:00:00.000Z',
    endDate: '2025-09-03T11:00:00.000Z',
    duration: 10,
    progress: 0,
    parentId: 15,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
      accountable: [
        {
          id: 'b52955ff-1613-403e-9081-0d7677fd08ff',
          name: 'Drilling Superintendant',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:03.6053809Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:03.6053809Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51004ff7-0000-0d00-0000-6821fc240000"',
    order: 66,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs:
      '70b75098-2471-4e0c-b0ac-850bc90a8a1f,b52955ff-1613-403e-9081-0d7677fd08ff',
    raciValue: 'RA',
    isExpand: true,
  },
  {
    id: '15c5d180-74ca-477f-81df-5efb07450586',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 112,
    taskId: 113,
    name: 'Update program with feedback',
    description: '',
    startDate: '2025-09-04T02:00:00.000Z',
    endDate: '2025-09-11T11:00:00.000Z',
    duration: 8,
    progress: 0,
    parentId: 15,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:03.7624587Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:03.7624587Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510050f7-0000-0d00-0000-6821fc240000"',
    order: 67,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'de6a8f54-ef0b-4613-a3ee-45f3ea0dc13e',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 15,
    taskId: 16,
    name: 'Draft Completion program',
    description: '',
    startDate: '2025-04-23T02:00:00.000Z',
    endDate: '2025-09-11T11:00:00.000Z',
    duration: 142,
    progress: 0,
    parentId: 1,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
          actual: 0,
        },
        accountable: {
          planned: 0,
          actual: 0,
        },
        consulted: {
          planned: 0,
          actual: 0,
        },
        informed: {
          planned: 0,
          actual: 0,
        },
        quality: {
          planned: 0,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:03.9549169Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:46.6953718Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"5100ccf9-0000-0d00-0000-6821fc7a0000"',
    order: 68,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '7baedb17-b1ed-4ef6-93b4-e320d95b6899',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 16,
    taskId: 114,
    name: 'General chapter',
    description: '',
    startDate: '2025-08-11T02:00:00.000Z',
    endDate: '2025-08-24T11:00:00.000Z',
    duration: 14,
    progress: 0,
    parentId: 16,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:04.3746825Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:04.3746825Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510052f7-0000-0d00-0000-6821fc240000"',
    order: 69,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'ffeb1900-39b1-4c1b-9d18-16a1902e90ae',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 114,
    taskId: 115,
    name: 'HSEQ chapter',
    description: '',
    startDate: '2025-08-11T02:00:00.000Z',
    endDate: '2025-08-24T11:00:00.000Z',
    duration: 14,
    progress: 0,
    parentId: 16,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
          name: 'HSSEQ',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:04.5580966Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:04.5580966Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510053f7-0000-0d00-0000-6821fc240000"',
    order: 70,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '47d0c560-5045-4f9a-b80f-61665aa21303',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 115,
    taskId: 68,
    name: 'Anticollision RA & Signed TCR',
    description: '',
    startDate: '2025-05-10T08:00:00.000Z',
    endDate: '2025-05-16T08:00:00.000Z',
    duration: 6,
    progress: 20,
    parentId: 16,
    hasChildren: false,
    status: 'InProgress',
    type: 'Product',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:24:52.1831255Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:29:49.9575239Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"510018f7-0000-0d00-0000-6821fc230000"',
    order: 71,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'c1ade909-d273-4f0c-8b7c-6af1545e55e1',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 68,
    taskId: 116,
    name: 'Well design chapters',
    description: '',
    startDate: '2025-05-28T02:00:00.000Z',
    endDate: '2025-06-10T11:00:00.000Z',
    duration: 14,
    progress: 0,
    parentId: 16,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:04.7661861Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:26:28.2723635Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"510054f7-0000-0d00-0000-6821fc240000"',
    order: 72,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'f884ef8b-bba9-48d6-b070-63b992711b7d',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 116,
    taskId: 117,
    name: 'Operational sequence and technical data chapters and appendix.',
    description: '',
    startDate: '2025-04-23T02:00:00.000Z',
    endDate: '2025-05-06T11:00:00.000Z',
    duration: 14,
    progress: 0,
    parentId: 16,
    hasChildren: false,
    predecessor: '7FS-4 days',
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:04.933497Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:27:57.5541062Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"510055f7-0000-0d00-0000-6821fc240000"',
    order: 73,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '1bdbc477-f80d-409a-bbde-6161bae3978b',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 117,
    taskId: 118,
    name: 'Review draft  program',
    description: '',
    startDate: '2025-07-06T02:00:00.000Z',
    endDate: '2025-08-26T11:00:00.000Z',
    duration: 52,
    progress: 0,
    parentId: 16,
    hasChildren: false,
    predecessor: '11FS-42 days',
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '3616efbc-dbf3-475d-b849-95f71abf885b',
          name: 'D&W Asset Manager',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:05.1647554Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:28:07.846805Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"510056f7-0000-0d00-0000-6821fc240000"',
    order: 74,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '3616efbc-dbf3-475d-b849-95f71abf885b',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'a91dd079-1052-45ae-8697-1adab58a1089',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 118,
    taskId: 119,
    name: 'Update  program with feedback',
    description: '',
    startDate: '2025-09-04T02:00:00.000Z',
    endDate: '2025-09-11T11:00:00.000Z',
    duration: 8,
    progress: 0,
    parentId: 16,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:05.3425706Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:05.3425706Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510057f7-0000-0d00-0000-6821fc240000"',
    order: 75,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '2395e784-d57c-4c19-9740-e6593347ca7d',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 16,
    taskId: 17,
    name: 'Regulatory Application',
    description: '',
    startDate: '2025-07-22T02:00:00.000Z',
    endDate: '2025-08-10T11:00:00.000Z',
    duration: 20,
    progress: 0,
    parentId: 1,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
          actual: 0,
        },
        accountable: {
          planned: 0,
          actual: 0,
        },
        consulted: {
          planned: 0,
          actual: 0,
        },
        informed: {
          planned: 0,
          actual: 0,
        },
        quality: {
          planned: 0,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:05.5091597Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:48:38.7887008Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"510095f8-0000-0d00-0000-6821fc360000"',
    order: 76,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: 'c1ec096d-63d0-4420-9661-79fb11ad9429',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 17,
    taskId: 120,
    name: 'Ensure AfD in place',
    description: '',
    startDate: '2025-07-22T02:00:00.000Z',
    endDate: '2025-08-10T11:00:00.000Z',
    duration: 20,
    progress: 0,
    parentId: 17,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
          name: 'HSSEQ',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:05.8541946Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:05.8541946Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51005bf7-0000-0d00-0000-6821fc240000"',
    order: 77,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'fbb0defa-518c-4d7c-b28d-0e7d8362dc2a',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 120,
    taskId: 121,
    name: 'Ensure AfC in place/started',
    description: '',
    startDate: '2025-07-22T02:00:00.000Z',
    endDate: '2025-08-10T11:00:00.000Z',
    duration: 20,
    progress: 0,
    parentId: 17,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
          name: 'HSSEQ',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:06.0066456Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:06.0066456Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51005cf7-0000-0d00-0000-6821fc240000"',
    order: 78,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '04c31e96-ed43-4023-a41b-590b75f3c6a4',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 17,
    taskId: 18,
    name: 'Time and cost estimation',
    description: '',
    startDate: '2025-09-12T02:00:00.000Z',
    endDate: '2025-09-19T11:00:00.000Z',
    duration: 8,
    progress: 0,
    parentId: 1,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
          actual: 0,
        },
        accountable: {
          planned: 0,
          actual: 0,
        },
        consulted: {
          planned: 0,
          actual: 0,
        },
        informed: {
          planned: 0,
          actual: 0,
        },
        quality: {
          planned: 0,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:06.1615727Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:08.006577Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"510028f9-0000-0d00-0000-6821fc540000"',
    order: 79,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: 'aa8f6347-8272-4f0b-a48f-32ba2bab7ddc',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 18,
    taskId: 122,
    name: 'Update T&C estimates for well, based on final well design and enter into PI (Project Insight)',
    description: '',
    startDate: '2025-09-12T02:00:00.000Z',
    endDate: '2025-09-19T11:00:00.000Z',
    duration: 8,
    progress: 0,
    parentId: 18,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:06.3137508Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:06.3137508Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51005ef7-0000-0d00-0000-6821fc240000"',
    order: 80,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '4ee5e461-8350-4a4d-8f92-55f462a30b94',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 122,
    taskId: 123,
    name: 'Update T&C estimate for Stimulation/Intervention',
    description: '',
    startDate: '2025-09-12T02:00:00.000Z',
    endDate: '2025-09-19T11:00:00.000Z',
    duration: 8,
    progress: 0,
    parentId: 18,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '3e405b6b-ddb9-4bc9-aa11-7264be76e029',
          name: 'Stimulation Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:06.4662634Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:06.4662634Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51005ff7-0000-0d00-0000-6821fc240000"',
    order: 81,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '3e405b6b-ddb9-4bc9-aa11-7264be76e029',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'e09f4839-890f-4df2-80b6-025cdecfef2a',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 18,
    taskId: 19,
    name: 'Present final well design to stakeholders (WG1)',
    description: '',
    startDate: '2025-08-11T02:00:00.000Z',
    endDate: '2025-09-25T11:00:00.000Z',
    duration: 46,
    progress: 0,
    parentId: 1,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
          actual: 0,
        },
        accountable: {
          planned: 0,
          actual: 0,
        },
        consulted: {
          planned: 0,
          actual: 0,
        },
        informed: {
          planned: 0,
          actual: 0,
        },
        quality: {
          planned: 0,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:06.6246408Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:09.0855658Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"51002bf9-0000-0d00-0000-6821fc550000"',
    order: 82,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '9b583b61-b972-4d85-b1b5-5497e2183ba9',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 19,
    taskId: 124,
    name: 'Prepare " Draft WG-1 " Review  Presentation',
    description: '',
    startDate: '2025-08-11T02:00:00.000Z',
    endDate: '2025-08-24T11:00:00.000Z',
    duration: 14,
    progress: 0,
    parentId: 19,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      accountable: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:07.003894Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:07.003894Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510061f7-0000-0d00-0000-6821fc240000"',
    order: 83,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs:
      '03fc1875-ed4e-4d19-9a18-d059c5ae4a82,70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'RA',
    isExpand: true,
  },
  {
    id: 'f52e57de-e7a8-4cf6-9a33-c9000ca169eb',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 124,
    taskId: 126,
    name: 'Prepare D&W and ExpRes Management Review Presentation',
    description: '',
    startDate: '2025-08-26T02:00:00.000Z',
    endDate: '2025-09-24T11:00:00.000Z',
    duration: 30,
    progress: 0,
    parentId: 19,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:07.4175687Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:07.4175687Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510063f7-0000-0d00-0000-6821fc250000"',
    order: 84,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '42147611-afc9-4a90-8b09-7a6fa35d4f06',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 126,
    taskId: 128,
    name: 'Capture and review well project learnings',
    description: '',
    startDate: '2025-09-25T02:00:00.000Z',
    endDate: '2025-09-25T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 19,
    hasChildren: false,
    status: 'Planned',
    type: 'Meeting',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:07.5875292Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:07.5875292Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510064f7-0000-0d00-0000-6821fc250000"',
    order: 85,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: true,
  },
  {
    id: '9a828613-ac3e-4562-9fa2-c58a5c5652e1',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 19,
    taskId: 20,
    name: 'Handover from D&W asset to D&W Operations',
    description: '',
    startDate: '2025-08-25T02:00:00.000Z',
    endDate: '2025-09-30T11:00:00.000Z',
    duration: 37,
    progress: 0,
    parentId: 1,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
          actual: 0,
        },
        accountable: {
          planned: 0,
          actual: 0,
        },
        consulted: {
          planned: 0,
          actual: 0,
        },
        informed: {
          planned: 0,
          actual: 0,
        },
        quality: {
          planned: 0,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:08.0562338Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:09.2696236Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"51002cf9-0000-0d00-0000-6821fc550000"',
    order: 86,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '9c693946-be1b-4dfc-96e3-ffc47ba01483',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 20,
    taskId: 129,
    name: 'Handover documentation (D&W Assets to D&W Operations)',
    description: '',
    startDate: '2025-08-25T02:00:00.000Z',
    endDate: '2025-09-29T11:00:00.000Z',
    duration: 36,
    progress: 0,
    parentId: 20,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
        {
          id: '3616efbc-dbf3-475d-b849-95f71abf885b',
          name: 'D&W Asset Manager',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:08.3935564Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:08.3935564Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510066f7-0000-0d00-0000-6821fc250000"',
    order: 87,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs:
      '70b75098-2471-4e0c-b0ac-850bc90a8a1f,3616efbc-dbf3-475d-b849-95f71abf885b',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '6200f1f5-dbf8-4a33-926d-51335b27bd33',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 129,
    taskId: 130,
    name: 'Handover meeting',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-09-30T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 20,
    hasChildren: false,
    status: 'Planned',
    type: 'Milestone',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:08.7289851Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:08.7289851Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510067f7-0000-0d00-0000-6821fc250000"',
    order: 88,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '1210084d-a5e6-4ad3-846a-f8aa5ea137aa',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 20,
    taskId: 125,
    name: 'Perform " Draft WG-1 " Review',
    description: '',
    startDate: '2025-08-25T02:00:00.000Z',
    endDate: '2025-08-25T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 1,
    hasChildren: false,
    status: 'Planned',
    type: 'Meeting',
    mandatory: false,
    raci: {
      accountable: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:07.1861856Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T12:44:40.1476457Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"510062f7-0000-0d00-0000-6821fc240000"',
    order: 89,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs:
      '03fc1875-ed4e-4d19-9a18-d059c5ae4a82,70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'RA',
    isExpand: true,
  },
  {
    id: '445cf398-2c1f-402d-9285-27390ba5e9f6',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 125,
    taskId: 255,
    name: 'Pre-spud meeting with offshore',
    description: '',
    startDate: '2025-12-04T02:00:00.000Z',
    endDate: '2025-12-04T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 1,
    hasChildren: false,
    status: 'Planned',
    type: 'Meeting',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 79,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 15.8,
        },
        accountable: {
          planned: 15.8,
        },
        consulted: {
          planned: 15.8,
        },
        informed: {
          planned: 15.8,
        },
        quality: {
          planned: 15.8,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:44.6613486Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T19:36:50.1378782Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"52002bfc-0000-0d00-0000-68224dd20000"',
    order: 90,
    plannedWorkload: 79,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '409f4553-8f64-4167-8eef-74368e0af766',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 1,
    taskId: 3,
    name: 'Execution WG2-WG3',
    description: '',
    startDate: '2025-09-24T02:00:00.000Z',
    endDate: '2025-11-07T11:00:00.000Z',
    duration: 45,
    progress: 0,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 1248,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 249.6,
          actual: 0,
        },
        accountable: {
          planned: 249.6,
          actual: 0,
        },
        consulted: {
          planned: 249.6,
          actual: 0,
        },
        informed: {
          planned: 249.6,
          actual: 0,
        },
        quality: {
          planned: 249.6,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:45.1236007Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:51:17.6310359Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"510046fb-0000-0d00-0000-6821fcd50000"',
    order: 91,
    plannedWorkload: 1248,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    parentId: null,
    milestone: false,
  },
  {
    id: '391a8dc9-730b-4909-9e3a-260fcc82df37',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 3,
    taskId: 45,
    name: 'Review and finalise Rig Action Plans',
    description: '',
    startDate: '2025-09-24T02:00:00.000Z',
    endDate: '2025-11-07T11:00:00.000Z',
    duration: 45,
    progress: 0,
    parentId: 3,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 568.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 113.7,
          actual: 0,
        },
        accountable: {
          planned: 113.7,
          actual: 0,
        },
        consulted: {
          planned: 113.7,
          actual: 0,
        },
        informed: {
          planned: 113.7,
          actual: 0,
        },
        quality: {
          planned: 113.7,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:45.4584724Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:43.7798839Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"5100c6f9-0000-0d00-0000-6821fc770000"',
    order: 92,
    plannedWorkload: 568.5,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: 'a0211d95-87d4-4a70-9fd0-2268b480734b',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 45,
    taskId: 257,
    name: 'Hold onshore Rig Action Plan meeting',
    description:
      '<p><span style=" font-style: normal; font-weight: 400;">A drilling/completion engineer shall be present at the Rig Action Plan meeting (may participate onshore or offshore).&nbsp;</span>Involve suppliers.</p>',
    startDate: '2025-09-24T02:00:00.000Z',
    endDate: '2025-10-14T11:00:00.000Z',
    duration: 21,
    progress: 0,
    parentId: 45,
    hasChildren: false,
    status: 'Planned',
    type: 'Meeting',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 396,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 79.2,
        },
        accountable: {
          planned: 79.2,
        },
        consulted: {
          planned: 79.2,
        },
        informed: {
          planned: 79.2,
        },
        quality: {
          planned: 79.2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:45.6222496Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-07T06:04:14.572062Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"51000df8-0000-0d00-0000-6821fc280000"',
    order: 93,
    plannedWorkload: 396,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '4b43eddd-e712-4a1f-af0f-983308549d90',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 257,
    taskId: 258,
    name: 'Update Rig Action Plan Draft',
    description:
      '<p style=" font-style: normal; font-weight: 400;">Agreed changes to Rig Action Plans shall be documented in change log.</p><p style=" font-style: normal; font-weight: 400;">Changed Rig Action Plans shall be communicated to relevant stakeholders.</p><p style=" font-style: normal; font-weight: 400;">Changes to barrier status is approved by DSI/ADSI and Duty DSI.﻿</p>',
    startDate: '2025-09-24T02:00:00.000Z',
    endDate: '2025-10-14T11:00:00.000Z',
    duration: 21,
    progress: 0,
    parentId: 45,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 137.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 27.5,
        },
        accountable: {
          planned: 27.5,
        },
        consulted: {
          planned: 27.5,
        },
        informed: {
          planned: 27.5,
        },
        quality: {
          planned: 27.5,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:46.0050704Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-07T06:04:14.7276738Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"51000ef8-0000-0d00-0000-6821fc280000"',
    order: 94,
    plannedWorkload: 137.5,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '8e70e717-f6b6-4aca-a21d-433b3d19310f',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 258,
    taskId: 259,
    name: 'Use iQx Experiences lessons learned database',
    description: 'Lessons Learned Database iQx',
    startDate: '2025-09-24T02:00:00.000Z',
    endDate: '2025-11-07T11:00:00.000Z',
    duration: 45,
    progress: 0,
    parentId: 45,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 35,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 7,
        },
        accountable: {
          planned: 7,
        },
        consulted: {
          planned: 7,
        },
        informed: {
          planned: 7,
        },
        quality: {
          planned: 7,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:46.4628959Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-07T06:04:14.8637472Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"51000ff8-0000-0d00-0000-6821fc280000"',
    order: 95,
    plannedWorkload: 35,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '97283639-e0d7-460a-b1ea-306eba172886',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 45,
    taskId: 46,
    name: 'Execute operations',
    description:
      'D&W Team: Notify and advise Drilling Supervisor where the rig and well specific documents can be found.',
    startDate: '2025-09-24T02:00:00.000Z',
    endDate: '2025-11-07T11:00:00.000Z',
    duration: 45,
    progress: 0,
    parentId: 3,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'b52955ff-1613-403e-9081-0d7677fd08ff',
          name: 'Drilling Superintendant',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:47.0285361Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-07T06:04:14.9939763Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"510010f8-0000-0d00-0000-6821fc280000"',
    order: 96,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: 'b52955ff-1613-403e-9081-0d7677fd08ff',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '141dc543-61b4-48f2-9b7d-237f6fa392b3',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 46,
    taskId: 47,
    name: 'Finalise after action review',
    description:
      '<p style=" font-style: normal; font-weight: 400;">An after action review shall be performed after the execution of an operational activity and shall consider</p><p style=" font-style: normal; font-weight: 400;"><span style="background-color: unset; font-size: 1em; text-align: inherit; color: rgb(255 255 255 / var(--tw-text-opacity));">-improvements</span></p><p style=" font-style: normal; font-weight: 400;"><span style="background-color: unset; font-size: 1em; text-align: inherit; color: rgb(255 255 255 / var(--tw-text-opacity));"></span><span style="background-color: unset; font-size: 1em; text-align: inherit; color: rgb(255 255 255 / var(--tw-text-opacity));">-success factors</span></p>',
    startDate: '2025-09-24T02:00:00.000Z',
    endDate: '2025-09-30T11:00:00.000Z',
    duration: 7,
    progress: 0,
    parentId: 3,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 366.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 73.3,
          actual: 0,
        },
        accountable: {
          planned: 73.3,
          actual: 0,
        },
        consulted: {
          planned: 73.3,
          actual: 0,
        },
        informed: {
          planned: 73.3,
          actual: 0,
        },
        quality: {
          planned: 73.3,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:47.3628767Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:47.6997821Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"5100d1f9-0000-0d00-0000-6821fc7b0000"',
    order: 97,
    plannedWorkload: 366.5,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '1639d33a-8b46-4a01-af40-068d1605d509',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 47,
    taskId: 260,
    name: 'After action review documentation',
    description: 'Ensure actions are closed out',
    startDate: '2025-09-24T02:00:00.000Z',
    endDate: '2025-09-30T11:00:00.000Z',
    duration: 7,
    progress: 0,
    parentId: 47,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 266.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 53.3,
        },
        accountable: {
          planned: 53.3,
        },
        consulted: {
          planned: 53.3,
        },
        informed: {
          planned: 53.3,
        },
        quality: {
          planned: 53.3,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:47.6999706Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-07T06:04:15.3118389Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"510012f8-0000-0d00-0000-6821fc280000"',
    order: 98,
    plannedWorkload: 266.5,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'c649c9dc-e092-439b-85b7-6b59011063d5',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 260,
    taskId: 261,
    name: 'Perform end of well after action review',
    description: 'Involve suppliers',
    startDate: '2025-09-24T02:00:00.000Z',
    endDate: '2025-09-24T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 47,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 100,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 20,
        },
        accountable: {
          planned: 20,
        },
        consulted: {
          planned: 20,
        },
        informed: {
          planned: 20,
        },
        quality: {
          planned: 20,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:47.8670395Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-07T06:04:15.4408555Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"510013f8-0000-0d00-0000-6821fc280000"',
    order: 99,
    plannedWorkload: 100,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'a079cbd8-392a-4101-b9d1-f7e9042b1dd0',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 47,
    taskId: 48,
    name: 'Close out operations',
    description: 'Plan and ensure close-out of operation',
    startDate: '2025-09-24T02:00:00.000Z',
    endDate: '2025-10-07T11:00:00.000Z',
    duration: 14,
    progress: 0,
    parentId: 3,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'b52955ff-1613-403e-9081-0d7677fd08ff',
          name: 'Drilling Superintendant',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:48.0258367Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-07T06:04:15.5745805Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"510014f8-0000-0d00-0000-6821fc280000"',
    order: 100,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: 'b52955ff-1613-403e-9081-0d7677fd08ff',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'f6667cfd-aa64-42ac-86ae-568178251d6d',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 48,
    taskId: 49,
    name: 'Well headover documentation for intervention - if need',
    description: '',
    startDate: '2025-09-24T02:00:00.000Z',
    endDate: '2025-09-30T11:00:00.000Z',
    duration: 7,
    progress: 0,
    parentId: 3,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 153.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 30.7,
          actual: 0,
        },
        accountable: {
          planned: 30.7,
          actual: 0,
        },
        consulted: {
          planned: 30.7,
          actual: 0,
        },
        informed: {
          planned: 30.7,
          actual: 0,
        },
        quality: {
          planned: 30.7,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:48.1833817Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:47.7121161Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"5100d3f9-0000-0d00-0000-6821fc7b0000"',
    order: 101,
    plannedWorkload: 153.5,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: 'bd5133a9-6ff8-458a-b3bd-f38a540727c2',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 49,
    taskId: 262,
    name: 'Create well handover documentation to intervetion',
    description:
      '51-001164 Template - Well Handover from Drilling and Well Asset to D&W Operations',
    startDate: '2025-09-24T02:00:00.000Z',
    endDate: '2025-09-30T11:00:00.000Z',
    duration: 7,
    progress: 0,
    parentId: 49,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 133.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 26.7,
        },
        accountable: {
          planned: 26.7,
        },
        consulted: {
          planned: 26.7,
        },
        informed: {
          planned: 26.7,
        },
        quality: {
          planned: 26.7,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:49.1976026Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-07T06:04:15.8905985Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"510016f8-0000-0d00-0000-6821fc280000"',
    order: 102,
    plannedWorkload: 133.5,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '359dd724-c27e-4012-8732-ce6eaa2fb44f',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 262,
    taskId: 263,
    name: 'Verify handover documentation',
    description: '',
    startDate: '2025-09-24T02:00:00.000Z',
    endDate: '2025-09-25T11:00:00.000Z',
    duration: 2,
    progress: 0,
    parentId: 49,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'b52955ff-1613-403e-9081-0d7677fd08ff',
          name: 'Drilling Superintendant',
          type: 'Role',
        },
        {
          id: 'fa75bb64-1f89-43aa-8e01-18906a636169',
          name: 'Drilling Supervisor',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 10,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 2,
        },
        accountable: {
          planned: 2,
        },
        consulted: {
          planned: 2,
        },
        informed: {
          planned: 2,
        },
        quality: {
          planned: 2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:49.4375288Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-07T06:04:16.0274325Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"510017f8-0000-0d00-0000-6821fc280000"',
    order: 103,
    plannedWorkload: 10,
    actualWorkload: 0,
    raciRoleIDs:
      'b52955ff-1613-403e-9081-0d7677fd08ff,fa75bb64-1f89-43aa-8e01-18906a636169',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '7804703e-9172-4965-b478-f1ab5328adab',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 263,
    taskId: 264,
    name: 'Hold handover meeting to intervention',
    description: '',
    startDate: '2025-09-24T02:00:00.000Z',
    endDate: '2025-09-24T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 49,
    hasChildren: false,
    status: 'Planned',
    type: 'Meeting',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'fa75bb64-1f89-43aa-8e01-18906a636169',
          name: 'Drilling Supervisor',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 10,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 2,
        },
        accountable: {
          planned: 2,
        },
        consulted: {
          planned: 2,
        },
        informed: {
          planned: 2,
        },
        quality: {
          planned: 2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:49.6249679Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-07T06:04:16.1791853Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"510018f8-0000-0d00-0000-6821fc280000"',
    order: 104,
    plannedWorkload: 10,
    actualWorkload: 0,
    raciRoleIDs: 'fa75bb64-1f89-43aa-8e01-18906a636169',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '2043e979-c71b-446b-ae88-eeea265d1344',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 49,
    taskId: 50,
    name: 'Well handover to operation (OPS)',
    description: '',
    startDate: '2025-09-24T02:00:00.000Z',
    endDate: '2025-09-30T11:00:00.000Z',
    duration: 7,
    progress: 0,
    parentId: 3,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 159.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 31.9,
          actual: 0,
        },
        accountable: {
          planned: 31.9,
          actual: 0,
        },
        consulted: {
          planned: 31.9,
          actual: 0,
        },
        informed: {
          planned: 31.9,
          actual: 0,
        },
        quality: {
          planned: 31.9,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:49.838377Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:50:19.0005848Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"51005cfa-0000-0d00-0000-6821fc9b0000"',
    order: 105,
    plannedWorkload: 159.5,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '7cfad7b9-dd0b-4fe2-bacd-c1ab2f30e375',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 50,
    taskId: 265,
    name: 'Create well handover documentation to Operation',
    description: '51-001196 Template - Well Handover from DW to Operations',
    startDate: '2025-09-24T02:00:00.000Z',
    endDate: '2025-09-30T11:00:00.000Z',
    duration: 7,
    progress: 0,
    parentId: 50,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'b52955ff-1613-403e-9081-0d7677fd08ff',
          name: 'Drilling Superintendant',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 133.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 26.7,
        },
        accountable: {
          planned: 26.7,
        },
        consulted: {
          planned: 26.7,
        },
        informed: {
          planned: 26.7,
        },
        quality: {
          planned: 26.7,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:50.0328948Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-07T06:04:16.5064704Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"51001af8-0000-0d00-0000-6821fc280000"',
    order: 106,
    plannedWorkload: 133.5,
    actualWorkload: 0,
    raciRoleIDs: 'b52955ff-1613-403e-9081-0d7677fd08ff',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '661f1d21-70fa-4026-9636-0413141360dc',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 265,
    taskId: 266,
    name: 'Verify handover documentation',
    description: '',
    startDate: '2025-09-24T02:00:00.000Z',
    endDate: '2025-09-25T11:00:00.000Z',
    duration: 2,
    progress: 0,
    parentId: 50,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'fa75bb64-1f89-43aa-8e01-18906a636169',
          name: 'Drilling Supervisor',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 10,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 2,
        },
        accountable: {
          planned: 2,
        },
        consulted: {
          planned: 2,
        },
        informed: {
          planned: 2,
        },
        quality: {
          planned: 2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:50.3634319Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-07T06:04:16.6484518Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"51001bf8-0000-0d00-0000-6821fc280000"',
    order: 107,
    plannedWorkload: 10,
    actualWorkload: 0,
    raciRoleIDs: 'fa75bb64-1f89-43aa-8e01-18906a636169',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '7a71c1f6-739c-4b08-bda4-e7cc5a79120e',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 266,
    taskId: 267,
    name: 'Hold handover meeting',
    description: '',
    startDate: '2025-09-24T02:00:00.000Z',
    endDate: '2025-09-24T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 50,
    hasChildren: false,
    status: 'Planned',
    type: 'Meeting',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'fa75bb64-1f89-43aa-8e01-18906a636169',
          name: 'Drilling Supervisor',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 10,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 2,
        },
        accountable: {
          planned: 2,
        },
        consulted: {
          planned: 2,
        },
        informed: {
          planned: 2,
        },
        quality: {
          planned: 2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:50.5218643Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-07T06:04:16.7956954Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"51001cf8-0000-0d00-0000-6821fc280000"',
    order: 108,
    plannedWorkload: 10,
    actualWorkload: 0,
    raciRoleIDs: 'fa75bb64-1f89-43aa-8e01-18906a636169',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '2e0fbaa3-1360-46aa-ad30-a96f77c4b1f7',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 267,
    taskId: 268,
    name: 'Approve well handover document',
    description: '',
    startDate: '2025-09-24T02:00:00.000Z',
    endDate: '2025-09-24T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 50,
    hasChildren: false,
    status: 'Planned',
    type: 'Milestone',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 6,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 1.2,
        },
        accountable: {
          planned: 1.2,
        },
        consulted: {
          planned: 1.2,
        },
        informed: {
          planned: 1.2,
        },
        quality: {
          planned: 1.2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:50.6805045Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-07T06:04:16.928075Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"51001df8-0000-0d00-0000-6821fc280000"',
    order: 109,
    plannedWorkload: 6,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: true,
  },
  {
    id: '47794f34-4ce5-49c2-8a20-5da3e23b2fe6',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 50,
    taskId: 51,
    name: 'Well critical documation',
    description: '',
    startDate: '2025-09-24T02:00:00.000Z',
    endDate: '2025-10-24T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 3,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
          actual: 0,
        },
        accountable: {
          planned: 0,
          actual: 0,
        },
        consulted: {
          planned: 0,
          actual: 0,
        },
        informed: {
          planned: 0,
          actual: 0,
        },
        quality: {
          planned: 0,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:50.8335424Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:10.5732226Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"510037f9-0000-0d00-0000-6821fc560000"',
    order: 110,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '9cb07d21-4167-4ea5-9c20-25e1b0afcfbe',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 51,
    taskId: 269,
    name: 'Document Management',
    description:
      'All business critical documents in D&W shall be handled according to D2 Start Smarter in D&W.',
    startDate: '2025-09-24T02:00:00.000Z',
    endDate: '2025-10-24T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 51,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:50.9888009Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-07T06:04:17.2403637Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"510021f8-0000-0d00-0000-6821fc280000"',
    order: 111,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'f7b042ca-a316-4fda-85cd-c305ad2d60d3',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 3,
    taskId: 4,
    name: 'Perform Well Review and Reporting WG3-WG4',
    description: '',
    startDate: '2025-12-07T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 84,
    progress: 0,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 4055,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 811,
          actual: 0,
        },
        accountable: {
          planned: 811,
          actual: 0,
        },
        consulted: {
          planned: 811,
          actual: 0,
        },
        informed: {
          planned: 811,
          actual: 0,
        },
        quality: {
          planned: 811,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:51.1434612Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:51:44.9687781Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"5100a4fb-0000-0d00-0000-6821fcf00000"',
    order: 112,
    plannedWorkload: 4055,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    parentId: null,
    milestone: false,
  },
  {
    id: 'cea298c9-2f53-4453-bec8-e773012d1a60',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 4,
    taskId: 52,
    name: 'Review & QA of well data deliverables',
    description: '',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 4,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 667.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 133.5,
          actual: 0,
        },
        accountable: {
          planned: 133.5,
          actual: 0,
        },
        consulted: {
          planned: 133.5,
          actual: 0,
        },
        informed: {
          planned: 133.5,
          actual: 0,
        },
        quality: {
          planned: 133.5,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:51.4781438Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:51:05.7714662Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"51001dfb-0000-0d00-0000-6821fcc90000"',
    order: 113,
    plannedWorkload: 667.5,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: 'cc1f5fd8-ea39-44bf-8a1e-dce71febec2f',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 52,
    taskId: 270,
    name: 'Capture and review well project learnings',
    description: '',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 52,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 54,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 10.8,
        },
        accountable: {
          planned: 10.8,
        },
        consulted: {
          planned: 10.8,
        },
        informed: {
          planned: 10.8,
        },
        quality: {
          planned: 10.8,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:51.6364729Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:51.6364729Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510024f8-0000-0d00-0000-6821fc280000"',
    order: 114,
    plannedWorkload: 54,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '05762807-66bd-4c54-8270-f936792e9101',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 270,
    taskId: 271,
    name: 'Assure OpenWells data quality',
    description: '',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 52,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '16942224-73cf-4aa3-b2f3-c851240cd7fe',
          name: 'Directional Driller contractor',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 20,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 4,
        },
        accountable: {
          planned: 4,
        },
        consulted: {
          planned: 4,
        },
        informed: {
          planned: 4,
        },
        quality: {
          planned: 4,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:51.7912866Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:51.7912866Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510025f8-0000-0d00-0000-6821fc280000"',
    order: 115,
    plannedWorkload: 20,
    actualWorkload: 0,
    raciRoleIDs: '16942224-73cf-4aa3-b2f3-c851240cd7fe',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '5d06fee3-2b73-4a4b-af4a-f20e1a4ce380',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 271,
    taskId: 272,
    name: 'Assure Directional survey data quality',
    description: '',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 52,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '16942224-73cf-4aa3-b2f3-c851240cd7fe',
          name: 'Directional Driller contractor',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 10,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 2,
        },
        accountable: {
          planned: 2,
        },
        consulted: {
          planned: 2,
        },
        informed: {
          planned: 2,
        },
        quality: {
          planned: 2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:51.958958Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:51.958958Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510026f8-0000-0d00-0000-6821fc280000"',
    order: 116,
    plannedWorkload: 10,
    actualWorkload: 0,
    raciRoleIDs: '16942224-73cf-4aa3-b2f3-c851240cd7fe',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'a09a933a-9593-4e86-8176-a7205c3fce75',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 272,
    taskId: 273,
    name: 'QC "As run" tallies',
    description: '',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 52,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 10,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 2,
        },
        accountable: {
          planned: 2,
        },
        consulted: {
          planned: 2,
        },
        informed: {
          planned: 2,
        },
        quality: {
          planned: 2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:52.1491351Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:52.1491351Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510027f8-0000-0d00-0000-6821fc280000"',
    order: 117,
    plannedWorkload: 10,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '12a7880f-f164-4b0f-8686-2e0f8443d59b',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 273,
    taskId: 274,
    name: 'Final update of well schematic',
    description: '',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 52,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 10,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 2,
        },
        accountable: {
          planned: 2,
        },
        consulted: {
          planned: 2,
        },
        informed: {
          planned: 2,
        },
        quality: {
          planned: 2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:52.3368353Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:52.3368353Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510028f8-0000-0d00-0000-6821fc280000"',
    order: 118,
    plannedWorkload: 10,
    actualWorkload: 0,
    raciRoleIDs: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'e7ef9b1b-9fda-4e4c-b135-be1060801855',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 274,
    taskId: 275,
    name: 'Final update of well barrier schematic',
    description: 'For Well construction well',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 52,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 20,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 4,
        },
        accountable: {
          planned: 4,
        },
        consulted: {
          planned: 4,
        },
        informed: {
          planned: 4,
        },
        quality: {
          planned: 4,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:52.5224926Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:52.5224926Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510029f8-0000-0d00-0000-6821fc280000"',
    order: 119,
    plannedWorkload: 20,
    actualWorkload: 0,
    raciRoleIDs: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '4623b65d-6dd6-48a7-a7d9-9757f8243b75',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 275,
    taskId: 276,
    name: 'Make well barrier verification sheet',
    description: 'If any P&A operation has occurred',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 52,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 30,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 6,
        },
        accountable: {
          planned: 6,
        },
        consulted: {
          planned: 6,
        },
        informed: {
          planned: 6,
        },
        quality: {
          planned: 6,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:52.7333006Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:52.7333006Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51002af8-0000-0d00-0000-6821fc280000"',
    order: 120,
    plannedWorkload: 30,
    actualWorkload: 0,
    raciRoleIDs: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '173d7eda-9635-4c13-a1f2-7ca5e909c99c',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 276,
    taskId: 277,
    name: 'Prepare performance onepager',
    description: 'Within 14 days after completed well.',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 52,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 50,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 10,
        },
        accountable: {
          planned: 10,
        },
        consulted: {
          planned: 10,
        },
        informed: {
          planned: 10,
        },
        quality: {
          planned: 10,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:52.9184325Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:52.9184325Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51002bf8-0000-0d00-0000-6821fc280000"',
    order: 121,
    plannedWorkload: 50,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'e139411b-a55d-4299-b731-a5374ef25993',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 277,
    taskId: 278,
    name: 'Review recorded lessons learned from project execution.',
    description:
      'Identify important learnings to be shared within/accross team(s)',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 52,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 75,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 15,
        },
        accountable: {
          planned: 15,
        },
        consulted: {
          planned: 15,
        },
        informed: {
          planned: 15,
        },
        quality: {
          planned: 15,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:53.0839227Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:53.0839227Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51002cf8-0000-0d00-0000-6821fc280000"',
    order: 122,
    plannedWorkload: 75,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'fe1eaaad-fd4b-42fe-9f11-eec2938a367f',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 278,
    taskId: 279,
    name: 'Rushmore reporting information to the performance team.',
    description: '',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 52,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 10,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 2,
        },
        accountable: {
          planned: 2,
        },
        consulted: {
          planned: 2,
        },
        informed: {
          planned: 2,
        },
        quality: {
          planned: 2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:53.238668Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:53.238668Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51002df8-0000-0d00-0000-6821fc280000"',
    order: 123,
    plannedWorkload: 10,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '525d6d75-e2f2-407d-8373-8b1e48922d41',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 279,
    taskId: 280,
    name: 'Well scorecard reporting information to the performance team.',
    description: '',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 52,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 20,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 4,
        },
        accountable: {
          planned: 4,
        },
        consulted: {
          planned: 4,
        },
        informed: {
          planned: 4,
        },
        quality: {
          planned: 4,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:53.3951106Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:53.3951106Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51002ef8-0000-0d00-0000-6821fc280000"',
    order: 124,
    plannedWorkload: 20,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'b94a6e3e-e0be-43ca-bdd0-d763d110fb2c',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 280,
    taskId: 281,
    name: 'Perform WSG KPI review',
    description: 'Template - WSG KPI Scoresheet',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 52,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
          name: 'Ops Geologist',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:53.5638943Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:53.5638943Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51002ff8-0000-0d00-0000-6821fc280000"',
    order: 125,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'f9c41d6d-780f-40c4-94b9-af9346e22631',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 281,
    taskId: 282,
    name: 'Review AFE and cost',
    description:
      'Estimate final well cost and communicate to project lead and performance team within 2 weeks post well completion.\n\nCost control to provide:\n - Cost review overall well\n - Pull SAP Tallyreport\n - Sumitomo movement report (consignment & customer owned)',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 52,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 358.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 71.7,
        },
        accountable: {
          planned: 71.7,
        },
        consulted: {
          planned: 71.7,
        },
        informed: {
          planned: 71.7,
        },
        quality: {
          planned: 71.7,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:53.7197838Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:53.7197838Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510030f8-0000-0d00-0000-6821fc280000"',
    order: 126,
    plannedWorkload: 358.5,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '02006139-8bb5-49f2-8d19-481e37d1eb92',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 52,
    taskId: 53,
    name: 'Well review - Alliance',
    description: '',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 4,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 195,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 39,
          actual: 0,
        },
        accountable: {
          planned: 39,
          actual: 0,
        },
        consulted: {
          planned: 39,
          actual: 0,
        },
        informed: {
          planned: 39,
          actual: 0,
        },
        quality: {
          planned: 39,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:53.8751046Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:51.8070002Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"5100e9f9-0000-0d00-0000-6821fc7f0000"',
    order: 127,
    plannedWorkload: 195,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '979c1b2f-7b95-419b-a290-c46b0cb03784',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 53,
    taskId: 283,
    name: 'Ensure lessons are learned and shared with Alliance partners',
    description: '',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 53,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 20,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 4,
        },
        accountable: {
          planned: 4,
        },
        consulted: {
          planned: 4,
        },
        informed: {
          planned: 4,
        },
        quality: {
          planned: 4,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:54.0278889Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:54.0278889Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510032f8-0000-0d00-0000-6821fc280000"',
    order: 128,
    plannedWorkload: 20,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '2674c742-f92c-4cb1-92dd-5aa0e89f401a',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 283,
    taskId: 284,
    name: 'Well review with Alliance partners',
    description: '',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 53,
    hasChildren: false,
    status: 'Planned',
    type: 'Meeting',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 175,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 35,
        },
        accountable: {
          planned: 35,
        },
        consulted: {
          planned: 35,
        },
        informed: {
          planned: 35,
        },
        quality: {
          planned: 35,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:54.1842639Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:54.1842639Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510033f8-0000-0d00-0000-6821fc280000"',
    order: 129,
    plannedWorkload: 175,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'c551e1c6-d29e-4d61-a01f-10de69ec3ebf',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 53,
    taskId: 54,
    name: 'MLC Review',
    description: '',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 4,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 108.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 21.7,
          actual: 0,
        },
        accountable: {
          planned: 21.7,
          actual: 0,
        },
        consulted: {
          planned: 21.7,
          actual: 0,
        },
        informed: {
          planned: 21.7,
          actual: 0,
        },
        quality: {
          planned: 21.7,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:54.3400938Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:52.4672871Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"5100ecf9-0000-0d00-0000-6821fc800000"',
    order: 130,
    plannedWorkload: 108.5,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '1d07fd34-1870-4140-af29-8725bf209424',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 54,
    taskId: 285,
    name: 'Perform scoring of Alliance KPI',
    description: '',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 54,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 108.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 21.7,
        },
        accountable: {
          planned: 21.7,
        },
        consulted: {
          planned: 21.7,
        },
        informed: {
          planned: 21.7,
        },
        quality: {
          planned: 21.7,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:54.4940252Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:54.4940252Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510037f8-0000-0d00-0000-6821fc280000"',
    order: 131,
    plannedWorkload: 108.5,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '66328b0a-c2cf-4d2d-a85f-1a3b6375e35b',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 285,
    taskId: 286,
    name: 'Perform internal alliance review',
    description: 'Template - MLC 2.0 Closeout',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 54,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:54.6473281Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:54.6473281Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510038f8-0000-0d00-0000-6821fc290000"',
    order: 132,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '1a0d2f57-76f1-4b79-a399-43940a5929ab',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 286,
    taskId: 287,
    name: 'Perform MLC review meeting',
    description: '',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 54,
    hasChildren: false,
    status: 'Planned',
    type: 'Meeting',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:54.8395141Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:54.8395141Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510039f8-0000-0d00-0000-6821fc290000"',
    order: 133,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '5018db0d-96a8-49dd-84ec-9e86448b15c5',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 54,
    taskId: 55,
    name: 'End of Well reports',
    description: '',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 4,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 2875.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 575.0999999999999,
          actual: 0,
        },
        accountable: {
          planned: 575.0999999999999,
          actual: 0,
        },
        consulted: {
          planned: 575.0999999999999,
          actual: 0,
        },
        informed: {
          planned: 575.0999999999999,
          actual: 0,
        },
        quality: {
          planned: 575.0999999999999,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:55.1199288Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:51:31.5983476Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"510071fb-0000-0d00-0000-6821fce30000"',
    order: 134,
    plannedWorkload: 2875.5,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '3361b889-f84e-462b-bad4-02b995d7a859',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 55,
    taskId: 288,
    name: 'Final well position report',
    description: '',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 55,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 10,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 2,
        },
        accountable: {
          planned: 2,
        },
        consulted: {
          planned: 2,
        },
        informed: {
          planned: 2,
        },
        quality: {
          planned: 2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:55.4571566Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:55.4571566Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51003bf8-0000-0d00-0000-6821fc290000"',
    order: 135,
    plannedWorkload: 10,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '1fe613cd-f2cc-4e58-8945-5e03399a9f29',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 288,
    taskId: 289,
    name: 'Ensure End of Well reports from service providers are recived',
    description: '',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 55,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 11.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 2.3,
        },
        accountable: {
          planned: 2.3,
        },
        consulted: {
          planned: 2.3,
        },
        informed: {
          planned: 2.3,
        },
        quality: {
          planned: 2.3,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:55.6778336Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:55.6778336Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51003cf8-0000-0d00-0000-6821fc290000"',
    order: 136,
    plannedWorkload: 11.5,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '9efaf525-b9b2-47b3-895b-282ccd156943',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 289,
    taskId: 290,
    name: 'End of Well report - Drilling',
    description:
      'Template - Final Well Report Development/Exploration Section B Drilling',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 55,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 346,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 69.2,
        },
        accountable: {
          planned: 69.2,
        },
        consulted: {
          planned: 69.2,
        },
        informed: {
          planned: 69.2,
        },
        quality: {
          planned: 69.2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:55.8887298Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:55.8887298Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51003df8-0000-0d00-0000-6821fc290000"',
    order: 137,
    plannedWorkload: 346,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'ea4840ac-14e3-41e0-b25e-7d209eddb829',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 290,
    taskId: 291,
    name: 'End of Well report - Completion',
    description: '',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 55,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 250,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 50,
        },
        accountable: {
          planned: 50,
        },
        consulted: {
          planned: 50,
        },
        informed: {
          planned: 50,
        },
        quality: {
          planned: 50,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:56.092849Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:56.092849Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51003ef8-0000-0d00-0000-6821fc290000"',
    order: 138,
    plannedWorkload: 250,
    actualWorkload: 0,
    raciRoleIDs: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '5f23269b-adb0-4805-9164-dc8f1bcb44c8',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 291,
    taskId: 292,
    name: 'End of Well report - Geology',
    description: 'Template - Final Well Report Section A Geology',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 55,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
          name: 'Ops Geologist',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 2166.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 433.3,
        },
        accountable: {
          planned: 433.3,
        },
        consulted: {
          planned: 433.3,
        },
        informed: {
          planned: 433.3,
        },
        quality: {
          planned: 433.3,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:56.3245939Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:56.3245939Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51003ff8-0000-0d00-0000-6821fc290000"',
    order: 139,
    plannedWorkload: 2166.5,
    actualWorkload: 0,
    raciRoleIDs: '3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'c69315a9-107a-45a0-950f-a586bdfa38be',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 292,
    taskId: 293,
    name: 'Finalise data package for decision gates',
    description: 'Guideline for handling Business Critical Data',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 55,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '784585f7-80ff-42e9-a5cf-73655b6d4cd8',
          name: 'ExpRes Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 76.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 15.3,
        },
        accountable: {
          planned: 15.3,
        },
        consulted: {
          planned: 15.3,
        },
        informed: {
          planned: 15.3,
        },
        quality: {
          planned: 15.3,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:56.6032537Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:56.6032537Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510040f8-0000-0d00-0000-6821fc290000"',
    order: 140,
    plannedWorkload: 76.5,
    actualWorkload: 0,
    raciRoleIDs: '784585f7-80ff-42e9-a5cf-73655b6d4cd8',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '69e22949-d529-4f79-a11c-223447e57fa8',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 293,
    taskId: 294,
    name: 'Report well data to DISKOS',
    description: 'Perform Reporting of Well Data to DISKOS',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 55,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '784585f7-80ff-42e9-a5cf-73655b6d4cd8',
          name: 'ExpRes Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 15,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 3,
        },
        accountable: {
          planned: 3,
        },
        consulted: {
          planned: 3,
        },
        informed: {
          planned: 3,
        },
        quality: {
          planned: 3,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:57.0404976Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:57.0404976Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510041f8-0000-0d00-0000-6821fc290000"',
    order: 141,
    plannedWorkload: 15,
    actualWorkload: 0,
    raciRoleIDs: '784585f7-80ff-42e9-a5cf-73655b6d4cd8',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '892265fb-b231-4bd8-910d-20ac987196f4',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 294,
    taskId: 295,
    name: 'Close obligations',
    description: '',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 55,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:57.2007189Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:57.2007189Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510042f8-0000-0d00-0000-6821fc290000"',
    order: 142,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '74c1a409-817b-48f1-9d1e-e4185375d608',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 295,
    taskId: 296,
    name: 'Archive project documentation',
    description:
      'Storage of Business Critical Information for D&C, P&A, Intervention and Integrity',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 55,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:57.3626797Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:57.3626797Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510043f8-0000-0d00-0000-6821fc290000"',
    order: 143,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'fb5f2077-c55d-4869-a67b-a6df46a48585',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 55,
    taskId: 56,
    name: 'Perform integrated initial well review',
    description:
      'The Reservoir/Exploration Evaluation Team Lead shall ensure that the integrated well review takes place within two months after completion of the well.',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 4,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 158.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 31.7,
          actual: 0,
        },
        accountable: {
          planned: 31.7,
          actual: 0,
        },
        consulted: {
          planned: 31.7,
          actual: 0,
        },
        informed: {
          planned: 31.7,
          actual: 0,
        },
        quality: {
          planned: 31.7,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:57.6901631Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:15.8983516Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"510050f9-0000-0d00-0000-6821fc5b0000"',
    order: 144,
    plannedWorkload: 158.5,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '157044fd-1aa6-4590-808b-06fcb78501df',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 56,
    taskId: 297,
    name: 'Perform integrated initial well review meeting',
    description:
      'The purpose of the integrated well review meeting \n\nSummarize overall well objectives, results and lessons learned related to these topics:\n\nDevelopment wells: \n- Predicted incremental reserves vs (estimated) actuals \n - Initial well productivity (predicted vs actuals) \n - Reservoir and overburden parameters (predicted vs actuals) \n - Petrophysical evaluation and data acquisition (planned vs actuals) \n - Geosteering learnings, if relevant \n - Potential future actions on the well (interventions, surveillance) \n - Key operational learnings (summary from After Action Review)',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 56,
    hasChildren: false,
    status: 'Planned',
    type: 'Milestone',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '784585f7-80ff-42e9-a5cf-73655b6d4cd8',
          name: 'ExpRes Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 158.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 31.7,
        },
        accountable: {
          planned: 31.7,
        },
        consulted: {
          planned: 31.7,
        },
        informed: {
          planned: 31.7,
        },
        quality: {
          planned: 31.7,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:57.847132Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:57.847132Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510045f8-0000-0d00-0000-6821fc290000"',
    order: 145,
    plannedWorkload: 158.5,
    actualWorkload: 0,
    raciRoleIDs: '784585f7-80ff-42e9-a5cf-73655b6d4cd8',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '8e9efe0b-e10a-4236-940b-e5f89ca216dc',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 56,
    taskId: 57,
    name: 'Perform Integrated Final Well Review',
    description: '',
    startDate: '2025-12-07T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 84,
    progress: 0,
    parentId: 4,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 50,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 10,
          actual: 0,
        },
        accountable: {
          planned: 10,
          actual: 0,
        },
        consulted: {
          planned: 10,
          actual: 0,
        },
        informed: {
          planned: 10,
          actual: 0,
        },
        quality: {
          planned: 10,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:58.0278231Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:51:31.7753443Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"510075fb-0000-0d00-0000-6821fce30000"',
    order: 146,
    plannedWorkload: 50,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: 'b6599668-d45d-4794-a542-dd33c1cb0b57',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 57,
    taskId: 298,
    name: 'Support to integrated well review',
    description: '',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 57,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '784585f7-80ff-42e9-a5cf-73655b6d4cd8',
          name: 'ExpRes Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 50,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 10,
        },
        accountable: {
          planned: 10,
        },
        consulted: {
          planned: 10,
        },
        informed: {
          planned: 10,
        },
        quality: {
          planned: 10,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:58.20177Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:58.20177Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510048f8-0000-0d00-0000-6821fc290000"',
    order: 147,
    plannedWorkload: 50,
    actualWorkload: 0,
    raciRoleIDs: '784585f7-80ff-42e9-a5cf-73655b6d4cd8',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'e2f516e9-fbd4-4c91-a7e1-cbe4c78b86ad',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 298,
    taskId: 299,
    name: 'Evaluate to update subsurface description and models',
    description: '',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 57,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'b0972595-89be-4e7d-9086-3bba8f8d9f7a',
          name: 'Reservoir Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:58.3986451Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:58.3986451Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51004af8-0000-0d00-0000-6821fc290000"',
    order: 148,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: 'b0972595-89be-4e7d-9086-3bba8f8d9f7a',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '61dd81d0-bf45-4604-8c2e-469b29b50a27',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 299,
    taskId: 300,
    name: 'Ensure competencies (Ensure required diciplines represented)',
    description: '',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 57,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'b0972595-89be-4e7d-9086-3bba8f8d9f7a',
          name: 'Reservoir Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:58.5787758Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:58.5787758Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51004bf8-0000-0d00-0000-6821fc290000"',
    order: 149,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: 'b0972595-89be-4e7d-9086-3bba8f8d9f7a',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'e3031070-4a10-408d-9d0b-96e765a8c915',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 300,
    taskId: 301,
    name: 'Perform final/dynamic integrated well review',
    description:
      'The purpose of the dynamic integrated well review meeting:\n\n﻿Summarize overall well objectives, results and lessons learned that have been subject to update since the static well review\n﻿ - Predicted incremental reserves vs actuals\n - Production/injection rate\n - Reservoir and overburden parameters (predicted vs actuals)\n - Potential future actions on the well (interventions, surveillance), initial impact on the field, updated reservoir drainage strategy etc.',
    startDate: '2026-02-28T02:00:00.000Z',
    endDate: '2026-02-28T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 57,
    hasChildren: false,
    status: 'Planned',
    type: 'Milestone',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'b0972595-89be-4e7d-9086-3bba8f8d9f7a',
          name: 'Reservoir Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:58.819035Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:58.819035Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51004cf8-0000-0d00-0000-6821fc290000"',
    order: 150,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: 'b0972595-89be-4e7d-9086-3bba8f8d9f7a',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '28f4dcd1-6bde-4a3b-8a59-c2a258df56cb',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 301,
    taskId: 302,
    name: 'Rig Information',
    description: '',
    startDate: '2025-12-07T02:00:00.000Z',
    endDate: '2025-12-21T11:00:00.000Z',
    duration: 15,
    progress: 0,
    parentId: 57,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'b0972595-89be-4e7d-9086-3bba8f8d9f7a',
          name: 'Reservoir Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:58.979404Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:58.979404Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51004df8-0000-0d00-0000-6821fc290000"',
    order: 151,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: 'b0972595-89be-4e7d-9086-3bba8f8d9f7a',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '291f7a0f-1927-4439-a8c0-612aac194e13',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 302,
    taskId: 303,
    name: 'Attachments',
    description: '',
    startDate: '2025-12-07T02:00:00.000Z',
    endDate: '2025-12-21T11:00:00.000Z',
    duration: 15,
    progress: 0,
    parentId: 57,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'b0972595-89be-4e7d-9086-3bba8f8d9f7a',
          name: 'Reservoir Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:59.1329254Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:59.1329254Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51004ef8-0000-0d00-0000-6821fc290000"',
    order: 152,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: 'b0972595-89be-4e7d-9086-3bba8f8d9f7a',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'c79b9afa-838f-459f-9783-c7e605082de0',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 303,
    taskId: 304,
    name: 'Reference',
    description: '',
    startDate: '2025-12-07T02:00:00.000Z',
    endDate: '2025-12-21T11:00:00.000Z',
    duration: 15,
    progress: 0,
    parentId: 57,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'b0972595-89be-4e7d-9086-3bba8f8d9f7a',
          name: 'Reservoir Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:59.288162Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:59.288162Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51004ff8-0000-0d00-0000-6821fc290000"',
    order: 153,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: 'b0972595-89be-4e7d-9086-3bba8f8d9f7a',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '6037ff81-a05a-47ce-b5e4-226a9c319792',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 304,
    taskId: 305,
    name: 'Review draft program',
    description: '',
    startDate: '2025-12-17T02:00:00.000Z',
    endDate: '2025-12-21T11:00:00.000Z',
    duration: 5,
    progress: 0,
    parentId: 57,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'b0972595-89be-4e7d-9086-3bba8f8d9f7a',
          name: 'Reservoir Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:59.4484888Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:59.4484888Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510050f8-0000-0d00-0000-6821fc290000"',
    order: 154,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: 'b0972595-89be-4e7d-9086-3bba8f8d9f7a',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '99e5272e-ba6a-4caa-a6f8-acead79b45a2',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 305,
    taskId: 306,
    name: 'Update  program with feedback',
    description: '',
    startDate: '2025-12-21T02:00:00.000Z',
    endDate: '2025-12-25T11:00:00.000Z',
    duration: 5,
    progress: 0,
    parentId: 57,
    hasChildren: false,
    status: 'Planned',
    type: 'Product',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'b0972595-89be-4e7d-9086-3bba8f8d9f7a',
          name: 'Reservoir Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:59.6108716Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:59.6108716Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510051f8-0000-0d00-0000-6821fc290000"',
    order: 155,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: 'b0972595-89be-4e7d-9086-3bba8f8d9f7a',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '922ff5fd-e3d1-4ea5-b61e-08cde5c96589',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 306,
    taskId: 307,
    name: 'Approve program',
    description:
      '<p><span style=" font-style: normal; font-weight: 400;">The Drilling Programme will be approved and signed off in according to the D&amp;W Document Approval Matrix before the well construction project can continue to the Execute phase.&nbsp;</span><br></p>',
    startDate: '2025-12-25T02:00:00.000Z',
    endDate: '2025-12-27T11:00:00.000Z',
    duration: 3,
    progress: 0,
    parentId: 57,
    hasChildren: false,
    status: 'Planned',
    type: 'Milestone',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'b0972595-89be-4e7d-9086-3bba8f8d9f7a',
          name: 'Reservoir Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:59.7693105Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:59.7693105Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510054f8-0000-0d00-0000-6821fc290000"',
    order: 156,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: 'b0972595-89be-4e7d-9086-3bba8f8d9f7a',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '6980fc89-7573-4811-8327-88d3fc702fce',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 307,
    taskId: 308,
    name: 'Send program to Service Now',
    description: '',
    startDate: '2025-12-27T02:00:00.000Z',
    endDate: '2025-12-27T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 57,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'b0972595-89be-4e7d-9086-3bba8f8d9f7a',
          name: 'Reservoir Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:26:00.1222535Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:26:00.1222535Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510055f8-0000-0d00-0000-6821fc290000"',
    order: 157,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: 'b0972595-89be-4e7d-9086-3bba8f8d9f7a',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '1e089a0d-6a52-4743-a138-75526398d571',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 312,
    taskId: 2,
    name: 'Plan for execution WG1-WG2',
    description: '',
    startDate: '2025-04-24T02:00:00.000Z',
    endDate: '2025-12-07T11:00:00.000Z',
    duration: 228,
    progress: 0,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
      accountable: [
        {
          id: '3616efbc-dbf3-475d-b849-95f71abf885b',
          name: 'D&W Asset Manager',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 11797.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 2359.5,
          actual: 0,
        },
        accountable: {
          planned: 2359.5,
          actual: 0,
        },
        consulted: {
          planned: 2359.5,
          actual: 0,
        },
        informed: {
          planned: 2359.5,
          actual: 0,
        },
        quality: {
          planned: 2359.5,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:08.8956794Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:52:18.8194742Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"510011fc-0000-0d00-0000-6821fd120000"',
    order: 158,
    plannedWorkload: 11797.5,
    actualWorkload: 0,
    raciRoleIDs:
      '2a241714-efc2-444a-9c38-3ba9ee65ecbc,3616efbc-dbf3-475d-b849-95f71abf885b',
    raciValue: 'RA',
    isExpand: false,
    parentId: null,
    milestone: false,
  },
  {
    id: '5eb02979-4cf7-448a-bbd3-971161350336',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 2,
    taskId: 21,
    name: 'Project routines',
    description: 'Establish team and routines for project phase',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-04T11:00:00.000Z',
    duration: 5,
    progress: 20,
    parentId: 2,
    hasChildren: true,
    status: 'InProgress',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 407,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 81.4,
          actual: 0,
        },
        accountable: {
          planned: 81.4,
          actual: 0,
        },
        consulted: {
          planned: 81.4,
          actual: 0,
        },
        informed: {
          planned: 81.4,
          actual: 0,
        },
        quality: {
          planned: 81.4,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:09.2310992Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:51.7787576Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"5100e8f9-0000-0d00-0000-6821fc7f0000"',
    order: 159,
    plannedWorkload: 407,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '5785bf2d-e0c5-4ab0-ab2a-cc01aa040be6',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 21,
    taskId: 131,
    name: 'Verify design basis and MDWP in place',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-04T11:00:00.000Z',
    duration: 5,
    progress: 40,
    parentId: 21,
    hasChildren: false,
    status: 'InProgress',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 67.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 13.5,
        },
        accountable: {
          planned: 13.5,
        },
        consulted: {
          planned: 13.5,
        },
        informed: {
          planned: 13.5,
        },
        quality: {
          planned: 13.5,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:09.6673381Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-08T11:22:04.3398127Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"51006af7-0000-0d00-0000-6821fc250000"',
    order: 160,
    plannedWorkload: 67.5,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'ed6732fc-d465-4bef-ab54-2bb6a465cd5e',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 131,
    taskId: 132,
    name: 'Review actions/lessons learned/further work from previous phase (peer reviews)',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-03T11:00:00.000Z',
    duration: 4,
    progress: 20,
    parentId: 21,
    hasChildren: false,
    status: 'InProgress',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'd3a4406a-3216-436f-b968-523cb450f4d5',
          name: 'Team',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 158.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 31.7,
        },
        accountable: {
          planned: 31.7,
        },
        consulted: {
          planned: 31.7,
        },
        informed: {
          planned: 31.7,
        },
        quality: {
          planned: 31.7,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:09.8239131Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-08T11:23:50.9104864Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"51006df7-0000-0d00-0000-6821fc250000"',
    order: 161,
    plannedWorkload: 158.5,
    actualWorkload: 0,
    raciRoleIDs: 'd3a4406a-3216-436f-b968-523cb450f4d5',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '73691747-1216-40a8-84c1-7ffd511e829d',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 132,
    taskId: 133,
    name: 'Identify additional studies needed',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-03T11:00:00.000Z',
    duration: 4,
    progress: 0,
    parentId: 21,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'd3a4406a-3216-436f-b968-523cb450f4d5',
          name: 'Team',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 26,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 5.2,
        },
        accountable: {
          planned: 5.2,
        },
        consulted: {
          planned: 5.2,
        },
        informed: {
          planned: 5.2,
        },
        quality: {
          planned: 5.2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:10.0122074Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:10.0122074Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51006ef7-0000-0d00-0000-6821fc250000"',
    order: 162,
    plannedWorkload: 26,
    actualWorkload: 0,
    raciRoleIDs: 'd3a4406a-3216-436f-b968-523cb450f4d5',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'bbda2a1a-2d55-4001-b3c4-a4812b081645',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 133,
    taskId: 135,
    name: 'Hold kick off session',
    description: '',
    startDate: '2025-10-04T02:00:00.000Z',
    endDate: '2025-10-04T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 21,
    hasChildren: false,
    status: 'Planned',
    type: 'Meeting',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 155,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 31,
        },
        accountable: {
          planned: 31,
        },
        consulted: {
          planned: 31,
        },
        informed: {
          planned: 31,
        },
        quality: {
          planned: 31,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:10.6524281Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:10.6524281Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510070f7-0000-0d00-0000-6821fc250000"',
    order: 163,
    plannedWorkload: 155,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '5bdb8bc1-5444-450c-b685-70fe37005d27',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 21,
    taskId: 22,
    name: 'MLC',
    description:
      'MLC 2.0 focuses on total cost delivery of the well, giving predictability for all parties in the Alliance and at the same time catering for a cost-efficient operation. MLC agreement should be made during the Plan for Execution and no less than 6 months before spud.',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-15T11:00:00.000Z',
    duration: 16,
    progress: 0,
    parentId: 2,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 133,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 26.6,
          actual: 0,
        },
        accountable: {
          planned: 26.6,
          actual: 0,
        },
        consulted: {
          planned: 26.6,
          actual: 0,
        },
        informed: {
          planned: 26.6,
          actual: 0,
        },
        quality: {
          planned: 26.6,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:11.0887341Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:57.6824665Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"510002fa-0000-0d00-0000-6821fc850000"',
    order: 164,
    plannedWorkload: 133,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: 'af082ee6-9024-4d46-9239-66e84a74fd14',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 22,
    taskId: 136,
    name: 'Decide on MLC kick of session date',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-09-30T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 22,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'd3a4406a-3216-436f-b968-523cb450f4d5',
          name: 'Team',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 6.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 1.3,
        },
        accountable: {
          planned: 1.3,
        },
        consulted: {
          planned: 1.3,
        },
        informed: {
          planned: 1.3,
        },
        quality: {
          planned: 1.3,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:11.4249803Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:11.4249803Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510072f7-0000-0d00-0000-6821fc250000"',
    order: 165,
    plannedWorkload: 6.5,
    actualWorkload: 0,
    raciRoleIDs: 'd3a4406a-3216-436f-b968-523cb450f4d5',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'd80b4e38-3ea8-4229-bbed-1427dab2f183',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 136,
    taskId: 137,
    name: 'Establish MLC 2.0 according to guidelines',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-09-30T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 22,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 11,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 2.2,
        },
        accountable: {
          planned: 2.2,
        },
        consulted: {
          planned: 2.2,
        },
        informed: {
          planned: 2.2,
        },
        quality: {
          planned: 2.2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:11.5833145Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:11.5833145Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510073f7-0000-0d00-0000-6821fc250000"',
    order: 166,
    plannedWorkload: 11,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'e35bc26c-2ba2-4fce-a9f3-499ba7d9bff3',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 137,
    taskId: 138,
    name: 'Prepare draft MLC decision package',
    description: '',
    startDate: '2025-10-01T02:00:00.000Z',
    endDate: '2025-10-08T11:00:00.000Z',
    duration: 8,
    progress: 0,
    parentId: 22,
    hasChildren: false,
    status: 'Planned',
    type: 'Product',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 54,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 10.8,
        },
        accountable: {
          planned: 10.8,
        },
        consulted: {
          planned: 10.8,
        },
        informed: {
          planned: 10.8,
        },
        quality: {
          planned: 10.8,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:11.9161186Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:11.9161186Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510074f7-0000-0d00-0000-6821fc250000"',
    order: 167,
    plannedWorkload: 54,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '25ba739e-1541-47e2-9462-424083a38595',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 138,
    taskId: 139,
    name: 'MLC workshop with alliance partners',
    description: '',
    startDate: '2025-10-08T02:00:00.000Z',
    endDate: '2025-10-08T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 22,
    hasChildren: false,
    status: 'Planned',
    type: 'Meeting',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'd3a4406a-3216-436f-b968-523cb450f4d5',
          name: 'Team',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 56.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 11.3,
        },
        accountable: {
          planned: 11.3,
        },
        consulted: {
          planned: 11.3,
        },
        informed: {
          planned: 11.3,
        },
        quality: {
          planned: 11.3,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:12.0667077Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:12.0667077Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510075f7-0000-0d00-0000-6821fc250000"',
    order: 168,
    plannedWorkload: 56.5,
    actualWorkload: 0,
    raciRoleIDs: 'd3a4406a-3216-436f-b968-523cb450f4d5',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'ac6d0e12-3b37-4aee-bc74-b3d033f641af',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 139,
    taskId: 140,
    name: 'Land MLC benchmark',
    description: '4 weeks prior to Spud',
    startDate: '2025-10-08T02:00:00.000Z',
    endDate: '2025-10-13T11:00:00.000Z',
    duration: 6,
    progress: 0,
    parentId: 22,
    hasChildren: false,
    status: 'Planned',
    type: 'Product',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 1,
        },
        accountable: {
          planned: 1,
        },
        consulted: {
          planned: 1,
        },
        informed: {
          planned: 1,
        },
        quality: {
          planned: 1,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:12.4904014Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:12.4904014Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510076f7-0000-0d00-0000-6821fc250000"',
    order: 169,
    plannedWorkload: 5,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '1cec75be-9ab5-4106-8835-a662bbd6880f',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 140,
    taskId: 141,
    name: 'MLC approval',
    description: '',
    startDate: '2025-10-13T02:00:00.000Z',
    endDate: '2025-10-15T11:00:00.000Z',
    duration: 3,
    progress: 0,
    parentId: 22,
    hasChildren: false,
    status: 'Planned',
    type: 'Milestone',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:12.6855661Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:12.6855661Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510077f7-0000-0d00-0000-6821fc250000"',
    order: 170,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '2b2fbfe3-734a-48d3-8f5d-0d78fd9d1aa2',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 22,
    taskId: 23,
    name: 'Well engineering',
    description:
      'Taking the draft plans from the previous phase and verifying or adjusting these to be ready to use. This activity is dependent on no further changes to PPFG.',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 2,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 1144,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 228.79999999999995,
          actual: 0,
        },
        accountable: {
          planned: 228.79999999999995,
          actual: 0,
        },
        consulted: {
          planned: 228.79999999999995,
          actual: 0,
        },
        informed: {
          planned: 228.79999999999995,
          actual: 0,
        },
        quality: {
          planned: 228.79999999999995,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:13.0911804Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:51:31.7884926Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"510076fb-0000-0d00-0000-6821fce30000"',
    order: 171,
    plannedWorkload: 1144,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '6479dced-8dd9-47c0-a5c2-824a3baf895f',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 23,
    taskId: 142,
    name: 'Review Lessons learned (iqx)',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 23,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 68.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 13.7,
        },
        accountable: {
          planned: 13.7,
        },
        consulted: {
          planned: 13.7,
        },
        informed: {
          planned: 13.7,
        },
        quality: {
          planned: 13.7,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:13.5572726Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:13.5572726Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510079f7-0000-0d00-0000-6821fc250000"',
    order: 172,
    plannedWorkload: 68.5,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '4b0ff414-5e55-4e72-b7dd-79b5b6a93fcc',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 142,
    taskId: 143,
    name: 'Finalize Pore and Fracture pressure profile',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 23,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
          name: 'Ops Geologist',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 101,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 20.2,
        },
        accountable: {
          planned: 20.2,
        },
        consulted: {
          planned: 20.2,
        },
        informed: {
          planned: 20.2,
        },
        quality: {
          planned: 20.2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:13.9821925Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:13.9821925Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51007af7-0000-0d00-0000-6821fc250000"',
    order: 173,
    plannedWorkload: 101,
    actualWorkload: 0,
    raciRoleIDs: '3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '49d70d7b-3762-4f24-96b3-19fb9fd1568d',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 143,
    taskId: 144,
    name: 'Detailed total depth criteria for hole sections',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 23,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 39,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 7.8,
        },
        accountable: {
          planned: 7.8,
        },
        consulted: {
          planned: 7.8,
        },
        informed: {
          planned: 7.8,
        },
        quality: {
          planned: 7.8,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:14.1372184Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:14.1372184Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51007bf7-0000-0d00-0000-6821fc250000"',
    order: 174,
    plannedWorkload: 39,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '29aca1ad-e641-4c51-9a34-1ebcc82cac5f',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 144,
    taskId: 145,
    name: 'Finalize casing design',
    description:
      'Including Casing wear analysis. Ensure casing design is aligned with material selection report.',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 23,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 72.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 14.5,
        },
        accountable: {
          planned: 14.5,
        },
        consulted: {
          planned: 14.5,
        },
        informed: {
          planned: 14.5,
        },
        quality: {
          planned: 14.5,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:14.2976372Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:14.2976372Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51007cf7-0000-0d00-0000-6821fc250000"',
    order: 175,
    plannedWorkload: 72.5,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'df6c66be-0fc1-47f2-928b-db8f37e11780',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 145,
    taskId: 146,
    name: 'Finalize mud program',
    description: 'Service provider to provide input.',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 23,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 36.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 7.3,
        },
        accountable: {
          planned: 7.3,
        },
        consulted: {
          planned: 7.3,
        },
        informed: {
          planned: 7.3,
        },
        quality: {
          planned: 7.3,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:14.674708Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:14.674708Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51007df7-0000-0d00-0000-6821fc250000"',
    order: 176,
    plannedWorkload: 36.5,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '4058e008-7a80-4052-9e1b-3493e689fc86',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 146,
    taskId: 147,
    name: 'Finalize cement program',
    description: 'Service provider to provide input.',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 23,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 36.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 7.3,
        },
        accountable: {
          planned: 7.3,
        },
        consulted: {
          planned: 7.3,
        },
        informed: {
          planned: 7.3,
        },
        quality: {
          planned: 7.3,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:14.8313374Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:14.8313374Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51007ef7-0000-0d00-0000-6821fc250000"',
    order: 177,
    plannedWorkload: 36.5,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '2312f082-99e0-4d94-acb3-6c4145d2ea3b',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 147,
    taskId: 148,
    name: 'Perform Torque, Drag and Hydraulics analysis for drilling phase.',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 23,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 100,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 20,
        },
        accountable: {
          planned: 20,
        },
        consulted: {
          planned: 20,
        },
        informed: {
          planned: 20,
        },
        quality: {
          planned: 20,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:14.9868434Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:14.9868434Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51007ff7-0000-0d00-0000-6821fc250000"',
    order: 178,
    plannedWorkload: 100,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '54faf4ff-ae42-421e-ba7f-dc47fc2613c7',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 148,
    taskId: 149,
    name: 'Perform kick tolerance',
    description: 'Including formation integrity and Leak-off test program',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 23,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 40,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 8,
        },
        accountable: {
          planned: 8,
        },
        consulted: {
          planned: 8,
        },
        informed: {
          planned: 8,
        },
        quality: {
          planned: 8,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:15.1437151Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:15.1437151Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510080f7-0000-0d00-0000-6821fc250000"',
    order: 179,
    plannedWorkload: 40,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'ea264da6-5459-4ad5-a7ae-1f2f5583fd6a',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 149,
    taskId: 150,
    name: 'Detailed data acquisition plan',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 23,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '816a5caf-0148-4ac6-8cac-f880a33097e1',
          name: 'Petrophysicist',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 31.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 6.3,
        },
        accountable: {
          planned: 6.3,
        },
        consulted: {
          planned: 6.3,
        },
        informed: {
          planned: 6.3,
        },
        quality: {
          planned: 6.3,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:15.4764442Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:15.4764442Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510081f7-0000-0d00-0000-6821fc250000"',
    order: 180,
    plannedWorkload: 31.5,
    actualWorkload: 0,
    raciRoleIDs: '816a5caf-0148-4ac6-8cac-f880a33097e1',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'e442a2da-d7b9-4c87-ae37-2b3f9c91f98c',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 150,
    taskId: 151,
    name: 'Slot recovery requirements (if applicable)',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-04T11:00:00.000Z',
    duration: 5,
    progress: 0,
    parentId: 23,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:15.6337271Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:15.6337271Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510082f7-0000-0d00-0000-6821fc250000"',
    order: 181,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '9dc21e02-4774-4b4c-a196-adddbc29a5fd',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 151,
    taskId: 152,
    name: 'Wellhead fatique analyse  (if applicable)',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 23,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '6c5c845c-dfda-458a-be4d-b0e6fddd2646',
          name: 'Wellhead Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:15.7926351Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:15.7926351Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510083f7-0000-0d00-0000-6821fc250000"',
    order: 182,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '6c5c845c-dfda-458a-be4d-b0e6fddd2646',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '98932085-9cc0-4fd3-80f3-56209fa52cab',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 152,
    taskId: 153,
    name: 'Finalize fluid design for completion phase',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 23,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 36.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 7.3,
        },
        accountable: {
          planned: 7.3,
        },
        consulted: {
          planned: 7.3,
        },
        informed: {
          planned: 7.3,
        },
        quality: {
          planned: 7.3,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:15.9633021Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:15.9633021Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510084f7-0000-0d00-0000-6821fc250000"',
    order: 183,
    plannedWorkload: 36.5,
    actualWorkload: 0,
    raciRoleIDs: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '3a021c79-eed4-4f12-82c8-f78537c6c82e',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 153,
    taskId: 154,
    name: 'Finalize Completion design',
    description:
      'Ensure completion design is aligned with material selection report, verify Well barrier assessment and intervention in the future',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 23,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 300,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 60,
        },
        accountable: {
          planned: 60,
        },
        consulted: {
          planned: 60,
        },
        informed: {
          planned: 60,
        },
        quality: {
          planned: 60,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:16.1357531Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:16.1357531Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510085f7-0000-0d00-0000-6821fc250000"',
    order: 184,
    plannedWorkload: 300,
    actualWorkload: 0,
    raciRoleIDs: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '46972f60-1d85-49ab-ad08-ade9b3e661de',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 154,
    taskId: 155,
    name: 'Perform Torque, Drag, and Hydraulics analysis for the completion phase.',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 23,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 100,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 20,
        },
        accountable: {
          planned: 20,
        },
        consulted: {
          planned: 20,
        },
        informed: {
          planned: 20,
        },
        quality: {
          planned: 20,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:16.5488998Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:16.5488998Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510086f7-0000-0d00-0000-6821fc250000"',
    order: 185,
    plannedWorkload: 100,
    actualWorkload: 0,
    raciRoleIDs: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '2f249b22-d95a-4c5a-ae3a-2466561bfe92',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 155,
    taskId: 156,
    name: 'Chemical injection design (if applicable)',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 23,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 35,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 7,
        },
        accountable: {
          planned: 7,
        },
        consulted: {
          planned: 7,
        },
        informed: {
          planned: 7,
        },
        quality: {
          planned: 7,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:16.7145959Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:16.7145959Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510089f7-0000-0d00-0000-6821fc250000"',
    order: 186,
    plannedWorkload: 35,
    actualWorkload: 0,
    raciRoleIDs: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '7dd2eaf4-b1c0-40f8-bad6-c19086edd74f',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 156,
    taskId: 157,
    name: 'Gas lift design (if applicable)',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 23,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 45,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 9,
        },
        accountable: {
          planned: 9,
        },
        consulted: {
          planned: 9,
        },
        informed: {
          planned: 9,
        },
        quality: {
          planned: 9,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:16.9393242Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:16.9393242Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51008af7-0000-0d00-0000-6821fc250000"',
    order: 187,
    plannedWorkload: 45,
    actualWorkload: 0,
    raciRoleIDs: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '79b2b096-9b77-4b6e-9d9a-1fbd36b01ce8',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 157,
    taskId: 158,
    name: 'Stimulation design (if applicable)',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 23,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '3e405b6b-ddb9-4bc9-aa11-7264be76e029',
          name: 'Stimulation Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 78.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 15.7,
          actual: 0,
        },
        accountable: {
          planned: 15.7,
          actual: 0,
        },
        consulted: {
          planned: 15.7,
          actual: 0,
        },
        informed: {
          planned: 15.7,
          actual: 0,
        },
        quality: {
          planned: 15.7,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:17.1418469Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:48:46.8852691Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"5100baf8-0000-0d00-0000-6821fc3e0000"',
    order: 188,
    plannedWorkload: 78.5,
    actualWorkload: 0,
    raciRoleIDs: '3e405b6b-ddb9-4bc9-aa11-7264be76e029',
    raciValue: 'R',
    isExpand: false,
    milestone: false,
  },
  {
    id: '47677849-3d5a-4ea3-8b55-7835c90566aa',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 158,
    taskId: 160,
    name: 'Create Well Barrier Schematics for the each phase.',
    description: 'Identify wellbarrier elements',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 158,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 78.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 15.7,
        },
        accountable: {
          planned: 15.7,
        },
        consulted: {
          planned: 15.7,
        },
        informed: {
          planned: 15.7,
        },
        quality: {
          planned: 15.7,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:17.4520914Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-28T11:34:48.0688258Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"51008df7-0000-0d00-0000-6821fc250000"',
    order: 189,
    plannedWorkload: 78.5,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'a1e881a0-3e24-465a-b74f-348a349f93b9',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 158,
    taskId: 159,
    name: 'Intervention designs and check (if applicable)',
    description: '',
    startDate: '2025-10-23T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 8,
    progress: 0,
    parentId: 23,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '42508365-80ee-4f26-8147-a574b719c766',
          name: 'Intervention Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 23.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 4.7,
        },
        accountable: {
          planned: 4.7,
        },
        consulted: {
          planned: 4.7,
        },
        informed: {
          planned: 4.7,
        },
        quality: {
          planned: 4.7,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:17.2982765Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:17.2982765Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51008cf7-0000-0d00-0000-6821fc250000"',
    order: 190,
    plannedWorkload: 23.5,
    actualWorkload: 0,
    raciRoleIDs: '42508365-80ee-4f26-8147-a574b719c766',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'de4d2b22-bcf8-4989-a9d5-c0a25f035dd2',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 23,
    taskId: 24,
    name: 'CWP session 454',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 2,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 303,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 60.599999999999994,
          actual: 0,
        },
        accountable: {
          planned: 60.599999999999994,
          actual: 0,
        },
        consulted: {
          planned: 60.599999999999994,
          actual: 0,
        },
        informed: {
          planned: 60.599999999999994,
          actual: 0,
        },
        quality: {
          planned: 60.599999999999994,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:17.7651495Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:25.9746181Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"51007ef9-0000-0d00-0000-6821fc650000"',
    order: 191,
    plannedWorkload: 303,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '047a1c30-08a7-45f9-9134-1dc3b4a7eb3a',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 24,
    taskId: 162,
    name: 'Wellbore placement  and relief wells',
    description: 'CWP sessions takes a lot of time. Placeholder in calendars.',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 24,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 56.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 11.3,
        },
        accountable: {
          planned: 11.3,
        },
        consulted: {
          planned: 11.3,
        },
        informed: {
          planned: 11.3,
        },
        quality: {
          planned: 11.3,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:17.9221648Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:17.9221648Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51008ff7-0000-0d00-0000-6821fc250000"',
    order: 192,
    plannedWorkload: 56.5,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'e77b98c1-08b6-4811-88b8-868a6ff76131',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 162,
    taskId: 163,
    name: 'CWP session',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 24,
    hasChildren: false,
    status: 'Planned',
    type: 'Meeting',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 246.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 49.3,
        },
        accountable: {
          planned: 49.3,
        },
        consulted: {
          planned: 49.3,
        },
        informed: {
          planned: 49.3,
        },
        quality: {
          planned: 49.3,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:18.2838994Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:18.2838994Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510090f7-0000-0d00-0000-6821fc250000"',
    order: 193,
    plannedWorkload: 246.5,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '6ee67b51-bc71-4381-b377-58c9aa8f8076',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 24,
    taskId: 25,
    name: 'Risk management',
    description: 'Update and verify risks',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 2,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 423.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 84.7,
          actual: 0,
        },
        accountable: {
          planned: 84.7,
          actual: 0,
        },
        consulted: {
          planned: 84.7,
          actual: 0,
        },
        informed: {
          planned: 84.7,
          actual: 0,
        },
        quality: {
          planned: 84.7,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:18.4440151Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:25.9068813Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"51007df9-0000-0d00-0000-6821fc650000"',
    order: 194,
    plannedWorkload: 423.5,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: 'fb1c366e-b553-4af9-a56a-077107716abe',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 25,
    taskId: 164,
    name: 'Ensure all mitigating actions in Excel risk register and PIMS are implemented into plans',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 25,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 115,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 23,
        },
        accountable: {
          planned: 23,
        },
        consulted: {
          planned: 23,
        },
        informed: {
          planned: 23,
        },
        quality: {
          planned: 23,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:18.6028242Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:18.6028242Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510092f7-0000-0d00-0000-6821fc250000"',
    order: 195,
    plannedWorkload: 115,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'd5e636a2-a4f3-4eeb-adb4-5dfc9431255d',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 164,
    taskId: 165,
    name: 'Document and follow up new risks (if applicable)',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 25,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 308.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 61.7,
        },
        accountable: {
          planned: 61.7,
        },
        consulted: {
          planned: 61.7,
        },
        informed: {
          planned: 61.7,
        },
        quality: {
          planned: 61.7,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:18.7609324Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:18.7609324Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510093f7-0000-0d00-0000-6821fc250000"',
    order: 196,
    plannedWorkload: 308.5,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '619d07b4-afb8-4001-a06e-48fa270b00b2',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 25,
    taskId: 26,
    name: 'Equipment plan',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 2,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 183.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 36.7,
          actual: 0,
        },
        accountable: {
          planned: 36.7,
          actual: 0,
        },
        consulted: {
          planned: 36.7,
          actual: 0,
        },
        informed: {
          planned: 36.7,
          actual: 0,
        },
        quality: {
          planned: 36.7,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:18.9289913Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:48:48.9890421Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"5100c1f8-0000-0d00-0000-6821fc400000"',
    order: 197,
    plannedWorkload: 183.5,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '2eaf3586-1ea9-49d6-892e-5d62ae35661a',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 26,
    taskId: 166,
    name: 'Prepare Master Equipment List (MEL)',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 26,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 58.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 11.7,
        },
        accountable: {
          planned: 11.7,
        },
        consulted: {
          planned: 11.7,
        },
        informed: {
          planned: 11.7,
        },
        quality: {
          planned: 11.7,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:19.1334787Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:19.1334787Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510095f7-0000-0d00-0000-6821fc250000"',
    order: 198,
    plannedWorkload: 58.5,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'd9892ba0-f7c7-402a-8d22-2e9978288c7e',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 166,
    taskId: 167,
    name: 'Prepare requisitions in SAP',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 26,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 50,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 10,
        },
        accountable: {
          planned: 10,
        },
        consulted: {
          planned: 10,
        },
        informed: {
          planned: 10,
        },
        quality: {
          planned: 10,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:19.3462802Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:19.3462802Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510096f7-0000-0d00-0000-6821fc250000"',
    order: 199,
    plannedWorkload: 50,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'bcb5fa34-5cee-4b25-987b-3bc4fa6f2865',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 167,
    taskId: 168,
    name: 'Prepare logistics plan',
    description: '',
    startDate: '2025-10-28T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 3,
    progress: 0,
    parentId: 26,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 50,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 10,
        },
        accountable: {
          planned: 10,
        },
        consulted: {
          planned: 10,
        },
        informed: {
          planned: 10,
        },
        quality: {
          planned: 10,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:19.536275Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:19.536275Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510097f7-0000-0d00-0000-6821fc250000"',
    order: 200,
    plannedWorkload: 50,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'ff8af960-a2c7-43e1-a034-831f594ab5cc',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 168,
    taskId: 169,
    name: 'Set up WELS/KABAL and Keystone timeplanner',
    description: '',
    startDate: '2025-10-28T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 3,
    progress: 0,
    parentId: 26,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'b23114b9-f524-4dbe-b194-e97a4df0612f',
          name: 'Logistic Rep',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 25,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 5,
        },
        accountable: {
          planned: 5,
        },
        consulted: {
          planned: 5,
        },
        informed: {
          planned: 5,
        },
        quality: {
          planned: 5,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:19.7409522Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:19.7409522Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510098f7-0000-0d00-0000-6821fc250000"',
    order: 201,
    plannedWorkload: 25,
    actualWorkload: 0,
    raciRoleIDs: 'b23114b9-f524-4dbe-b194-e97a4df0612f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'b13590e9-4f46-469f-946d-b16ad01aefc5',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 26,
    taskId: 27,
    name: 'Time and cost estimation',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 2,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 329,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 65.8,
        },
        accountable: {
          planned: 65.8,
        },
        consulted: {
          planned: 65.8,
        },
        informed: {
          planned: 65.8,
        },
        quality: {
          planned: 65.8,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:19.9334848Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:19.9334848Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510099f7-0000-0d00-0000-6821fc250000"',
    order: 202,
    plannedWorkload: 329,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '699a856c-5dba-48f9-911d-39411ba573f4',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 27,
    taskId: 28,
    name: 'Drilling Program',
    description: '',
    startDate: '2025-10-30T02:00:00.000Z',
    endDate: '2025-11-13T11:00:00.000Z',
    duration: 15,
    progress: 0,
    parentId: 2,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 258,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 51.599999999999994,
          actual: 0,
        },
        accountable: {
          planned: 51.599999999999994,
          actual: 0,
        },
        consulted: {
          planned: 51.599999999999994,
          actual: 0,
        },
        informed: {
          planned: 51.599999999999994,
          actual: 0,
        },
        quality: {
          planned: 51.599999999999994,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:20.3070919Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:50:29.1663226Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"510081fa-0000-0d00-0000-6821fca50000"',
    order: 203,
    plannedWorkload: 258,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '744420d4-bafc-4534-b6b9-07cf0b416ef4',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 28,
    taskId: 170,
    name: 'General Information',
    description: '',
    startDate: '2025-10-30T02:00:00.000Z',
    endDate: '2025-11-13T11:00:00.000Z',
    duration: 15,
    progress: 0,
    parentId: 28,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 10,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 2,
        },
        accountable: {
          planned: 2,
        },
        consulted: {
          planned: 2,
        },
        informed: {
          planned: 2,
        },
        quality: {
          planned: 2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:20.6748943Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:20.6748943Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51009bf7-0000-0d00-0000-6821fc260000"',
    order: 204,
    plannedWorkload: 10,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '281c3597-99c4-41a4-9e83-ff1995cda9f2',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 170,
    taskId: 171,
    name: 'HSEQ',
    description: '',
    startDate: '2025-10-30T02:00:00.000Z',
    endDate: '2025-11-13T11:00:00.000Z',
    duration: 15,
    progress: 0,
    parentId: 28,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
          name: 'Ops Geologist',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 10,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 2,
        },
        accountable: {
          planned: 2,
        },
        consulted: {
          planned: 2,
        },
        informed: {
          planned: 2,
        },
        quality: {
          planned: 2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:20.8272833Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:20.8272833Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51009cf7-0000-0d00-0000-6821fc260000"',
    order: 205,
    plannedWorkload: 10,
    actualWorkload: 0,
    raciRoleIDs: '3274ba86-3b42-4d6c-839d-3291ab9ab7b6',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '8f3f8cd4-479c-40c6-bb14-b939c0ed6338',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 171,
    taskId: 172,
    name: 'Geological Summary',
    description: '',
    startDate: '2025-10-30T02:00:00.000Z',
    endDate: '2025-11-13T11:00:00.000Z',
    duration: 15,
    progress: 0,
    parentId: 28,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 35,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 7,
        },
        accountable: {
          planned: 7,
        },
        consulted: {
          planned: 7,
        },
        informed: {
          planned: 7,
        },
        quality: {
          planned: 7,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:20.9797351Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:20.9797351Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51009df7-0000-0d00-0000-6821fc260000"',
    order: 206,
    plannedWorkload: 35,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '9a4f3fd9-aca6-4b1e-b12f-51ceb42b9e3b',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 172,
    taskId: 173,
    name: 'Subsurface Design Basis',
    description: '',
    startDate: '2025-10-30T02:00:00.000Z',
    endDate: '2025-11-13T11:00:00.000Z',
    duration: 15,
    progress: 0,
    parentId: 28,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 35,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 7,
        },
        accountable: {
          planned: 7,
        },
        consulted: {
          planned: 7,
        },
        informed: {
          planned: 7,
        },
        quality: {
          planned: 7,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:21.1314365Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:21.1314365Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51009ef7-0000-0d00-0000-6821fc260000"',
    order: 207,
    plannedWorkload: 35,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '097dff11-bc10-4891-a104-ab0b52d2c1cb',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 173,
    taskId: 174,
    name: 'Formation Evaluation',
    description: '',
    startDate: '2025-10-30T02:00:00.000Z',
    endDate: '2025-11-13T11:00:00.000Z',
    duration: 15,
    progress: 0,
    parentId: 28,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 35,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 7,
        },
        accountable: {
          planned: 7,
        },
        consulted: {
          planned: 7,
        },
        informed: {
          planned: 7,
        },
        quality: {
          planned: 7,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:21.2851194Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:21.2851194Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51009ff7-0000-0d00-0000-6821fc260000"',
    order: 208,
    plannedWorkload: 35,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '981c5312-8d57-4ea6-9d54-766f228d287f',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 174,
    taskId: 175,
    name: 'Well Design',
    description: '',
    startDate: '2025-10-30T02:00:00.000Z',
    endDate: '2025-11-13T11:00:00.000Z',
    duration: 15,
    progress: 0,
    parentId: 28,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 49,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 9.8,
        },
        accountable: {
          planned: 9.8,
        },
        consulted: {
          planned: 9.8,
        },
        informed: {
          planned: 9.8,
        },
        quality: {
          planned: 9.8,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:21.4475136Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:21.4475136Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100a0f7-0000-0d00-0000-6821fc260000"',
    order: 209,
    plannedWorkload: 49,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'd2bc280d-e1fa-4a8c-ba2a-eb72aec5aaec',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 175,
    taskId: 176,
    name: 'Operational Summary',
    description: '',
    startDate: '2025-10-30T02:00:00.000Z',
    endDate: '2025-11-13T11:00:00.000Z',
    duration: 15,
    progress: 0,
    parentId: 28,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 49,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 9.8,
        },
        accountable: {
          planned: 9.8,
        },
        consulted: {
          planned: 9.8,
        },
        informed: {
          planned: 9.8,
        },
        quality: {
          planned: 9.8,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:21.6052127Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:21.6052127Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100a1f7-0000-0d00-0000-6821fc260000"',
    order: 210,
    plannedWorkload: 49,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '319d3417-2e8d-48e8-902b-0460b0e773f4',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 176,
    taskId: 177,
    name: 'Operational Sequence/Timeplan',
    description: '',
    startDate: '2025-10-30T02:00:00.000Z',
    endDate: '2025-11-13T11:00:00.000Z',
    duration: 15,
    progress: 0,
    parentId: 28,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 35,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 7,
        },
        accountable: {
          planned: 7,
        },
        consulted: {
          planned: 7,
        },
        informed: {
          planned: 7,
        },
        quality: {
          planned: 7,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:21.7630891Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:21.7630891Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100a2f7-0000-0d00-0000-6821fc260000"',
    order: 211,
    plannedWorkload: 35,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'f3deb99b-3c68-4c05-8499-55bcece8844e',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 28,
    taskId: 29,
    name: 'Completion Program',
    description: '',
    startDate: '2025-10-30T02:00:00.000Z',
    endDate: '2025-11-19T11:00:00.000Z',
    duration: 21,
    progress: 0,
    parentId: 2,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 297.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 59.5,
          actual: 0,
        },
        accountable: {
          planned: 59.5,
          actual: 0,
        },
        consulted: {
          planned: 59.5,
          actual: 0,
        },
        informed: {
          planned: 59.5,
          actual: 0,
        },
        quality: {
          planned: 59.5,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:21.9186134Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:50:31.9955171Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"51008afa-0000-0d00-0000-6821fca70000"',
    order: 212,
    plannedWorkload: 297.5,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '93ea7935-4ec6-4ec7-b8c2-839478a2e168',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 29,
    taskId: 178,
    name: 'General chapter',
    description: '',
    startDate: '2025-10-30T02:00:00.000Z',
    endDate: '2025-11-13T11:00:00.000Z',
    duration: 15,
    progress: 0,
    parentId: 29,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 10,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 2,
        },
        accountable: {
          planned: 2,
        },
        consulted: {
          planned: 2,
        },
        informed: {
          planned: 2,
        },
        quality: {
          planned: 2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:22.332654Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:22.332654Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100a4f7-0000-0d00-0000-6821fc260000"',
    order: 213,
    plannedWorkload: 10,
    actualWorkload: 0,
    raciRoleIDs: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '9b350418-5d88-48b4-9c69-995f473ee86c',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 178,
    taskId: 179,
    name: 'HSEQ chapter',
    description: '',
    startDate: '2025-10-30T02:00:00.000Z',
    endDate: '2025-11-13T11:00:00.000Z',
    duration: 15,
    progress: 0,
    parentId: 29,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'b23114b9-f524-4dbe-b194-e97a4df0612f',
          name: 'Logistic Rep',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 10,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 2,
        },
        accountable: {
          planned: 2,
        },
        consulted: {
          planned: 2,
        },
        informed: {
          planned: 2,
        },
        quality: {
          planned: 2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:22.4998226Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:22.4998226Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100a5f7-0000-0d00-0000-6821fc260000"',
    order: 214,
    plannedWorkload: 10,
    actualWorkload: 0,
    raciRoleIDs: 'b23114b9-f524-4dbe-b194-e97a4df0612f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '8a857f9d-ce07-4b51-b20e-60929983c4dc',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 179,
    taskId: 180,
    name: 'Well design chapters',
    description: '',
    startDate: '2025-10-30T02:00:00.000Z',
    endDate: '2025-11-13T11:00:00.000Z',
    duration: 15,
    progress: 0,
    parentId: 29,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 77.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 15.5,
        },
        accountable: {
          planned: 15.5,
        },
        consulted: {
          planned: 15.5,
        },
        informed: {
          planned: 15.5,
        },
        quality: {
          planned: 15.5,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:22.6918466Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:22.6918466Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100a6f7-0000-0d00-0000-6821fc260000"',
    order: 215,
    plannedWorkload: 77.5,
    actualWorkload: 0,
    raciRoleIDs: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '6905daaf-55bd-430c-8871-c5518f1fde98',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 180,
    taskId: 181,
    name: 'Operational sequence and technical data chapters and appendix.',
    description: '',
    startDate: '2025-10-30T02:00:00.000Z',
    endDate: '2025-11-13T11:00:00.000Z',
    duration: 15,
    progress: 0,
    parentId: 29,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 77.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 15.5,
        },
        accountable: {
          planned: 15.5,
        },
        consulted: {
          planned: 15.5,
        },
        informed: {
          planned: 15.5,
        },
        quality: {
          planned: 15.5,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:22.8633195Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:22.8633195Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100a7f7-0000-0d00-0000-6821fc260000"',
    order: 216,
    plannedWorkload: 77.5,
    actualWorkload: 0,
    raciRoleIDs: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '796a64a7-609b-4b8c-b70c-8a24e6a1eceb',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 181,
    taskId: 182,
    name: 'Review draft  program',
    description: '',
    startDate: '2025-11-09T02:00:00.000Z',
    endDate: '2025-11-13T11:00:00.000Z',
    duration: 5,
    progress: 0,
    parentId: 29,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 81,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 16.2,
        },
        accountable: {
          planned: 16.2,
        },
        consulted: {
          planned: 16.2,
        },
        informed: {
          planned: 16.2,
        },
        quality: {
          planned: 16.2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:23.0410221Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:23.0410221Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100a8f7-0000-0d00-0000-6821fc260000"',
    order: 217,
    plannedWorkload: 81,
    actualWorkload: 0,
    raciRoleIDs: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '51de2541-bad8-4cc3-a2ad-bf0361a8322d',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 182,
    taskId: 183,
    name: 'Update  program with feedback',
    description: '',
    startDate: '2025-11-13T02:00:00.000Z',
    endDate: '2025-11-17T11:00:00.000Z',
    duration: 5,
    progress: 0,
    parentId: 29,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 36.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 7.3,
        },
        accountable: {
          planned: 7.3,
        },
        consulted: {
          planned: 7.3,
        },
        informed: {
          planned: 7.3,
        },
        quality: {
          planned: 7.3,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:23.2010684Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:23.2010684Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100abf7-0000-0d00-0000-6821fc260000"',
    order: 218,
    plannedWorkload: 36.5,
    actualWorkload: 0,
    raciRoleIDs: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '553c762a-ba62-4607-9720-afb026a74239',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 183,
    taskId: 184,
    name: 'Approve program',
    description:
      '<p><span style=" font-style: normal; font-weight: 400;">The Completion Programme will be approved and signed off in a according to the D&amp;W Document Approval Matrix. This can be done after the project has formally entered the Execute phase.</span><br></p>',
    startDate: '2025-11-17T02:00:00.000Z',
    endDate: '2025-11-19T11:00:00.000Z',
    duration: 3,
    progress: 0,
    parentId: 29,
    hasChildren: false,
    status: 'Planned',
    type: 'Milestone',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:23.3625871Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:23.3625871Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100acf7-0000-0d00-0000-6821fc260000"',
    order: 219,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '599dc3b7-76e5-44d9-9652-c846e2cf7df6',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 184,
    taskId: 185,
    name: 'Send program to Service Now',
    description: '',
    startDate: '2025-11-19T02:00:00.000Z',
    endDate: '2025-11-19T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 29,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 1,
        },
        accountable: {
          planned: 1,
        },
        consulted: {
          planned: 1,
        },
        informed: {
          planned: 1,
        },
        quality: {
          planned: 1,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:23.6994886Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:23.6994886Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100adf7-0000-0d00-0000-6821fc260000"',
    order: 220,
    plannedWorkload: 5,
    actualWorkload: 0,
    raciRoleIDs: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'a93b64cf-7d48-4dde-a609-4fcc895dfa56',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 29,
    taskId: 30,
    name: 'Well test program (if applicable)',
    description: '',
    startDate: '2025-11-19T02:00:00.000Z',
    endDate: '2025-11-28T11:00:00.000Z',
    duration: 10,
    progress: 0,
    parentId: 2,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
          actual: 0,
        },
        accountable: {
          planned: 0,
          actual: 0,
        },
        consulted: {
          planned: 0,
          actual: 0,
        },
        informed: {
          planned: 0,
          actual: 0,
        },
        quality: {
          planned: 0,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:23.8588751Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:50:32.0339486Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"51008bfa-0000-0d00-0000-6821fca80000"',
    order: 221,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '8b3d17ab-7303-4be6-9889-4ca6dec06381',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 30,
    taskId: 186,
    name: 'Perform rig survey',
    description: '',
    startDate: '2025-11-19T02:00:00.000Z',
    endDate: '2025-11-19T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 30,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '1f63a4e7-865b-4a1a-a707-82b206a3c7c9',
          name: 'Vendor',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:24.0142669Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:24.0142669Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100aff7-0000-0d00-0000-6821fc260000"',
    order: 222,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '1f63a4e7-865b-4a1a-a707-82b206a3c7c9',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'f93377d4-25be-42da-a8d2-43605b85ae9f',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 186,
    taskId: 187,
    name: 'Review / confirm testing objectives and requirements',
    description: '',
    startDate: '2025-11-19T02:00:00.000Z',
    endDate: '2025-11-19T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 30,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '641c29b0-3ed5-4ecc-b5bb-569df5a901c3',
          name: 'Well Testing Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:24.1702827Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:24.1702827Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100b0f7-0000-0d00-0000-6821fc260000"',
    order: 223,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '641c29b0-3ed5-4ecc-b5bb-569df5a901c3',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'c077998b-0171-4da5-8d6d-96f27372c516',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 187,
    taskId: 188,
    name: 'Obtain revision 0 test tool string sketch',
    description: '',
    startDate: '2025-11-19T02:00:00.000Z',
    endDate: '2025-11-19T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 30,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '641c29b0-3ed5-4ecc-b5bb-569df5a901c3',
          name: 'Well Testing Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:24.3280346Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:24.3280346Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100b1f7-0000-0d00-0000-6821fc260000"',
    order: 224,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '641c29b0-3ed5-4ecc-b5bb-569df5a901c3',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '70c0b9e4-cd92-4ac2-91d1-9d441661d051',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 188,
    taskId: 189,
    name: 'Review testing handling and deck space capabilities',
    description: '',
    startDate: '2025-11-19T02:00:00.000Z',
    endDate: '2025-11-19T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 30,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '641c29b0-3ed5-4ecc-b5bb-569df5a901c3',
          name: 'Well Testing Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:24.4870299Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:24.4870299Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100b2f7-0000-0d00-0000-6821fc260000"',
    order: 225,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '641c29b0-3ed5-4ecc-b5bb-569df5a901c3',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '4e1d7101-a4f6-431b-b279-1328d98676d7',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 189,
    taskId: 190,
    name: 'Perform detailed well test planning',
    description: '',
    startDate: '2025-11-19T02:00:00.000Z',
    endDate: '2025-11-19T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 30,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '641c29b0-3ed5-4ecc-b5bb-569df5a901c3',
          name: 'Well Testing Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:24.64071Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:24.64071Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100b3f7-0000-0d00-0000-6821fc260000"',
    order: 226,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '641c29b0-3ed5-4ecc-b5bb-569df5a901c3',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '4c6f12d4-122c-4e84-8164-e5b13d335203',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 190,
    taskId: 191,
    name: 'Establish well test preparation schedule with supplier',
    description: '',
    startDate: '2025-11-19T02:00:00.000Z',
    endDate: '2025-11-19T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 30,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '641c29b0-3ed5-4ecc-b5bb-569df5a901c3',
          name: 'Well Testing Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:25.9764757Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:25.9764757Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100b4f7-0000-0d00-0000-6821fc260000"',
    order: 227,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '641c29b0-3ed5-4ecc-b5bb-569df5a901c3',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '47eb6815-3423-496b-9279-4d6c518c90a4',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 191,
    taskId: 192,
    name: 'Well test risk assessment',
    description: '',
    startDate: '2025-11-19T02:00:00.000Z',
    endDate: '2025-11-19T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 30,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '641c29b0-3ed5-4ecc-b5bb-569df5a901c3',
          name: 'Well Testing Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:26.2764179Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:26.2764179Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100b7f7-0000-0d00-0000-6821fc260000"',
    order: 228,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '641c29b0-3ed5-4ecc-b5bb-569df5a901c3',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '91a1b5c8-7f48-4188-8cc6-3671643dd0fd',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 192,
    taskId: 193,
    name: 'Compile Well Test Programme',
    description: '',
    startDate: '2025-11-19T02:00:00.000Z',
    endDate: '2025-11-19T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 30,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '641c29b0-3ed5-4ecc-b5bb-569df5a901c3',
          name: 'Well Testing Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:26.5738138Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:26.5738138Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100b8f7-0000-0d00-0000-6821fc260000"',
    order: 229,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '641c29b0-3ed5-4ecc-b5bb-569df5a901c3',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '6b0b98ea-ad14-4713-a275-7f535abcb353',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 193,
    taskId: 194,
    name: 'Review draft  program',
    description: '',
    startDate: '2025-11-19T02:00:00.000Z',
    endDate: '2025-11-28T11:00:00.000Z',
    duration: 10,
    progress: 0,
    parentId: 30,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '641c29b0-3ed5-4ecc-b5bb-569df5a901c3',
          name: 'Well Testing Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:26.8038889Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:26.8038889Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100b9f7-0000-0d00-0000-6821fc260000"',
    order: 230,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '641c29b0-3ed5-4ecc-b5bb-569df5a901c3',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'd8e248cd-a6e1-4d50-966e-8be65b940165',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 194,
    taskId: 195,
    name: 'Update  program with feedback',
    description: '',
    startDate: '2025-11-19T02:00:00.000Z',
    endDate: '2025-11-20T11:00:00.000Z',
    duration: 2,
    progress: 0,
    parentId: 30,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '641c29b0-3ed5-4ecc-b5bb-569df5a901c3',
          name: 'Well Testing Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:26.9684321Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:26.9684321Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100baf7-0000-0d00-0000-6821fc260000"',
    order: 231,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '641c29b0-3ed5-4ecc-b5bb-569df5a901c3',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '0714ebae-ee0b-45df-a9aa-5bd479deef48',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 195,
    taskId: 196,
    name: 'Approve program',
    description:
      '<p><span style=" font-style: normal; font-weight: 400;">The Well Test Programme (if requiered) will be approved and signed off in according to the D&amp;W Document Approval Matrix. This can be done after the project has formally entered the Execution phase.</span><br></p>',
    startDate: '2025-11-19T02:00:00.000Z',
    endDate: '2025-11-21T11:00:00.000Z',
    duration: 3,
    progress: 0,
    parentId: 30,
    hasChildren: false,
    status: 'Planned',
    type: 'Milestone',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'b52955ff-1613-403e-9081-0d7677fd08ff',
          name: 'Drilling Superintendant',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:27.1214517Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:27.1214517Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100bbf7-0000-0d00-0000-6821fc260000"',
    order: 232,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: 'b52955ff-1613-403e-9081-0d7677fd08ff',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'ee0ede31-383c-4d31-8fa0-766bd5049a07',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 196,
    taskId: 197,
    name: 'Send program to Service Now',
    description: '',
    startDate: '2025-11-19T02:00:00.000Z',
    endDate: '2025-11-19T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 30,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:27.4519259Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:27.4519259Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100bcf7-0000-0d00-0000-6821fc260000"',
    order: 233,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '789777cd-c3bf-48f0-add3-ebca382f8b4a',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 30,
    taskId: 31,
    name: 'Data Management',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-11-19T11:00:00.000Z',
    duration: 51,
    progress: 0,
    parentId: 2,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 38.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 7.7,
          actual: 0,
        },
        accountable: {
          planned: 7.7,
          actual: 0,
        },
        consulted: {
          planned: 7.7,
          actual: 0,
        },
        informed: {
          planned: 7.7,
          actual: 0,
        },
        quality: {
          planned: 7.7,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:27.6052813Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:50:06.4095967Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"51002cfa-0000-0d00-0000-6821fc8e0000"',
    order: 234,
    plannedWorkload: 38.5,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '227ec017-fadc-4850-96b6-14af17727018',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 31,
    taskId: 198,
    name: 'File key documents into D2',
    description: '',
    startDate: '2025-11-17T02:00:00.000Z',
    endDate: '2025-11-19T11:00:00.000Z',
    duration: 3,
    progress: 0,
    parentId: 31,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 21.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 4.3,
        },
        accountable: {
          planned: 4.3,
        },
        consulted: {
          planned: 4.3,
        },
        informed: {
          planned: 4.3,
        },
        quality: {
          planned: 4.3,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:27.7599092Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:27.7599092Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100bef7-0000-0d00-0000-6821fc260000"',
    order: 235,
    plannedWorkload: 21.5,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '9851afb2-73b7-4d8d-8096-e4567c84a210',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 198,
    taskId: 199,
    name: 'Ensure Sharepoint access to key stakeholders',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-01T11:00:00.000Z',
    duration: 2,
    progress: 0,
    parentId: 31,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 6,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 1.2,
        },
        accountable: {
          planned: 1.2,
        },
        consulted: {
          planned: 1.2,
        },
        informed: {
          planned: 1.2,
        },
        quality: {
          planned: 1.2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:27.9495479Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:27.9495479Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100bff7-0000-0d00-0000-6821fc260000"',
    order: 236,
    plannedWorkload: 6,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'a0a53ce7-d02d-49be-bc11-50a291c18799',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 199,
    taskId: 200,
    name: 'Ensure restricted documents management',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-01T11:00:00.000Z',
    duration: 2,
    progress: 0,
    parentId: 31,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 11,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 2.2,
        },
        accountable: {
          planned: 2.2,
        },
        consulted: {
          planned: 2.2,
        },
        informed: {
          planned: 2.2,
        },
        quality: {
          planned: 2.2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:28.1168098Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:28.1168098Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100c0f7-0000-0d00-0000-6821fc260000"',
    order: 237,
    plannedWorkload: 11,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'b0bc1dfb-4fa4-4fca-8c76-f8dec20dcacc',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 31,
    taskId: 32,
    name: 'Application for Discharge (AfD)',
    description:
      'Need to be sent to the authorities minimum 15 week before spud.',
    startDate: '2025-10-30T02:00:00.000Z',
    endDate: '2025-11-23T11:00:00.000Z',
    duration: 25,
    progress: 0,
    parentId: 2,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 83,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 16.6,
          actual: 0,
        },
        accountable: {
          planned: 16.6,
          actual: 0,
        },
        consulted: {
          planned: 16.6,
          actual: 0,
        },
        informed: {
          planned: 16.6,
          actual: 0,
        },
        quality: {
          planned: 16.6,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:28.3087535Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:50:06.9927907Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"51002ffa-0000-0d00-0000-6821fc8e0000"',
    order: 238,
    plannedWorkload: 83,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '4dc2bb65-e6e5-4053-b787-82e4e806e0a7',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 32,
    taskId: 201,
    name: 'Draft AfD',
    description: '',
    startDate: '2025-10-30T02:00:00.000Z',
    endDate: '2025-11-20T11:00:00.000Z',
    duration: 22,
    progress: 0,
    parentId: 32,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
          name: 'HSSEQ',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:28.5206652Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:28.5206652Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100c2f7-0000-0d00-0000-6821fc260000"',
    order: 239,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'a5969c22-6800-45f7-8b32-e1a39dfd6be4',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 201,
    taskId: 202,
    name: 'Review draft AfD',
    description: '',
    startDate: '2025-11-19T02:00:00.000Z',
    endDate: '2025-11-20T11:00:00.000Z',
    duration: 2,
    progress: 0,
    parentId: 32,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
          name: 'HSSEQ',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 74,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 14.8,
        },
        accountable: {
          planned: 14.8,
        },
        consulted: {
          planned: 14.8,
        },
        informed: {
          planned: 14.8,
        },
        quality: {
          planned: 14.8,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:28.7352383Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:28.7352383Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100c3f7-0000-0d00-0000-6821fc260000"',
    order: 240,
    plannedWorkload: 74,
    actualWorkload: 0,
    raciRoleIDs: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'b7e9825b-465d-407d-8031-1eb5c6f3f084',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 202,
    taskId: 204,
    name: 'Approve and sign AfD',
    description: '',
    startDate: '2025-11-23T02:00:00.000Z',
    endDate: '2025-11-23T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 32,
    hasChildren: false,
    status: 'Planned',
    type: 'Product',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
          name: 'HSSEQ',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 4,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0.8,
        },
        accountable: {
          planned: 0.8,
        },
        consulted: {
          planned: 0.8,
        },
        informed: {
          planned: 0.8,
        },
        quality: {
          planned: 0.8,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:28.9637721Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:28.9637721Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100c4f7-0000-0d00-0000-6821fc260000"',
    order: 241,
    plannedWorkload: 4,
    actualWorkload: 0,
    raciRoleIDs: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '51dcb3de-dbc0-4167-b598-6ff18856fda4',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 204,
    taskId: 205,
    name: 'Submit to regulatory',
    description: '',
    startDate: '2025-11-23T02:00:00.000Z',
    endDate: '2025-11-23T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 32,
    hasChildren: false,
    status: 'Planned',
    type: 'Milestone',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
          name: 'HSSEQ',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 1,
        },
        accountable: {
          planned: 1,
        },
        consulted: {
          planned: 1,
        },
        informed: {
          planned: 1,
        },
        quality: {
          planned: 1,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:29.133366Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:29.133366Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100c5f7-0000-0d00-0000-6821fc260000"',
    order: 242,
    plannedWorkload: 5,
    actualWorkload: 0,
    raciRoleIDs: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'f498c6cc-82f3-429f-9c22-b5a5a2baf8bd',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 32,
    taskId: 33,
    name: 'Generic HSSE plan',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-11-21T11:00:00.000Z',
    duration: 53,
    progress: 0,
    parentId: 2,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 86,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 17.2,
          actual: 0,
        },
        accountable: {
          planned: 17.2,
          actual: 0,
        },
        consulted: {
          planned: 17.2,
          actual: 0,
        },
        informed: {
          planned: 17.2,
          actual: 0,
        },
        quality: {
          planned: 17.2,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:29.287153Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:32.8240499Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"510097f9-0000-0d00-0000-6821fc6c0000"',
    order: 243,
    plannedWorkload: 86,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '72017d48-415d-4405-a419-0571f0c4ef8e',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 33,
    taskId: 206,
    name: 'Verify generic HSSE plan in place',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-09-30T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 33,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
          name: 'HSSEQ',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 1,
        },
        accountable: {
          planned: 1,
        },
        consulted: {
          planned: 1,
        },
        informed: {
          planned: 1,
        },
        quality: {
          planned: 1,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:29.4411087Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:29.4411087Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100c7f7-0000-0d00-0000-6821fc260000"',
    order: 244,
    plannedWorkload: 5,
    actualWorkload: 0,
    raciRoleIDs: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '5adbf527-3bc2-4c50-b753-18a5b2b9d01f',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 206,
    taskId: 207,
    name: 'Perform risk assessment (if applicable) well specific, site specific and SIMOPS risk assessments',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-09-30T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 33,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
          name: 'HSSEQ',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 71,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 14.2,
        },
        accountable: {
          planned: 14.2,
        },
        consulted: {
          planned: 14.2,
        },
        informed: {
          planned: 14.2,
        },
        quality: {
          planned: 14.2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:29.5946745Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:29.5946745Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100c8f7-0000-0d00-0000-6821fc260000"',
    order: 245,
    plannedWorkload: 71,
    actualWorkload: 0,
    raciRoleIDs: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '23037f55-ca06-4f8f-adae-50c193154eea',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 207,
    taskId: 208,
    name: 'Ensure oil spill plan and waste management plan in place',
    description: '',
    startDate: '2025-10-30T02:00:00.000Z',
    endDate: '2025-11-20T11:00:00.000Z',
    duration: 22,
    progress: 0,
    parentId: 33,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
          name: 'HSSEQ',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 1,
        },
        accountable: {
          planned: 1,
        },
        consulted: {
          planned: 1,
        },
        informed: {
          planned: 1,
        },
        quality: {
          planned: 1,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:29.7480434Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:29.7480434Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100c9f7-0000-0d00-0000-6821fc260000"',
    order: 246,
    plannedWorkload: 5,
    actualWorkload: 0,
    raciRoleIDs: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '1fba5d98-f7df-4e7a-b60c-cebb63c6904c',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 208,
    taskId: 209,
    name: 'Ensure rig HSSE plan in place',
    description: '',
    startDate: '2025-11-20T02:00:00.000Z',
    endDate: '2025-11-21T11:00:00.000Z',
    duration: 2,
    progress: 0,
    parentId: 33,
    hasChildren: false,
    status: 'Planned',
    type: 'Product',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
          name: 'HSSEQ',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 1,
        },
        accountable: {
          planned: 1,
        },
        consulted: {
          planned: 1,
        },
        informed: {
          planned: 1,
        },
        quality: {
          planned: 1,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:29.9041831Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:29.9041831Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100caf7-0000-0d00-0000-6821fc260000"',
    order: 247,
    plannedWorkload: 5,
    actualWorkload: 0,
    raciRoleIDs: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '33717d88-55ab-45d2-9b95-6e3430ddae3d',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 33,
    taskId: 34,
    name: 'Application for Consent (AfC)',
    description:
      'Need to be sent to the authorities minimum 12 week before spud.',
    startDate: '2025-10-30T02:00:00.000Z',
    endDate: '2025-11-18T11:00:00.000Z',
    duration: 20,
    progress: 0,
    parentId: 2,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 97,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 19.400000000000002,
          actual: 0,
        },
        accountable: {
          planned: 19.400000000000002,
          actual: 0,
        },
        consulted: {
          planned: 19.400000000000002,
          actual: 0,
        },
        informed: {
          planned: 19.400000000000002,
          actual: 0,
        },
        quality: {
          planned: 19.400000000000002,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:30.0559786Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:50:34.6801564Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"510096fa-0000-0d00-0000-6821fcaa0000"',
    order: 248,
    plannedWorkload: 97,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '6c77c7fe-ce29-4dc3-95db-001df012efd4',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 34,
    taskId: 210,
    name: 'Draft AfC',
    description: '',
    startDate: '2025-10-30T02:00:00.000Z',
    endDate: '2025-11-13T11:00:00.000Z',
    duration: 15,
    progress: 0,
    parentId: 34,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
          name: 'HSSEQ',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:30.2127001Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:30.2127001Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100ccf7-0000-0d00-0000-6821fc260000"',
    order: 249,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '147c4db2-4158-47e6-a413-a4f5857b5b14',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 210,
    taskId: 211,
    name: 'Review draft AfC',
    description: '',
    startDate: '2025-11-13T02:00:00.000Z',
    endDate: '2025-11-15T11:00:00.000Z',
    duration: 3,
    progress: 0,
    parentId: 34,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
          name: 'HSSEQ',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 49,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 9.8,
        },
        accountable: {
          planned: 9.8,
        },
        consulted: {
          planned: 9.8,
        },
        informed: {
          planned: 9.8,
        },
        quality: {
          planned: 9.8,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:30.3709054Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:30.3709054Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100cdf7-0000-0d00-0000-6821fc260000"',
    order: 250,
    plannedWorkload: 49,
    actualWorkload: 0,
    raciRoleIDs: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '387f9636-a9d7-4808-a5e4-43e47e6d671d',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 211,
    taskId: 212,
    name: 'Update AfC with feedback',
    description: '',
    startDate: '2025-11-11T02:00:00.000Z',
    endDate: '2025-11-17T11:00:00.000Z',
    duration: 7,
    progress: 0,
    parentId: 34,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
          name: 'HSSEQ',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 40,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 8,
        },
        accountable: {
          planned: 8,
        },
        consulted: {
          planned: 8,
        },
        informed: {
          planned: 8,
        },
        quality: {
          planned: 8,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:30.526734Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:30.526734Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100cef7-0000-0d00-0000-6821fc260000"',
    order: 251,
    plannedWorkload: 40,
    actualWorkload: 0,
    raciRoleIDs: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '612d0bf4-2c51-47b2-9b4d-84f9bfd29cd3',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 212,
    taskId: 213,
    name: 'Approve and sign AfC',
    description: '',
    startDate: '2025-11-17T02:00:00.000Z',
    endDate: '2025-11-17T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 34,
    hasChildren: false,
    status: 'Planned',
    type: 'Product',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
          name: 'HSSEQ',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 4,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0.8,
        },
        accountable: {
          planned: 0.8,
        },
        consulted: {
          planned: 0.8,
        },
        informed: {
          planned: 0.8,
        },
        quality: {
          planned: 0.8,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:30.6858504Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:30.6858504Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100cff7-0000-0d00-0000-6821fc260000"',
    order: 252,
    plannedWorkload: 4,
    actualWorkload: 0,
    raciRoleIDs: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '1a69e4fd-a537-4c2b-901a-7d9a6d38a719',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 213,
    taskId: 214,
    name: 'Submit to regulatory',
    description: '',
    startDate: '2025-11-18T02:00:00.000Z',
    endDate: '2025-11-18T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 34,
    hasChildren: false,
    status: 'Planned',
    type: 'Milestone',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
          name: 'HSSEQ',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 4,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0.8,
        },
        accountable: {
          planned: 0.8,
        },
        consulted: {
          planned: 0.8,
        },
        informed: {
          planned: 0.8,
        },
        quality: {
          planned: 0.8,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:30.840838Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:30.840838Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100d0f7-0000-0d00-0000-6821fc260000"',
    order: 253,
    plannedWorkload: 4,
    actualWorkload: 0,
    raciRoleIDs: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '58ebdfea-bffc-4e55-9f93-090948617505',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 34,
    taskId: 35,
    name: 'Blowout Contingency plan',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-09T11:00:00.000Z',
    duration: 10,
    progress: 0,
    parentId: 2,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 180.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 36.099999999999994,
          actual: 0,
        },
        accountable: {
          planned: 36.099999999999994,
          actual: 0,
        },
        consulted: {
          planned: 36.099999999999994,
          actual: 0,
        },
        informed: {
          planned: 36.099999999999994,
          actual: 0,
        },
        quality: {
          planned: 36.099999999999994,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:31.0438698Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:50:34.6790838Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"510095fa-0000-0d00-0000-6821fcaa0000"',
    order: 254,
    plannedWorkload: 180.5,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '1f57e2a6-9c67-4b75-9355-cd1df8bb4e86',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 35,
    taskId: 215,
    name: 'Prepare draft Blowout contingency plan',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-09T11:00:00.000Z',
    duration: 10,
    progress: 0,
    parentId: 35,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 95,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 19,
        },
        accountable: {
          planned: 19,
        },
        consulted: {
          planned: 19,
        },
        informed: {
          planned: 19,
        },
        quality: {
          planned: 19,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:31.2062694Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:31.2062694Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100d2f7-0000-0d00-0000-6821fc270000"',
    order: 255,
    plannedWorkload: 95,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '9230ecd3-503e-4da6-bac0-7c65dfdfb052',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 215,
    taskId: 216,
    name: 'Review draft  Blowout Contingency plan',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-09T11:00:00.000Z',
    duration: 10,
    progress: 0,
    parentId: 35,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 36.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 7.3,
        },
        accountable: {
          planned: 7.3,
        },
        consulted: {
          planned: 7.3,
        },
        informed: {
          planned: 7.3,
        },
        quality: {
          planned: 7.3,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:31.4290138Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:31.4290138Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100d3f7-0000-0d00-0000-6821fc270000"',
    order: 256,
    plannedWorkload: 36.5,
    actualWorkload: 0,
    raciRoleIDs: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '8367f0b8-82cf-47f6-8b8a-f7f1da7ddd16',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 216,
    taskId: 217,
    name: 'Update Blowout Contingency plan with feedback',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-01T11:00:00.000Z',
    duration: 2,
    progress: 0,
    parentId: 35,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 40,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 8,
        },
        accountable: {
          planned: 8,
        },
        consulted: {
          planned: 8,
        },
        informed: {
          planned: 8,
        },
        quality: {
          planned: 8,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:31.5980738Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:31.5980738Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100d4f7-0000-0d00-0000-6821fc270000"',
    order: 257,
    plannedWorkload: 40,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '61a76d3d-c4c0-4a17-9127-f00ad2e114e0',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 217,
    taskId: 218,
    name: 'Approve and sign Blowout Contingency plan',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-02T11:00:00.000Z',
    duration: 3,
    progress: 0,
    parentId: 35,
    hasChildren: false,
    status: 'Planned',
    type: 'Product',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '3616efbc-dbf3-475d-b849-95f71abf885b',
          name: 'D&W Asset Manager',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 9,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 1.8,
        },
        accountable: {
          planned: 1.8,
        },
        consulted: {
          planned: 1.8,
        },
        informed: {
          planned: 1.8,
        },
        quality: {
          planned: 1.8,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:31.7666968Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:31.7666968Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100d5f7-0000-0d00-0000-6821fc270000"',
    order: 258,
    plannedWorkload: 9,
    actualWorkload: 0,
    raciRoleIDs: '3616efbc-dbf3-475d-b849-95f71abf885b',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '28381874-0d78-4dbb-bf4e-bef08d774d5e',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 35,
    taskId: 36,
    name: 'Performance and KPI plan',
    description: '',
    startDate: '2025-11-16T02:00:00.000Z',
    endDate: '2025-11-20T11:00:00.000Z',
    duration: 5,
    progress: 0,
    parentId: 2,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:31.9866727Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:31.9866727Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100d6f7-0000-0d00-0000-6821fc270000"',
    order: 259,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '9423a236-5ed0-4b45-8034-3d37bcc5d186',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 36,
    taskId: 37,
    name: 'Well on paper sessions',
    description: '',
    startDate: '2025-11-22T02:00:00.000Z',
    endDate: '2025-12-01T11:00:00.000Z',
    duration: 10,
    progress: 0,
    parentId: 2,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 1550,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 310,
          actual: 0,
        },
        accountable: {
          planned: 310,
          actual: 0,
        },
        consulted: {
          planned: 310,
          actual: 0,
        },
        informed: {
          planned: 310,
          actual: 0,
        },
        quality: {
          planned: 310,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:32.1944404Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:50:10.3044454Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"51003cfa-0000-0d00-0000-6821fc920000"',
    order: 260,
    plannedWorkload: 1550,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: 'a3805e1b-181f-4a38-a377-d7f582e0d691',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 37,
    taskId: 219,
    name: 'Perform Drilling well on paper session (DWOP)',
    description: 'Preparation and meeting',
    startDate: '2025-11-22T02:00:00.000Z',
    endDate: '2025-12-01T11:00:00.000Z',
    duration: 10,
    progress: 0,
    parentId: 37,
    hasChildren: false,
    status: 'Planned',
    type: 'Meeting',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'd3a4406a-3216-436f-b968-523cb450f4d5',
          name: 'Team',
          type: 'Role',
        },
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 750,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 150,
        },
        accountable: {
          planned: 150,
        },
        consulted: {
          planned: 150,
        },
        informed: {
          planned: 150,
        },
        quality: {
          planned: 150,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:32.3691898Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:32.3691898Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100d8f7-0000-0d00-0000-6821fc270000"',
    order: 261,
    plannedWorkload: 750,
    actualWorkload: 0,
    raciRoleIDs:
      'd3a4406a-3216-436f-b968-523cb450f4d5,03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '1a5a2d06-6ef5-44a7-bb4d-3d22a5d6f798',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 219,
    taskId: 220,
    name: 'Perform Completion well on paper session (CWOP)',
    description: 'Preparation and meeting',
    startDate: '2025-11-22T02:00:00.000Z',
    endDate: '2025-11-29T11:00:00.000Z',
    duration: 8,
    progress: 0,
    parentId: 37,
    hasChildren: false,
    status: 'Planned',
    type: 'Meeting',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
          name: 'Completion Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 650,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 130,
        },
        accountable: {
          planned: 130,
        },
        consulted: {
          planned: 130,
        },
        informed: {
          planned: 130,
        },
        quality: {
          planned: 130,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:32.5315032Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:32.5315032Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100d9f7-0000-0d00-0000-6821fc270000"',
    order: 262,
    plannedWorkload: 650,
    actualWorkload: 0,
    raciRoleIDs: '2a241714-efc2-444a-9c38-3ba9ee65ecbc',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '31cecc2c-e72a-4c52-98d3-59401ab5908b',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 220,
    taskId: 221,
    name: 'Perform Slot Recovery well on paper session (SRWOP) (if applicable)',
    description: 'Preparation and meeting',
    startDate: '2025-11-22T02:00:00.000Z',
    endDate: '2025-11-29T11:00:00.000Z',
    duration: 8,
    progress: 0,
    parentId: 37,
    hasChildren: false,
    status: 'Planned',
    type: 'Meeting',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:32.6858651Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:32.6858651Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100daf7-0000-0d00-0000-6821fc270000"',
    order: 263,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '2fab375e-a417-4d47-9394-5db45a52051f',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 221,
    taskId: 222,
    name: 'Perform Rack well on paper session (RWOP) (if applicable)',
    description: 'Preparation and meeting',
    startDate: '2025-11-22T02:00:00.000Z',
    endDate: '2025-11-29T11:00:00.000Z',
    duration: 8,
    progress: 0,
    parentId: 37,
    hasChildren: false,
    status: 'Planned',
    type: 'Meeting',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 150,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 30,
        },
        accountable: {
          planned: 30,
        },
        consulted: {
          planned: 30,
        },
        informed: {
          planned: 30,
        },
        quality: {
          planned: 30,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:32.8412727Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:32.8412727Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100dbf7-0000-0d00-0000-6821fc270000"',
    order: 264,
    plannedWorkload: 150,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '02c09f7f-273c-40d0-b8ea-2d6648f879ad',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 222,
    taskId: 223,
    name: 'Perform Logistic well on paper session (LWOP) (if applicable)',
    description: 'Preparation and meeting',
    startDate: '2025-11-22T02:00:00.000Z',
    endDate: '2025-11-29T11:00:00.000Z',
    duration: 8,
    progress: 0,
    parentId: 37,
    hasChildren: false,
    status: 'Planned',
    type: 'Meeting',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'b23114b9-f524-4dbe-b194-e97a4df0612f',
          name: 'Logistic Rep',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:32.9978623Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:32.9978623Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100dcf7-0000-0d00-0000-6821fc270000"',
    order: 265,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: 'b23114b9-f524-4dbe-b194-e97a4df0612f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '8471491e-304f-410f-8cee-d8e30e8e73ef',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 37,
    taskId: 38,
    name: 'Rig commitment',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 2,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '3616efbc-dbf3-475d-b849-95f71abf885b',
          name: 'D&W Asset Manager',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:33.1613881Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:33.1613881Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100ddf7-0000-0d00-0000-6821fc270000"',
    order: 266,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '3616efbc-dbf3-475d-b849-95f71abf885b',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '85d6c8bc-dfe9-45e8-a073-fab5a121a076',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 38,
    taskId: 39,
    name: 'Prepare rig',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 2,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 66.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 13.3,
          actual: 0,
        },
        accountable: {
          planned: 13.3,
          actual: 0,
        },
        consulted: {
          planned: 13.3,
          actual: 0,
        },
        informed: {
          planned: 13.3,
          actual: 0,
        },
        quality: {
          planned: 13.3,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:33.3220812Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:50:39.6015519Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"5100a7fa-0000-0d00-0000-6821fcaf0000"',
    order: 267,
    plannedWorkload: 66.5,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '36d240c6-16ba-49ca-814f-6098a0f5503a',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 39,
    taskId: 224,
    name: 'Approve well control bridging document',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-06T11:00:00.000Z',
    duration: 7,
    progress: 0,
    parentId: 39,
    hasChildren: false,
    status: 'Planned',
    type: 'Milestone',
    mandatory: false,
    raci: {
      accountable: [
        {
          id: 'b52955ff-1613-403e-9081-0d7677fd08ff',
          name: 'Drilling Superintendant',
          type: 'Role',
        },
      ],
      responsible: [
        {
          id: '74d30749-a821-4ffb-82fe-9a33b1071402',
          name: 'Rig Planner',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 1,
        },
        accountable: {
          planned: 1,
        },
        consulted: {
          planned: 1,
        },
        informed: {
          planned: 1,
        },
        quality: {
          planned: 1,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:33.6576723Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:33.6576723Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100dff7-0000-0d00-0000-6821fc270000"',
    order: 268,
    plannedWorkload: 5,
    actualWorkload: 0,
    raciRoleIDs:
      '74d30749-a821-4ffb-82fe-9a33b1071402,b52955ff-1613-403e-9081-0d7677fd08ff',
    raciValue: 'RA',
    isExpand: true,
  },
  {
    id: 'df2d9479-e738-45cf-b556-dd7ed33a69d4',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 224,
    taskId: 225,
    name: 'Approve emergency preparedness document',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-06T11:00:00.000Z',
    duration: 7,
    progress: 0,
    parentId: 39,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
          name: 'HSSEQ',
          type: 'Role',
        },
      ],
      accountable: [
        {
          id: 'b52955ff-1613-403e-9081-0d7677fd08ff',
          name: 'Drilling Superintendant',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 1,
        },
        accountable: {
          planned: 1,
        },
        consulted: {
          planned: 1,
        },
        informed: {
          planned: 1,
        },
        quality: {
          planned: 1,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:34.0933474Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:34.0933474Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100e0f7-0000-0d00-0000-6821fc270000"',
    order: 269,
    plannedWorkload: 5,
    actualWorkload: 0,
    raciRoleIDs:
      '58f81392-98cf-44a3-b6b3-76bba2625ed1,b52955ff-1613-403e-9081-0d7677fd08ff',
    raciValue: 'RA',
    isExpand: true,
  },
  {
    id: 'e1cf8d11-5e5a-4303-b17c-ba96d4d58c65',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 225,
    taskId: 226,
    name: 'Prepare for marine activities',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-06T11:00:00.000Z',
    duration: 7,
    progress: 0,
    parentId: 39,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '74d30749-a821-4ffb-82fe-9a33b1071402',
          name: 'Rig Planner',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 1,
        },
        accountable: {
          planned: 1,
        },
        consulted: {
          planned: 1,
        },
        informed: {
          planned: 1,
        },
        quality: {
          planned: 1,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:34.3140979Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:34.3140979Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100e1f7-0000-0d00-0000-6821fc270000"',
    order: 270,
    plannedWorkload: 5,
    actualWorkload: 0,
    raciRoleIDs: '74d30749-a821-4ffb-82fe-9a33b1071402',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '8d9d62b5-1edc-4d63-9ecf-4337f8ffdfd0',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 226,
    taskId: 227,
    name: 'Prepare plan for rig move and anchor handling',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-20T11:00:00.000Z',
    duration: 21,
    progress: 0,
    parentId: 39,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '74d30749-a821-4ffb-82fe-9a33b1071402',
          name: 'Rig Planner',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 1,
        },
        accountable: {
          planned: 1,
        },
        consulted: {
          planned: 1,
        },
        informed: {
          planned: 1,
        },
        quality: {
          planned: 1,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:34.528599Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:34.528599Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100e2f7-0000-0d00-0000-6821fc270000"',
    order: 271,
    plannedWorkload: 5,
    actualWorkload: 0,
    raciRoleIDs: '74d30749-a821-4ffb-82fe-9a33b1071402',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '309a4825-d6ec-4657-ad23-19ab3d728ae0',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 227,
    taskId: 228,
    name: 'Identify SIMOPS',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 39,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
          name: 'HSSEQ',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 1,
        },
        accountable: {
          planned: 1,
        },
        consulted: {
          planned: 1,
        },
        informed: {
          planned: 1,
        },
        quality: {
          planned: 1,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:34.7185636Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:34.7185636Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100e5f7-0000-0d00-0000-6821fc270000"',
    order: 272,
    plannedWorkload: 5,
    actualWorkload: 0,
    raciRoleIDs: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '71e79eb4-d36e-4bee-ae59-4de9066b3092',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 228,
    taskId: 229,
    name: 'Verify BOP set up with planned DP size',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 39,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '74d30749-a821-4ffb-82fe-9a33b1071402',
          name: 'Rig Planner',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 1,
        },
        accountable: {
          planned: 1,
        },
        consulted: {
          planned: 1,
        },
        informed: {
          planned: 1,
        },
        quality: {
          planned: 1,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:34.9193479Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:34.9193479Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100e6f7-0000-0d00-0000-6821fc270000"',
    order: 273,
    plannedWorkload: 5,
    actualWorkload: 0,
    raciRoleIDs: '74d30749-a821-4ffb-82fe-9a33b1071402',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '3986fd8b-bcea-4b27-b03b-154f98e2fa4f',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 229,
    taskId: 230,
    name: 'Define cuttings handling plan',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 39,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 1,
        },
        accountable: {
          planned: 1,
        },
        consulted: {
          planned: 1,
        },
        informed: {
          planned: 1,
        },
        quality: {
          planned: 1,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:35.0976517Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:35.0976517Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100e7f7-0000-0d00-0000-6821fc270000"',
    order: 274,
    plannedWorkload: 5,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'fbf1b41b-a7b6-4451-a881-ea001454d4bf',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 230,
    taskId: 231,
    name: 'Prepare rig survey (if applicable)',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 39,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '74d30749-a821-4ffb-82fe-9a33b1071402',
          name: 'Rig Planner',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 1,
        },
        accountable: {
          planned: 1,
        },
        consulted: {
          planned: 1,
        },
        informed: {
          planned: 1,
        },
        quality: {
          planned: 1,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:35.257026Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:35.257026Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100e8f7-0000-0d00-0000-6821fc270000"',
    order: 275,
    plannedWorkload: 5,
    actualWorkload: 0,
    raciRoleIDs: '74d30749-a821-4ffb-82fe-9a33b1071402',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '44026ac0-991c-408e-91ef-3fff335941a5',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 231,
    taskId: 232,
    name: 'Calculate VDL and identify temporary equipment',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 39,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '74d30749-a821-4ffb-82fe-9a33b1071402',
          name: 'Rig Planner',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 21.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 4.3,
        },
        accountable: {
          planned: 4.3,
        },
        consulted: {
          planned: 4.3,
        },
        informed: {
          planned: 4.3,
        },
        quality: {
          planned: 4.3,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:35.4102131Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:35.4102131Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100e9f7-0000-0d00-0000-6821fc270000"',
    order: 276,
    plannedWorkload: 21.5,
    actualWorkload: 0,
    raciRoleIDs: '74d30749-a821-4ffb-82fe-9a33b1071402',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '10e23409-688b-498b-ad9d-8b7f486075d9',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 232,
    taskId: 233,
    name: 'Approve WSOG',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 39,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '74d30749-a821-4ffb-82fe-9a33b1071402',
          name: 'Rig Planner',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 1,
        },
        accountable: {
          planned: 1,
        },
        consulted: {
          planned: 1,
        },
        informed: {
          planned: 1,
        },
        quality: {
          planned: 1,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:35.5696816Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:35.5696816Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100eaf7-0000-0d00-0000-6821fc270000"',
    order: 277,
    plannedWorkload: 5,
    actualWorkload: 0,
    raciRoleIDs: '74d30749-a821-4ffb-82fe-9a33b1071402',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '36f2000f-6c19-4353-9fb9-c21f23ef295d',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 233,
    taskId: 309,
    name: 'Approve operational bridging document (if applicable))',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-30T11:00:00.000Z',
    duration: 31,
    progress: 0,
    parentId: 39,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
          name: 'HSSEQ',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:35.9213401Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:35.9213401Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100edf7-0000-0d00-0000-6821fc270000"',
    order: 278,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '8d566e38-feae-40e6-9899-51be58675abd',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 39,
    taskId: 40,
    name: 'AFE',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-21T11:00:00.000Z',
    duration: 22,
    progress: 0,
    parentId: 2,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 105,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 21,
          actual: 0,
        },
        accountable: {
          planned: 21,
          actual: 0,
        },
        consulted: {
          planned: 21,
          actual: 0,
        },
        informed: {
          planned: 21,
          actual: 0,
        },
        quality: {
          planned: 21,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:36.0745668Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:50:13.929463Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"510049fa-0000-0d00-0000-6821fc950000"',
    order: 279,
    plannedWorkload: 105,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: 'f66434c5-6e88-4333-ab1f-5144367a2a00',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 40,
    taskId: 234,
    name: 'Develop well AFE',
    description: '',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-19T11:00:00.000Z',
    duration: 20,
    progress: 0,
    parentId: 40,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 74,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 14.8,
        },
        accountable: {
          planned: 14.8,
        },
        consulted: {
          planned: 14.8,
        },
        informed: {
          planned: 14.8,
        },
        quality: {
          planned: 14.8,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:36.7669878Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:36.7669878Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100eff7-0000-0d00-0000-6821fc270000"',
    order: 280,
    plannedWorkload: 74,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '3b6c6e75-ed02-4eeb-8866-21781cabc07f',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 234,
    taskId: 235,
    name: 'Hold AFE sign off meeting',
    description: '',
    startDate: '2025-10-19T02:00:00.000Z',
    endDate: '2025-10-21T11:00:00.000Z',
    duration: 3,
    progress: 0,
    parentId: 40,
    hasChildren: false,
    status: 'Planned',
    type: 'Meeting',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 26,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 5.2,
        },
        accountable: {
          planned: 5.2,
        },
        consulted: {
          planned: 5.2,
        },
        informed: {
          planned: 5.2,
        },
        quality: {
          planned: 5.2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:37.1518915Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:37.1518915Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100f0f7-0000-0d00-0000-6821fc270000"',
    order: 281,
    plannedWorkload: 26,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '570387d4-4090-40bf-bf56-b71e9383c64c',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 235,
    taskId: 236,
    name: 'Approve well AFE internally',
    description:
      '<p style=" font-style: normal; font-weight: 400;">The Well AfE shall be approved internally before it is sent to the licence. The internal approval shall be done according to the D&amp;W Document Approval Matrix.&nbsp;</p><p style=" font-style: normal; font-weight: 400;"><br></p><p style=" font-style: normal; font-weight: 400;">Sign-off meeting shall be held prior to internal signing of AFE. Attendees to the signing meeting should be: L3 D&amp;W Asset Manager, L3 Alliance Project Manager, Integrated Project Manager (PRO),&nbsp; lead engineer, completion engineer, costcontroller.</p>',
    startDate: '2025-10-14T02:00:00.000Z',
    endDate: '2025-10-20T11:00:00.000Z',
    duration: 7,
    progress: 0,
    parentId: 40,
    hasChildren: false,
    status: 'Planned',
    type: 'Milestone',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 1,
        },
        accountable: {
          planned: 1,
        },
        consulted: {
          planned: 1,
        },
        informed: {
          planned: 1,
        },
        quality: {
          planned: 1,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:37.3730518Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:37.3730518Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100f1f7-0000-0d00-0000-6821fc270000"',
    order: 282,
    plannedWorkload: 5,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '9c7243ef-21fa-48f2-9c6e-aac39758266d',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 236,
    taskId: 237,
    name: 'License partners approval of AFE',
    description: '',
    startDate: '2025-10-14T02:00:00.000Z',
    endDate: '2025-10-20T11:00:00.000Z',
    duration: 7,
    progress: 0,
    parentId: 40,
    hasChildren: false,
    status: 'Planned',
    type: 'Milestone',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
        },
        accountable: {
          planned: 0,
        },
        consulted: {
          planned: 0,
        },
        informed: {
          planned: 0,
        },
        quality: {
          planned: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:37.807788Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:37.807788Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100f2f7-0000-0d00-0000-6821fc270000"',
    order: 283,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'c6c65865-68e9-4fcf-a03f-fa2e58ded3a4',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 40,
    taskId: 41,
    name: 'Prepare for execution',
    description: '',
    startDate: '2025-11-13T02:00:00.000Z',
    endDate: '2025-12-06T11:00:00.000Z',
    duration: 24,
    progress: 0,
    parentId: 2,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 5921,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 1184.1999999999998,
          actual: 0,
        },
        accountable: {
          planned: 1184.1999999999998,
          actual: 0,
        },
        consulted: {
          planned: 1184.1999999999998,
          actual: 0,
        },
        informed: {
          planned: 1184.1999999999998,
          actual: 0,
        },
        quality: {
          planned: 1184.1999999999998,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:38.6905704Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:51:16.824655Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"51003efb-0000-0d00-0000-6821fcd40000"',
    order: 284,
    plannedWorkload: 5921,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: 'fbdecfb2-6c85-493c-81a7-249dcd89fe97',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 41,
    taskId: 238,
    name: 'Review lessons learned (iqx)',
    description: '',
    startDate: '2025-11-13T02:00:00.000Z',
    endDate: '2025-11-19T11:00:00.000Z',
    duration: 7,
    progress: 0,
    parentId: 41,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 81.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 16.3,
        },
        accountable: {
          planned: 16.3,
        },
        consulted: {
          planned: 16.3,
        },
        informed: {
          planned: 16.3,
        },
        quality: {
          planned: 16.3,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:38.8518641Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:38.8518641Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100f4f7-0000-0d00-0000-6821fc270000"',
    order: 285,
    plannedWorkload: 81.5,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '0c481878-8a79-4ada-8142-1ffcf55cb4c9',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 238,
    taskId: 239,
    name: 'Prepare RAPs (Rig Action Plans)',
    description:
      '<p style=" font-style: normal; font-weight: 400;">Rig Action Plan (RAP) drafts shall be prepared.&nbsp;&nbsp;</p><p style=" font-style: normal; font-weight: 400;">Previous lessons learned from other operations shall be implemented. If developed, previous RAPs with implemented learnings shall be used as a basis for the RAP draft.</p><p style=" font-style: normal; font-weight: 400;">Establish RAP library for execution.</p>',
    startDate: '2025-11-13T02:00:00.000Z',
    endDate: '2025-12-04T11:00:00.000Z',
    duration: 22,
    progress: 0,
    parentId: 41,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 1500,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 300,
        },
        accountable: {
          planned: 300,
        },
        consulted: {
          planned: 300,
        },
        informed: {
          planned: 300,
        },
        quality: {
          planned: 300,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:39.1836238Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:39.1836238Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100f5f7-0000-0d00-0000-6821fc270000"',
    order: 286,
    plannedWorkload: 1500,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'c3ed1f02-cedb-4fdb-83ec-9841368c8d00',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 239,
    taskId: 240,
    name: 'Perform RAP (Rig Action Plan) meetings with suppliers',
    description: '',
    startDate: '2025-11-13T02:00:00.000Z',
    endDate: '2025-12-04T11:00:00.000Z',
    duration: 22,
    progress: 0,
    parentId: 41,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 1625,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 325,
        },
        accountable: {
          planned: 325,
        },
        consulted: {
          planned: 325,
        },
        informed: {
          planned: 325,
        },
        quality: {
          planned: 325,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:39.5242066Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:39.5242066Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100f6f7-0000-0d00-0000-6821fc270000"',
    order: 287,
    plannedWorkload: 1625,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'b48ab8fc-2ec4-492e-a320-14a36ecca398',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 240,
    taskId: 241,
    name: 'Establish duty rotation, offshore schedules and meeting routines',
    description: '',
    startDate: '2025-11-13T02:00:00.000Z',
    endDate: '2025-11-18T11:00:00.000Z',
    duration: 6,
    progress: 0,
    parentId: 41,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: 'b52955ff-1613-403e-9081-0d7677fd08ff',
          name: 'Drilling Superintendant',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 67.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 13.5,
        },
        accountable: {
          planned: 13.5,
        },
        consulted: {
          planned: 13.5,
        },
        informed: {
          planned: 13.5,
        },
        quality: {
          planned: 13.5,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:39.7473191Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:39.7473191Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100f7f7-0000-0d00-0000-6821fc270000"',
    order: 288,
    plannedWorkload: 67.5,
    actualWorkload: 0,
    raciRoleIDs: 'b52955ff-1613-403e-9081-0d7677fd08ff',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'd7aa02d1-1dba-46c5-98b6-679c6d5f2df4',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 241,
    taskId: 242,
    name: 'Prepare reporting tools and set up weekly report.',
    description: '',
    startDate: '2025-11-13T02:00:00.000Z',
    endDate: '2025-11-18T11:00:00.000Z',
    duration: 6,
    progress: 0,
    parentId: 41,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 29,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 5.8,
        },
        accountable: {
          planned: 5.8,
        },
        consulted: {
          planned: 5.8,
        },
        informed: {
          planned: 5.8,
        },
        quality: {
          planned: 5.8,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:39.9142582Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:39.9142582Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100f8f7-0000-0d00-0000-6821fc270000"',
    order: 289,
    plannedWorkload: 29,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '01f861dd-1bca-4b52-a7db-7ecf7500622a',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 242,
    taskId: 243,
    name: 'Finalize risk register',
    description: '',
    startDate: '2025-12-04T02:00:00.000Z',
    endDate: '2025-12-06T11:00:00.000Z',
    duration: 3,
    progress: 0,
    parentId: 41,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 216.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 43.3,
        },
        accountable: {
          planned: 43.3,
        },
        consulted: {
          planned: 43.3,
        },
        informed: {
          planned: 43.3,
        },
        quality: {
          planned: 43.3,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:40.0917153Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:40.0917153Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100f9f7-0000-0d00-0000-6821fc270000"',
    order: 290,
    plannedWorkload: 216.5,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '627d7106-3e16-458d-81f5-042688de59b3',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 243,
    taskId: 244,
    name: 'Perform pre-spud meeting with offshore',
    description: '',
    startDate: '2025-12-04T02:00:00.000Z',
    endDate: '2025-12-04T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 41,
    hasChildren: false,
    status: 'Planned',
    type: 'Meeting',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 2166.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 433.3,
        },
        accountable: {
          planned: 433.3,
        },
        consulted: {
          planned: 433.3,
        },
        informed: {
          planned: 433.3,
        },
        quality: {
          planned: 433.3,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:41.1906942Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:41.1906942Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100faf7-0000-0d00-0000-6821fc270000"',
    order: 291,
    plannedWorkload: 2166.5,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '39ff62d0-f84a-45db-9305-a23184b539d2',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 244,
    taskId: 245,
    name: 'Draft handover document/checklist (MOASP,MAASP)',
    description: '',
    startDate: '2025-12-04T02:00:00.000Z',
    endDate: '2025-12-06T11:00:00.000Z',
    duration: 3,
    progress: 0,
    parentId: 41,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 162.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 32.5,
        },
        accountable: {
          planned: 32.5,
        },
        consulted: {
          planned: 32.5,
        },
        informed: {
          planned: 32.5,
        },
        quality: {
          planned: 32.5,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:41.3533465Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:41.3533465Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100fbf7-0000-0d00-0000-6821fc270000"',
    order: 292,
    plannedWorkload: 162.5,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '779b0c19-fc89-44bc-b9a0-782432512ae3',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 245,
    taskId: 246,
    name: 'Perform meeting with operations (prepare for handover)',
    description: '',
    startDate: '2025-12-04T02:00:00.000Z',
    endDate: '2025-12-04T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 41,
    hasChildren: false,
    status: 'Planned',
    type: 'Meeting',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 10,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 2,
        },
        accountable: {
          planned: 2,
        },
        consulted: {
          planned: 2,
        },
        informed: {
          planned: 2,
        },
        quality: {
          planned: 2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:41.5091393Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:41.5091393Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100fcf7-0000-0d00-0000-6821fc270000"',
    order: 293,
    plannedWorkload: 10,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'ffaa9864-4e58-4695-b891-f868b927436d',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 246,
    taskId: 247,
    name: 'Send application to NOD (min 2 weeks before spud)',
    description: '',
    startDate: '2025-12-04T02:00:00.000Z',
    endDate: '2025-12-04T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 41,
    hasChildren: false,
    status: 'Planned',
    type: 'Milestone',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 10,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 2,
        },
        accountable: {
          planned: 2,
        },
        consulted: {
          planned: 2,
        },
        informed: {
          planned: 2,
        },
        quality: {
          planned: 2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:41.6754538Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:41.6754538Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100fdf7-0000-0d00-0000-6821fc270000"',
    order: 294,
    plannedWorkload: 10,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '8d9e0953-d23a-49a7-82b6-37297594805d',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 247,
    taskId: 248,
    name: 'Complete activities in Generic HSSE plan',
    description: '',
    startDate: '2025-12-04T02:00:00.000Z',
    endDate: '2025-12-06T11:00:00.000Z',
    duration: 3,
    progress: 0,
    parentId: 41,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
          name: 'HSSEQ',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 1,
        },
        accountable: {
          planned: 1,
        },
        consulted: {
          planned: 1,
        },
        informed: {
          planned: 1,
        },
        quality: {
          planned: 1,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:41.832387Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:41.832387Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100fef7-0000-0d00-0000-6821fc270000"',
    order: 295,
    plannedWorkload: 5,
    actualWorkload: 0,
    raciRoleIDs: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'cbca23ba-f52f-48f5-a945-416bddd96ca2',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 248,
    taskId: 249,
    name: 'Finalize logistics plan',
    description: '',
    startDate: '2025-12-04T02:00:00.000Z',
    endDate: '2025-12-06T11:00:00.000Z',
    duration: 3,
    progress: 0,
    parentId: 41,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 47.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 9.5,
        },
        accountable: {
          planned: 9.5,
        },
        consulted: {
          planned: 9.5,
        },
        informed: {
          planned: 9.5,
        },
        quality: {
          planned: 9.5,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:41.9932009Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:41.9932009Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"5100fff7-0000-0d00-0000-6821fc270000"',
    order: 296,
    plannedWorkload: 47.5,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '5c554061-910d-4ecb-9122-47b6c412e900',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 41,
    taskId: 42,
    name: 'HSSEQ preparations for operation',
    description: '',
    startDate: '2025-12-02T02:00:00.000Z',
    endDate: '2025-12-02T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 2,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 56.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 11.3,
          actual: 0,
        },
        accountable: {
          planned: 11.3,
          actual: 0,
        },
        consulted: {
          planned: 11.3,
          actual: 0,
        },
        informed: {
          planned: 11.3,
          actual: 0,
        },
        quality: {
          planned: 11.3,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:42.1473353Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:42.2843714Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"5100b8f9-0000-0d00-0000-6821fc760000"',
    order: 297,
    plannedWorkload: 56.5,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: 'ca7e8204-8d2a-41d6-831e-bbb660a2f80a',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 42,
    taskId: 250,
    name: 'Perform table tops exercises',
    description: '',
    startDate: '2025-12-02T02:00:00.000Z',
    endDate: '2025-12-02T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 42,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
          name: 'HSSEQ',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 46.5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 9.3,
        },
        accountable: {
          planned: 9.3,
        },
        consulted: {
          planned: 9.3,
        },
        informed: {
          planned: 9.3,
        },
        quality: {
          planned: 9.3,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:42.3025253Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:42.3025253Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510002f8-0000-0d00-0000-6821fc270000"',
    order: 298,
    plannedWorkload: 46.5,
    actualWorkload: 0,
    raciRoleIDs: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '6ee38d04-89c3-48a6-9a1c-e2f1e77f8854',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 250,
    taskId: 251,
    name: 'HSE operation readiness',
    description: '',
    startDate: '2025-12-02T02:00:00.000Z',
    endDate: '2025-12-02T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 42,
    hasChildren: false,
    status: 'Planned',
    type: 'Meeting',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
          name: 'HSSEQ',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 10,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 2,
        },
        accountable: {
          planned: 2,
        },
        consulted: {
          planned: 2,
        },
        informed: {
          planned: 2,
        },
        quality: {
          planned: 2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:42.5559441Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:42.5559441Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510003f8-0000-0d00-0000-6821fc270000"',
    order: 299,
    plannedWorkload: 10,
    actualWorkload: 0,
    raciRoleIDs: '58f81392-98cf-44a3-b6b3-76bba2625ed1',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '215c3e74-1973-437f-b4a5-bd369cb17493',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 42,
    taskId: 43,
    name: 'Ready for Operation',
    description: '',
    startDate: '2025-12-04T02:00:00.000Z',
    endDate: '2025-12-06T11:00:00.000Z',
    duration: 3,
    progress: 0,
    parentId: 2,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 125,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 25,
          actual: 0,
        },
        accountable: {
          planned: 25,
          actual: 0,
        },
        consulted: {
          planned: 25,
          actual: 0,
        },
        informed: {
          planned: 25,
          actual: 0,
        },
        quality: {
          planned: 25,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:43.1372893Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:42.2919124Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"5100b9f9-0000-0d00-0000-6821fc760000"',
    order: 300,
    plannedWorkload: 125,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: false,
    milestone: false,
  },
  {
    id: '0f5266fc-9430-4928-8809-3b84cebcf2f7',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 43,
    taskId: 252,
    name: 'Prepare readiness review documents (one pager)',
    description: '',
    startDate: '2025-12-04T02:00:00.000Z',
    endDate: '2025-12-06T11:00:00.000Z',
    duration: 3,
    progress: 0,
    parentId: 43,
    hasChildren: false,
    status: 'Planned',
    type: 'Deliverable',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 41,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 8.2,
        },
        accountable: {
          planned: 8.2,
        },
        consulted: {
          planned: 8.2,
        },
        informed: {
          planned: 8.2,
        },
        quality: {
          planned: 8.2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:43.5852354Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:43.5852354Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510005f8-0000-0d00-0000-6821fc270000"',
    order: 301,
    plannedWorkload: 41,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '1617ccec-7618-4afa-97f5-38ab183da6ed',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 252,
    taskId: 253,
    name: 'Perform readiness review with VP',
    description: '',
    startDate: '2025-12-04T02:00:00.000Z',
    endDate: '2025-12-04T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 43,
    hasChildren: false,
    status: 'Planned',
    type: 'Milestone',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 5,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 1,
        },
        accountable: {
          planned: 1,
        },
        consulted: {
          planned: 1,
        },
        informed: {
          planned: 1,
        },
        quality: {
          planned: 1,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:44.0621701Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:44.0621701Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510006f8-0000-0d00-0000-6821fc270000"',
    order: 302,
    plannedWorkload: 5,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'ba1e7282-e37a-4856-b895-e5377836efe5',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 253,
    taskId: 254,
    name: 'Pre-spud meeting with onshore',
    description: '',
    startDate: '2025-12-04T02:00:00.000Z',
    endDate: '2025-12-04T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 43,
    hasChildren: false,
    status: 'Planned',
    type: 'Meeting',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
          name: 'Drilling Engineer',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 79,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 15.8,
        },
        accountable: {
          planned: 15.8,
        },
        consulted: {
          planned: 15.8,
        },
        informed: {
          planned: 15.8,
        },
        quality: {
          planned: 15.8,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:44.5001765Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:44.5001765Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"510007f8-0000-0d00-0000-6821fc270000"',
    order: 303,
    plannedWorkload: 79,
    actualWorkload: 0,
    raciRoleIDs: '03fc1875-ed4e-4d19-9a18-d059c5ae4a82',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '9cfa8055-63b3-4763-8393-6fc9241c69d0',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 43,
    taskId: 44,
    name: 'Handover well to operation',
    description: '',
    startDate: '2025-12-07T02:00:00.000Z',
    endDate: '2025-12-07T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 2,
    hasChildren: true,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 10,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 2,
          actual: 0,
        },
        accountable: {
          planned: 2,
          actual: 0,
        },
        consulted: {
          planned: 2,
          actual: 0,
        },
        informed: {
          planned: 2,
          actual: 0,
        },
        quality: {
          planned: 2,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:44.8154734Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T13:49:05.8755518Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'System',
    },
    _etag: '"510017f9-0000-0d00-0000-6821fc510000"',
    order: 304,
    plannedWorkload: 10,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: false,
    milestone: false,
  },
  {
    id: '0b7b5f93-822d-4efe-88a4-b6c39fa5f2e2',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 44,
    taskId: 256,
    name: 'Perform handover meeting with operations',
    description: '',
    startDate: '2025-12-07T02:00:00.000Z',
    endDate: '2025-12-07T11:00:00.000Z',
    duration: 1,
    progress: 0,
    parentId: 44,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 10,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 2,
        },
        accountable: {
          planned: 2,
        },
        consulted: {
          planned: 2,
        },
        informed: {
          planned: 2,
        },
        quality: {
          planned: 2,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:44.9693265Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-04-24T08:25:44.9693265Z',
    lastModifiedBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    _etag: '"51000af8-0000-0d00-0000-6821fc270000"',
    order: 305,
    plannedWorkload: 10,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: '535b0eef-9934-43bd-bd0a-a18d7d51b3b8',
    metadata: {
      format: {
        version: '2.0',
      },
    },
    previousTaskId: 44,
    taskId: 313,
    name: 'New activity 42.3',
    description: '',
    startDate: '2025-04-24T02:00:00.000Z',
    endDate: '2025-04-24T11:00:00.000Z',
    duration: 1,
    progress: 20,
    parentId: 2,
    hasChildren: false,
    status: 'InProgress',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      raci: {},
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    created: '2025-04-29T13:57:01.1895204Z',
    createdBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    lastModified: '2025-05-12T11:48:49.0037765Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"510059f8-0000-0d00-0000-6821fc290000"',
    order: 306,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: true,
  },
  {
    id: '15af5322-505f-4178-9a26-b27f755ab73e',
    metadata: {
      format: {
        version: '2.0',
      },
    },
    previousTaskId: 313,
    taskId: 311,
    name: 'New activity 2',
    description: '',
    startDate: '2025-04-24T02:00:00.000Z',
    endDate: '2025-04-24T11:00:00.000Z',
    duration: 1,
    progress: 20,
    parentId: 2,
    hasChildren: false,
    status: 'InProgress',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      raci: {},
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    created: '2025-04-29T13:54:34.2919818Z',
    createdBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    lastModified: '2025-05-12T11:53:26.0782167Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"510057f8-0000-0d00-0000-6821fc290000"',
    order: 307,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: true,
  },
  {
    id: '4934ad58-f4a2-4eaf-b344-ab9037390bbc',
    metadata: {
      format: {
        version: '2.0',
      },
    },
    previousTaskId: 311,
    taskId: 314,
    name: 'New activity 5',
    description: '',
    startDate: '2025-04-24T02:00:00.000Z',
    endDate: '2025-04-24T11:00:00.000Z',
    duration: 1,
    progress: 60,
    parentId: 2,
    hasChildren: false,
    status: 'InProgress',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      raci: {},
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    created: '2025-05-06T06:33:13.8574233Z',
    createdBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    lastModified: '2025-05-12T12:01:54.5419279Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"51005af8-0000-0d00-0000-6821fc290000"',
    order: 308,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: true,
  },
  {
    id: '7a04f2f2-4a59-4999-b847-a46d51dde14a',
    metadata: {
      format: {
        version: '2.0',
      },
      source: {
        template: {
          id: '5bdde159-15e2-4070-9f6f-6c468373ad17',
          name: 'Development projects Multi well - DG3 to DG4',
        },
      },
    },
    previousTaskId: 314,
    taskId: 134,
    name: 'Involve suppliers',
    description:
      'Introduction meetings as required to bring vendors up to speed on scope and plans.',
    startDate: '2025-09-30T02:00:00.000Z',
    endDate: '2025-10-03T11:00:00.000Z',
    duration: 4,
    progress: 0,
    parentId: 2,
    hasChildren: false,
    status: 'Planned',
    type: 'Task',
    mandatory: false,
    raci: {
      responsible: [
        {
          id: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
          name: 'D&W Project Lead',
          type: 'Role',
        },
      ],
    },
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      total: {
        planned: 0,
        actual: 0,
      },
      raci: {
        responsible: {
          planned: 0,
          actual: 0,
        },
        accountable: {
          planned: 0,
          actual: 0,
        },
        consulted: {
          planned: 0,
          actual: 0,
        },
        informed: {
          planned: 0,
          actual: 0,
        },
        quality: {
          planned: 0,
          actual: 0,
        },
      },
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    tags: [''],
    created: '2025-04-24T08:25:10.1976654Z',
    createdBy: {
      id: 'service|4dcc6e8a-957f-4b18-881f-039b38f5bb00',
      name: 'InformatiQ Services - Service Account',
    },
    lastModified: '2025-05-12T12:42:48.586102Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"51006ff7-0000-0d00-0000-6821fc250000"',
    order: 309,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '70b75098-2471-4e0c-b0ac-850bc90a8a1f',
    raciValue: 'R',
    isExpand: true,
  },
  {
    id: 'e85a9c10-1e3a-4119-9cc2-218a34f56d1e',
    metadata: {
      format: {
        version: '2.0',
      },
    },
    previousTaskId: 132,
    taskId: 312,
    name: 'New activity 3',
    description: '',
    startDate: '2025-04-24T02:00:00.000Z',
    endDate: '2025-04-30T11:00:00.000Z',
    duration: 7,
    progress: 40,
    hasChildren: false,
    status: 'InProgress',
    type: 'Task',
    mandatory: false,
    raci: {},
    project: {
      startDate: '2025-04-23T02:00:00Z',
      location: {},
      id: '0bef6a1a-d5ec-49f0-b595-2c3950f0342b',
      name: 'High data',
    },
    workload: {
      raci: {},
    },
    tenantId: 'da640c23-4ba6-4f43-b140-b68ce4831cc3',
    scope: 'Informatiq.Plan',
    created: '2025-04-29T13:56:25.4441393Z',
    createdBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    lastModified: '2025-05-12T12:23:45.7412098Z',
    lastModifiedBy: {
      id: 'user|bf182eb6-686c-4806-aa7a-09a66e12c1ab',
      name: 'Raihan',
    },
    _etag: '"52002dfc-0000-0d00-0000-68224dd20000"',
    order: 310,
    plannedWorkload: 0,
    actualWorkload: 0,
    raciRoleIDs: '',
    isExpand: true,
    parentId: null,
  },
];
