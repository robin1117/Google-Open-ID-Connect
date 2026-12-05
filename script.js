const code = new URLSearchParams(location.search).get("code");
const clientId = "475216737217-ov9trl****************3iupulva.apps.googleusercontent.com";
const clientSecret = "GOCSPX-A8nDdZ*********sbFQSsWm-";
const redirectUrl = "http://127.0.0.1:5500";

if (code) {
  fetchIdToken();
}

async function fetchIdToken() {
  console.log("Running fetchIdToken function...");
  const payload = `code=${code}&client_id=${clientId}&client_secret=${clientSecret}&redirect_uri=${redirectUrl}&grant_type=authorization_code`;

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: payload,
  });

  const data = await response.json();
  console.log(data);
  if (data.error) {
    console.log("Error occurred");
    console.log(data);
    return;
  }

  const userToken = data.id_token.split(".")
  console.log(userToken);
  // const userData = JSON.parse(atob(userToken));
  // console.log(data);
  // console.log(userData);
}
