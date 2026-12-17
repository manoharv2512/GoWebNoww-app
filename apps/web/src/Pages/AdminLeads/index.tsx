import type {
  ContactLead,
  DemoRequestDto,
  LeadStatus,
  NewsletterSubscriberDto,
} from "@gowebnow/shared";
import { useCallback, useEffect, useState } from "react";
import {
  Alert,
  Badge,
  Button,
  Card,
  Container,
  Group,
  Loader,
  PasswordInput,
  Select,
  Stack,
  Table,
  Tabs,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import {
  api,
  clearAuthToken,
  hasAuthToken,
  saveAuthToken,
} from "../../lib/api";

const statusOptions: { value: LeadStatus; label: string }[] = [
  { value: "NEW", label: "NEW" },
  { value: "CONTACTED", label: "CONTACTED" },
  { value: "CLOSED", label: "CLOSED" },
];

export default function AdminLeads() {
  const [authenticated, setAuthenticated] = useState(hasAuthToken());
  const [email, setEmail] = useState("admin@knectaa.in");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [demoRequests, setDemoRequests] = useState<DemoRequestDto[]>([]);
  const [subscribers, setSubscribers] = useState<NewsletterSubscriberDto[]>([]);
  const [contactLeads, setContactLeads] = useState<ContactLead[]>([]);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [demos, subs, contacts] = await Promise.all([
        api.listDemoRequests(),
        api.listNewsletterSubscribers(),
        api.listContactLeads(),
      ]);
      setDemoRequests(demos);
      setSubscribers(subs);
      setContactLeads(contacts);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to load data";
      setError(msg);
      if (msg.toLowerCase().includes("token")) {
        clearAuthToken();
        setAuthenticated(false);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      void loadAll();
    }
  }, [authenticated, loadAll]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setAuthError("");
    try {
      const res = await api.login({ email: email.trim(), password });
      saveAuthToken(res.token);
      setAuthenticated(true);
      setPassword("");
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    clearAuthToken();
    setAuthenticated(false);
    setDemoRequests([]);
    setSubscribers([]);
    setContactLeads([]);
  };

  if (!authenticated) {
    return (
      <Container size="xs" py={60}>
        <Card withBorder shadow="sm" radius="md" p="xl">
          <Title order={2} mb="xs">
            Knectaa Admin
          </Title>
          <Text c="dimmed" size="sm" mb="lg">
            Sign in to view Demo Requests, Newsletter Subscribers, and Contact
            Leads.
          </Text>
          {authError && (
            <Alert color="red" mb="md">
              {authError}
            </Alert>
          )}
          <form onSubmit={handleLogin}>
            <Stack gap="md">
              <TextInput
                label="Admin Email"
                value={email}
                onChange={(e) => setEmail(e.currentTarget.value)}
                required
              />
              <PasswordInput
                label="Password"
                value={password}
                onChange={(e) => setPassword(e.currentTarget.value)}
                required
              />
              <Button type="submit" loading={loggingIn}>
                Sign In
              </Button>
            </Stack>
          </form>
        </Card>
      </Container>
    );
  }

  return (
    <Container size="xl" py="xl" ta="left">
      <Group justify="space-between" mb="lg">
        <div>
          <Title order={2}>Knectaa Leads Dashboard</Title>
          <Text c="dimmed" size="sm">
            Manage inquiries captured from the Knectaa home screen and contact
            forms.
          </Text>
        </div>
        <Group>
          <Button variant="light" onClick={() => void loadAll()} loading={loading}>
            Refresh
          </Button>
          <Button variant="outline" color="red" onClick={handleLogout}>
            Sign Out
          </Button>
        </Group>
      </Group>

      {error && (
        <Alert color="red" mb="md">
          {error}
        </Alert>
      )}

      {loading && demoRequests.length === 0 ? (
        <Group justify="center" py="xl">
          <Loader />
        </Group>
      ) : (
        <Tabs defaultValue="demos">
          <Tabs.List mb="md">
            <Tabs.Tab value="demos">
              Demo Requests <Badge ml={6}>{demoRequests.length}</Badge>
            </Tabs.Tab>
            <Tabs.Tab value="newsletter">
              Newsletter <Badge ml={6}>{subscribers.length}</Badge>
            </Tabs.Tab>
            <Tabs.Tab value="contacts">
              Contact Leads <Badge ml={6}>{contactLeads.length}</Badge>
            </Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel value="demos">
            <Card withBorder radius="md" p="md">
              <Table.ScrollContainer minWidth={720}>
                <Table striped highlightOnHover>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>Name</Table.Th>
                      <Table.Th>Business</Table.Th>
                      <Table.Th>Phone</Table.Th>
                      <Table.Th>Type</Table.Th>
                      <Table.Th>Plan</Table.Th>
                      <Table.Th>Status</Table.Th>
                      <Table.Th>Created</Table.Th>
                      <Table.Th>Action</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {demoRequests.map((item) => (
                      <Table.Tr key={item.id}>
                        <Table.Td>{item.name}</Table.Td>
                        <Table.Td>{item.businessName}</Table.Td>
                        <Table.Td>{item.phone}</Table.Td>
                        <Table.Td>{item.businessType}</Table.Td>
                        <Table.Td>
                          {item.plan
                            ? `${item.plan} (${item.billingCycle ?? "-"})`
                            : "-"}
                        </Table.Td>
                        <Table.Td>
                          <Select
                            size="xs"
                            w={130}
                            data={statusOptions}
                            value={item.status}
                            onChange={async (val) => {
                              if (!val) return;
                              const updated = await api.updateDemoRequest(
                                item.id,
                                { status: val as LeadStatus },
                              );
                              setDemoRequests((prev) =>
                                prev.map((row) =>
                                  row.id === item.id ? updated : row,
                                ),
                              );
                            }}
                          />
                        </Table.Td>
                        <Table.Td>
                          {new Date(item.createdAt).toLocaleString()}
                        </Table.Td>
                        <Table.Td>
                          <Button
                            size="xs"
                            color="red"
                            variant="subtle"
                            onClick={async () => {
                              await api.deleteDemoRequest(item.id);
                              setDemoRequests((prev) =>
                                prev.filter((row) => row.id !== item.id),
                              );
                            }}
                          >
                            Delete
                          </Button>
                        </Table.Td>
                      </Table.Tr>
                    ))}
                    {demoRequests.length === 0 && (
                      <Table.Tr>
                        <Table.Td colSpan={8}>
                          <Text c="dimmed" ta="center" py="md">
                            No demo requests yet.
                          </Text>
                        </Table.Td>
                      </Table.Tr>
                    )}
                  </Table.Tbody>
                </Table>
              </Table.ScrollContainer>
            </Card>
          </Tabs.Panel>

          <Tabs.Panel value="newsletter">
            <Card withBorder radius="md" p="md">
              <Table.ScrollContainer minWidth={500}>
                <Table striped highlightOnHover>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>Email</Table.Th>
                      <Table.Th>Source</Table.Th>
                      <Table.Th>Subscribed At</Table.Th>
                      <Table.Th>Action</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {subscribers.map((sub) => (
                      <Table.Tr key={sub.id}>
                        <Table.Td>{sub.email}</Table.Td>
                        <Table.Td>{sub.source}</Table.Td>
                        <Table.Td>
                          {new Date(sub.createdAt).toLocaleString()}
                        </Table.Td>
                        <Table.Td>
                          <Button
                            size="xs"
                            color="red"
                            variant="subtle"
                            onClick={async () => {
                              await api.deleteNewsletterSubscriber(sub.id);
                              setSubscribers((prev) =>
                                prev.filter((row) => row.id !== sub.id),
                              );
                            }}
                          >
                            Delete
                          </Button>
                        </Table.Td>
                      </Table.Tr>
                    ))}
                    {subscribers.length === 0 && (
                      <Table.Tr>
                        <Table.Td colSpan={4}>
                          <Text c="dimmed" ta="center" py="md">
                            No newsletter subscribers yet.
                          </Text>
                        </Table.Td>
                      </Table.Tr>
                    )}
                  </Table.Tbody>
                </Table>
              </Table.ScrollContainer>
            </Card>
          </Tabs.Panel>

          <Tabs.Panel value="contacts">
            <Card withBorder radius="md" p="md">
              <Table.ScrollContainer minWidth={720}>
                <Table striped highlightOnHover>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>Name</Table.Th>
                      <Table.Th>Email</Table.Th>
                      <Table.Th>Phone</Table.Th>
                      <Table.Th>Message</Table.Th>
                      <Table.Th>Status</Table.Th>
                      <Table.Th>Created</Table.Th>
                      <Table.Th>Action</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {contactLeads.map((lead) => (
                      <Table.Tr key={lead.id}>
                        <Table.Td>{lead.name}</Table.Td>
                        <Table.Td>{lead.email}</Table.Td>
                        <Table.Td>{lead.phone ?? "-"}</Table.Td>
                        <Table.Td>{lead.message}</Table.Td>
                        <Table.Td>
                          <Select
                            size="xs"
                            w={130}
                            data={statusOptions}
                            value={lead.status}
                            onChange={async (val) => {
                              if (!val) return;
                              const updated = await api.updateContactLeadStatus(
                                lead.id,
                                val as LeadStatus,
                              );
                              setContactLeads((prev) =>
                                prev.map((row) =>
                                  row.id === lead.id ? updated : row,
                                ),
                              );
                            }}
                          />
                        </Table.Td>
                        <Table.Td>
                          {new Date(lead.createdAt).toLocaleString()}
                        </Table.Td>
                        <Table.Td>
                          <Button
                            size="xs"
                            color="red"
                            variant="subtle"
                            onClick={async () => {
                              await api.deleteContactLead(lead.id);
                              setContactLeads((prev) =>
                                prev.filter((row) => row.id !== lead.id),
                              );
                            }}
                          >
                            Delete
                          </Button>
                        </Table.Td>
                      </Table.Tr>
                    ))}
                    {contactLeads.length === 0 && (
                      <Table.Tr>
                        <Table.Td colSpan={7}>
                          <Text c="dimmed" ta="center" py="md">
                            No contact leads yet.
                          </Text>
                        </Table.Td>
                      </Table.Tr>
                    )}
                  </Table.Tbody>
                </Table>
              </Table.ScrollContainer>
            </Card>
          </Tabs.Panel>
        </Tabs>
      )}
    </Container>
  );
}
