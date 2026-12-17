import type {
  ContactLead,
  ContactLeadStatus,
  CreateContactLeadInput,
  CreateDemoRequestInput,
  DemoRequestDto,
  HomeDataResponse,
  LeadStatus,
  NewsletterSubscriberDto,
  SubscribeNewsletterInput,
  UpdateDemoRequestInput,
} from "@gowebnow/shared";

const RAW_API_URL = import.meta.env.VITE_API_URL ?? "";
const API_URL = RAW_API_URL.replace(/\/+$/, "");
const TOKEN_KEY = "knectaa_admin_token";

type LoginResponse = {
  token: string;
  user: {
    id: string;
    email: string;
    role: string;
  };
};

type NewsletterSubscribeResponse = {
  subscriber: NewsletterSubscriberDto;
  alreadySubscribed: boolean;
};

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem(TOKEN_KEY);
  let response: Response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });
  } catch {
    throw new Error(
      `Cannot reach API${API_URL ? ` at ${API_URL}` : ""}. Make sure the backend server is running.`,
    );
  }

  if (!response.ok) {
    const payload = await response.json().catch(() => undefined);
    throw new Error(payload?.message ?? `Request failed (${response.status})`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export function saveAuthToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearAuthToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export function hasAuthToken() {
  return Boolean(localStorage.getItem(TOKEN_KEY));
}

export const api = {
  getHomeData() {
    return request<HomeDataResponse>("/api/home");
  },
  createDemoRequest(input: CreateDemoRequestInput) {
    return request<DemoRequestDto>("/api/demo-requests", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },
  subscribeNewsletter(input: SubscribeNewsletterInput) {
    return request<NewsletterSubscribeResponse>("/api/newsletter", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },
  createContactLead(input: CreateContactLeadInput) {
    return request<ContactLead>("/api/contact-leads", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },
  login(input: { email: string; password: string }) {
    return request<LoginResponse>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },
  listDemoRequests() {
    return request<DemoRequestDto[]>("/api/demo-requests");
  },
  updateDemoRequest(id: string, input: UpdateDemoRequestInput) {
    return request<DemoRequestDto>(`/api/demo-requests/${id}`, {
      method: "PATCH",
      body: JSON.stringify(input),
    });
  },
  deleteDemoRequest(id: string) {
    return request<void>(`/api/demo-requests/${id}`, {
      method: "DELETE",
    });
  },
  listNewsletterSubscribers() {
    return request<NewsletterSubscriberDto[]>("/api/newsletter");
  },
  deleteNewsletterSubscriber(id: string) {
    return request<void>(`/api/newsletter/${id}`, {
      method: "DELETE",
    });
  },
  listContactLeads() {
    return request<ContactLead[]>("/api/contact-leads");
  },
  updateContactLeadStatus(id: string, status: ContactLeadStatus) {
    return request<ContactLead>(`/api/contact-leads/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status: status as LeadStatus }),
    });
  },
  deleteContactLead(id: string) {
    return request<void>(`/api/contact-leads/${id}`, {
      method: "DELETE",
    });
  },
};
