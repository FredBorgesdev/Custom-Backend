function currenteTime() {
  var now = new Date()

  var date = [now.getDate(), now.getMonth() + 1, now.getFullYear()]

  var time = [now.getHours(), now.getMinutes(), now.getSeconds()]

  var suffix = time[0] < 12 ? "AM" : "PM"

  time[0] = time[0] < 12 ? time[0] : time[0] - 12

  time[0] = time[0] || 12

  for (var i = 1; i < 3; i++) {
    if (time[i] < 10) {
      time[i] = "0" + time[i]
    }
  } for (var i = 1; i < 3; i++) {
    if (date[i] < 10) {
      date[i] = "0" + date[i]
    }
  }

  const stamp = date.join("/") + "_" + time.join("-")
  return stamp
}

function addToTimestamp(date, desiredTime) {
  const dateWithTime = new Date(`${date} ${desiredTime}`)
  return dateWithTime.getTime()
}

function timeStampConverter(ts) {
  var date = new Date(ts)
  var time = [date.getHours(), date.getMinutes(), date.getSeconds()]
  const current = [date.getFullYear(), date.getMonth() + 1, date.getDate()]

  for (var i = 0; i < 3; i++) {
    if (current[i] < 10) {
      current[i] = "0" + current[i]
    }
    if (time[i] < 10) {
      time[i] = "0" + time[i]
    }
  }
  return current.join("/") + " " + time.join(":")
}

function addCelsius(value) {
  if (value !== "not_found") return value + "C°"
  else return ""
}

function temperatureDate(data) {
  const morningHours = [6, 7, 8, 9, 10, 11]
  const afternoonHours = [12, 13, 14, 15, 16, 17]
  const eveningHours = [18, 19, 20, 21, 22, 23]

  const filteredList = {}
  const lastIndex = Object.keys(data).length - 1

  Object.values(data).forEach((temp, index) => {
    const currentDate = new Date(temp.ts)
    const day = currentDate.getDate().toString().padStart(2, '0')
    const month = (currentDate.getMonth() + 1).toString().padStart(2, '0')
    const year = currentDate.getFullYear()
    const hour = currentDate.getHours()

    const key = `${day}/${month}/${year}`
    if (!filteredList[key]) {
      filteredList[key] = {
        morning: { ts: "", value: "SM*" },
        afternoon: { ts: "", value: "SM*" },
        evening: { ts: "", value: "SM*" },
      }
    }

    if (morningHours.includes(hour) && filteredList[key].morning.ts === "") {
      filteredList[key].morning = { ts: temp.ts, value: temp.value }
    }

    if (afternoonHours.includes(hour) && filteredList[key].afternoon.ts === "") {
      filteredList[key].afternoon = { ts: temp.ts, value: temp.value }
    }

    if (eveningHours.includes(hour) && filteredList[key].evening.ts === "") {
      filteredList[key].evening = { ts: temp.ts, value: temp.value }
    }

    if (index === lastIndex) {
      if (morningHours.includes(currenteTime().slice(11, 20)) && filteredList[key].morning.ts === "")
        filteredList[key].morning.value = "**"
      if (!afternoonHours.includes(currenteTime().slice(11, 20))&& filteredList[key].afternoon.ts === "")
        filteredList[key].afternoon.value = "**"
      if (!eveningHours.includes(currenteTime().slice(11, 20))&& filteredList[key].evening.ts === "")
        filteredList[key].evening.value = "**"
    }
  })

  return filteredList
}




module.exports = {
  currenteTime,
  timeStampConverter,
  temperatureDate,
  addToTimestamp,
  addCelsius,
}
