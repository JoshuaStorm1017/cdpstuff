export const APP_CONFIG = {
  "slug": "cdpstuff",
  "name": "CdpStuff",
  "description": "Self-hosted customer data platform governance with sources, event schemas, identity rules, audiences, destinations, consent policies, analytics, audit history, and open exports.",
  "port": 4201,
  "dataEnv": "CDPSTUFF_DATA",
  "dataFile": "cdpstuff.json",
  "primaryCollection": "events",
  "primaryLabel": "Event",
  "displayDateField": "updatedAt",
  "theme": {
    "accent": "#0e7490",
    "accentDark": "#155e75",
    "highlight": "#7c3aed",
    "danger": "#dc2626"
  },
  "workspaceFields": [
    {
      "name": "organizationName",
      "label": "Organization",
      "type": "text",
      "required": true
    },
    {
      "name": "defaultEnvironment",
      "label": "Default environment",
      "type": "text",
      "required": true
    },
    {
      "name": "governancePolicy",
      "label": "Governance policy",
      "type": "textarea",
      "required": true
    },
    {
      "name": "dataStewards",
      "label": "Data stewards",
      "type": "tags",
      "required": true
    },
    {
      "name": "approvedDestinations",
      "label": "Approved destinations",
      "type": "tags",
      "required": true
    }
  ],
  "collections": [
    {
      "key": "sources",
      "label": "Sources",
      "navLabel": "Sources",
      "singular": "Source",
      "prefix": "src",
      "description": "Customer data sources with owner, platform, environment, health, volume, tracking plan, and notes.",
      "displayField": "title",
      "defaultSort": "updatedAt:desc",
      "filters": [
        "healthStatus",
        "platform",
        "owner"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Source",
          "type": "text",
          "required": true
        },
        {
          "name": "owner",
          "label": "Owner",
          "type": "text",
          "required": true
        },
        {
          "name": "platform",
          "label": "Platform",
          "type": "select",
          "options": [
            "Web",
            "iOS",
            "Android",
            "Server",
            "Warehouse",
            "CRM"
          ],
          "required": true
        },
        {
          "name": "environment",
          "label": "Environment",
          "type": "select",
          "options": [
            "Development",
            "Staging",
            "Production"
          ],
          "required": true
        },
        {
          "name": "healthStatus",
          "label": "Health",
          "type": "select",
          "options": [
            "Healthy",
            "Needs review",
            "Broken",
            "Paused"
          ],
          "required": true
        },
        {
          "name": "monthlyEvents",
          "label": "Monthly events",
          "type": "number",
          "required": true
        },
        {
          "name": "trackingPlan",
          "label": "Tracking plan",
          "type": "textarea",
          "required": true
        },
        {
          "name": "notes",
          "label": "Notes",
          "type": "textarea"
        },
        {
          "name": "tags",
          "label": "Tags",
          "type": "tags"
        }
      ]
    },
    {
      "key": "events",
      "label": "Events",
      "navLabel": "Events",
      "singular": "Event",
      "prefix": "evt",
      "description": "Event schemas with source, category, required properties, classification, steward, status, and version notes.",
      "displayField": "title",
      "defaultSort": "updatedAt:desc",
      "filters": [
        "status",
        "sourceId",
        "dataClassification"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Event",
          "type": "text",
          "required": true
        },
        {
          "name": "sourceId",
          "label": "Source",
          "type": "relation",
          "collection": "sources",
          "required": true
        },
        {
          "name": "category",
          "label": "Category",
          "type": "select",
          "options": [
            "Lifecycle",
            "Commerce",
            "Product usage",
            "Marketing",
            "Support",
            "Identity"
          ],
          "required": true
        },
        {
          "name": "status",
          "label": "Status",
          "type": "select",
          "options": [
            "Draft",
            "In review",
            "Approved",
            "Deprecated"
          ],
          "required": true
        },
        {
          "name": "dataClassification",
          "label": "Data class",
          "type": "select",
          "options": [
            "Anonymous",
            "Internal",
            "Personal",
            "Sensitive"
          ],
          "required": true
        },
        {
          "name": "steward",
          "label": "Steward",
          "type": "text",
          "required": true
        },
        {
          "name": "requiredProperties",
          "label": "Required properties",
          "type": "tags",
          "required": true
        },
        {
          "name": "versionNotes",
          "label": "Version notes",
          "type": "textarea",
          "required": true
        }
      ]
    },
    {
      "key": "identityRules",
      "label": "Identity rules",
      "navLabel": "Identity rules",
      "singular": "Identity rule",
      "prefix": "idr",
      "description": "Identity resolution rules with namespace, match strategy, priority, conflict handling, owner, and approval status.",
      "displayField": "title",
      "defaultSort": "priority:asc",
      "filters": [
        "status",
        "namespace",
        "owner"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Rule",
          "type": "text",
          "required": true
        },
        {
          "name": "namespace",
          "label": "Namespace",
          "type": "select",
          "options": [
            "User ID",
            "Account ID",
            "Email",
            "Device ID",
            "Anonymous ID"
          ],
          "required": true
        },
        {
          "name": "matchStrategy",
          "label": "Match strategy",
          "type": "select",
          "options": [
            "Deterministic",
            "Waterfall",
            "Last touch",
            "First verified",
            "Manual review"
          ],
          "required": true
        },
        {
          "name": "priority",
          "label": "Priority",
          "type": "number",
          "required": true
        },
        {
          "name": "conflictHandling",
          "label": "Conflict handling",
          "type": "textarea",
          "required": true
        },
        {
          "name": "owner",
          "label": "Owner",
          "type": "text",
          "required": true
        },
        {
          "name": "status",
          "label": "Status",
          "type": "select",
          "options": [
            "Draft",
            "Approved",
            "Needs review",
            "Retired"
          ],
          "required": true
        },
        {
          "name": "notes",
          "label": "Notes",
          "type": "textarea"
        }
      ]
    },
    {
      "key": "audiences",
      "label": "Audiences",
      "navLabel": "Audiences",
      "singular": "Audience",
      "prefix": "aud",
      "description": "Audience definitions with segment logic, owner, destination, cadence, consent policy, size estimate, and status.",
      "displayField": "title",
      "defaultSort": "updatedAt:desc",
      "filters": [
        "status",
        "destinationId",
        "owner"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Audience",
          "type": "text",
          "required": true
        },
        {
          "name": "owner",
          "label": "Owner",
          "type": "text",
          "required": true
        },
        {
          "name": "destinationId",
          "label": "Destination",
          "type": "relation",
          "collection": "destinations",
          "required": true
        },
        {
          "name": "syncCadence",
          "label": "Sync cadence",
          "type": "select",
          "options": [
            "Hourly",
            "Daily",
            "Weekly",
            "Manual"
          ],
          "required": true
        },
        {
          "name": "consentPolicy",
          "label": "Consent policy",
          "type": "select",
          "options": [
            "Marketing opt-in",
            "Service communication",
            "Suppressed",
            "Contract basis"
          ],
          "required": true
        },
        {
          "name": "sizeEstimate",
          "label": "Size estimate",
          "type": "number",
          "required": true
        },
        {
          "name": "status",
          "label": "Status",
          "type": "select",
          "options": [
            "Draft",
            "Ready",
            "Active",
            "Paused"
          ],
          "required": true
        },
        {
          "name": "logicSummary",
          "label": "Logic summary",
          "type": "textarea",
          "required": true
        }
      ]
    },
    {
      "key": "destinations",
      "label": "Destinations",
      "navLabel": "Destinations",
      "singular": "Destination",
      "prefix": "dst",
      "description": "Destination mappings with destination type, sync mode, field mapping, suppression rules, last sync, and errors.",
      "displayField": "title",
      "defaultSort": "lastSync:desc",
      "filters": [
        "status",
        "destinationType",
        "syncMode"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Destination",
          "type": "text",
          "required": true
        },
        {
          "name": "destinationType",
          "label": "Destination type",
          "type": "select",
          "options": [
            "Warehouse",
            "Email platform",
            "Ads network",
            "CRM",
            "Support",
            "Analytics"
          ],
          "required": true
        },
        {
          "name": "syncMode",
          "label": "Sync mode",
          "type": "select",
          "options": [
            "Batch",
            "Streaming",
            "Reverse ETL",
            "Manual"
          ],
          "required": true
        },
        {
          "name": "status",
          "label": "Status",
          "type": "select",
          "options": [
            "Healthy",
            "Warning",
            "Error",
            "Paused"
          ],
          "required": true
        },
        {
          "name": "fieldMapping",
          "label": "Field mapping",
          "type": "textarea",
          "required": true
        },
        {
          "name": "suppressionRules",
          "label": "Suppression rules",
          "type": "textarea",
          "required": true
        },
        {
          "name": "lastSync",
          "label": "Last sync",
          "type": "date",
          "required": true
        },
        {
          "name": "errorNotes",
          "label": "Error notes",
          "type": "textarea"
        }
      ]
    },
    {
      "key": "consentRules",
      "label": "Consent rules",
      "navLabel": "Consent rules",
      "singular": "Consent rule",
      "prefix": "con",
      "description": "Consent and suppression rules with jurisdiction, purpose, policy basis, destinations, review date, and owner.",
      "displayField": "title",
      "defaultSort": "reviewDate:asc",
      "filters": [
        "status",
        "jurisdiction",
        "owner"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Consent rule",
          "type": "text",
          "required": true
        },
        {
          "name": "jurisdiction",
          "label": "Jurisdiction",
          "type": "select",
          "options": [
            "US",
            "EU",
            "UK",
            "Canada",
            "Global"
          ],
          "required": true
        },
        {
          "name": "purpose",
          "label": "Purpose",
          "type": "select",
          "options": [
            "Marketing",
            "Analytics",
            "Service",
            "Personalization",
            "Sales"
          ],
          "required": true
        },
        {
          "name": "policyBasis",
          "label": "Policy basis",
          "type": "select",
          "options": [
            "Consent",
            "Contract",
            "Legitimate interest",
            "Suppression",
            "Legal obligation"
          ],
          "required": true
        },
        {
          "name": "owner",
          "label": "Owner",
          "type": "text",
          "required": true
        },
        {
          "name": "reviewDate",
          "label": "Review date",
          "type": "date",
          "required": true
        },
        {
          "name": "affectedDestinations",
          "label": "Affected destinations",
          "type": "relationMany",
          "collection": "destinations"
        },
        {
          "name": "status",
          "label": "Status",
          "type": "select",
          "options": [
            "Draft",
            "Active",
            "Review due",
            "Retired"
          ],
          "required": true
        },
        {
          "name": "notes",
          "label": "Notes",
          "type": "textarea"
        }
      ]
    }
  ],
  "actions": [
    {
      "key": "approve_schema",
      "label": "Approve schema",
      "collection": "events",
      "type": "nextOption",
      "field": "status",
      "activity": "advanced event schema review"
    },
    {
      "key": "activate_audience",
      "label": "Activate audience",
      "collection": "audiences",
      "type": "value",
      "field": "status",
      "value": "Active",
      "activity": "activated audience"
    },
    {
      "key": "mark_destination_healthy",
      "label": "Mark healthy",
      "collection": "destinations",
      "type": "value",
      "field": "status",
      "value": "Healthy",
      "activity": "marked destination healthy"
    },
    {
      "key": "complete_consent_review",
      "label": "Complete review",
      "collection": "consentRules",
      "type": "value",
      "field": "status",
      "value": "Active",
      "activity": "completed consent review"
    }
  ],
  "metrics": [
    {
      "key": "sources",
      "label": "Active sources",
      "helper": "Tracked data sources.",
      "type": "count",
      "collection": "sources"
    },
    {
      "key": "eventsReview",
      "label": "Events in review",
      "helper": "Waiting for steward action.",
      "type": "countWhere",
      "collection": "events",
      "where": {
        "status": "In review"
      }
    },
    {
      "key": "audiences",
      "label": "Active audiences",
      "helper": "Ready or live segments.",
      "type": "countWhere",
      "collection": "audiences",
      "where": {
        "status": [
          "Ready",
          "Active"
        ]
      }
    },
    {
      "key": "destinationErrors",
      "label": "Destination errors",
      "helper": "Mappings needing repair.",
      "type": "countWhere",
      "collection": "destinations",
      "where": {
        "status": "Error"
      }
    },
    {
      "key": "consentDue",
      "label": "Consent reviews due",
      "helper": "Due in 30 days.",
      "type": "dueSoon",
      "collection": "consentRules",
      "dateField": "reviewDate",
      "days": 30
    },
    {
      "key": "approvedRate",
      "label": "Approved schema rate",
      "helper": "Approved active events.",
      "type": "percentWhere",
      "format": "percent",
      "collection": "events",
      "where": {
        "status": "Approved"
      }
    }
  ],
  "seeds": {
    "workspace": {
      "id": "workspace_cdpstuff",
      "organizationName": "Northstar Customer Data",
      "defaultEnvironment": "Production",
      "governancePolicy": "Every event requires an owner, classification, required-property list, consent review, and destination mapping before activation.",
      "dataStewards": [
        "Nora Lee",
        "Isaac Patel",
        "Grace Kim"
      ],
      "approvedDestinations": [
        "Warehouse",
        "CRM",
        "Email platform",
        "Analytics"
      ],
      "updatedAt": "2026-07-08T12:00:00.000Z"
    },
    "session": {
      "userId": "usr_local",
      "userName": "Local Admin",
      "role": "admin"
    },
    "sources": [
      {
        "id": "src_web",
        "title": "Marketing website",
        "owner": "Nora Lee",
        "platform": "Web",
        "environment": "Production",
        "healthStatus": "Healthy",
        "monthlyEvents": 1280000,
        "trackingPlan": "Page, form, trial, and content engagement events managed by Growth Analytics.",
        "notes": "Client library pinned to approved event contract.",
        "tags": [
          "growth",
          "web"
        ],
        "archivedAt": null,
        "createdAt": "2026-07-08T12:00:00.000Z",
        "updatedAt": "2026-07-08T12:00:00.000Z"
      },
      {
        "id": "src_product",
        "title": "Product application",
        "owner": "Isaac Patel",
        "platform": "Server",
        "environment": "Production",
        "healthStatus": "Needs review",
        "monthlyEvents": 4420000,
        "trackingPlan": "Usage, account, billing, and lifecycle events emitted from service layer.",
        "notes": "New workspace events need steward review.",
        "tags": [
          "product",
          "server"
        ],
        "archivedAt": null,
        "createdAt": "2026-07-08T12:00:00.000Z",
        "updatedAt": "2026-07-08T12:00:00.000Z"
      },
      {
        "id": "src_crm",
        "title": "CRM opportunity sync",
        "owner": "Grace Kim",
        "platform": "CRM",
        "environment": "Production",
        "healthStatus": "Healthy",
        "monthlyEvents": 212000,
        "trackingPlan": "Account, contact, stage, and ownership changes.",
        "notes": "Used by lifecycle audiences and revenue reporting.",
        "tags": [
          "crm"
        ],
        "archivedAt": null,
        "createdAt": "2026-07-08T12:00:00.000Z",
        "updatedAt": "2026-07-08T12:00:00.000Z"
      }
    ],
    "events": [
      {
        "id": "evt_signup",
        "title": "Signed Up v3",
        "sourceId": "src_web",
        "category": "Lifecycle",
        "status": "Draft",
        "dataClassification": "Personal",
        "steward": "Nora Lee",
        "requiredProperties": [
          "user_id",
          "plan",
          "utm_source"
        ],
        "versionNotes": "Adds acquisition channel and plan intent.",
        "archivedAt": null,
        "createdAt": "2026-07-08T12:00:00.000Z",
        "updatedAt": "2026-07-08T12:00:00.000Z"
      },
      {
        "id": "evt_workspace_created",
        "title": "Workspace Created",
        "sourceId": "src_product",
        "category": "Product usage",
        "status": "In review",
        "dataClassification": "Personal",
        "steward": "Isaac Patel",
        "requiredProperties": [
          "workspace_id",
          "account_id",
          "creator_role"
        ],
        "versionNotes": "Needs consistent account namespace.",
        "archivedAt": null,
        "createdAt": "2026-07-08T12:00:00.000Z",
        "updatedAt": "2026-07-08T12:00:00.000Z"
      },
      {
        "id": "evt_checkout_started",
        "title": "Checkout Started",
        "sourceId": "src_web",
        "category": "Commerce",
        "status": "Approved",
        "dataClassification": "Personal",
        "steward": "Nora Lee",
        "requiredProperties": [
          "user_id",
          "cart_value",
          "currency"
        ],
        "versionNotes": "Approved for ads suppression and warehouse reporting.",
        "archivedAt": null,
        "createdAt": "2026-07-08T12:00:00.000Z",
        "updatedAt": "2026-07-08T12:00:00.000Z"
      },
      {
        "id": "evt_case_opened",
        "title": "Support Case Opened",
        "sourceId": "src_product",
        "category": "Support",
        "status": "Approved",
        "dataClassification": "Internal",
        "steward": "Grace Kim",
        "requiredProperties": [
          "account_id",
          "priority",
          "channel"
        ],
        "versionNotes": "Source-of-truth event for retention health.",
        "archivedAt": null,
        "createdAt": "2026-07-08T12:00:00.000Z",
        "updatedAt": "2026-07-08T12:00:00.000Z"
      }
    ],
    "identityRules": [
      {
        "id": "idr_user_email",
        "title": "Verified email to user ID",
        "namespace": "Email",
        "matchStrategy": "First verified",
        "priority": 1,
        "conflictHandling": "Keep existing user ID when email changes until verification completes.",
        "owner": "Isaac Patel",
        "status": "Approved",
        "notes": "Critical for CRM audience joins.",
        "archivedAt": null,
        "createdAt": "2026-07-08T12:00:00.000Z",
        "updatedAt": "2026-07-08T12:00:00.000Z"
      },
      {
        "id": "idr_account_domain",
        "title": "Account ID domain fallback",
        "namespace": "Account ID",
        "matchStrategy": "Waterfall",
        "priority": 2,
        "conflictHandling": "Manual review when multiple accounts share a domain.",
        "owner": "Grace Kim",
        "status": "Needs review",
        "notes": "Used only for enrichment, not activation.",
        "archivedAt": null,
        "createdAt": "2026-07-08T12:00:00.000Z",
        "updatedAt": "2026-07-08T12:00:00.000Z"
      },
      {
        "id": "idr_anonymous_bridge",
        "title": "Anonymous to user bridge",
        "namespace": "Anonymous ID",
        "matchStrategy": "Deterministic",
        "priority": 3,
        "conflictHandling": "Discard bridge when consent category conflicts.",
        "owner": "Nora Lee",
        "status": "Draft",
        "notes": "Needs consent rule sign-off.",
        "archivedAt": null,
        "createdAt": "2026-07-08T12:00:00.000Z",
        "updatedAt": "2026-07-08T12:00:00.000Z"
      }
    ],
    "destinations": [
      {
        "id": "dst_warehouse",
        "title": "Lakehouse raw events",
        "destinationType": "Warehouse",
        "syncMode": "Streaming",
        "status": "Healthy",
        "fieldMapping": "Canonical event envelope plus source-specific property JSON.",
        "suppressionRules": "Drop suppressed identifiers before landing.",
        "lastSync": "2026-07-07",
        "errorNotes": "",
        "archivedAt": null,
        "createdAt": "2026-07-08T12:00:00.000Z",
        "updatedAt": "2026-07-08T12:00:00.000Z"
      },
      {
        "id": "dst_email",
        "title": "Lifecycle email platform",
        "destinationType": "Email platform",
        "syncMode": "Batch",
        "status": "Warning",
        "fieldMapping": "user_id, email, lifecycle_stage, plan, consent_purpose",
        "suppressionRules": "Require marketing opt-in and regional suppression check.",
        "lastSync": "2026-07-06",
        "errorNotes": "Backfill queue is delayed.",
        "archivedAt": null,
        "createdAt": "2026-07-08T12:00:00.000Z",
        "updatedAt": "2026-07-08T12:00:00.000Z"
      },
      {
        "id": "dst_ads",
        "title": "Paid media suppression",
        "destinationType": "Ads network",
        "syncMode": "Reverse ETL",
        "status": "Error",
        "fieldMapping": "hashed_email, account_id, suppression_reason",
        "suppressionRules": "Only suppression lists, no lookalike expansion.",
        "lastSync": "2026-07-04",
        "errorNotes": "Destination rejected missing consent basis.",
        "archivedAt": null,
        "createdAt": "2026-07-08T12:00:00.000Z",
        "updatedAt": "2026-07-08T12:00:00.000Z"
      }
    ],
    "audiences": [
      {
        "id": "aud_trial_activation",
        "title": "Trial activation nudges",
        "owner": "Nora Lee",
        "destinationId": "dst_email",
        "syncCadence": "Daily",
        "consentPolicy": "Marketing opt-in",
        "sizeEstimate": 18420,
        "status": "Ready",
        "logicSummary": "Signed up in last 14 days, has not created second workspace, opted into lifecycle email.",
        "archivedAt": null,
        "createdAt": "2026-07-08T12:00:00.000Z",
        "updatedAt": "2026-07-08T12:00:00.000Z"
      },
      {
        "id": "aud_enterprise_suppression",
        "title": "Enterprise ad suppression",
        "owner": "Grace Kim",
        "destinationId": "dst_ads",
        "syncCadence": "Weekly",
        "consentPolicy": "Suppressed",
        "sizeEstimate": 6220,
        "status": "Paused",
        "logicSummary": "Open enterprise opportunities and active customers suppressed from acquisition spend.",
        "archivedAt": null,
        "createdAt": "2026-07-08T12:00:00.000Z",
        "updatedAt": "2026-07-08T12:00:00.000Z"
      },
      {
        "id": "aud_power_users",
        "title": "Power user research panel",
        "owner": "Isaac Patel",
        "destinationId": "dst_warehouse",
        "syncCadence": "Manual",
        "consentPolicy": "Service communication",
        "sizeEstimate": 1140,
        "status": "Active",
        "logicSummary": "Users with weekly active usage above p90 and no open support escalation.",
        "archivedAt": null,
        "createdAt": "2026-07-08T12:00:00.000Z",
        "updatedAt": "2026-07-08T12:00:00.000Z"
      }
    ],
    "consentRules": [
      {
        "id": "con_eu_marketing",
        "title": "EU marketing opt-in",
        "jurisdiction": "EU",
        "purpose": "Marketing",
        "policyBasis": "Consent",
        "owner": "Nora Lee",
        "reviewDate": "2026-07-22",
        "affectedDestinations": [
          "dst_email",
          "dst_ads"
        ],
        "status": "Review due",
        "notes": "Confirm wording after pricing-page update.",
        "archivedAt": null,
        "createdAt": "2026-07-08T12:00:00.000Z",
        "updatedAt": "2026-07-08T12:00:00.000Z"
      },
      {
        "id": "con_us_analytics",
        "title": "US analytics measurement",
        "jurisdiction": "US",
        "purpose": "Analytics",
        "policyBasis": "Legitimate interest",
        "owner": "Isaac Patel",
        "reviewDate": "2026-09-15",
        "affectedDestinations": [
          "dst_warehouse"
        ],
        "status": "Active",
        "notes": "No activation destinations attached.",
        "archivedAt": null,
        "createdAt": "2026-07-08T12:00:00.000Z",
        "updatedAt": "2026-07-08T12:00:00.000Z"
      },
      {
        "id": "con_global_suppression",
        "title": "Global sale opt-out suppression",
        "jurisdiction": "Global",
        "purpose": "Sales",
        "policyBasis": "Suppression",
        "owner": "Grace Kim",
        "reviewDate": "2026-08-05",
        "affectedDestinations": [
          "dst_ads",
          "dst_email"
        ],
        "status": "Active",
        "notes": "Must apply before every reverse ETL sync.",
        "archivedAt": null,
        "createdAt": "2026-07-08T12:00:00.000Z",
        "updatedAt": "2026-07-08T12:00:00.000Z"
      }
    ],
    "activity": [
      {
        "id": "act_evt_signup_1",
        "actor": "Local Admin",
        "action": "created event schema",
        "entityType": "events",
        "entityId": "evt_signup",
        "metadata": {
          "title": "Signed Up v3"
        },
        "createdAt": "2026-07-08T12:00:00.000Z"
      },
      {
        "id": "act_evt_signup_2",
        "actor": "System",
        "action": "seeded local workspace",
        "entityType": "workspace",
        "entityId": "workspace",
        "metadata": {
          "product": "events"
        },
        "createdAt": "2026-07-08T12:00:00.000Z"
      }
    ]
  }
};
