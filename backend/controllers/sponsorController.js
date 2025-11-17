const pool = require("../config/database");
const ExcelJS = require("exceljs");

// Get all sponsors with search and sort
const getAllSponsors = async (req, res) => {
  try {
    const { search, sortBy = "created_at", order = "desc" } = req.query;

    let query = "SELECT * FROM sponsors";
    const params = [];

    // Add search filter
    if (search) {
      query += " WHERE company_name ILIKE $1";
      params.push(`%${search}%`);
    }

    // Add sorting
    const validSortFields = [
      "company_name",
      "status",
      "sponsor_type",
      "created_at",
    ];
    const sortField = validSortFields.includes(sortBy) ? sortBy : "created_at";
    const sortOrder = order.toLowerCase() === "asc" ? "ASC" : "DESC";

    query += ` ORDER BY ${sortField} ${sortOrder}`;

    const result = await pool.query(query, params);

    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    console.error("Error fetching sponsors:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching sponsors",
      error: error.message,
    });
  }
};

// Get single sponsor by ID
const getSponsorById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM sponsors WHERE id = $1", [
      id,
    ]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Sponsor not found",
      });
    }

    res.json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Error fetching sponsor:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching sponsor",
      error: error.message,
    });
  }
};

// Create new sponsor
const createSponsor = async (req, res) => {
  try {
    const {
      company_name,
      sponsor_type,
      contact_person,
      position,
      phone,
      email,
      telegram,
      linkedin,
      status,
      responsible_by,
      remark,
    } = req.body;

    // Validate required fields
    if (
      !company_name ||
      !sponsor_type ||
      !contact_person ||
      !status ||
      !responsible_by
    ) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    const query = `
      INSERT INTO sponsors (
        company_name, sponsor_type, contact_person, position,
        phone, email, telegram, linkedin, status, responsible_by, remark
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
      RETURNING *
    `;

    const values = [
      company_name,
      sponsor_type,
      contact_person,
      position || null,
      phone || null,
      email || null,
      telegram || null,
      linkedin || null,
      status,
      responsible_by,
      remark || null,
    ];

    const result = await pool.query(query, values);

    res.status(201).json({
      success: true,
      message: "Sponsor created successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Error creating sponsor:", error);
    res.status(500).json({
      success: false,
      message: "Error creating sponsor",
      error: error.message,
    });
  }
};

// Update sponsor
const updateSponsor = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      company_name,
      sponsor_type,
      contact_person,
      position,
      phone,
      email,
      telegram,
      linkedin,
      status,
      responsible_by,
      remark,
    } = req.body;

    // Check if sponsor exists
    const checkResult = await pool.query(
      "SELECT * FROM sponsors WHERE id = $1",
      [id]
    );
    if (checkResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Sponsor not found",
      });
    }

    const query = `
      UPDATE sponsors SET
        company_name = $1,
        sponsor_type = $2,
        contact_person = $3,
        position = $4,
        phone = $5,
        email = $6,
        telegram = $7,
        linkedin = $8,
        status = $9,
        responsible_by = $10,
        remark = $11
      WHERE id = $12
      RETURNING *
    `;

    const values = [
      company_name,
      sponsor_type,
      contact_person,
      position || null,
      phone || null,
      email || null,
      telegram || null,
      linkedin || null,
      status,
      responsible_by,
      remark || null,
      id,
    ];

    const result = await pool.query(query, values);

    res.json({
      success: true,
      message: "Sponsor updated successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Error updating sponsor:", error);
    res.status(500).json({
      success: false,
      message: "Error updating sponsor",
      error: error.message,
    });
  }
};

// Delete sponsor
const deleteSponsor = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM sponsors WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Sponsor not found",
      });
    }

    res.json({
      success: true,
      message: "Sponsor deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting sponsor:", error);
    res.status(500).json({
      success: false,
      message: "Error deleting sponsor",
      error: error.message,
    });
  }
};

// Export sponsors to Excel
const exportSponsors = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM sponsors ORDER BY id ASC");

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Sponsors");

    // Define columns
    worksheet.columns = [
      { header: "No.", key: "id", width: 10 },
      { header: "Company/Institution Name", key: "company_name", width: 30 },
      { header: "Sponsor Type", key: "sponsor_type", width: 15 },
      { header: "Key Contact Person", key: "contact_person", width: 25 },
      { header: "Position", key: "position", width: 20 },
      { header: "Phone", key: "phone", width: 20 },
      { header: "Email", key: "email", width: 30 },
      { header: "Telegram", key: "telegram", width: 20 },
      { header: "LinkedIn", key: "linkedin", width: 30 },
      { header: "Status", key: "status", width: 15 },
      { header: "Responsible By", key: "responsible_by", width: 20 },
      { header: "Remark", key: "remark", width: 40 },
      { header: "Created At", key: "created_at", width: 20 },
      { header: "Updated At", key: "updated_at", width: 20 },
    ];

    // Style header row
    worksheet.getRow(1).font = { bold: true };
    worksheet.getRow(1).fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FFD3D3D3" },
    };

    // Add data rows
    result.rows.forEach((sponsor) => {
      worksheet.addRow(sponsor);
    });

    // Generate filename with current date
    const date = new Date().toISOString().split("T")[0].replace(/-/g, "");
    const filename = `sponsors_export_${date}.xlsx`;

    // Set response headers
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader("Content-Disposition", `attachment; filename=${filename}`);

    // Write to response
    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error("Error exporting sponsors:", error);
    res.status(500).json({
      success: false,
      message: "Error exporting sponsors",
      error: error.message,
    });
  }
};

module.exports = {
  getAllSponsors,
  getSponsorById,
  createSponsor,
  updateSponsor,
  deleteSponsor,
  exportSponsors,
};
