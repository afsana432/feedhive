exports.handler = async (event) => {
  const tokenValue = process.env.ADMIN_TOKEN_SECRET;
  const cookieHeader = event.headers.cookie || "";
  const match = cookieHeader.match(/admin_token=([^;]+)/);
  const cookieValue = match ? match[1] : null;

  const allowed = !!tokenValue && !!cookieValue && cookieValue === tokenValue;

  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ allowed })
  };
};
