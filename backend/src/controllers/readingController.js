import pool from "../config/db.js";
import { createNotification } from "../services/notificationService.js"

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

        await createNotification(client, {
            userId,
            title: "New Glucose Reading",
            message: `Your ${time_slot.replaceAll("_", " ")} glucose reading of ${glucose_value} mg/dL was added successfully.`,
            type: "reading_added",
            metadata: {
                readingId: result.rows[0].id,
                glucoseValue: glucose_value,
                timeSlot: time_slot,
            },
        });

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

// UPDATE Reading
export const updateReading = async (req, res) => {
    const { id } = req.params;
    const { glucose_value, time_slot, notes } = req.body;
    const userId = req.user.id;

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        // Check whether the reading belongs to the logged-in user
        const readingResult = await client.query(
            `SELECT id, reading_date
             FROM readings
             WHERE id = $1 AND user_id = $2
             FOR UPDATE`,
            [id, userId]
        );

        if (readingResult.rows.length === 0) {
            await client.query("ROLLBACK");

            return res.status(404).json({
                success: false,
                message: "Reading not found",
            });
        }

        const readingDate = readingResult.rows[0].reading_date;

        // Lock the user's reading operation for this date
        await client.query(
            "SELECT pg_advisory_xact_lock(hashtext($1::text), hashtext($2::text))",
            [userId, readingDate]
        );

        // Check whether another reading already uses this time slot
        const duplicateResult = await client.query(
            `SELECT id
             FROM readings
             WHERE user_id = $1
             AND reading_date = $2
             AND time_slot = $3
             AND id != $4`,
            [userId, readingDate, time_slot, id]
        );

        if (duplicateResult.rows.length > 0) {
            await client.query("ROLLBACK");

            return res.status(409).json({
                success: false,
                message: "Another reading already exists for this time slot",
            });
        }

        // Update reading
        const result = await client.query(
            `UPDATE readings
             SET glucose_value = $1,
                 time_slot = $2,
                 notes = $3
             WHERE id = $4
             AND user_id = $5
             RETURNING id, glucose_value, time_slot, reading_date, notes, created_at`,
            [glucose_value, time_slot, notes || null, id, userId]
        );

        // Create update notification
        await createNotification(client, {
            userId,
            title: "Glucose Reading Updated",
            message: `Your ${time_slot.replaceAll("_", " ")} glucose reading has been updated to ${glucose_value} mg/dL.`,
            type: "reading_updated",
            metadata: {
                readingId: result.rows[0].id,
                glucoseValue: glucose_value,
                timeSlot: time_slot,
            },
        });

        await client.query("COMMIT");

        return res.status(200).json({
            success: true,
            message: "Reading updated successfully",
            reading: result.rows[0],
        });

    } catch (error) {
        await client.query("ROLLBACK");

        console.error("Update Reading Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update reading",
        });

    } finally {
        client.release();
    }
};


// DELETE Reading
export const deleteReading = async (req, res) => {
    const { id } = req.params;
    const userId = req.user.id;

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        // Delete reading
        const result = await client.query(
            `DELETE FROM readings
             WHERE id = $1
             AND user_id = $2
             RETURNING id, glucose_value, time_slot`,
            [id, userId]
        );

        if (result.rows.length === 0) {
            await client.query("ROLLBACK");

            return res.status(404).json({
                success: false,
                message: "Reading not found",
            });
        }

        const deletedReading = result.rows[0];

        // Create delete notification
        await createNotification(client, {
            userId,
            title: "Glucose Reading Deleted",
            message: `Your ${deletedReading.time_slot.replaceAll("_", " ")} glucose reading of ${deletedReading.glucose_value} mg/dL was deleted.`,
            type: "reading_deleted",
            metadata: {
                readingId: deletedReading.id,
                glucoseValue: deletedReading.glucose_value,
                timeSlot: deletedReading.time_slot,
            },
        });

        await client.query("COMMIT");

        return res.status(200).json({
            success: true,
            message: "Reading deleted successfully",
        });

    } catch (error) {
        await client.query("ROLLBACK");

        console.error("Delete Reading Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to delete reading",
        });

    } finally {
        client.release();
    }
};
