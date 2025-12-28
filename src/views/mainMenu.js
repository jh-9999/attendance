import { Console } from "@woowacourse/mission-utils";
import {
  getDayOfWeek,
  getMonth,
  getDay
} from "../utils/date.js"

export function mainMenu() {
  Console.print(`오늘은 ${getMonth()}월 ${getDay()}일 ${getDayOfWeek()}입니다. 기능을 선택해주세요.`)
  Console.print("1. 출석 확인")
  Console.print("2. 출석 수정")
  Console.print("3. 크루별 출석 기록 확인")
  Console.print("4. 제적 위험자 확인")
  Console.print("Q. 종료")
}

export function attendanceConfirm(time, attendance) {
  Console.print(`\n${getMonth()}월 ${getDay()}일 ${getDayOfWeek()} ${time} (${attendance})\n`)
}
