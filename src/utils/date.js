import { DateTimes } from "@woowacourse/mission-utils"
import {
  data
} from "./data.js"

const DAYOFWEEK = {
  Mon : "월요일",
  Tue : "화요일",
  Wed : "수요일",
  Thu : "목요일",
  Fri : "금요일",
  Sat : "토요일",
  Sun : "일요일"
}

const DAYOFWEEK_FROM_NUM = {
  0 : "일요일",
  1 : "월요일",
  2 : "화요일",
  3 : "수요일",
  4 : "목요일",
  5 : "금요일",
  6 : "토요일",
}

const MONTH = {
  Dec : 12
}

export function getDate() {
  return DateTimes.now().toISOString();
}

export function getDateToString() {
  return DateTimes.now().toString()
}

export function getDayOfWeek() {
  const dayofweek = getDateToString().slice(0,3)
  return DAYOFWEEK[dayofweek]
}

export function getMonth() {
  const month = getDateToString().slice(4,7)
  return MONTH[month]
}

/**
 * @returns {string} 오늘의 일(day). 예: 26
 */
export function getDay() {
  const day = getDateToString().slice(8,10)
  return day
}

export function getTime() {
  const time = getDateToString().slice(16,21)
  return time
}

export function getDayOfWeekFromNum(day) {
  if(typeof(day) != "number"){
    Number(day)
  }
  const num = day % 7;
  return DAYOFWEEK_FROM_NUM[num];
}

export function getDayOfWeekFromNumFor(days){
  let dayofweek = []

  for(const day of days){
    dayofweek.push(getDayOfWeekFromNum(day))
  }
  return dayofweek;
}

export function getFormatDate(day) {
  if(day.length === 1){
    return "0" + day;
  }
  return day;
}

export function getEditDate(day,userNickname){
  const attendance = data();
  for(const item of attendance){
    const slicedDay = item.datetime.slice(8,10);
    if(item.nickname === userNickname && slicedDay === day){
      return item.datetime;
    }
  }
}