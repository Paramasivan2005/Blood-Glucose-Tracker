
import pool from "../config/db.js";

export const getReport = async (req, res) => {
    const userId = req.user.id;
    const { type, date, month } = req.query;

    try {
        let startDate;
        let exclusiveEndDate;

        // Daily Report
        if (type === "daily") {
            if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
                return res.status(400).json({
                    success: false,
                    message: "A valid date is required (YYYY-MM-DD)",
                });
            }

            const result = await pool.query(
                `SELECT
          $1::date AS start_date,
          ($1::date + INTERVAL '1 day')::date AS end_date`,
                [date]
            );

            startDate = result.rows[0].start_date;
            exclusiveEndDate = result.rows[0].end_date;
        }

        // Month-to-Date Report
        else if (type === "mtd") {
            const result = await pool.query(
                `SELECT
          date_trunc('month', CURRENT_DATE)::date AS start_date,
          (CURRENT_DATE + INTERVAL '1 day')::date AS end_date`
            );

            startDate = result.rows[0].start_date;
            exclusiveEndDate = result.rows[0].end_date;
        }

        // Monthly Report
        else if (type === "monthly") {
            if (!month || !/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) {
                return res.status(400).json({
                    success: false,
                    message: "A valid month is required (YYYY-MM)",
                });
            }

            const result = await pool.query(
                `SELECT
          $1::date AS start_date,
          ($1::date + INTERVAL '1 month')::date AS end_date`,
                [`${month}-01`]
            );

            startDate = result.rows[0].start_date;
            exclusiveEndDate = result.rows[0].end_date;
        }

        // Invalid Report Type
        else {
            return res.status(400).json({
                success: false,
                message: "Invalid report type",
            });
        }

        // Fetch Readings
        const readingsResult = await pool.query(
            `SELECT
        id,
        glucose_value,
        time_slot,
        reading_date,
        notes,
        created_at
      FROM readings
      WHERE user_id = $1
        AND reading_date >= $2
        AND reading_date < $3
      ORDER BY reading_date ASC, created_at ASC`,
            [userId, startDate, exclusiveEndDate]
        );

        const readings = readingsResult.rows;

        // Calculate Report Statistics
        const values = readings.map((reading) =>
            Number(reading.glucose_value)
        );

        const totalReadings = values.length;

        const averageGlucose = totalReadings
            ? Math.round(
                values.reduce((sum, value) => sum + value, 0) /
                totalReadings
            )
            : 0;

        const highestGlucose = totalReadings
            ? Math.max(...values)
            : 0;

        const lowestGlucose = totalReadings
            ? Math.min(...values)
            : 0;

        return res.status(200).json({
            success: true,
            message: "Report fetched successfully",
            reportType: type,
            stats: {
                totalReadings,
                averageGlucose,
                highestGlucose,
                lowestGlucose,
            },
            readings,
        });

    } catch (error) {
        console.error("Get Report Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch report",
        });
    }
};
