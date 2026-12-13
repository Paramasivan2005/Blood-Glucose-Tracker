import 'dotenv/config';
import pool from "./config/db.js";
import bcrypt from "bcrypt";

const seedDatabase = async () => {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const demoEmail = "demo@sweety.com";
        const demoPassword = "Demo@12345";

        // Check whether the demo user already exists
        let userResult = await client.query(
            "SELECT id FROM users WHERE email = $1",
            [demoEmail]
        );

        let userId;

        if (userResult.rows.length > 0) {
            userId = userResult.rows[0].id;
            console.log("Demo user already exists.");
        } else {
            const hashedPassword = await bcrypt.hash(demoPassword, 10);

            const newUser = await client.query(
                `INSERT INTO users (name, email, password, phone)
                 VALUES ($1, $2, $3, $4)
                 RETURNING id`,
                ["Demo User", demoEmail, hashedPassword, "9876543210"]
            );

            userId = newUser.rows[0].id;
            console.log("Demo user created.");
        }

        // Insert sample readings only if the user has no readings
        const existingReadings = await client.query(
            "SELECT COUNT(*) FROM readings WHERE user_id = $1",
            [userId]
        );

        if (Number(existingReadings.rows[0].count) === 0) {
            const readings = [
                [110, "morning", "Morning"],
                [145, "after_breakfast", "After breakfast"],
                [130, "after_lunch", "After lunch"],
                [120, "after_dinner", "After dinner"]
            ];

            for (const [glucoseValue, timeSlot, notes] of readings) {
                await client.query(
                    `INSERT INTO readings
                     (user_id, glucose_value, time_slot, reading_date, notes)
                     VALUES ($1, $2, $3, CURRENT_DATE, $4)`,
                    [userId, glucoseValue, timeSlot, notes]
                );
            }

            console.log("Sample readings inserted.");
        } else {
            console.log("Sample readings already exist. Skipping insertion.");
        }

        await client.query("COMMIT");

        console.log("\nSeed completed successfully!");
        console.log("Demo Email:", demoEmail);
        console.log("Demo Password:", demoPassword);

    } catch (error) {
        await client.query("ROLLBACK");
        console.error("Seed failed:", error);
        process.exitCode = 1;
    } finally {
        client.release();
        await pool.end();
    }
};

seedDatabase();
