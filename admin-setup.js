exports.handler = async (event) => {
  const setupSecret = process.env.ADMIN_SETUP_SECRET;
  const tokenValue = process.env.ADMIN_TOKEN_SECRET;
  const providedCode = event.queryStringParameters && event.queryStringParameters.code;

  if (!setupSecret || !tokenValue || !providedCode || providedCode !== setupSecret) {
    return {
      statusCode: 403,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ success: false })
    };
  }

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
      "Set-Cookie": `admin_token=${tokenValue}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=31536000`
    },
    body: JSON.stringify({ success: true })
  };
};
