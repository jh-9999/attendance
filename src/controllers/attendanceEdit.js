import { Console } from "@woowacourse/mission-utils"
import { 
  validateNotEmpty,
} from "../utils/validation.js"
import {
  validateNickname,
  validateDay,
  validateTimeFormat,
  getAttendanceStatus,
} from "../models/attendanceRule.js"

import {
  getDayOfWeekFromNum,
  getFormatDate,
  getEditDate,
} from "../utils/date.js"

import {
  editAttendanceCsv
} from "../utils/data.js"

export default class AttendanceEdit{
  async run() {
    const userNickname = await Console.readLineAsync("출석을 수정하려는 크루의 닉네임을 입력해 주세요.\n");
    validateNotEmpty(userNickname);
    validateNickname(userNickname);

    const editDay = await Console.readLineAsync("수정하려는 날짜(일)를 입력해 주세요.\n");
    validateNotEmpty(editDay);
    validateDay(editDay, userNickname);

    const editTime = await Console.readLineAsync("언제로 변경하겠습니까?\n");
    validateNotEmpty(editTime);
    validateTimeFormat(editTime);

    const formatEditDay = getFormatDate(editDay);
    const editDate = getEditDate(formatEditDay,userNickname)

    const month = editDate.slice(5,7);
    const time = editDate.slice(-5);
    const beforeDate = editDate.slice(0,-5);

    editAttendanceCsv(userNickname,beforeDate,editTime);
    
    const dayOfWeek = getDayOfWeekFromNum(editDay);
    const stateBefore = getAttendanceStatus(dayOfWeek, time);
    const stateAfter = getAttendanceStatus(dayOfWeek, editTime);

    Console.print(`${month}월 ${formatEditDay}일 ${dayOfWeek} ${time} (${stateBefore}) -> ${editTime} (${stateAfter}) 수정 완료!\n`)
  }
}