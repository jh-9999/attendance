import { data } from "../utils/data.js"
import {
  getMonth,
  getDay,
  getDayOfWeek
} from "../utils/date.js"

const DAYOFF ={
  WEEKEND:["토요일","일요일"],
  HOLIDAY:["25"]
}

export function validateNickname(input) {
  const attendance = data()

  for(let i = 0; i < attendance.length; i++){
    if(attendance[i].nickname == input){
      return
    }
  }
  throw new Error("[ERROR] 등록되지 않은 닉네임입니다.")
}

export function validateDayoff() {
  const day = getDay()
  const month = getMonth()
  const dayOfWeek = getDayOfWeek()

  const isWeekend = DAYOFF.WEEKEND.includes(dayOfWeek)
  const isHoliday = DAYOFF.HOLIDAY.includes(day)

  if(isWeekend || isHoliday){
    throw new Error(`[ERROR] ${month}월 ${day}일 ${dayOfWeek}은 등교하는 날이 아닙니다.`)
  }
}

export function validateOpen(time) {
  let isError = false;
  let hour = time.slice(0,2);
  let minute = time.slice(-2);

  if(Number(hour) <= 7) isError = true;
  if(Number(hour) >= 23 && Number(minute) >= 1) isError = true;
  if(isError) throw new Error("[ERROR] 캠퍼스 운영 시간에만 출석이 가능합니다.")
}

export function validateTimeFormat(time) {
  let isError = false;
  let hour = time.slice(0,2);
  let minute = time.slice(-2)

  if(time.length !== 5) isError = true;
  if(time[2] !== ":") isError = true;
  if(isNaN(Number(hour))) isError = true;
  if(isNaN(Number(minute))) isError = true;
  if(Number(hour) >= 24) isError = true;
  if(Number(minute) >= 60) isError = true;
  if(isError) throw new Error("[ERROR] 잘못된 형식을 입력하였습니다.")
}

export function getAttendanceStatus(dayOfWeek, time) {
  if(time === "--:--") return "결석";

  let hour = Number(time.slice(0,2));
  let minute = Number(time.slice(-2));

  if(dayOfWeek === '월요일'){
    if(hour > 13) return "결석";
    if(hour == 13 && minute > 30) return "결석";
    if(hour == 13 && minute > 5) return "지각";
  }

  if(hour > 10) return "결석"
  if(hour == 10 && minute > 30) return "결석"
  if(hour == 10 && minute > 5) return "지각"

  return "출석"
}

export function getAttendanceStatusFor(dayOfWeek, time){
  let state = []

  for(let i = 0; i < dayOfWeek.length; i ++){
    state.push(getAttendanceStatus(dayOfWeek[i],time[i].slice(-5)))
  }
  return state
}

export function validateDay(day, inputNickname) {
  const input = Number(day);
  if(isNaN(input)) throw new Error("[ERROR] 잘못된 형식을 입력하였습니다.")
  
  const attendance = data();
  let isRecord = false;

  if(day.length === 1){
    day = "0" + day
  }

  for(const item of attendance){
    const slicedDay = item.datetime.slice(8,10);
    if(item.nickname === inputNickname && slicedDay === day){
      isRecord = true;
      return
    }
  }
  if(!isRecord) throw new Error("[ERROR] 해당 출석 기록이 존재하지 않습니다.")
}

export function getDayFromStartUntilToday() {
  const day =  Number(getDay())
  let date = []
  for(let i = 1; i <= day; i++){
    if(i % 7 == 0 || i % 7 == 6) continue;
    let numToString = String(i);
    if(numToString.length === 1) numToString = "0" + numToString;
    date.push(numToString);
  }

  return date
}

export function getAttendanceRecordTime(days, userAttendanceRecord){
  let attendanceRecord = []
  let attendanceRecordDate = []
  let recordTime = []

  for(const item of userAttendanceRecord){
    attendanceRecordDate.push(item.datetime);
  }
  attendanceRecordDate.sort((a,b) => a.localeCompare(b));
  for(const item of attendanceRecordDate){
    attendanceRecord.push(item.slice(8,10));
  }
  String(attendanceRecord);
  let count = 0;
  
  for(const day of days){
    if(count <= attendanceRecord.length && attendanceRecord.includes(day)){
      recordTime.push(day + " " + attendanceRecordDate[count].slice(-5))
      count ++ 
      continue
    }
    recordTime.push(day + " " + "--:--")
  }

  return recordTime
}

export function countAttendanceState(attendanceStates) {
  let attendance = 0;
  let tardy = 0;
  let absence = 0;

  for(const state of attendanceStates){
    if(state === '출석') {
      attendance ++
      continue
    }
    if(state === '지각'){
      tardy ++
      continue
    }
    if(state === '결석'){
      absence ++
      continue
    }
  }
  return {
    attendanceCount : attendance,
    tardyCount : tardy,
    absenceCount : absence
  }
}

export function getDisciplinaryStatus({ tardyCount, absenceCount }){
  if(tardyCount >= 3){
    absenceCount += Math.floor(tardyCount / 3)
  }
  if(absenceCount >= 5) return '제적'
  if(absenceCount >= 3) return '면담'
  if(absenceCount >= 2) return '경고'

  return
}

function groupByAction(list) {
  let expelledList = [];
  let interviewList = [];
  let warningList = [];

  for(const person of list){
    if(person.slice(-3,-1) === '제적'){
      expelledList.push(person);
      continue
    }
    if(person.slice(-3,-1) === '면담'){
      interviewList.push(person);
      continue
    }
    if(person.slice(-3,-1) === '경고'){
      warningList.push(person);
      continue
    }
  }
  return [expelledList,interviewList,warningList]
}

function sortByNickname(list){
  if(list.length <= 1) return list

  return list.sort((a,b) => a.localeCompare(b, "ko"))
}

export function sortBySeverity(list) {
  let sortedList = [];
  let groupOfList = groupByAction(list);
  
  for(const list of groupOfList){
    let sorted = sortByNickname(list)
    for(const item of sorted){
      sortedList.push(item)
    }
  }
  return sortedList
}

