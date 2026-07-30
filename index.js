const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/views/index.html");
});

app.get("/api/:date?", (req, res) => {
  const { date } = req.params;

  // If no date is provided, return the current time
  if (!date) {
    const now = new Date();

    return res.json({
      unix: now.getTime(),
      utc: now.toUTCString(),
    });
  }

  let parsedDate;

  // Check if the input is a Unix timestamp
  if (/^\d+$/.test(date)) {
    parsedDate = new Date(parseInt(date));
  } else {
    parsedDate = new Date(date);
  }

  // Handle invalid dates
  if (parsedDate.toString() === "Invalid Date") {
    return res.json({
      error: "Invalid Date",
    });
  }

  res.json({
    unix: parsedDate.getTime(),
    utc: parsedDate.toUTCString(),
  });
});

const listener = app.listen(process.env.PORT || 3000, () => {
  console.log(`Your app is listening on port ${listener.address().port}`);
});