export const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "Knectaa / GoWebNow API",
    version: "1.0.0",
    description:
      "Interactive API documentation for Knectaa home data, lead capture (demo requests, newsletter, contact leads), and admin authentication.\n\n" +
      "**Protected routes:** Call `POST /api/auth/login` first, copy the returned `token`, click **Authorize**, and paste the token (without the `Bearer ` prefix).",
  },
  servers: [
    {
      url: "/",
      description: "Current server (works on localhost:4000 and via Vite proxy on localhost:5173)",
    },
    {
      url: "http://localhost:4000",
      description: "Local API server",
    },
  ],
  tags: [
    { name: "Health", description: "Server and database health checks" },
    { name: "Home", description: "Public Knectaa home page data" },
    { name: "Auth", description: "Admin authentication" },
    { name: "Demo Requests", description: "Free demo booking requests" },
    { name: "Newsletter", description: "Footer newsletter subscriptions" },
    { name: "Contact Leads", description: "Get in Touch contact form leads" },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
        description: "Paste the JWT returned by POST /api/auth/login",
      },
    },
    schemas: {
      ErrorResponse: {
        type: "object",
        properties: {
          message: { type: "string", example: "Validation failed" },
          errors: {
            type: "object",
            nullable: true,
            description: "Present on 400 validation errors (Zod flatten output)",
          },
        },
        required: ["message"],
      },
      LeadStatus: {
        type: "string",
        enum: ["NEW", "CONTACTED", "CLOSED"],
      },
      BillingCycle: {
        type: "string",
        enum: ["monthly", "annual"],
      },
      HealthResponse: {
        type: "object",
        properties: {
          ok: { type: "boolean", example: true },
          status: { type: "string", enum: ["ok", "degraded"], example: "ok" },
          database: {
            type: "string",
            enum: ["connected", "unavailable"],
            example: "connected",
          },
          timestamp: { type: "string", format: "date-time" },
        },
        required: ["ok", "status", "database", "timestamp"],
      },
      HomeStat: {
        type: "object",
        properties: {
          value: { type: "string", example: "100+" },
          label: { type: "string", example: "Dukaanein Judi" },
        },
        required: ["value", "label"],
      },
      PricingPlan: {
        type: "object",
        properties: {
          name: { type: "string", example: "Gold" },
          tagline: { type: "string", example: "Pehchaan bhi, payment bhi" },
          monthly: { type: "integer", example: 12000, description: "Original annual price (strikethrough)" },
          annual: { type: "integer", example: 5999, description: "Discounted annual offer price" },
          featured: { type: "boolean", example: true },
          features: {
            type: "array",
            items: { type: "string" },
            example: [
              "Everything in Silver",
              "Premium NFC business card",
              "WhatsApp business automation",
            ],
          },
        },
        required: ["name", "tagline", "monthly", "annual", "features"],
      },
      FaqItem: {
        type: "object",
        properties: {
          question: { type: "string", example: "Kya smartphone chahiye?" },
          answer: {
            type: "string",
            example: "Setup aur dashboard ke liye ek chahiye.",
          },
        },
        required: ["question", "answer"],
      },
      StoryItem: {
        type: "object",
        properties: {
          owner: { type: "string", example: "Sunita Devi" },
          business: { type: "string", example: "Sunita Chaat Corner" },
          duration: { type: "string", example: "0:32" },
          gradient: {
            type: "string",
            example: "linear-gradient(160deg,#0F1D35,#C1272D)",
          },
        },
        required: ["owner", "business", "duration", "gradient"],
      },
      HomeDataResponse: {
        type: "object",
        properties: {
          stats: {
            type: "array",
            items: { $ref: "#/components/schemas/HomeStat" },
          },
          plans: {
            type: "array",
            items: { $ref: "#/components/schemas/PricingPlan" },
          },
          faqs: {
            type: "array",
            items: { $ref: "#/components/schemas/FaqItem" },
          },
          stories: {
            type: "array",
            items: { $ref: "#/components/schemas/StoryItem" },
          },
          whatsappNumber: { type: "string", example: "919225193354" },
          source: {
            type: "string",
            enum: ["database", "default"],
            example: "database",
          },
        },
        required: [
          "stats",
          "plans",
          "faqs",
          "stories",
          "whatsappNumber",
          "source",
        ],
      },
      LoginInput: {
        type: "object",
        properties: {
          email: {
            type: "string",
            format: "email",
            example: "admin@knectaa.in",
          },
          password: { type: "string", example: "ChangeMe123!" },
        },
        required: ["email", "password"],
      },
      LoginResponse: {
        type: "object",
        properties: {
          token: { type: "string", example: "eyJhbGciOiJIUzI1NiIs..." },
          user: {
            type: "object",
            properties: {
              id: { type: "string" },
              email: { type: "string", format: "email" },
              role: { type: "string", example: "ADMIN" },
            },
            required: ["id", "email", "role"],
          },
        },
        required: ["token", "user"],
      },
      CreateDemoRequestInput: {
        type: "object",
        properties: {
          name: { type: "string", minLength: 2, maxLength: 120, example: "Rahul Sharma" },
          businessName: {
            type: "string",
            minLength: 2,
            maxLength: 160,
            example: "Sharma Kirana Store",
          },
          phone: {
            type: "string",
            description: "10-15 digits (non-digits are stripped automatically)",
            example: "9876543210",
          },
          businessType: {
            type: "string",
            minLength: 2,
            maxLength: 120,
            example: "Retail / Kirana Store",
          },
          plan: { type: "string", maxLength: 60, nullable: true, example: "Gold" },
          billingCycle: {
            allOf: [{ $ref: "#/components/schemas/BillingCycle" }],
            nullable: true,
          },
          source: { type: "string", maxLength: 80, example: "pricing-card" },
        },
        required: ["name", "businessName", "phone", "businessType"],
      },
      UpdateDemoRequestInput: {
        type: "object",
        properties: {
          status: { $ref: "#/components/schemas/LeadStatus" },
          notes: { type: "string", maxLength: 1000, nullable: true },
        },
      },
      DemoRequest: {
        type: "object",
        properties: {
          id: { type: "string" },
          name: { type: "string" },
          businessName: { type: "string" },
          phone: { type: "string" },
          businessType: { type: "string" },
          plan: { type: "string", nullable: true },
          billingCycle: {
            allOf: [{ $ref: "#/components/schemas/BillingCycle" }],
            nullable: true,
          },
          source: { type: "string" },
          status: { $ref: "#/components/schemas/LeadStatus" },
          notes: { type: "string", nullable: true },
          createdAt: { type: "string", format: "date-time" },
          updatedAt: { type: "string", format: "date-time" },
        },
        required: [
          "id",
          "name",
          "businessName",
          "phone",
          "businessType",
          "source",
          "status",
          "createdAt",
          "updatedAt",
        ],
      },
      SubscribeNewsletterInput: {
        type: "object",
        properties: {
          email: {
            type: "string",
            format: "email",
            maxLength: 180,
            example: "owner@example.com",
          },
          source: { type: "string", maxLength: 80, example: "home-footer" },
        },
        required: ["email"],
      },
      NewsletterSubscriber: {
        type: "object",
        properties: {
          id: { type: "string" },
          email: { type: "string", format: "email" },
          source: { type: "string" },
          createdAt: { type: "string", format: "date-time" },
        },
        required: ["id", "email", "source", "createdAt"],
      },
      NewsletterSubscribeResponse: {
        type: "object",
        properties: {
          subscriber: { $ref: "#/components/schemas/NewsletterSubscriber" },
          alreadySubscribed: { type: "boolean", example: false },
        },
        required: ["subscriber", "alreadySubscribed"],
      },
      CreateContactLeadInput: {
        type: "object",
        properties: {
          name: { type: "string", minLength: 2, maxLength: 120, example: "Priya Deshmukh" },
          email: {
            type: "string",
            format: "email",
            maxLength: 180,
            example: "priya@example.com",
          },
          phone: { type: "string", minLength: 7, maxLength: 30, example: "9876543210" },
          message: {
            type: "string",
            minLength: 5,
            maxLength: 2000,
            example: "Interested in the Gold NFC package for my salon.",
          },
        },
        required: ["name", "email", "message"],
      },
      UpdateContactLeadInput: {
        type: "object",
        properties: {
          name: { type: "string", minLength: 2, maxLength: 120 },
          email: { type: "string", format: "email", maxLength: 180 },
          phone: { type: "string", minLength: 7, maxLength: 30 },
          message: { type: "string", minLength: 5, maxLength: 2000 },
          status: { $ref: "#/components/schemas/LeadStatus" },
        },
      },
      ContactLead: {
        type: "object",
        properties: {
          id: { type: "string" },
          name: { type: "string" },
          email: { type: "string", format: "email" },
          phone: { type: "string", nullable: true },
          message: { type: "string" },
          status: { $ref: "#/components/schemas/LeadStatus" },
          createdAt: { type: "string", format: "date-time" },
          updatedAt: { type: "string", format: "date-time" },
        },
        required: ["id", "name", "email", "message", "status", "createdAt", "updatedAt"],
      },
    },
  },
  paths: {
    "/api/health": {
      get: {
        tags: ["Health"],
        summary: "Check API and database health",
        description: "Also aliased at `GET /health`.",
        responses: {
          "200": {
            description: "Health status (`degraded` if database is unavailable)",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/HealthResponse" },
              },
            },
          },
        },
      },
    },
    "/api/home": {
      get: {
        tags: ["Home"],
        summary: "Get Knectaa home page data",
        description:
          "Returns stats, pricing plans, FAQs, stories, and WhatsApp number. Falls back to built-in defaults (`source: \"default\"`) when the database is unavailable or empty.",
        responses: {
          "200": {
            description: "Home page payload",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/HomeDataResponse" },
              },
            },
          },
        },
      },
    },
    "/api/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Admin login",
        description: "Returns a 7-day JWT bearer token for accessing protected admin endpoints.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/LoginInput" },
            },
          },
        },
        responses: {
          "200": {
            description: "Authenticated",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/LoginResponse" },
              },
            },
          },
          "400": {
            description: "Validation error",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
          "401": {
            description: "Invalid email or password",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
          "503": {
            description: "Database unavailable or uninitialized",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
    },
    "/api/demo-requests": {
      post: {
        tags: ["Demo Requests"],
        summary: "Submit a demo request (public)",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CreateDemoRequestInput" },
            },
          },
        },
        responses: {
          "201": {
            description: "Demo request created",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/DemoRequest" },
              },
            },
          },
          "400": {
            description: "Validation error",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
          "503": {
            description: "Database unavailable",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
      get: {
        tags: ["Demo Requests"],
        summary: "List all demo requests (admin)",
        security: [{ bearerAuth: [] }],
        responses: {
          "200": {
            description: "List of demo requests",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/DemoRequest" },
                },
              },
            },
          },
          "401": {
            description: "Missing or invalid bearer token",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
    },
    "/api/demo-requests/{id}": {
      patch: {
        tags: ["Demo Requests"],
        summary: "Update demo request status or notes (admin)",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/UpdateDemoRequestInput" },
            },
          },
        },
        responses: {
          "200": {
            description: "Updated demo request",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/DemoRequest" },
              },
            },
          },
          "400": { description: "Validation error" },
          "401": { description: "Unauthorized" },
          "404": { description: "Demo request not found" },
        },
      },
      delete: {
        tags: ["Demo Requests"],
        summary: "Delete a demo request (admin)",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          "204": { description: "Deleted" },
          "401": { description: "Unauthorized" },
          "404": { description: "Demo request not found" },
        },
      },
    },
    "/api/newsletter": {
      post: {
        tags: ["Newsletter"],
        summary: "Subscribe to newsletter (public)",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/SubscribeNewsletterInput" },
            },
          },
        },
        responses: {
          "201": {
            description: "Subscribed",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/NewsletterSubscribeResponse",
                },
              },
            },
          },
          "200": {
            description: "Already subscribed",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/NewsletterSubscribeResponse",
                },
              },
            },
          },
          "400": { description: "Validation error" },
          "503": { description: "Database unavailable" },
        },
      },
      get: {
        tags: ["Newsletter"],
        summary: "List newsletter subscribers (admin)",
        security: [{ bearerAuth: [] }],
        responses: {
          "200": {
            description: "List of subscribers",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/NewsletterSubscriber" },
                },
              },
            },
          },
          "401": { description: "Unauthorized" },
        },
      },
    },
    "/api/newsletter/{id}": {
      delete: {
        tags: ["Newsletter"],
        summary: "Delete a newsletter subscriber (admin)",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          "204": { description: "Deleted" },
          "401": { description: "Unauthorized" },
          "404": { description: "Subscriber not found" },
        },
      },
    },
    "/api/contact-leads": {
      post: {
        tags: ["Contact Leads"],
        summary: "Submit a contact lead (public)",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CreateContactLeadInput" },
            },
          },
        },
        responses: {
          "201": {
            description: "Contact lead created",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ContactLead" },
              },
            },
          },
          "400": { description: "Validation error" },
          "503": { description: "Database unavailable" },
        },
      },
      get: {
        tags: ["Contact Leads"],
        summary: "List all contact leads (admin)",
        security: [{ bearerAuth: [] }],
        responses: {
          "200": {
            description: "List of contact leads",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/ContactLead" },
                },
              },
            },
          },
          "401": { description: "Unauthorized" },
        },
      },
    },
    "/api/contact-leads/{id}": {
      get: {
        tags: ["Contact Leads"],
        summary: "Get a single contact lead (admin)",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          "200": {
            description: "Contact lead",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ContactLead" },
              },
            },
          },
          "401": { description: "Unauthorized" },
          "404": { description: "Contact lead not found" },
        },
      },
      patch: {
        tags: ["Contact Leads"],
        summary: "Update a contact lead (admin)",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/UpdateContactLeadInput" },
            },
          },
        },
        responses: {
          "200": {
            description: "Updated contact lead",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ContactLead" },
              },
            },
          },
          "400": { description: "Validation error" },
          "401": { description: "Unauthorized" },
          "404": { description: "Contact lead not found" },
        },
      },
      delete: {
        tags: ["Contact Leads"],
        summary: "Delete a contact lead (admin)",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          "204": { description: "Deleted" },
          "401": { description: "Unauthorized" },
          "404": { description: "Contact lead not found" },
        },
      },
    },
  },
} as const;
