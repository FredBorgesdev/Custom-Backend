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
  const current = [date.getDate(), date.getMonth() + 1, date.getFullYear()];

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

function addCelsius(value) {
  if (value !== "not_found") return value + "C°"
  else return ""
}
function temperatureDate(data) {
  const temperatureByDay = {};
  if (!Object.keys(data).length === 0) {
    Object.keys(data).forEach((it) => {
      const day = it.ts.slice(0, 10);
      if (!temperatureByDay[day]) temperatureByDay[day] = [];
      temperatureByDay[day].push({ ts: it.ts, value: it.value });
    });

    const hourBase = [6, 14, 22];
    const filteredList = {};

    Object.keys(temperatureByDay).forEach((day) => {
      filteredList[day] = [];

      hourBase.forEach((current) => {
        let firstFound = false;

        temperatureByDay[day].forEach((it) => {
          const currentDate = new Date(it.ts);
          const hour = currentDate.getHours();

          if (hour === current && !firstFound) {
            filteredList[day].push(it);
            firstFound = true;
          }
        });

        if (!firstFound) {
          if (current < 10)
            current = '06'
          filteredList[day].push({ ts: `${day} ${current}:00`, value: "SM" });
        }
      });
    });

    return filteredList;
  }
  else return []
}

module.exports = {
  currenteTime,
  timeStampConverter,
  temperatureDate,
  addToTimestamp,
  addCelsius,
};
