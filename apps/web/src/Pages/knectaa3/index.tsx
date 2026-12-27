import type { BillingCycle, HomeDataResponse } from "@gowebnow/shared";
import { useEffect, useState } from "react";
import {
  Modal,
  TextInput,
  Select,
  Button,
  Flex,
  Badge,  
} from "@mantine/core";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MainSections from "./components/MainSections";
import FAQFooter from "./components/FAQFooter";
import { useLanguage } from "../../localization";
import { api } from "../../lib/api";
import "./style.css";
import Stories from "./components/Stories";
import Pricing from "./components/Pricing";

type PlanSelection = {
  plan: string;
  billingCycle: BillingCycle;
};

export default function Knectaa3() {
  const { strings } = useLanguage();
  const [preloader, setPreloader] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [subscribing, setSubscribing] = useState(false);
  const [submittingDemo, setSubmittingDemo] = useState(false);

  const [homeData, setHomeData] = useState<HomeDataResponse | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<PlanSelection | null>(null);

  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [phone, setPhone] = useState("");
  const [type, setType] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setPreloader(false), 1200);
    const fallback = window.setTimeout(() => setPreloader(false), 2600);
    return () => {
      clearTimeout(timer);
      clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    api
      .getHomeData()
      .then((data) => {
        if (!cancelled) setHomeData(data);
      })
      .catch(() => {
        // Fallback to built-in defaults inside components if API is offline.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3500);
  };

  const openDemoModal = (selection?: PlanSelection) => {
    setSelectedPlan(selection ?? null);
    setModalOpen(true);
  };

  const submitDemo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingDemo) return;

    const cleanPhone = phone.replace(/\D/g, "");
    if (!name.trim() || !business.trim() || cleanPhone.length < 10 || !type) {
      showToast(strings.invalidFields);
      return;
    }

    setSubmittingDemo(true);
    try {
      await api.createDemoRequest({
        name: name.trim(),
        businessName: business.trim(),
        phone: cleanPhone,
        businessType: type,
        plan: selectedPlan?.plan ?? null,
        billingCycle: selectedPlan?.billingCycle ?? null,
        source: selectedPlan ? "pricing-card" : "get-started-modal",
      });

      setModalOpen(false);
      showToast("Demo request saved! Opening WhatsApp...");

      const planNote = selectedPlan
        ? ` (${selectedPlan.plan} - ${selectedPlan.billingCycle} plan)`
        : "";
      const waNumber = homeData?.whatsappNumber || "919225193354";
      const waMsg = encodeURIComponent(
        `Hi! Main ${business.trim()} (${type}) chalata/chalati hoon aur Knectaa ka free demo chahiye${planNote}. Mera naam ${name.trim()} hai.`,
      );
      window.open(
        `https://wa.me/${waNumber}?text=${waMsg}`,
        "_blank",
        "noopener,noreferrer",
      );

      setName("");
      setBusiness("");
      setPhone("");
      setType(null);
      setSelectedPlan(null);
    } catch (error) {
      showToast(
        error instanceof Error
          ? error.message
          : "Could not submit demo request. Please try again.",
      );
    } finally {
      setSubmittingDemo(false);
    }
  };

  const subscribe = async (email: string) => {
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@")) {
      showToast(strings.invalidEmail);
      return false;
    }

    setSubscribing(true);
    try {
      const result = await api.subscribeNewsletter({
        email: trimmed,
        source: "home-footer",
      });
      setNewsletterDone(true);
      showToast(
        result.alreadySubscribed
          ? "You're already subscribed!"
          : strings.subscribed,
      );
      return true;
    } catch (error) {
      showToast(
        error instanceof Error
          ? error.message
          : "Could not subscribe. Please try again.",
      );
      return false;
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <>
      {preloader && (
        <div id="preloader">
          <div className="stamp-mark">
            <span>KNECTAA</span>
          </div>
        </div>
      )}

      <Navbar
        mobileOpen={mobileNav}
        onToggle={() => setMobileNav((v) => !v)}
        onStart={() => openDemoModal()}
      />

      <Hero
        onStart={() => openDemoModal()}
        stats={homeData?.stats}
        whatsappNumber={homeData?.whatsappNumber}
      />

      <MainSections />

      <Stories stories={homeData?.stories} />
      <Pricing onStart={openDemoModal} plans={homeData?.plans} />

      <FAQFooter
        onStart={() => openDemoModal()}
        newsletterDone={newsletterDone}
        subscribing={subscribing}
        onSubscribe={subscribe}
        faqs={homeData?.faqs}
        whatsappNumber={homeData?.whatsappNumber}
      />

      <Modal
        opened={modalOpen}
        onClose={() => setModalOpen(false)}
        centered
        withCloseButton={true}
        overlayProps={{ backgroundOpacity: 0.65, blur: 5 }}
        size="lg"
        title={<Flex ta="center">{strings.modalTitle}</Flex>}
      >
        <div className="modal-demo-content">
          <span
            className="tag"
            style={{ display: "block", textAlign: "center", marginBottom: 6 }}
          >
            {strings.modalTag}
          </span>
          {selectedPlan && (
            <Flex justify="center" mb={12}>
              <Badge color="yellow" variant="light" size="lg">
                {selectedPlan.plan} Plan ({selectedPlan.billingCycle})
              </Badge>
            </Flex>
          )}
          <form onSubmit={submitDemo}>
            <TextInput
              value={name}
              onChange={(e) => setName(e.currentTarget.value)}
              placeholder={strings.namePlaceholder}
              required
              mb={12}
            />
            <TextInput
              value={business}
              onChange={(e) => setBusiness(e.currentTarget.value)}
              placeholder={strings.businessPlaceholder}
              required
              mb={12}
            />
            <TextInput
              value={phone}
              onChange={(e) => setPhone(e.currentTarget.value)}
              placeholder={strings.phonePlaceholder}
              required
              mb={12}
            />
            <Select
              value={type}
              onChange={setType}
              placeholder={strings.typePlaceholder}
              data={[
                "Restaurant / Café",
                "Salon / Spa",
                "Retail / Kirana Store",
                "Services (repair, tailoring, etc.)",
                "Other",
              ]}
              required
              mb={12}
            />
            <Button
              type="submit"
              fullWidth
              loading={submittingDemo}
              style={{ height: 44 }}
            >
              {strings.freeDemo}
            </Button>
          </form>
        </div>
      </Modal>

      {toast && <div className="toast show">{toast}</div>}
    </>
  );
}
