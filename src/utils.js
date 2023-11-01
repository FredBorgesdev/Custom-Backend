function currentTime() {
  const now = new Date()

  const date = [now.getDate(), now.getMonth() + 1, now.getFullYear()]

  const time = [now.getHours(), now.getMinutes(), now.getSeconds()]

  // const suffix = time[0] < 12 ? 'AM' : 'PM'

  time[0] = time[0] < 12 ? time[0] : time[0] - 12

  time[0] = time[0] || 12

  for (let i = 1; i < 3; i++) {
    if (time[i] < 10) {
      time[i] = '0' + time[i]
    }
  } for (let i = 1; i < 3; i++) {
    if (date[i] < 10) {
      date[i] = '0' + date[i]
    }
  }

  const stamp = date.join('/') + '_' + time.join(':')
  return stamp
}

function addToTimestamp(date, desiredTime) {
  const dateWithTime = new Date(`${date} ${desiredTime}`)
  return dateWithTime.getTime()
}

function timeStampConverter(ts) {
  const date = new Date(ts)
  const time = [date.getHours(), date.getMinutes(), date.getSeconds()]
  const current = [date.getFullYear(), date.getMonth() + 1, date.getDate()]

  for (let i = 0; i < 3; i++) {
    if (current[i] < 10) {
      current[i] = '0' + current[i]
    }
    if (time[i] < 10) {
      time[i] = '0' + time[i]
    }
  }
  return current.join('/') + ' ' + time.join(':')
}
function timeStampConverterInverso(ts) {
  const date = new Date(ts)
  const time = [date.getHours(), date.getMinutes(), date.getSeconds()]
  const current = [date.getDate(), date.getMonth() + 1, date.getFullYear()]

  for (let i = 0; i < 3; i++) {
    if (current[i] < 10) {
      current[i] = '0' + current[i]
    }
    if (time[i] < 10) {
      time[i] = '0' + time[i]
    }
  }
  return current.join('/') + ' ' + time.join(':')
}

function addCelsius(value) {
  if (value !== 'not_found' && value !== 'nan') return value + 'C°'
  else return '*'
}

function setBetween(start, end) {
  const startDate = new Date(start)
  const endDate = new Date(end)

  const datesArray = []
  const current = startDate
  do {
    const day = String(current.getDate()).padStart(2, '0')
    const month = String(current.getMonth() + 1).padStart(2, '0')
    const year = current.getFullYear()
    const formattedDate = `${day}/${month}/${year}`
    datesArray.push(formattedDate)

    current.setDate(current.getDate() + 1)
  } while (current <= endDate)

  return datesArray
}

function temperatureDate(data, start, end) {
  const morningHours = [6, 7, 8, 9, 10, 11]
  const afternoonHours = [12, 13, 14, 15, 16, 17]
  const eveningHours = [18, 19, 20, 21, 22, 23]

  const filteredList = {}
  const dateRange = setBetween(start, end)
  const lastIndex = dateRange.length - 1
  const currentHour = new Date().getHours

  let lastKey = ''
  dateRange.forEach((date) => {
    filteredList[date] = {
      morning: {ts: 'SM', value: '*'},
      afternoon: {ts: 'SM', value: '*'},
      evening: {ts: 'SM', value: '*'},
    }
  })

  Object.values(data).forEach((temp) => {
    const currentDate = new Date(temp.ts)
    const day = currentDate.getDate().toString().padStart(2, '0')
    const month = (currentDate.getMonth() + 1).toString().padStart(2, '0')
    const year = currentDate.getFullYear()
    const hour = currentDate.getHours()

    const key = `${day}/${month}/${year}`
    lastKey = key

    if (morningHours.includes(hour) &&
    filteredList[key].morning.ts === 'SM') {
      filteredList[key].morning = {ts: temp.ts, value: temp.value}
    }

    if (afternoonHours.includes(hour) &&
    filteredList[key].afternoon.ts === 'SM') {
      filteredList[key].afternoon = {ts: temp.ts, value: temp.value}
    }

    if (eveningHours.includes(hour) && filteredList[key].evening.ts === 'SM') {
      filteredList[key].evening = {ts: temp.ts, value: temp.value}
    }
  })
<<<<<<< HEAD
  if (dateRange[lastIndex] === (currentTime().slice(0, 10))) {
    if (!morningHours.includes(currentHour) && filteredList[lastKey].morning.ts === 'SM') {
      filteredList[lastKey].morning.value = '**'
    }
    if (!afternoonHours.includes(currentHour) && filteredList[lastKey].afternoon.ts === 'SM') {
      filteredList[lastKey].afternoon.value = '**'
    }
    if (!eveningHours.includes(currentHour) && filteredList[lastKey].evening.ts === 'SM') {
=======
  if (dateRange[lastIndex] === (currenteTime().slice(0, 10))) {
    if (!morningHours.includes(currentHour) &&
    filteredList[lastKey].morning.ts === 'SM') {
      filteredList[lastKey].morning.value = '**'
    }
    if (!afternoonHours.includes(currentHour) &&
    filteredList[lastKey].afternoon.ts === 'SM') {
      filteredList[lastKey].afternoon.value = '**'
    }
    if (!eveningHours.includes(currentHour) &&
    filteredList[lastKey].evening.ts === 'SM') {
>>>>>>> develop
      filteredList[lastKey].evening.value = '**'
    }
  }
  return filteredList
}


module.exports = {
  currentTime,
  timeStampConverter,
  timeStampConverterInverso,
  temperatureDate,
  addToTimestamp,
  addCelsius,
}
