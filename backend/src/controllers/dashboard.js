const { Op } = require("sequelize");
const { Lead } = require("../models");

const getData = async (req, res) => {
  if (req.method !== "GET") {
    return res
      .status(405)
      .json({ status: false, message: "Method Not Allowed" });
  }
  try {
    const totalLeads = await Lead.findAll();
    const leadsByStatus = await Lead.findAll({
      where: {
        status: { [Op.in]: ["New", "Contacted", "Visit Scheduled", "Closed", "Lost"] },
      },
    });
    const today = new Date().toISOString().split("T")[0];
    const todayLeads = await Lead.findAll({
      where: {
        created_at: { [Op.gte]: new Date(today) },
      },
    });
    const leadsGroupedBySource = await Lead.findAll({
      where: {
        source: { [Op.in]: ["Website", "Referral", "Social Media", "Email Campaign", "Other"] },
      },
    });

    return res.status(200).json({
      status: true,
      data: {
        totalLeads: totalLeads.length,
        leadsByStatus: leadsByStatus.length,
        todayLeads: todayLeads.length,
        leadsGroupedBySource: leadsGroupedBySource.length,
      },
    });
  } catch (error) {
    console.error("Error fetching user data:", error);
    return res.status(500).json({
      status: false,
      message: error.message,
      error: error.message,
    });
  }
};

module.exports = {
  getData,
};
