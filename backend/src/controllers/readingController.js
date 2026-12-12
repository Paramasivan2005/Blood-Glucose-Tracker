import pool from "../config/db.js";

export const addReading = async (req, res) => {
    const { glucose_value, time_slot, notes } = req.body;
    const userId = req.user.id;

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        // Get current database date
        const dateResult = await client.query(
            "SELECT CURRENT_DATE AS today"
        );

        const today = dateResult.rows[0].today;

        // Lock user's daily reading operation
        await client.query(
            "SELECT pg_advisory_xact_lock(hashtext($1::text), hashtext($2::text))",
            [userId, today]
        );

        // Check duplicate slot
        const duplicateResult = await client.query(
            `SELECT id FROM readings
                WHERE user_id = $1
                AND reading_date = $2
                AND time_slot = $3`,
            [userId, today, time_slot]
        );

        if (duplicateResult.rows.length > 0) {
            await client.query("ROLLBACK");

            return res.status(409).json({
                success: false,
                message: "Reading already exists for this time slot today",
            });
        }

        // Check daily limit
        const countResult = await client.query(
            `SELECT COUNT(*)::int AS total
                FROM readings
                WHERE user_id = $1
                AND reading_date = $2`,
            [userId, today]
        );

        if (countResult.rows[0].total >= 4) {
            await client.query("ROLLBACK");

            return res.status(400).json({
                success: false,
                message: "Maximum 4 readings allowed per day",
            });
        }

        // Insert reading
        const result = await client.query(
            `INSERT INTO readings
                (user_id, glucose_value, time_slot, notes)
                VALUES ($1, $2, $3, $4)
                RETURNING *`,
            [userId, glucose_value, time_slot, notes || null]
        );

        await client.query("COMMIT");

        return res.status(201).json({
            success: true,
            message: "Reading added successfully",
            reading: result.rows[0],
        });

    } catch (error) {
        await client.query("ROLLBACK");

        console.error("Add Reading Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to add reading",
        });

    } finally {
        client.release();
    }
};

// get api
export const getReadings = async (req, res) => {
    const userId = req.user.id;

    try {

        const limit = Math.min(Number(req.query.limit) || 12, 50);
        const offset = Math.max(Number(req.query.offset) || 0, 0);

        const result = await pool.query(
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
            LIMIT $2
            OFFSET $3`,
            [userId, limit + 1, offset]
        );

        const hasMore = result.rows.length > limit;
        const readings = result.rows.slice(0, limit)

        return res.status(200).json({
            success: true,
            message: "Readings fetched successfully",
            total: result.rows.length,
            readings,
            hasMore,
            nextOffset: offset + readings.length,
        });

    } catch (error) {
        console.error("Get Readings Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch readings",
        });
    }
};