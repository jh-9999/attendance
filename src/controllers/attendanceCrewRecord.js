import { Console } from "@woowacourse/mission-utils"
import {
  validateNotEmpty
} from "../utils/validation.js"

import {
  validateNickname,
  getDayFromStartUntilToday,
  getAttendanceRecordTime,
  getAttendanceStatus,
  countAttendanceState,
  getDisciplinaryStatus
} from "../models/attendanceRule.js"

import {
  attendanceRecordByNickname
} from "../utils/data.js"

import {
  getDayOfWeekFromNum
} from "../utils/date.js"

export default class AttendanceCrewRecord{
  async run() {
    const userNickname = await Console.readLineAsync("닉네임을 입력해 주세요.\n")
    validateNotEmpty(userNickname);
    validateNickname(userNickname);
    
    const days = getDayFromStartUntilToday();
    
    const attendanceRecord = attendanceRecordByNickname(userNickname);
    const attendanceRecordTime = getAttendanceRecordTime(days, attendanceRecord)

    let dayOfWeek = [];
    for(const day of days){
      dayOfWeek.push(getDayOfWeekFromNum(day))
    }
    let attendanceStates = []
    for(let i = 0; i < days.length; i++){
      attendanceStates.push(getAttendanceStatus(dayOfWeek[i],attendanceRecordTime[i].slice(-5)))
    }

    let stateCount =  countAttendanceState(attendanceStates)

    let disciplinaryState = getDisciplinaryStatus(stateCount)
    
    Console.print(`\n이번 달 ${userNickname}의 출석 기록입니다.\n`)
    for(let i = 0; i < days.length; i++){
      Console.print(`12월 ${days[i]}일 ${dayOfWeek[i]} ${attendanceRecordTime[i].slice(-5)} (${attendanceStates[i]})`)
    }
    Console.print(`\n출석: ${stateCount.attendanceCount}회`)
    Console.print(`지각: ${stateCount.tardyCount}회`)
    Console.print(`결석: ${stateCount.absenceCount}회\n`)
    if(disciplinaryState) Console.print(`${disciplinaryState} 대상자입니다.\n`)
  }
}