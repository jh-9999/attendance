import { Console } from "@woowacourse/mission-utils"

import {
  getAttendanceNickname,
  attendanceRecordByNickname
} from "../utils/data.js"

import {
  getDay,
  getDayOfWeekFromNumFor
} from "../utils/date.js"

import {
  getDayFromStartUntilToday,
  getAttendanceRecordTime,
  getAttendanceStatus,
  getAttendanceStatusFor,
  countAttendanceState,
  getDisciplinaryStatus,
  sortBySeverity
} from "../models/attendanceRule.js"

export default class RiskOfExpulsion{
  async run() {
    let nicknameList = getAttendanceNickname()

    let today = getDay()
    let days = getDayFromStartUntilToday()
    if(days.includes(today)) days.pop()
    
    let dayOfWeek = getDayOfWeekFromNumFor(days);
    let attendanceRiskOfExpulsionList = [];

    for(const nickname of nicknameList){
      let attendanceRecord = attendanceRecordByNickname(nickname)
      let time = getAttendanceRecordTime(days, attendanceRecord)
      let attendanceState = getAttendanceStatusFor(dayOfWeek, time)
      let countState = countAttendanceState(attendanceState)
      let disciplinary = getDisciplinaryStatus(countState);

      if(disciplinary){
        attendanceRiskOfExpulsionList.push(`- ${nickname}: 결석 ${countState.absenceCount}회, 지각 ${countState.tardyCount}회 (${disciplinary})`)
      }
    }
    let result = sortBySeverity(attendanceRiskOfExpulsionList)
    
    Console.print("\n제적 위험자 조회 결과")
    for(const item of result){
      Console.print(item)
    }
    Console.print("")
  }
}