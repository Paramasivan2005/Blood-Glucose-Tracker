export const createNotification = async (
    client,
    { userId, title, message, type, metadata = {} }
) => {
    const query = `
    INSERT INTO notifications (
      user_id,
      title,
      message,
      notification_type,
      metadata
    )
    VALUES ($1, $2, $3, $4, $5)
    RETURNING id, title, message, notification_type, is_read, created_at
  `;

    const values = [
        userId,
        title,
        message,
        type,
        metadata,
    ];

    const result = await client.query(query, values);

    return result.rows[0];
};
