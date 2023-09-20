function currenteTime() {
  var now = new Date();

  var date = [now.getDate(), now.getMonth() + 1, now.getFullYear()];

  var time = [now.getHours(), now.getMinutes(), now.getSeconds()];

  var suffix = time[0] < 12 ? "AM" : "PM";

  time[0] = time[0] < 12 ? time[0] : time[0] - 12;

  time[0] = time[0] || 12;

  for (var i = 1; i < 3; i++) {
    if (time[i] < 10) {
      time[i] = "0" + time[i];
    }
  }

  const stamp = date.join("_") + time.join("-");
  return stamp;
}

function addToTimestamp(date) {
  const desiredTime = "06:00:00";
  const dateWithTime = new Date(`${date} ${desiredTime}`);
  return dateWithTime.getTime();
}

function timeStampConverter(ts) {
  var date = new Date(ts);
  var time = [date.getHours(), date.getMinutes(), date.getSeconds()];
  const current = [date.getFullYear(), date.getMonth() + 1, date.getDate()];

  for (var i = 0; i < 3; i++) {
    if (current[i] < 10) {
      current[i] = "0" + current[i];
    }
    if (time[i] < 10) {
      time[i] = "0" + time[i];
    }
  }
  return current.join("/") + " " + time.join(":");
}
function addZero(day) {
  return day < 10 ? "0" + day : day
}
function addCelsius(value) {
  if (value !== "not_found") return value + "C°"
  else return ""
}
async function temperatureDate(data) {
  const morningHours = [6, 7, 8, 9, 10, 11];
  const afternoonHours = [12, 13, 14, 15, 16, 17];
  const eveningHours = [18, 19, 20, 21, 22, 23];

  const filteredList = {};

  Object.values(data).forEach((temp) => {
    const currentDate = new Date(temp.ts)
    const day = temp.ts.slice(0, 10);
    const hour = currentDate.getHours()

    if (!filteredList[day]) {
      filteredList[day] = {
        morning: null,
        afternoon: null,
        evening: null,
      };
    }

    if (morningHours.includes(hour) && filteredList[day].morning === null) {
      filteredList[day].morning = { ts: temp.ts, value: temp.value };
    }

    if (afternoonHours.includes(hour) && filteredList[day].afternoon === null) {
      filteredList[day].afternoon = { ts: temp.ts, value: temp.value };
    }

    if (eveningHours.includes(hour) && filteredList[day].evening === null) {
      filteredList[day].evening = { ts: temp.ts, value: temp.value };
    }
  });

  return filteredList;
}




module.exports = {
  currenteTime,
  timeStampConverter,
  temperatureDate,
  addToTimestamp,
  addCelsius,
};
