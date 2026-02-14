import React from "react";
import {
  FiTrendingUp,
  FiAlertTriangle,
  FiTarget,
  FiZap,
  FiDownload,
} from "react-icons/fi";
import jsPDF from "jspdf";

export default function ResultCard({ data }) {
  if (!data) return null;

  const {
    management_tone,
    confidence_level,
    key_positives,
    key_concerns,
    forward_guidance,
    capacity_utilization_trends,
    growth_initiatives,
  } = data;

  /* ---------------- Downloads ---------------- */

  const downloadJSON = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "research-summary.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    let y = 10;

    doc.setFontSize(14);
    doc.text("Earnings Call Research Summary", 10, y);
    y += 10;

    doc.setFontSize(10);
    const addLine = (label, value) => {
      doc.text(`${label}: ${value || "Not mentioned"}`, 10, y);
      y += 6;
    };

    addLine("Management Tone", management_tone);
    addLine("Confidence Level", confidence_level);
    addLine("Capacity Utilization", capacity_utilization_trends);

    y += 4;
    addLine("Revenue Outlook", forward_guidance?.revenue_outlook);
    addLine("Margin Outlook", forward_guidance?.margin_outlook);
    addLine("Capex Outlook", forward_guidance?.capex_outlook);

    y += 4;
    doc.text("Key Positives:", 10, y);
    y += 6;
    key_positives?.forEach((p) => {
      doc.text(`- ${p}`, 12, y);
      y += 5;
    });

    y += 4;
    doc.text("Key Concerns:", 10, y);
    y += 6;
    key_concerns?.forEach((c) => {
      doc.text(`- ${c}`, 12, y);
      y += 5;
    });

    y += 4;
    doc.text("Growth Initiatives:", 10, y);
    y += 6;
    growth_initiatives?.forEach((g) => {
      doc.text(`- ${g}`, 12, y);
      y += 5;
    });

    doc.save("research-summary.pdf");
  };

  return (
    <div
      className="
        bg-white/10
        backdrop-blur-xl
        border border-white/20
        rounded-3xl
        shadow-2xl
        p-8
        space-y-10
        text-white
        animate-fade-in-up
      "
    >
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-semibold">Research Summary</h2>
        <p className="text-sm text-gray-300">
          AI-generated analyst insights
        </p>
      </div>

      {/* Downloads */}
      <div className="flex justify-center gap-4">
        <ActionButton onClick={downloadJSON} label="JSON" />
        <ActionButton onClick={downloadPDF} label="PDF" />
      </div>

      {/* Tone & Confidence */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <InfoBox label="Management Tone" value={management_tone} />
        <InfoBox label="Confidence Level" value={confidence_level} />
      </div>

      <Section title="Key Positives" icon={<FiTrendingUp />}>
        <BulletList items={key_positives} />
      </Section>

      <Section title="Key Concerns" icon={<FiAlertTriangle />}>
        <BulletList items={key_concerns} />
      </Section>

      <Section title="Forward Guidance" icon={<FiTarget />}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <InfoBox label="Revenue" value={forward_guidance?.revenue_outlook} />
          <InfoBox label="Margin" value={forward_guidance?.margin_outlook} />
          <InfoBox label="Capex" value={forward_guidance?.capex_outlook} />
        </div>
      </Section>

      <Section title="Capacity Utilization" icon={<FiZap />}>
        <p className="text-sm text-gray-200">
          {capacity_utilization_trends || "Not mentioned"}
        </p>
      </Section>

      <Section title="Growth Initiatives" icon={<FiZap />}>
        <BulletList items={growth_initiatives} />
      </Section>
    </div>
  );
}

/* ---------------- Components ---------------- */

function Section({ title, icon, children }) {
  return (
    <div className="space-y-3">
      <h3 className="flex items-center gap-2 text-lg font-semibold text-pink-300">
        <span className="text-pink-400">{icon}</span>
        {title}
      </h3>
      {children}
    </div>
  );
}

function BulletList({ items }) {
  if (!items || items.length === 0) {
    return <p className="text-sm text-gray-400">Not mentioned</p>;
  }

  return (
    <ul className="space-y-2 text-sm text-gray-200">
      {items.map((item, index) => (
        <li key={index} className="flex gap-2">
          <span className="text-pink-400">•</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function InfoBox({ label, value }) {
  return (
    <div className="bg-white/10 border border-white/20 rounded-xl p-4">
      <p className="text-xs text-gray-300 uppercase tracking-wide">{label}</p>
      <p className="mt-1 font-medium text-white">
        {value || "Not mentioned"}
      </p>
    </div>
  );
}

function ActionButton({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="
        flex items-center gap-2
        bg-pink-400/90 hover:bg-pink-500
        text-gray-900
        px-4 py-2
        rounded-full
        font-semibold
        text-sm
        transition
      "
    >
      <FiDownload />
      {label}
    </button>
  );
}


