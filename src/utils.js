function currenteTime() {
  // Create a date object with the current time
  var now = new Date();

  // Create an array with the current month, day and time
  var date = [now.getDate(), now.getMonth() + 1, now.getFullYear()];

  // Create an array with the current hour, minute and second
  var time = [now.getHours(), now.getMinutes(), now.getSeconds()];

  // Determine AM or PM suffix based on the hour
  var suffix = (time[0] < 12) ? "AM" : "PM";

  // Convert hour from military time
  time[0] = (time[0] < 12) ? time[0] : time[0] - 12;

  // If hour is 0, set it to 12
  time[0] = time[0] || 12;

  // If seconds and minutes are less than 10, add a zero
  for (var i = 1; i < 3; i++) {
    if (time[i] < 10) {
      time[i] = "0" + time[i];
    }
  }

  // Return the formatted string
  const stamp = date.join("_") + time.join("-");
  return stamp
}

function addToTimestamp(date) {
  const desiredTime = '06:00:00';
  const dateWithTime = new Date(`${date} ${desiredTime}`);
  return dateWithTime.getTime()
}

function timeStampConverter(ts) {
  var date = new Date(ts)
  var time = [date.getHours(), date.getMinutes(), date.getSeconds()];
  const current = [date.getDate(), date.getMonth() + 1, date.getFullYear()]

  for (var i = 0; i < 3; i++) {
    if (current[i] < 10) {
      current[i] = "0" + current[i];
    }
    if (time[i] < 10) {
      time[i] = "0" + time[i];
    }
  }

  return current.join("/") + " " + time.join(":")
}

function temperatureDate(data) {
  const temperatureByDay = {};

  data.forEach((it) => {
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
        const currentHour = new Date(it.ts);
        const hour = currentHour.getHours();

        if (hour === current && !firstFound) {
          filteredList[day].push(it);
          firstFound = true;
        }
      });

      if (!firstFound) {
        filteredList[day].push({ ts: `${current}:00`, value: 'SM' });
      }
    });
  });

  return filteredList;
}

module.exports = {
  currenteTime,
  timeStampConverter,
  temperatureDate,
  addToTimestamp
}