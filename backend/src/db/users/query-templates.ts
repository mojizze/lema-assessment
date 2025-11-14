export const selectUsersTemplate = `
SELECT
  users.*,
  (addresses.street || ', ' || addresses.city || ', ' || addresses.state || ', ' || addresses.zipcode) AS address
FROM users
LEFT JOIN addresses ON users.id = addresses.user_id
ORDER BY users.name
LIMIT ?, ?
`;

export const selectCountOfUsersTemplate = `
SELECT COUNT(*) as count
FROM users
`;

export const selectUserByIdTemplate = `
SELECT id
FROM users
WHERE id = ?
`;
