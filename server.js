const express = require("express");
const app = express();

app.use(express.json());

app.get("/message", (req, res) => {
  res.redirect("/");
});

app.get("/", (req, res) => {
    const whitelistData = [
        { username: "SeintSlavx", gameCreatorId: "851145815", WhitelistEnabled: true, Suspended: false },
        { username: "[PNPCC] Special Action Force", gameCreatorId: "121837896", WhitelistEnabled: true, Suspended: false },
        { username: "Philippine National Police | Roleplay", gameCreatorId: "200594064", WhitelistEnabled: true, Suspended: false },
        { username: "Downford academy", gameCreatorId: "35021046", WhitelistEnabled: true, Suspended: false },

    ];
    res.json(whitelistData);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
