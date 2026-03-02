const Activity = require("../models/activity_model");

const logActivity = async ({ user, action, target }) => {
  const date = new Date();

  const formattedDate = date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const message = `${user.name} ${action} ${target} on ${formattedDate}`;
  console.log(message,"-----------------------------");
  

  await Activity.create({
    message,
    performedBy: user._id,
  });
};

module.exports = { logActivity };