export const createSubmission = async (db, { userId, labId, code, language }) => {
  const [result] = await db.execute(
    'INSERT INTO submissions (user_id, lab_id, code, language) VALUES (?, ?, ?, ?)',
    [userId, labId, code, language]
  );
  return result;
};
