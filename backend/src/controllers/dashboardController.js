import pool from "../config/db.js";

export const getDashboard = async (req, res) => {
    const userId = req.user.id;

    try {
        // 1. Today's statistics
        const todayResult = await pool.query(
            `SELECT
        COUNT(*)::int AS total_readings,
        COALESCE(ROUND(AVG(glucose_value)), 0)::int AS average_glucose,
        COUNT(*) FILTER (
          WHERE glucose_value BETWEEN 70 AND 140
        )::int AS in_range_count
      FROM readings
      WHERE user_id = $1
      AND reading_date = CURRENT_DATE`,
            [userId]
        );

        // 2. Weekly statistics (last 7 days including today)
        const weeklyResult = await pool.query(
            `SELECT
        COUNT(*)::int AS total_readings,
        COALESCE(ROUND(AVG(glucose_value)), 0)::int AS average_glucose,
        COUNT(DISTINCT reading_date)::int AS days_tracked,
        COUNT(*) FILTER (
          WHERE glucose_value BETWEEN 70 AND 140
        )::int AS in_range_count
      FROM readings
      WHERE user_id = $1
      AND reading_date >= CURRENT_DATE - INTERVAL '6 days'
      AND reading_date <= CURRENT_DATE`,
            [userId]
        );

        // 3. Glucose chart data (last 30 days)
        const chartResult = await pool.query(
            `SELECT
                TO_CHAR(reading_date, 'YYYY-MM-DD') AS reading_date,
                TO_CHAR(reading_date, 'DD Mon') AS date_label,
                TO_CHAR(created_at, 'HH12:MI AM') AS reading_time,
                glucose_value AS glucose,
                time_slot
            FROM readings
            WHERE user_id = $1
            AND reading_date >= CURRENT_DATE - INTERVAL '29 days'
            AND reading_date <= CURRENT_DATE
            ORDER BY reading_date ASC, created_at ASC`,
            [userId]
        );

        // 4. Latest reading
        const latestResult = await pool.query(
            `SELECT
        id,
        glucose_value,
        time_slot,
        reading_date,
        notes,
        created_at
      FROM readings
      WHERE user_id = $1
      ORDER BY reading_date DESC, created_at DESC
      LIMIT 1`,
            [userId]
        );

        // 5. Recent 4 readings
        const recentResult = await pool.query(
            `SELECT
        id,
        glucose_value,
        time_slot,
        reading_date,
        notes,
        created_at
      FROM readings
      WHERE user_id = $1
      ORDER BY reading_date DESC, created_at DESC
      LIMIT 4`,
            [userId]
        );

        const today = todayResult.rows[0];
        const weekly = weeklyResult.rows[0];

        const todayTimeInRange =
            today.total_readings > 0
                ? Math.round(
                    (today.in_range_count / today.total_readings) * 100
                )
                : 0;

        const weeklyTimeInRange =
            weekly.total_readings > 0
                ? Math.round(
                    (weekly.in_range_count / weekly.total_readings) * 100
                )
                : 0;

        return res.status(200).json({
            success: true,
            message: "Dashboard data fetched successfully",

            today: {
                totalReadings: today.total_readings,
                averageGlucose: today.average_glucose,
                timeInRange: todayTimeInRange,
            },

            weekly: {
                totalReadings: weekly.total_readings,
                averageGlucose: weekly.average_glucose,
                daysTracked: weekly.days_tracked,
                timeInRange: weeklyTimeInRange,
            },

            latestReading: latestResult.rows[0] || null,

            chartData: chartResult.rows,

            recentReadings: recentResult.rows,
        });

    } catch (error) {
        console.error("Get Dashboard Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch dashboard data",
        });
    }
};