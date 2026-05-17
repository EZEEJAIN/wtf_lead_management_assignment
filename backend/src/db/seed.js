const crypto = require("crypto");
const { Lead } = require("../models");

const MANUAL_LEADS = [
  {
    full_name: "Kunal Khandelwal",
    email: "kunal@example.com",
    phone: "9876543210",
    source: "Website",
    status: "New",
    assigned_to: "Ravi",
    created_at: new Date(),
  },
  {
    full_name: "John Doe",
    email: "john@example.com",
    phone: "9123456789",
    source: "Referral",
    status: "Contacted",
    assigned_to: "Priya",
    created_at: new Date(),
  },
  {
    full_name: "Alex Marc",
    email: "alex@example.com",
    phone: "9988776655",
    source: "Social Media",
    status: "Visit Scheduled",
    assigned_to: "Sunil",
    created_at: new Date(),
  },
  {
    full_name: "Kavita Bose",
    email: "kavita@example.com",
    phone: "9000011111",
    source: "Email Campaign",
    status: "Closed",
    assigned_to: "Neha",
    created_at: new Date(),
  },
  {
    full_name: "Taarak Mehta",
    email: "taarak@example.com",
    phone: "9222233333",
    source: "Other",
    status: "Lost",
    assigned_to: "Aman",
    created_at: new Date(),
  },
  {
    full_name: "Sunaina Khanna",
    email: "sunaina@example.com",
    phone: "9333344444",
    source: "Website",
    status: "New",
    assigned_to: "Ravi",
    created_at: new Date(),
  },
  {
    full_name: "Anita Dongre",
    email: "anita@example.com",
    phone: "9888899900",
    source: "Other",
    status: "Lost",
    assigned_to: "Neha",
    created_at: new Date(),
  },
];


async function seed() {
  try {
    // Delete all existing entries to ensure a fresh reset
    await Lead.destroy({ where: {}, truncate: true, cascade: true });
    console.log("Existing leads cleared.");

    const leadsWithIds = MANUAL_LEADS.map(lead => ({
      ...lead,
      id: crypto.randomUUID()
    }));

    await Lead.bulkCreate(leadsWithIds);
    console.log(`Successfully seeded ${leadsWithIds.length} manual leads.`);
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}

module.exports = seed;
