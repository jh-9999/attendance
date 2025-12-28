import { Console } from "@woowacourse/mission-utils"
import {
  validateNotEmpty,
  validateAlreadyAttendedToday
} from "../utils/validation.js"

import {
  getTime,
  getDayOfWeek,
} from "../utils/date.js"

import {
  attendanceConfirm
} from "../views/mainMenu.js"

import {
  validateDayoff,
  validateOpen,
  validateNickname,
  getAttendanceStatus,
  validateTimeFormat,
} from "../models/attendanceRule.js"

import {
  writeAttendance
} from '../utils/data.js'

export default class Attendance{
  async run() {
    validateDayoff();
    validateOpen(getTime());

    const userNickname = await Console.readLineAsync("\n닉네임을 입력해 주세요.\n");
    validateNotEmpty(userNickname);
    validateNickname(userNickname);
    

    const attendanceTime = await Console.readLineAsync("등교 시간을 입력해 주세요.\n");
    validateNotEmpty(attendanceTime);
    validateTimeFormat(attendanceTime);

    validateAlreadyAttendedToday(userNickname);

    writeAttendance(userNickname,attendanceTime);

    const state = getAttendanceStatus(getDayOfWeek(), attendanceTime);
    attendanceConfirm(attendanceTime, state);
  }
}