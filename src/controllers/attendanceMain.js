import Attendance from "./attendance.js"
import AttendanceEdit from "./attendanceEdit.js"
import AttendanceCrewRecord from "./attendanceCrewRecord.js"
import RiskOfExpulsion from "./riskOfExpulsion.js"
import { Console } from "@woowacourse/mission-utils"
import { mainMenu } from "../views/mainMenu.js"
import {
  validateNotEmpty,
  validateMainMenuFormat
} from "../utils/validation.js"

export default class AttendanceMain{
  constructor() {
    this.attendance = new Attendance()
    this.attendanceEdit = new AttendanceEdit()
    this.attendanceCrewRecord = new AttendanceCrewRecord()
    this.riskOfExpulsion = new RiskOfExpulsion()
  }

  MAINMENU = {
    1 : () => this.attendance.run(),
    2 : () => this.attendanceEdit.run(),
    3 : () => this.attendanceCrewRecord.run(),
    4 : () => this.riskOfExpulsion.run(),
    Q : "Q"
  }
  async run() {
    while(true) {
    
    mainMenu()
    const input =  await Console.readLineAsync("")
    validateNotEmpty(input)
    validateMainMenuFormat(input)

    const action = this.MAINMENU[input]
    if(action == "Q") break

    await action()
    };
  };
};